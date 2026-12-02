// Duas fontes com a mesma interface: o Supabase de verdade e a demonstração (só na memória do navegador).
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const TABLES = ['players', 'user_roles', 'matches', 'match_slots', 'stat_entries', 'punishments', 'season_rules', 'hall_picks', 'mvp_votes'];
const KEYS = { players: 'players', user_roles: 'roles', matches: 'matches', match_slots: 'slots', stat_entries: 'stats', punishments: 'puns', season_rules: 'rules', hall_picks: 'hall', mvp_votes: 'votes' };
const fail = (e) => { const err = new Error(e?.message || 'erro'); err.code = e?.code; throw err; };
const ok = ({ data, error }) => { if (error) fail(error); return data; };

export async function liveApi() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm');
  const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  let uid = null;
  const api = {
    demo: false,
    async session() { const { data } = await sb.auth.getSession(); uid = data.session?.user?.id || null; return uid; },
    onAuth(cb) { sb.auth.onAuthStateChange((_e, s) => { uid = s?.user?.id || null; setTimeout(() => cb(uid), 0); }); },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) fail({ message: /invalid/i.test(error.message) ? 'E-mail ou senha incorretos.' : error.message });
    },
    async signUp({ email, password, full_name, position }) {
      const r = await fetch(`${SUPABASE_URL}/functions/v1/cadastro`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY }, body: JSON.stringify({ email, password, full_name, position }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) fail({ message: j.error || 'Não foi possível criar a conta agora.' });
      await api.signIn(email, password);
    },
    async signOut() { await sb.auth.signOut(); },
    me: () => uid,
    async load(withLog) {
      const res = await Promise.all(TABLES.map(t => sb.from(t).select('*')));
      const D = {};
      TABLES.forEach((t, i) => { D[KEYS[t]] = ok(res[i]) || []; });
      D.log = withLog ? (ok(await sb.from('audit_log').select('*').order('at', { ascending: false }).limit(60)) || []) : [];
      return D;
    },
    subscribe(cb) {
      let t;
      const ping = () => { clearTimeout(t); t = setTimeout(cb, 250); };
      const ch = sb.channel('resenha');
      ['players', 'user_roles', 'matches', 'match_slots', 'stat_entries', 'mvp_votes'].forEach(table => ch.on('postgres_changes', { event: '*', schema: 'public', table }, ping));
      ch.subscribe();
    },
    // jogador
    async pick(D, mid, team, slot, pid) {
      const mine = D.slots.find(s => s.match_id === mid && s.player_id === pid);
      if (mine) ok(await sb.from('match_slots').update({ team, slot, chosen_at: new Date().toISOString() }).eq('match_id', mid).eq('player_id', pid));
      else ok(await sb.from('match_slots').insert({ match_id: mid, team, slot, player_id: pid }));
    },
    async confirm(mid, pid, v) {
      ok(await sb.from('match_slots').update({ confirmed: v }).eq('match_id', mid).eq('player_id', pid));
    },
    async release(mid, pid) { ok(await sb.from('match_slots').delete().eq('match_id', mid).eq('player_id', pid)); },
    async updatePlayer(id, f) { ok(await sb.from('players').update(f).eq('id', id)); },
    // diretoria
    async place(mid, team, slot, pid, conf, side) { ok(await sb.rpc('move_player', { mid, pid, t: team, s: slot, conf: conf ?? null, side: side || null })); },
    async setModality(mid, mode) { ok(await sb.rpc('set_modality', { mid, mode })); },
    async applyLineup(mid, lineup) { ok(await sb.rpc('apply_lineup', { mid, lineup })); },
    async joinBench(mid) { ok(await sb.rpc('join_bench', { mid })); },
    async createMatch(date, time, modality) { ok(await sb.from('matches').insert({ date, time, modality: modality || 'fut7' })); },
    async deleteMatch(id) { ok(await sb.from('matches').delete().eq('id', id)); },
    async saveResult(mid, r) {
      ok(await sb.from('matches').update({ status: 'encerrada', score_azul: r.azul, score_vermelho: r.vermelho, mvp: r.mvp || null }).eq('id', mid));
      for (const a of r.attendance) ok(await sb.from('match_slots').update({ attended: a.attended, absence_reason: a.reason || null, ...(a.played_for !== undefined ? { played_for: a.played_for || null } : {}) }).eq('match_id', mid).eq('player_id', a.player_id));
      ok(await sb.from('stat_entries').delete().eq('match_id', mid).eq('source', 'oficial'));
      const rows = r.stats.filter(s => s.goals || s.assists || s.saves || s.penalties_saved || s.conceded).map(s => ({ match_id: mid, source: 'oficial', ...s }));
      if (rows.length) ok(await sb.from('stat_entries').insert(rows));
    },
    // votação do craque
    async vote(mid, pid) { ok(await sb.from('mvp_votes').insert({ match_id: mid, player_id: pid })); },
    async closeVote(mid) { ok(await sb.rpc('close_mvp_vote', { mid })); },
    async reopenVote(mid) { ok(await sb.rpc('reopen_mvp_vote', { mid })); },
    async addPlayer(p) { ok(await sb.from('players').insert(p)); },
    async addStat(e) { ok(await sb.from('stat_entries').insert(e)); },
    async deleteStat(id) { ok(await sb.from('stat_entries').delete().eq('id', id)); },
    async setRole(user_id, role, status) {
      ok(await sb.from('user_roles').update({ role, status }).eq('user_id', user_id));
    },
    async addPun(p) { ok(await sb.from('punishments').insert(p)); },
    async voidPun(id, reason) { ok(await sb.from('punishments').update({ voided_reason: reason }).eq('id', id)); },
    async saveRules(year, rules) { ok(await sb.from('season_rules').upsert({ year, rules })); },
    async saveHall(month, picks) { ok(await sb.from('hall_picks').upsert({ month, picks })); },
  };
  return api;
}

/* ---------- demonstração ---------- */
function rng(seed) {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function avatar(i) {
  try {
    const r = rng(900 + i), c = document.createElement('canvas');
    c.width = c.height = 160;
    const x = c.getContext('2d');
    const bgs = [['#1d3b7a', '#0b1830'], ['#7a1d2a', '#300b12'], ['#1d6a4a', '#0b2a1d'], ['#4a3b8a', '#1d1030'], ['#7a5a1d', '#2a1d0b']], bg = bgs[i % 5];
    const g = x.createLinearGradient(0, 0, 160, 160);
    g.addColorStop(0, bg[0]);
    g.addColorStop(1, bg[1]);
    x.fillStyle = g;
    x.fillRect(0, 0, 160, 160);
    const skins = ['#f1c7a3', '#e0ac85', '#c68863', '#a86b45', '#7d4a2c', '#5c3520'], hairs = ['#1b120c', '#3a2316', '#6b4423', '#b0773b', '#2a2a2a'];
    const sk = skins[Math.floor(r() * 6)], hr = hairs[Math.floor(r() * 5)];
    x.fillStyle = i % 2 ? '#ff4d5a' : '#3d8bff';
    x.beginPath();
    x.ellipse(80, 168, 62, 46, 0, Math.PI, 0);
    x.fill();
    x.fillStyle = sk;
    x.fillRect(68, 96, 24, 22);
    x.beginPath();
    x.ellipse(80, 78, 30, 35, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = hr;
    x.beginPath();
    const s = Math.floor(r() * 3);
    if (s === 0) x.ellipse(80, 56, 31, 18, 0, Math.PI, 0); else if (s === 1) x.ellipse(80, 58, 33, 22, 0, Math.PI * 1.05, -.05); else x.arc(80, 62, 32, Math.PI * 1.1, -.1);
    x.fill();
    x.fillStyle = '#1b120c';
    x.beginPath();
    x.arc(69, 80, 3.2, 0, 7);
    x.arc(91, 80, 3.2, 0, 7);
    x.fill();
    x.strokeStyle = '#1b120c';
    x.lineWidth = 2.5;
    x.beginPath();
    x.arc(80, 92, 8, .2, Math.PI - .2);
    x.stroke();
    return c.toDataURL('image/jpeg', .82);
  } catch { return null; }
}
let n = 0; const id = p => `${p}${++n}`;
function demoData() {
  const roster = [['Rafael Torres', 'Goleiro'], ['Henrique Bastos', 'Goleiro'], ['Caio Menezes', 'Zagueiro'], ['Vitor Prado', 'Zagueiro'], ['Samuel Duarte', 'Lateral'], ['Pedro Lacerda', 'Lateral'], ['Gabriel Moura', 'Meio-campo'], ['Lucas Fontana', 'Meio-campo'], ['André Siqueira', 'Meio-campo'], ['Murilo Tavares', 'Meio-campo'], ['Felipe Arantes', 'Meio-campo'], ['Diego Valente', 'Atacante'], ['Tiago Rangel', 'Atacante'], ['Renan Couto', 'Atacante']];
  const players = roster.map(([full_name, position], i) => ({ id: 'p' + i, user_id: i === 7 ? 'demo-me' : 'u' + i, full_name, position, photo: avatar(i), active: true, nickname: i === 7 ? 'Fontaninha' : null, shirt: i === 7 ? 10 : null }));
  const roles = players.map((p, i) => ({ user_id: p.user_id, role: i === 7 ? 'diretor' : i === 2 ? 'co_diretor' : i === 11 ? 'auxiliar' : 'jogador', status: 'ativo' }));
  const r = rng(2027), W = { Goleiro: .1, Zagueiro: .6, Lateral: 1, 'Meio-campo': 1.8, Atacante: 3.2 }, WA = { Goleiro: .3, Zagueiro: .7, Lateral: 1.6, 'Meio-campo': 2.4, Atacante: 1.2 };
  const P = pid => players.find(p => p.id === pid);
  const draw = (ids, w) => {
    const tot = ids.reduce((s, x) => s + w[P(x).position], 0);
    let v = r() * tot;
    for (const x of ids) { v -= w[P(x).position]; if (v <= 0) return x; }
    return ids[0];
  };
  const out = players.slice(2).map(p => p.id), matches = [], slots = [], stats = [];
  ['2027-01-06', '2027-01-13', '2027-01-20', '2027-01-27', '2027-02-03', '2027-02-10', '2027-02-17', '2027-02-24'].forEach((date, k) => {
    const mid = 'm' + k, sh = [...out].sort(() => r() - .5), A = [k % 3 === 2 ? 'p1' : 'p0', ...sh.slice(0, 6)], V = [A[0] === 'p0' ? 'p1' : 'p0', ...sh.slice(6, 12)];
    const sc = { azul: Math.floor(1 + r() * 7), vermelho: Math.floor(1 + r() * 7) }, st = {};
    [['azul', A], ['vermelho', V]].forEach(([team, ids]) => {
      ids.forEach((pid, slot) => {
        const miss = (k === 4 && team === 'vermelho' && slot === 5) || (k === 6 && team === 'azul' && slot === 4);
        slots.push({ match_id: mid, team, slot, player_id: pid, confirmed: true, attended: !miss, absence_reason: k === 6 && miss ? 'Trabalho (exemplo)' : null });
        st[pid] = { g: 0, a: 0, d: 0, pen: 0, gs: 0 };
      });
      const o = team === 'azul' ? 'vermelho' : 'azul';
      st[ids[0]].gs = sc[o];
      st[ids[0]].d = 2 + Math.floor(r() * 7);
      st[ids[0]].pen = r() < .3 ? 1 : 0;
      for (let i = 0; i < sc[team]; i++) {
        const s = draw(ids.slice(1), W);
        st[s].g++;
        if (r() < .72) st[draw(ids.slice(1).filter(x => x !== s), WA)].a++;
      }
    });
    const win = sc.azul > sc.vermelho ? A : sc.vermelho > sc.azul ? V : [...A, ...V];
    const mvp = [...win].sort((a, b) => (st[b].g * 3 + st[b].a * 2) - (st[a].g * 3 + st[a].a * 2))[0];
    matches.push({ id: mid, date, time: '20:00', status: 'encerrada', score_azul: sc.azul, score_vermelho: sc.vermelho, mvp });
    for (const [pid, x] of Object.entries(st)) if (x.g || x.a || x.d || x.pen || x.gs) stats.push({ id: id('s'), match_id: mid, player_id: pid, source: 'oficial', goals: x.g, assists: x.a, saves: x.d, penalties_saved: x.pen, conceded: x.gs });
  });
  // votação do craque (exemplo): m6 já apurada, m7 aberta
  matches.forEach(m => { m.vote_closed = m.id !== 'm7'; m.vote_until = m.id === 'm7' ? new Date(Date.now() + 18 * 36e5).toISOString() : null; });
  const m6 = matches.find(m => m.id === 'm6'), on6 = slots.filter(s => s.match_id === 'm6' && s.attended).map(s => s.player_id).filter(x => x !== m6.mvp);
  const votes = [...Array(7)].map((_, i) => ({ match_id: 'm6', voter_user: 'u' + i, player_id: i < 4 ? m6.mvp : on6[i % on6.length] }))
    .concat(['u1', 'u3', 'u5'].map((v, i) => ({ match_id: 'm7', voter_user: v, player_id: slots.filter(s => s.match_id === 'm7')[i + 2].player_id })));
  stats.push({ id: 's-aux', match_id: 'm7', player_id: 'p12', source: 'auxiliar', goals: 1, assists: 0, saves: 0, conceded: 0, created_by: 'u11', created_at: '2027-02-25T10:00:00Z' });
  matches.push({ id: 'm8', date: '2027-03-03', time: '20:00', status: 'agendada' });
  [['azul', 0, 'p0', true], ['azul', 1, 'p3', true], ['azul', 3, 'p9', false], ['azul', 6, 'p12', true], ['vermelho', 0, 'p1', true], ['vermelho', 2, 'p4', true], ['vermelho', 4, 'p10', false], ['vermelho', 6, 'p13', true]]
    .forEach(([team, slot, player_id, confirmed], i) => slots.push({ match_id: 'm8', team, slot, player_id, confirmed, confirmed_at: confirmed ? `2027-03-01T12:${String(10 + i).padStart(2, '0')}:00Z` : null, attended: null, chosen_at: '2027-03-01T12:00:00Z' }));
  // banco de reservas (exemplo)
  [['p5', '2027-03-01T13:05:00Z', 'azul'], ['p6', '2027-03-01T13:20:00Z', 'vermelho'], ['p2', '2027-03-01T13:40:00Z', 'azul']].forEach(([player_id, at, played_for], slot) => slots.push({ match_id: 'm8', team: 'banco', slot, player_id, played_for, confirmed: true, confirmed_at: at, attended: null, chosen_at: at }));
  const puns = [{ id: 'x1', player_id: 'p12', date: '2027-02-10', points: 2, reason: 'Chegou atrasado (exemplo)' }];
  const log = [{ id: 1, at: new Date().toISOString(), actor: 'demo-me', entity: 'matches', op: 'UPDATE', detail: { date: '2027-02-24' } }];
  return { players, roles, matches, slots, stats, puns, rules: [], hall: [], log, votes };
}

export function demoApi() {
  const D = demoData();
  let uid = 'demo-me';
  const clone = () => JSON.parse(JSON.stringify(D));
  const err = m => { const e = new Error(m); e.code = '23505'; throw e; };
  const api = {
    demo: true, D,
    async session() { return uid; }, onAuth() { }, me: () => uid,
    async signOut() { }, subscribe() { },
    async load() { const c = clone(); c.votes = c.votes.filter(v => v.voter_user === uid || (c.matches.find(m => m.id === v.match_id) || {}).vote_closed); return c; },
    setRole(r) { D.roles.find(x => x.user_id === 'demo-me').role = r; },
    async pick(_X, mid, team, slot, pid) {
      if (D.slots.some(s => s.match_id === mid && s.team === team && s.slot === slot && s.player_id !== pid)) err('ocupada');
      const mine = D.slots.find(s => s.match_id === mid && s.player_id === pid);
      if (mine) Object.assign(mine, { team, slot, chosen_at: new Date().toISOString() }); else D.slots.push({ match_id: mid, team, slot, player_id: pid, confirmed: false, attended: null, chosen_at: new Date().toISOString() });
    },
    async confirm(mid, pid, v) {
      const s = D.slots.find(s => s.match_id === mid && s.player_id === pid);
      if (s) Object.assign(s, { confirmed: v, confirmed_at: v ? (s.confirmed && s.confirmed_at) || new Date().toISOString() : null });
    },
    async release(mid, pid) {
      const gone = D.slots.find(s => s.match_id === mid && s.player_id === pid);
      D.slots = D.slots.filter(s => !(s.match_id === mid && s.player_id === pid));
      if (gone && gone.team !== 'banco') {
        const b = D.slots.filter(s => s.match_id === mid && s.team === 'banco' && s.confirmed).sort((x, y) => (x.played_for !== gone.team) - (y.played_for !== gone.team) || String(x.confirmed_at).localeCompare(String(y.confirmed_at)))[0];
        if (b) Object.assign(b, { team: gone.team, slot: gone.slot, played_for: gone.team });
      }
    },
    async updatePlayer(pid, f) { Object.assign(D.players.find(p => p.id === pid), f); },
    async place(mid, team, slot, pid, conf, side) {
      const rows = () => D.slots.filter(s => s.match_id === mid), nb = () => Math.max(-1, ...rows().filter(s => s.team === 'banco' && s.slot < 900).map(s => s.slot)) + 1;
      const a = rows().find(s => s.player_id === pid), now = new Date().toISOString();
      const stamp = (s, c) => { if (c != null && c !== s.confirmed) { s.confirmed = c; s.confirmed_at = c ? now : null; } };
      if (team === 'banco') {
        const bs = side || (a && a.team !== 'banco' ? a.team : a && a.played_for) || 'azul';
        if (a) { if (a.team !== 'banco') Object.assign(a, { team: 'banco', slot: nb() }); a.played_for = bs; stamp(a, conf); }
        else D.slots.push({ match_id: mid, team: 'banco', slot: nb(), player_id: pid, played_for: bs, confirmed: !!conf, confirmed_at: conf ? now : null, attended: null });
        return;
      }
      const o = rows().find(s => s.team === team && s.slot === slot);
      if (o && o === a) return stamp(a, conf);
      const from = a && a.team !== 'banco' && { team: a.team, slot: a.slot, played_for: a.team };
      if (a) { Object.assign(a, { team, slot, played_for: team }); stamp(a, conf); }
      else D.slots.push({ match_id: mid, team, slot, player_id: pid, played_for: team, confirmed: !!conf, confirmed_at: conf ? now : null, attended: null });
      if (o) Object.assign(o, from || { team: 'banco', slot: nb(), played_for: o.team });
    },
    async applyLineup(mid, lineup) {
      const rows = D.slots.filter(s => s.match_id === mid), inL = new Set(lineup.map(l => l.player_id));
      rows.forEach((s, k) => Object.assign(s, { team: 'banco', slot: 600 + k }));
      lineup.forEach(l => Object.assign(rows.find(s => s.player_id === l.player_id), { team: l.team, slot: l.slot, played_for: l.side || (l.team !== 'banco' ? l.team : undefined) }));
      let k = Math.max(-1, ...rows.filter(s => s.team === 'banco' && s.slot < 600).map(s => s.slot)) + 1;
      rows.filter(s => !inL.has(s.player_id)).forEach(s => { s.slot = k++; });
    },
    async setModality(mid, mode) {
      const n = { futsal: 5, fut7: 7, fut11: 11 }[mode], m = D.matches.find(x => x.id === mid);
      D.slots.filter(s => s.match_id === mid && s.team !== 'banco' && s.slot >= n).forEach((s, k) => Object.assign(s, { played_for: s.team, team: 'banco', slot: 900 + k }));
      D.slots.filter(s => s.match_id === mid && s.team === 'banco').sort((x, y) => String(x.confirmed_at || '9').localeCompare(String(y.confirmed_at || '9'))).forEach((s, k) => { s.slot = k; });
      m.modality = mode;
    },
    async joinBench(mid) {
      const me = D.players.find(p => p.user_id === uid), bench = D.slots.filter(s => s.match_id === mid && s.team === 'banco' && s.player_id !== me.id), nb = Math.max(-1, ...bench.map(s => s.slot)) + 1;
      const side = bench.filter(s => s.played_for === 'vermelho').length < bench.filter(s => s.played_for === 'azul').length ? 'vermelho' : 'azul';
      const s = D.slots.find(x => x.match_id === mid && x.player_id === me.id), now = new Date().toISOString();
      if (s) { if (s.team !== 'banco') Object.assign(s, { team: 'banco', slot: nb, played_for: side }); if (!s.confirmed) Object.assign(s, { confirmed: true, confirmed_at: now }); }
      else D.slots.push({ match_id: mid, team: 'banco', slot: nb, player_id: me.id, played_for: side, confirmed: true, confirmed_at: now, attended: null });
    },
    async createMatch(date, time, modality) {
      if (D.matches.some(m => m.date === date)) err('data');
      D.matches.push({ id: id('m'), date, time, status: 'agendada', modality: modality || 'fut7' });
    },
    async deleteMatch(mid) {
      D.matches = D.matches.filter(m => m.id !== mid);
      D.slots = D.slots.filter(s => s.match_id !== mid);
      D.stats = D.stats.filter(s => s.match_id !== mid);
    },
    async saveResult(mid, r) {
      const m = D.matches.find(x => x.id === mid);
      if (m.status !== 'encerrada' && !m.vote_closed && !m.vote_until) m.vote_until = new Date(Date.now() + 24 * 36e5).toISOString();
      Object.assign(m, { status: 'encerrada', score_azul: r.azul, score_vermelho: r.vermelho, mvp: r.mvp || null });
      for (const a of r.attendance) Object.assign(D.slots.find(s => s.match_id === mid && s.player_id === a.player_id), { attended: a.attended, absence_reason: a.reason || null, ...(a.played_for !== undefined ? { played_for: a.played_for || null } : {}) });
      D.stats = D.stats.filter(s => !(s.match_id === mid && s.source === 'oficial'));
      r.stats.filter(s => s.goals || s.assists || s.saves || s.penalties_saved || s.conceded).forEach(s => D.stats.push({ id: id('s'), match_id: mid, source: 'oficial', ...s }));
    },
    async vote(mid, pid) {
      const m = D.matches.find(x => x.id === mid), me = D.players.find(p => p.user_id === uid);
      if (!m || m.vote_closed || D.votes.some(v => v.match_id === mid && v.voter_user === uid) || (me && me.id === pid)) err('voto');
      D.votes.push({ match_id: mid, voter_user: uid, player_id: pid });
    },
    async closeVote(mid) {
      const m = D.matches.find(x => x.id === mid), c = {};
      D.votes.filter(v => v.match_id === mid).forEach(v => { c[v.player_id] = (c[v.player_id] || 0) + 1; });
      const top = Math.max(0, ...Object.values(c)), w = Object.keys(c).filter(k => c[k] === top);
      if (top && w.length === 1) m.mvp = w[0];
      m.vote_closed = true;
    },
    async reopenVote(mid) { Object.assign(D.matches.find(x => x.id === mid), { vote_closed: false, vote_until: new Date(Date.now() + 24 * 36e5).toISOString() }); },
    async addPlayer(p) { D.players.push({ id: id('p'), user_id: null, active: true, ...p }); },
    async addStat(e) { D.stats.push({ id: id('s'), created_by: uid, created_at: new Date().toISOString(), ...e }); },
    async deleteStat(sid) { D.stats = D.stats.filter(s => s.id !== sid); },
    async setRole(user_id, role, status) { Object.assign(D.roles.find(r => r.user_id === user_id), { role, status }); },
    async addPun(p) { D.puns.push({ id: id('x'), ...p }); },
    async voidPun(pid, reason) { D.puns.find(p => p.id === pid).voided_reason = reason; },
    async saveRules(year, rules) { D.rules = D.rules.filter(r => r.year !== year).concat({ year, rules }); },
    async saveHall(month, picks) { D.hall = D.hall.filter(h => h.month !== month).concat({ month, picks }); },
  };
  return api;
}
