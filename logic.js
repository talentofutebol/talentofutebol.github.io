// Regras e cálculos. Tudo é recalculado a partir dos registros: editar uma partida nunca soma duas vezes.
export const POS = ['Goleiro', 'Zagueiro', 'Lateral', 'Meio-campo', 'Atacante'];
export const POSAB = { Goleiro: 'GOL', Zagueiro: 'ZAG', Lateral: 'LAT', 'Meio-campo': 'MEI', Atacante: 'ATA' };
export const SLOT_AB = ['GOL', 'ZAG', 'ZAG', 'MEI', 'MEI', 'MEI', 'ATA'];
export const SLOT_NAME = ['Goleiro', 'Zagueiro', 'Zagueiro', 'Meio-campo', 'Meio-campo', 'Meio-campo', 'Atacante'];
// Modalidades: vagas por time, siglas, nomes e posição de cada vaga no desenho (x, y em % do lado do Azul; o Vermelho é espelhado).
export const MODES = {
  futsal: { label: 'Futsal', n: 5, ab: ['GOL', 'FIX', 'ALA', 'ALA', 'PIV'], name: ['Goleiro', 'Fixo', 'Ala', 'Ala', 'Pivô'],
    pos: [[50, 92], [50, 78], [20, 68], [80, 68], [50, 58]] },
  fut7: { label: 'Fut 7', n: 7, ab: SLOT_AB, name: SLOT_NAME,
    pos: [[50, 93], [28, 81.5], [72, 81.5], [15, 67], [50, 68], [85, 67], [33, 51.5]] },
  fut11: { label: 'Fut 11', n: 11, ab: ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'VOL', 'MEI', 'MEI', 'PNT', 'ATA', 'PNT'],
    name: ['Goleiro', 'Lateral', 'Zagueiro', 'Zagueiro', 'Lateral', 'Volante', 'Meia', 'Meia', 'Ponta', 'Atacante', 'Ponta'],
    pos: [[50, 95], [12, 83], [36, 86], [64, 86], [88, 83], [50, 76.5], [26, 68], [74, 68], [14, 59], [50, 58], [86, 59]] },
};
export const modeOf = (D, mid) => MODES[((D.matches || []).find(m => m.id === mid) || {}).modality] || MODES.fut7;
export const TEAM = { azul: 'Azul', vermelho: 'Vermelho', banco: 'Banco' };
export const ROLE = { diretor: 'Diretor', co_diretor: 'Co-Diretor', auxiliar: 'Auxiliar', jogador: 'Jogador', suspenso: 'Suspenso' };
// Pontuação individual (igual para linha e goleiro; só goleiro defende pênalti). Sem cartões, faltas ou punições.
export const DEF_RULES = { gol: 0.5, ass: 1, craque: 1.5, pen: 2 };
export const RULE_NAMES = { gol: 'Gol', ass: 'Assistência', craque: 'MVP da partida', pen: 'Pênalti defendido (goleiro)' };
// Melhor goleiro: pesos dos critérios e mínimo de partidas no gol.
export const GK_WEIGHTS = { media: 0.6, pen: 0.2, votos: 0.2 };
export const GK_MIN = 3;

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const today = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
};
export const fdate = d => new Date(d + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '');
export const fmonth = m => new Date(m + '-15T12:00').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
export const hhmm = t => String(t || '20:00').slice(0, 5);
export const first = n => String(n || '').trim().split(/\s+/)[0];
export const okPhoto = p => typeof p === 'string' && /^data:image\/jpeg;base64,[\w+/=]+$/.test(p);

export function rulesFor(D, year) {
  const r = D.rules.find(x => String(x.year) === String(year)), saved = r ? r.rules : {}, out = { ...DEF_RULES };
  for (const k in DEF_RULES) if (typeof saved[k] === 'number') out[k] = saved[k];
  return out;
}
export const slotsOf = (D, mid) => D.slots.filter(s => s.match_id === mid);
export function grid(D, mid) {
  const n = modeOf(D, mid).n, g = { azul: Array(n).fill(null), vermelho: Array(n).fill(null) };
  for (const s of slotsOf(D, mid)) if (g[s.team] && s.slot < n) g[s.team][s.slot] = s;
  return g;
}
// banco de reservas na ordem de chegada (quem confirmou primeiro vem antes)
export const benchOf = (D, mid) => slotsOf(D, mid).filter(s => s.team === 'banco')
  .sort((a, b) => String(a.confirmed_at || '9').localeCompare(String(b.confirmed_at || '9')) || String(a.chosen_at || '').localeCompare(String(b.chosen_at || '')) || a.slot - b.slot);
export const fieldOf = (D, mid) => slotsOf(D, mid).filter(s => s.team !== 'banco');
export const played = s => s.attended === true || (s.attended == null && s.confirmed);

export function matchStats(D, mid) {
  const out = {};
  for (const e of D.stats) if (e.match_id === mid) {
    const o = out[e.player_id] || (out[e.player_id] = { g: 0, a: 0, d: 0, pen: 0, gs: 0, aux: 0 });
    o.g += e.goals;
    o.a += e.assists;
    o.d += e.saves || 0;
    o.pen += e.penalties_saved || 0;
    o.gs += e.conceded;
    if (e.source === 'auxiliar') o.aux++;
  }
  return out;
}

/* Tabela de cada jogador dentro do filtro de datas. */
export function compute(D, filter = () => true) {
  const T = {};
  const get = id => T[id] || (T[id] = { id, pts: 0, j: 0, v: 0, e: 0, d: 0, g: 0, a: 0, def: 0, pen: 0, gs: 0, sg: 0, gk: 0, cr: 0, mv: 0, faltas: 0, just: 0, hist: [] });
  D.players.forEach(p => get(p.id));
  const ev = [];
  for (const m of D.matches) {
    if (m.status !== 'encerrada' || !filter(m.date)) continue;
    const R = rulesFor(D, m.date.slice(0, 4)), st = matchStats(D, m.id);
    const sc = { azul: m.score_azul ?? 0, vermelho: m.score_vermelho ?? 0 };
    for (const s of slotsOf(D, m.id)) {
      if (played(s)) {
        const t = get(s.player_id), x = st[s.player_id] || { g: 0, a: 0, d: 0, pen: 0, gs: 0 };
        const side = s.team === 'banco' ? s.played_for : s.team; // reserva: time em que jogou (se informado)
        const mine = sc[side], other = sc[side === 'azul' ? 'vermelho' : 'azul'];
        t.j++;
        if (side) t[mine > other ? 'v' : mine < other ? 'd' : 'e']++;
        t.g += x.g;
        t.a += x.a;
        t.def += x.d;
        t.pen += x.pen;
        let p = x.g * R.gol + x.a * R.ass + x.pen * R.pen;
        if (s.slot === 0 && s.team !== 'banco') { t.gk++; t.gs += other; if (!other) t.sg++; }
        if (m.mvp === s.player_id) { t.cr++; p += R.craque; }
        ev.push({ id: s.player_id, date: m.date, p });
      } else if (s.confirmed && s.attended === false) {
        const t = get(s.player_id);
        if (s.absence_reason) t.just++; else t.faltas++;
      }
    }
  }
  // votos de MVP recebidos (só votações já apuradas)
  for (const v of D.votes || []) {
    const m = D.matches.find(x => x.id === v.match_id);
    if (m && m.vote_closed && filter(m.date)) get(v.player_id).mv++;
  }
  ev.sort((a, b) => a.date.localeCompare(b.date)).forEach(e => {
    const t = get(e.id);
    t.pts += e.p;
    const h = t.hist, l = h[h.length - 1];
    if (l && l.date === e.date) l.total = t.pts; else h.push({ date: e.date, total: t.pts });
  });
  Object.values(T).forEach(t => {
    const n = t.j + t.faltas;
    t.pres = n ? Math.round(100 * t.j / n) : 0;
    t.apr = t.j ? Math.round(100 * (3 * t.v + t.e) / (3 * t.j)) : 0;
    t.pts = Math.round(t.pts * 10) / 10;
    t.gsavg = t.gk ? t.gs / t.gk : null;
  });
  gkIndex(T);
  return T;
}

/* Índice do melhor goleiro (0 a 100), só para quem jogou pelo menos GK_MIN partidas no gol.
   Cada critério é comparado com os outros goleiros do mesmo período:
   média de gols sofridos (menor é melhor) 60%, pênaltis defendidos 20%, votos de MVP 20%. */
export function gkIndex(T) {
  const l = Object.values(T).filter(t => t.gk >= GK_MIN);
  Object.values(T).forEach(t => { t.gki = null; });
  if (!l.length) return;
  const avgs = l.map(t => t.gsavg), lo = Math.min(...avgs), hi = Math.max(...avgs);
  const maxPen = Math.max(...l.map(t => t.pen)), maxMv = Math.max(...l.map(t => t.mv));
  for (const t of l) {
    const a = hi > lo ? (hi - t.gsavg) / (hi - lo) : 1, p = maxPen ? t.pen / maxPen : 0, v = maxMv ? t.mv / maxMv : 0;
    t.gkParts = { media: a, pen: p, votos: v };
    t.gki = Math.round(1000 * (GK_WEIGHTS.media * a + GK_WEIGHTS.pen * p + GK_WEIGHTS.votos * v)) / 10;
  }
}

export const RANKS = {
  pts: { label: 'Geral', key: 'pts', unit: 'pts' },
  g: { label: 'Artilharia', key: 'g', unit: 'gols' },
  a: { label: 'Assistências', key: 'a', unit: 'assist.' },
  gk: { label: 'Goleiros', key: 'gki', unit: 'índice' },
  cr: { label: 'Craques', key: 'cr', unit: 'prêmios' },
  pres: { label: 'Presença', key: 'pres', unit: '%' },
};
export function order(D, T, k) {
  const key = RANKS[k].key, P = id => D.players.find(p => p.id === id) || {};
  return D.players.filter(p => p.active).map(p => T[p.id]).filter(t => t && (k !== 'gk' || t.gki != null) && (k !== 'pres' || t.j + t.faltas))
    .sort((a, b) => b[key] - a[key] || (k === 'gk' ? a.gsavg - b.gsavg : 0) || (k === 'pres' ? b.j - a.j : 0) || b.pts - a.pts || String(P(a.id).full_name).localeCompare(String(P(b.id).full_name), 'pt-BR'));
}

/* Hall da Family: campeões do mês (empates dividem). */
export const HALL = [['g', 'Artilheiro do mês'], ['a', 'Garçom do mês'], ['gk', 'Melhor goleiro do mês'], ['pts', 'Craque do mês'], ['pres', 'Mais presente do mês']];
export function winners(D, month) {
  const T = compute(D, d => d.startsWith(month)), picks = (D.hall.find(h => h.month === month) || {}).picks || {};
  const active = id => (D.players.find(p => p.id === id) || {}).active;
  return HALL.flatMap(([k, title]) => {
    let ids;
    if (picks[k]) ids = [picks[k]];
    else {
      const score = t => k === 'gk' ? (t.gki != null ? t.gki + 1 : 0) : k === 'pres' ? (t.j ? t.j * 1000 + t.pres : 0) : k === 'pts' ? (t.j ? t.pts : 0) : t[k];
      const l = Object.values(T).filter(t => active(t.id) && score(t) > 0), max = Math.max(...l.map(score));
      ids = l.filter(t => score(t) === max).map(t => t.id);
    }
    return ids.map(id => ({ id, k, title, t: T[id] || { j: 0, g: 0, a: 0, v: 0, cr: 0, pts: 0 }, manual: !!picks[k] }));
  });
}

/* Foto quadrada 160px em JPEG (cabe no banco sem serviço de arquivos). */
export function photoFromFile(file) {
  return new Promise((ok, no) => {
    const u = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 160;
      const m = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 160, 160);
      URL.revokeObjectURL(u);
      ok(c.toDataURL('image/jpeg', .8));
    };
    img.onerror = () => no(new Error('foto'));
    img.src = u;
  });
}

/* ---------- Sortear Times: força de cada jogador e sorteio equilibrado ---------- */
// Força (0 a ~10): média de pontos por jogo (gols, assistências, MVP, pênaltis) + votos de MVP por jogo
// + um pouco pela participação. Quem ainda não jogou recebe a força mediana do grupo.
export function strength(T, id, pos) {
  const t = T[id];
  if (!t || !t.j) return null;
  const ppg = t.pts / t.j, votes = t.mv / t.j, part = Math.min(t.j, 10) / 10;
  let r = 2 + ppg * 2 + votes * 1.5 + part;
  if (pos === 'Goleiro' || t.gk >= t.j / 2) r += t.gki != null ? t.gki / 25 : t.gsavg != null ? Math.max(0, 3 - t.gsavg / 2) : 0;
  return Math.round(r * 10) / 10;
}
const GROUP = { Goleiro: 'gk', Zagueiro: 'def', Lateral: 'def', 'Meio-campo': 'mid', Atacante: 'atk' };
const SLOT_GROUP = { GOL: 'gk', ZAG: 'def', LAT: 'def', FIX: 'def', VOL: 'mid', MEI: 'mid', ALA: 'mid', ATA: 'atk', PNT: 'atk', PIV: 'atk' };
// players: [{ id, pos, r, order }]  (order = ordem de confirmação). Retorna { lineup, total: {azul, vermelho} }.
export function drawTeams(players, mode, rnd = Math.random) {
  const n = mode.n, list = players.map(p => ({ ...p }));
  const known = list.filter(p => p.r != null).map(p => p.r).sort((a, b) => a - b);
  const med = known.length ? known[Math.floor(known.length / 2)] : 4;
  list.forEach(p => { if (p.r == null) p.r = med; p.g = GROUP[p.pos] || 'mid'; });
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // goleiros: os dois melhores goleiros de ofício (com sorte entre parecidos), um para cada lado
  const gks = shuffle(list.filter(p => p.g === 'gk')).sort((a, b) => (b.r + rnd()) - (a.r + rnd())).slice(0, 2);
  const rest = list.filter(p => !gks.includes(p));
  const size = { azul: Math.ceil(list.length / 2), vermelho: Math.floor(list.length / 2) };
  let best = [];
  for (let it = 0; it < 300; it++) {
    const A = [], V = [], sum = x => x.reduce((s, p) => s + p.r, 0);
    const side = rnd() < .5;
    if (gks[0]) (side ? A : V).push(gks[0]);
    if (gks[1]) (side ? V : A).push(gks[1]);
    // agrupa por posição e faz "par ou ímpar" com ruído, para os times ficarem parecidos em cada setor
    const order = ['def', 'mid', 'atk', 'gk'].flatMap(g => rest.filter(p => p.g === g).map(p => ({ p, k: p.r * (.8 + rnd() * .4) })).sort((a, b) => b.k - a.k).map(x => x.p));
    order.forEach(p => {
      const a = A.length < size.azul, v = V.length < size.vermelho;
      (a && (!v || sum(A) <= sum(V) + (rnd() - .5)) ? A : V).push(p);
    });
    // ajuste fino: troca jogadores do mesmo setor se diminuir a diferença
    for (let pass = 0; pass < 3; pass++) for (const a of [...A]) for (const v of [...V]) {
      if (a.g !== v.g || gks.includes(a) || gks.includes(v) || !A.includes(a) || !V.includes(v)) continue;
      const d0 = Math.abs(sum(A) - sum(V)), d1 = Math.abs(sum(A) - 2 * a.r + 2 * v.r - sum(V));
      if (d1 + 1e-9 < d0) { A[A.indexOf(a)] = v; V[V.indexOf(v)] = a; }
    }
    best.push({ A: [...A], V: [...V], d: Math.abs(sum(A) - sum(V)) });
  }
  best.sort((x, y) => x.d - y.d);
  const tol = best[0].d + 0.6, pool = best.filter(b => b.d <= tol), pick = pool[Math.floor(rnd() * Math.min(pool.length, 12))];
  // monta a escalação: goleiro na vaga GOL; titulares por ordem de confirmação; vagas pelo setor; sobra vai para o banco do time
  const lineup = [], total = {};
  let bench = 0;
  for (const [team, T] of [['azul', pick.A], ['vermelho', pick.V]]) {
    total[team] = Math.round(T.reduce((s, p) => s + p.r, 0) * 10) / 10;
    const gk = T.find(p => gks.includes(p)) || null, others = T.filter(p => p !== gk).sort((a, b) => a.order - b.order);
    const starters = (gk ? [gk] : []).concat(others).slice(0, n), subs = others.filter(p => !starters.includes(p));
    const free = [...Array(n).keys()], put = (p, s) => { free.splice(free.indexOf(s), 1); lineup.push({ player_id: p.id, team, slot: s, side: team }); };
    if (gk) put(gk, 0);
    for (const p of starters.filter(p => p !== gk)) {
      const fit = free.filter(s => s !== 0 || !gk).find(s => SLOT_GROUP[mode.ab[s]] === p.g) ?? free.find(s => s !== 0) ?? free[0];
      put(p, fit);
    }
    subs.forEach(p => lineup.push({ player_id: p.id, team: 'banco', slot: bench++, side: team }));
  }
  return { lineup, total, diff: Math.round(pick.d * 10) / 10 };
}
