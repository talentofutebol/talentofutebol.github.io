// Talento Futebol — app (telas, ações e renderização).
// Mapa do arquivo: ícones → tema → estado e auxiliares → rotas → moldura (topo, menu, barra) →
// ranking → campo e cartinhas → telas (V.*) → formulários → Diretoria → perfil → entrar → render → ações (A.*) → eventos → início.
import { liveApi, demoApi } from './api.js?v=36';
import { MASCOT } from './mascot.js?v=36';
import {
  POS, POSAB, TEAM, ROLE, DEF_RULES, RULE_NAMES, GK_WEIGHTS, GK_MIN, RANKS, HALL, esc, today, fdate, fmonth, hhmm, first, okPhoto,
  rulesFor, slotsOf, grid, benchOf, fieldOf, MODES, modeOf, strength, drawTeams, played, matchStats, compute, order, winners, photoFromFile
} from './logic.js?v=36';

/* ---------- ícones (traço único, estilo Lucide) ---------- */
const P = {
  shuffle: '<path d="M3 7h3.5c2 0 3.2 1 4.3 2.8l2.4 4.4c1.1 1.8 2.3 2.8 4.3 2.8H21M18 14l3 3-3 3M3 17h3.5c1.4 0 2.4-.5 3.2-1.4M14.3 8.4c.8-.9 1.8-1.4 3.2-1.4H21M18 4l3 3-3 3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
  cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', bars: '<path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.6c1.8.8 2.9 2.7 3.1 5.4"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>', chev: '<path d="M9 6l6 6-6 6"/>', back: '<path d="M15 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" fill="currentColor"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l3.3 2.4-1.2 3.9H9.9L8.7 9.9z"/><path d="M12 3v4.5M15.3 9.9l4.4-1.5M14.1 13.8l2.7 4M9.9 13.8l-2.7 4M8.7 9.9 4.3 8.4"/>',
  glove: '<path d="M7 21v-6L4 11V8a1.5 1.5 0 0 1 3 0v1V5a1.5 1.5 0 0 1 3 0v4V4a1.5 1.5 0 0 1 3 0v5V5a1.5 1.5 0 0 1 3 0v8l-2 2v6z"/>',
  crown: '<path d="M3 18h18M4 8l4 4 4-7 4 7 4-4-2 10H6z"/>', handshake: '<path d="M3 11l4-4 5 3 5-3 4 4-4 4-3-2-2 2-3-2-2 2z"/>', assist: '<path d="M4 18l6-6 3 3 7-7"/><path d="M14 8h6v6"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5.3z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>', flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>', person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
};
const ic = (k, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;

/* ---------- tema claro/noturno ---------- */
const isDark = () => document.documentElement.dataset.theme === 'dark';
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name=theme-color]');
  if (m) m.content = '#000000';
  try { localStorage.setItem('tema', t); } catch {}
}
(() => { let t = null; try { t = localStorage.getItem('tema'); } catch {} setTheme(t || 'dark'); })();

/* ---------- estado ---------- */
const S = { api: null, D: null, uid: null, route: 'inicio', ui: { rank: 'pts', statSort: 'pts', season: null, jm: null, menu: null, drawer: false, sheet: false, sheetEdit: false, form: null }, seen: new Set(), lastConf: {}, authMode: 'in' };
const $ = s => document.querySelector(s);
const root = () => $('#root');
const player = id => S.D.players.find(p => p.id === id) || { id, full_name: 'Jogador removido', position: '', active: false };
const myPlayer = () => S.D && S.D.players.find(p => p.user_id === S.uid);
const roleOf = uid => {
  if (!S.D) return 'jogador';
  const r = S.D.roles.find(x => x.user_id === uid);
  return !r ? 'jogador' : r.status === 'suspenso' ? 'suspenso' : r.role;
};
const role = () => roleOf(S.uid);
const isAdmin = () => ['diretor', 'co_diretor'].includes(role());
const isAux = () => role() === 'auxiliar';
const canPlay = () => role() !== 'suspenso';
const seasons = () => [...new Set([String(new Date().getFullYear() + (new Date().getMonth() >= 10 ? 1 : 0)), ...S.D.matches.map(m => m.date.slice(0, 4))])].sort().reverse();
const season = () => S.ui.season || (seasons().includes(today().slice(0, 4)) ? today().slice(0, 4) : seasons()[0]);
const table = (f = d => d.startsWith(season())) => compute(S.D, f);
const sorted = () => [...S.D.matches].sort((a, b) => a.date.localeCompare(b.date));
const upcoming = () => sorted().filter(m => m.status === 'agendada' && m.date >= today());
const activeMatch = () => { const u = upcoming(); return u.find(m => m.id === S.ui.jm) || u[0] || null; };

function avatar(p, cls = '') {
  return `<span class="av ${cls}">${okPhoto(p.photo) ? `<img src="${p.photo}" alt="">` : esc((p.full_name || '?').slice(0, 2).toUpperCase())}</span>`;
}
function toast(t) {
  const e = $('#toast');
  e.textContent = t;
  e.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.hidden = true, 3200);
}
const say = e => toast(e && e.code === '23505' ? 'Essa vaga acabou de ser ocupada. Escolha outra.' : e && /row-level|permission|policy/i.test(e.message) ? 'Seu cargo não permite essa ação.' : e && e.message && e.message.length < 120 ? e.message : 'Não foi possível salvar. Confira a conexão.');

async function reload() {
  try {
    const D = await Promise.race([S.api.load(false), new Promise((_, no) => setTimeout(() => no(new Error('tempo')), 15000))]);
    S.D = D;
    if (isAdmin()) S.D.log = (await S.api.load(true)).log;
    closeDueVotes();
    S.loadErr = '';
  } catch (e) {
    console.error(e);
    S.loadErr = 'Não foi possível carregar os dados. Confira a internet e recarregue a página.';
  }
  render();
}

/* ---------- rotas ---------- */
function go(r) {
  S.route = r;
  S.ui.drawer = false;
  S.ui.sheet = false;
  S.ui.menu = S.ui.bmenu = null;
  S.ui.form = null;
  try { history.replaceState(null, '', '#' + r); } catch {}
  render();
  scrollTo(0, 0);
}
addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (h && h !== S.route) { S.route = h; render(); }
});

/* ---------- moldura ---------- */
const NAV = [['inicio', 'Início', 'home'], ['jogos', 'Jogos', 'cal'], ['ranking', 'Ranking', 'bars']];
function frame(body) {
  const r = role(), me = myPlayer(), cur = k => S.route === k || S.route.startsWith(k + '-') || (k === 'jogos' && S.route.startsWith('partida')) || (k === 'elenco' && S.route.startsWith('jogador'));
  const link = ([k, n, i]) => `<a href="#${k}" data-go="${k}" ${cur(k) ? 'aria-current="page"' : ''}>${ic(i)}${n}</a>`;
  const extra = [['estatisticas', 'Estatísticas', 'chart'], ['regras', 'Como pontua', 'list'], ['elenco', 'Elenco', 'users'], ['hall', 'Hall da Family', 'trophy'], ['diretoria', isAux() ? 'Painel do Auxiliar' : 'Diretoria', 'shield']];
  return `<header class="top"><button class="icon-btn" data-act="drawer" aria-label="Abrir menu" aria-expanded="${S.ui.drawer}">${ic('menu')}</button>
    <span class="brand"><img src="mascote.svg" alt="">Talento <b>Futebol</b></span>
    <button class="icon-btn moon" data-act="theme" aria-label="${isDark() ? 'Usar modo claro' : 'Usar modo noturno'}">${ic(isDark() ? 'sun' : 'moon')}</button>
    <button class="me" data-act="sheet" aria-label="Meu perfil">${me && okPhoto(me.photo) ? `<img src="${me.photo}" alt="">` : me ? esc(me.full_name.slice(0, 2).toUpperCase()) : ic('person')}</button></header>
  ${S.ui.drawer ? '<div class="drawer-scrim" data-act="drawer"></div>' : ''}
  <nav class="drawer ${S.ui.drawer ? 'open' : ''}" aria-label="Menu">
    <div class="head"><span class="brand"><img src="mascote.svg" alt="">Talento <b>Futebol</b></span><button class="icon-btn close" data-act="drawer" aria-label="Fechar menu">${ic('x')}</button></div>
    ${NAV.map(link).join('')}<hr>${extra.map(link).join('')}<hr>
    <button class="nav" data-act="sheet">${ic('person')}Meu perfil</button>
    <button class="theme-toggle" role="switch" aria-checked="${isDark()}" data-act="theme">${ic('moon')}Modo noturno<span class="sw" aria-hidden="true"></span></button>
    ${S.api.demo ? `<button class="nav" data-act="exitdemo">${ic('out')}Sair da demonstração</button>` : `<button class="nav" data-act="signout">${ic('out')}Sair da conta</button>`}
    <p class="foot">${me ? esc(me.full_name) + '<br>' : ''}<span class="badge ${r === 'diretor' ? 'gold' : r === 'co_diretor' ? 'azul' : r === 'auxiliar' ? 'ok' : ''}">${ROLE[r]}</span><br>Temporada ${esc(season())}</p>
  </nav>
  <main id="main"><div class="deskbar"><button class="icon-btn" data-act="theme" aria-label="${isDark() ? 'Usar modo claro' : 'Usar modo noturno'}">${ic(isDark() ? 'sun' : 'moon')}</button>
    <button class="me-pill" data-act="sheet" aria-label="Meu perfil" aria-haspopup="dialog"><span class="me-ph">${me && okPhoto(me.photo) ? `<img src="${me.photo}" alt="">` : me ? esc(me.full_name.slice(0, 2).toUpperCase()) : ic('person')}</span><span class="me-tx"><b>${me ? esc(me.nickname || first(me.full_name)) : 'Meu perfil'}</b><small>${ROLE[r]}</small></span>${ic('chev', 'chev')}</button></div>${S.api.demo ? '<div class="note"><span>Demonstração com dados fictícios. Nada é salvo.</span><button class="btn sm" data-act="exitdemo">Sair</button></div>' : ''}${body}</main>
  <nav class="tabbar" aria-label="Navegação principal">${NAV.map(link).join('')}</nav>
  ${S.ui.sheet ? sheet() : ''}`;
}
const head = (t, sub, right = '') => `<header class="pagehead"><div><h2>${t}</h2>${sub ? `<p class="muted">${sub}</p>` : ''}</div>${right}</header>`;
const panelHead = (icon, t, right = '') => `<div class="panel-head"><h3>${ic(icon)}${t}</h3>${right}</div>`;
const seasonSel = () => `<label class="season"><span class="sr">Temporada</span><select data-change="season" aria-label="Temporada">${seasons().map(y => `<option ${y === season() ? 'selected' : ''}>${esc(y)}</option>`).join('')}</select></label>`;

const inviteURL = () => location.origin + location.pathname;
// nome da posição: "Azul · Zagueiro" ou "Banco · reserva 2"
function spotName(s) {
  if (s.team !== 'banco') return `${TEAM[s.team]} · ${slotNm(s.match_id, s.slot)}`;
  const all = benchOf(S.D, s.match_id), side = benchSide(s, all.indexOf(s)), mine = all.filter((x, i) => benchSide(x, i) === side);
  const i = mine.findIndex(x => x.player_id === s.player_id);
  return `banco do ${TEAM[side]}${i >= 0 ? ` (reserva ${i + 1})` : ''}`;
}
function myStatus(m) {
  const me = myPlayer();
  if (!me) return null;
  const s = slotsOf(S.D, m.id).find(x => x.player_id === me.id);
  if (s && s.team === 'banco') return s.confirmed ? { k: 'ok', t: `Você está confirmado no ${spotName(s)}.` } : { k: 'hold', t: `Você está no ${spotName(s)}. Falta confirmar.` };
  return !s ? { k: 'none', t: 'Você ainda não escolheu sua vaga.' } : s.confirmed ? { k: 'ok', t: `Você está confirmado no ${spotName(s)}.` } : { k: 'hold', t: `Sua vaga no ${spotName(s)} está guardada. Falta confirmar.` };
}

/* ---------- ranking (lista) ---------- */
function rankList(k, limit) {
  const T = table(), list = order(S.D, T, k), done = sorted().filter(m => m.status === 'encerrada' && m.date.startsWith(season()));
  if (!done.length) return `<div class="empty"><p>O ranking de ${esc(season())} aparece depois da primeira partida encerrada.</p></div>`;
  const last = done.length > 1 ? done[done.length - 1].date : null;
  const prev = last ? order(S.D, compute(S.D, d => d.startsWith(season()) && d < last), k).map(t => t.id) : [];
  const R = RANKS[k];
  return `<div class="list">${list.slice(0, limit || 99).map((t, i) => {
    const p = player(t.id), o = prev.indexOf(t.id), df = o < 0 ? 0 : o - i;
    return `<a class="item" href="#jogador-${esc(t.id)}" data-go="jogador-${esc(t.id)}"><span class="rk ${i < 3 ? 'm' + (i + 1) : ''}">${i + 1}</span>${avatar(p)}
      <span class="grow"><b>${esc(p.full_name)}</b> ${df > 0 ? `<small class="up">▲${df}</small>` : df < 0 ? `<small class="down">▼${-df}</small>` : ''}<br>
      <small class="muted">${k === 'gk' ? `${t.gs} sofridos em ${t.gk} jogos (${fmtN(t.gsavg)}/jogo) · ${t.pen} pênalti${t.pen === 1 ? '' : 's'} · ${t.mv} voto${t.mv === 1 ? '' : 's'}` : k === 'pres' ? `${t.j} jogos · ${t.faltas} faltas` : `${t.g} G · ${t.a} A · ${t.v} V · ${t.cr} craque`}</small></span>
      <span class="big-n num">${k === 'pts' || k === 'gk' ? fmtN(t[R.key]) : t[R.key]}<small>${R.unit}</small></span></a>`;
  }).join('') || '<p class="muted">Ninguém neste ranking ainda.</p>'}</div>`;
}

/* ---------- campo + cartinhas ---------- */
const md = mid => modeOf(S.D, mid);
const slotAb = (mid, i) => md(mid).ab[i] || 'RES';
const slotNm = (mid, i) => md(mid).name[i] || 'Reserva';
const spParse = sp => ({ team: sp.replace(/\d+$/, ''), slot: +sp.match(/\d+$/)[0] });
const benchSide = (s, i) => s.played_for || (i % 2 ? 'vermelho' : 'azul');
function cardHTML(m, team, slot, row, T, flip) {
  const sp = team + slot, adm = isAdmin() && m.status === 'agendada', me = myPlayer();
  if (!row) {
    if (m.status === 'encerrada') return '';
    const fsel = S.ui.menu && S.ui.menu.m === m.id && S.ui.menu.sp === sp;
    return `<button class="card free ${team}${fsel ? ' selected' : ''}" ${adm ? `data-act="cardmenu" data-id="${esc(m.id)}" data-sp="${sp}"` : `data-act="pick" data-id="${esc(m.id)}" data-team="${team}" data-slot="${slot}"`} aria-label="Vaga livre: ${TEAM[team]}, ${slotNm(m.id, slot)}${adm ? ': abrir opções' : ''}">
      <div class="shield"><div class="face"><span class="rt"><b></b><span>${slotAb(m.id, slot)}</span></span><span class="ph">${ic('plus')}</span><span class="nm">Livre</span></div></div></button>`;
  }
  const p = player(row.player_id), t = T[p.id] || { pts: 0 }, conf = m.status === 'encerrada' ? played(row) : row.confirmed, hold = m.status === 'agendada' && !row.confirmed;
  const sel = S.ui.menu && S.ui.menu.m === m.id && S.ui.menu.sp === sp;
  const attrs = adm ? `data-act="cardmenu" data-id="${esc(m.id)}" data-sp="${sp}" aria-label="${esc(p.full_name)}${conf ? ', confirmado' : ', não confirmado'}: abrir opções"` : `data-go="jogador-${esc(p.id)}" aria-label="${esc(p.full_name)}${conf ? ', confirmado' : ''}"`;
  return `<button data-pid="${esc(p.id)}" class="card ${team}${hold ? ' hold' : ''}${sel ? ' selected' : ''}${flip ? ' flip' : ''}" ${attrs}>
    ${conf && m.status === 'agendada' ? `<span class="tick">${ic('check')}</span>` : hold ? '<span class="tick wait" aria-hidden="true">…</span>' : ''}
    ${m.mvp === p.id ? `<svg class="mvp" viewBox="0 0 24 24" aria-hidden="true">${P.star}</svg>` : ''}
    <div class="shield"><div class="face"><span class="rt"><b class="num">${fmtN(t.pts)}</b><span>${POSAB[p.position] || slotAb(m.id, slot)}</span></span>
    <span class="ph">${okPhoto(p.photo) ? `<img src="${p.photo}" alt="">` : esc(p.full_name.slice(0, 2).toUpperCase())}</span><span class="nm">${esc(p.nickname || first(p.full_name))}</span></div></div>
    ${me && me.id === p.id ? '<span class="you">VOCÊ</span>' : ''}</button>`;
}
function pitchLines(mode) {
  const L = mode === 'futsal'
    ? ['<rect x="3" y="3" width="94" height="194"/>', '<line x1="3" y1="100" x2="97" y2="100"/>', '<circle cx="50" cy="100" r="11"/>', '<path d="M22 3v8a14 14 0 0 0 14 14h28a14 14 0 0 0 14-14V3"/>', '<path d="M22 197v-8a14 14 0 0 1 14-14h28a14 14 0 0 1 14 14v8"/>', '<rect x="40" y="0" width="20" height="3"/>', '<rect x="40" y="197" width="20" height="3"/>']
    : mode === 'fut11'
      ? ['<rect x="3" y="3" width="94" height="194"/>', '<line x1="3" y1="100" x2="97" y2="100"/>', '<circle cx="50" cy="100" r="12"/>', '<rect x="18" y="3" width="64" height="30"/>', '<rect x="34" y="3" width="32" height="11"/>', '<rect x="18" y="167" width="64" height="30"/>', '<rect x="34" y="186" width="32" height="11"/>', '<path d="M39 33a12 12 0 0 0 22 0M39 167a12 12 0 0 1 22 0"/>', '<path d="M3 7a4 4 0 0 0 4-4M93 3a4 4 0 0 0 4 4M3 193a4 4 0 0 1 4 4M93 197a4 4 0 0 1 4-4"/>']
      : ['<rect x="3" y="3" width="94" height="194"/>', '<line x1="3" y1="100" x2="97" y2="100"/>', '<circle cx="50" cy="100" r="13"/>', '<rect x="22" y="3" width="56" height="28"/>', '<rect x="37" y="3" width="26" height="10"/>', '<rect x="22" y="169" width="56" height="28"/>', '<rect x="37" y="187" width="26" height="10"/>', '<path d="M40 31a11 11 0 0 0 20 0M40 169a11 11 0 0 1 20 0"/>'];
  return `<svg class="lines" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.5">${L.map(x => x.replace('/>', ' vector-effect="non-scaling-stroke"/>')).join('')}</g></svg>`;
}
function pitch(m) {
  const g = grid(S.D, m.id), T = table(), anim = !S.seen.has(m.id), M = md(m.id), mk = m.modality || 'fut7';
  S.seen.add(m.id);
  const now = new Set(slotsOf(S.D, m.id).filter(s => s.confirmed).map(s => s.player_id)), prev = S.lastConf[m.id];
  S.lastConf[m.id] = now;
  const n = team => g[team].filter(Boolean).length, c = team => g[team].filter(s => s && (m.status === 'encerrada' ? played(s) : s.confirmed)).length;
  const put = (team, slot) => {
    let [x, y] = M.pos[slot];
    if (team === 'vermelho') { x = 100 - x; y = 100 - y; }
    const row = g[team][slot], html = cardHTML(m, team, slot, row, T, row && prev && row.confirmed && !prev.has(row.player_id));
    return html ? `<div class="spot ${anim ? 'enter' : ''}" style="left:${x}%;top:${y}%;--d:${(slot * .05 + (team === 'vermelho' ? .03 : 0)).toFixed(2)}s;--from:${team === 'azul' ? '' : '-'}${Math.round(Math.abs(y - 50) * 2)}cqw">${html}</div>` : '';
  };
  const idx = [...Array(M.n).keys()];
  const modeSel = isAdmin() && m.status === 'agendada' ? `<label class="mode-sel"><span class="sr">Modalidade</span><select data-change="modality" data-id="${esc(m.id)}" aria-label="Modalidade">${Object.entries(MODES).map(([k, v]) => `<option value="${k}" ${k === mk ? 'selected' : ''}>${v.label}</option>`).join('')}</select></label>` : `<span class="mode-tag">${M.label}</span>`;
  return `<section class="panel pitch-panel"><div class="pitch-head"><span class="t-vermelho">Vermelho ${c('vermelho')}/${n('vermelho')}</span>${m.status === 'encerrada' ? `<span class="num">${m.score_azul ?? 0} × ${m.score_vermelho ?? 0}</span>` : modeSel}<span class="t-azul">Azul ${c('azul')}/${n('azul')}</span></div>
  <div class="stadium ${mk}">
    ${dugout(m, T, 'vermelho')}
    <div class="pitch ${mk}" role="group" aria-label="Escalação no campo">${pitchLines(mk)}
    <span class="ball"></span><span class="side v">VERMELHO</span><span class="side a">AZUL</span>
    ${idx.map(i => put('vermelho', i)).join('')}${idx.map(i => put('azul', i)).join('')}
    </div>
    ${dugout(m, T, 'azul')}
  </div>${m.status === 'agendada' ? balanceBar(m) : ''}${m.status === 'agendada' ? '<p class="muted small bench-note">Quem confirma primeiro começa jogando. A escalação é livre: dá para trocar e substituir a qualquer momento.</p>' : ''}${cardMenu(m)}${benchMenu(m)}</section>`;
}
function cardMenu(m) {
  if (!isAdmin() || !S.ui.menu || S.ui.menu.m !== m.id || m.status !== 'agendada') return '';
  const { team, slot } = spParse(S.ui.menu.sp), g = grid(S.D, m.id), row = g[team][slot];
  const p = row && player(row.player_id), me = myPlayer(), rows = slotsOf(S.D, m.id);
  const where = pid => {
    const r = rows.find(x => x.player_id === pid);
    return r ? ` (está no ${spotName(r)})` : '';
  };
  const opts = S.D.players.filter(x => x.active && (!p || x.id !== p.id)).sort((a, b) => a.full_name.localeCompare(b.full_name, 'pt-BR'))
    .map(x => `<option value="${esc(x.id)}">${esc(x.full_name)}${where(x.id)}</option>`).join('');
  const head = `<div class="row"><span class="grow"><small class="pop-k ${team}">${TEAM[team]} · ${slotNm(m.id, slot)}</small><b class="pop-name">${p ? esc(p.full_name) : 'Vaga livre'}</b>${p ? `<small class="pop-st ${row.confirmed ? 'ok' : ''}">${row.confirmed ? 'Presença confirmada' : 'Ainda não confirmou'}</small>` : ''}</span><button class="icon-btn" data-act="menuclose" aria-label="Fechar">${ic('x')}</button></div>`;
  const cur = p ? `<div class="wrap"><button class="btn ${row.confirmed ? '' : 'primary '}sm" data-act="admconfirm" data-id="${esc(m.id)}" data-p="${esc(p.id)}" data-v="${row.confirmed ? '0' : '1'}">${row.confirmed ? 'Tirar presença' : 'Confirmar presença'} de ${esc(first(p.full_name))}</button><button class="btn sm" data-act="tobench" data-id="${esc(m.id)}" data-p="${esc(p.id)}">${ic('users')}Mandar para o banco</button><button class="btn danger sm" data-act="admrelease" data-id="${esc(m.id)}" data-p="${esc(p.id)}">Tirar da vaga</button></div>` : '';
  const bench = benchOf(S.D, m.id).map((r, i) => ({ r, side: benchSide(r, i) })).sort((a, b) => (a.side !== team) - (b.side !== team)).map(x => x.r);
  const subs = bench.length ? `<div class="subs"><span class="subs-t">${ic('users')}${p ? `Substituir ${esc(first(p.full_name))} por um reserva` : 'Puxar um reserva para esta vaga'}</span><div class="subs-row">${bench.map((r, i) => { const q = player(r.player_id); return `<button class="sub-chip" data-act="sub" data-id="${esc(m.id)}" data-p="${esc(q.id)}" data-t="${team}" data-s="${slot}">${avatar(q)}<span><b>${esc(q.nickname || first(q.full_name))}</b><small>Banco do ${TEAM[benchSide(r, benchOf(S.D, m.id).indexOf(r))]}${r.confirmed ? '' : ' · não confirmou'}</small></span></button>`; }).join('')}</div></div>` : '';
  const put = opts ? `<label class="field"><span>${p ? 'Trocar por outro jogador' : 'Colocar jogador nesta vaga'}</span><select id="adm_p">${opts}</select></label>
    <div class="wrap"><button class="btn primary sm" data-act="admplace" data-id="${esc(m.id)}" data-c="1">Colocar com presença confirmada</button><button class="btn sm" data-act="admplace" data-id="${esc(m.id)}" data-c="0">Colocar sem confirmar</button>${me && (!p || me.id !== p.id) ? `<button class="btn ghost sm" data-act="takespot" data-id="${esc(m.id)}">Colocar eu aqui</button>` : ''}</div>` : '';
  return `<div class="pop-scrim" data-act="menuclose" aria-hidden="true"></div><div class="sheet-inline pop" role="dialog" aria-modal="true" aria-label="Opções da vaga">${head}${cur}${subs}${put}</div>`;
}
/* ---------- Sortear Times ---------- */
// força estimada de cada time com a escalação atual (só confirmados; reservas contam no lado do banco)
function teamPower(m) {
  const T = compute(S.D, () => true), all = benchOf(S.D, m.id), tot = { azul: 0, vermelho: 0 }, cnt = { azul: 0, vermelho: 0 }, R = [];
  slotsOf(S.D, m.id).filter(s => s.confirmed).forEach(s => { const r = strength(T, s.player_id, player(s.player_id).position); if (r != null) R.push(r); });
  R.sort((a, b) => a - b);
  const med = R.length ? R[Math.floor(R.length / 2)] : 4;
  slotsOf(S.D, m.id).filter(s => s.confirmed).forEach(s => {
    const side = s.team === 'banco' ? benchSide(s, all.indexOf(s)) : s.team, r = strength(T, s.player_id, player(s.player_id).position);
    tot[side] += r ?? med; cnt[side]++;
  });
  return { azul: Math.round(tot.azul * 10) / 10, vermelho: Math.round(tot.vermelho * 10) / 10, cnt };
}
function balanceBar(m) {
  const conf = slotsOf(S.D, m.id).filter(s => s.confirmed).length;
  if (conf < 2) return isAdmin() ? `<div class="draw-box"><button class="btn sm" disabled>${ic('shuffle')}Sortear Times</button><small class="muted">Precisa de pelo menos 2 confirmados.</small></div>` : '';
  const P = teamPower(m), sum = P.azul + P.vermelho || 1, pa = Math.round(P.azul / sum * 100), d = Math.abs(P.azul - P.vermelho);
  const verdict = d <= sum * .04 ? 'Times equilibrados' : d <= sum * .1 ? 'Pequena diferença' : 'Times desequilibrados';
  return `<div class="draw-box"><div class="power"><span class="t-vermelho"><b class="num">${fmtN(P.vermelho)}</b>Vermelho</span><div class="power-bar" role="img" aria-label="Força estimada: Vermelho ${fmtN(P.vermelho)}, Azul ${fmtN(P.azul)}"><i class="v" style="width:${100 - pa}%"></i><i class="a" style="width:${pa}%"></i></div><span class="t-azul"><b class="num">${fmtN(P.azul)}</b>Azul</span></div>
    <small class="muted">Força estimada dos confirmados · ${verdict}${S.ui.lastDraw === m.id ? ' · sorteio novo' : ''}</small>
    ${isAdmin() ? `<button class="btn primary sm draw-btn" data-act="draw" data-id="${esc(m.id)}">${ic('shuffle')}${S.ui.lastDraw === m.id ? 'Sortear de novo' : 'Sortear Times'}</button>` : ''}</div>`;
}

/* ---------- bancos de reservas (um por time, desenhados na lateral do campo) ---------- */
function dugout(m, T, side) {
  const all = benchOf(S.D, m.id), b = all.filter((s, i) => benchSide(s, i) === side), adm = isAdmin() && m.status === 'agendada', me = myPlayer();
  if (!all.length && m.status === 'encerrada') return '';
  const seats = b.map((s, i) => {
    const p = player(s.player_id), t = T[p.id] || { pts: 0 }, conf = m.status === 'encerrada' ? played(s) : s.confirmed, sel = S.ui.bmenu && S.ui.bmenu.m === m.id && S.ui.bmenu.p === p.id;
    const attrs = adm ? `data-act="benchmenu" data-id="${esc(m.id)}" data-p="${esc(p.id)}" aria-label="Reserva ${i + 1} do ${TEAM[side]}: ${esc(p.full_name)}${conf ? ', confirmado' : ''}: abrir opções"` : `data-go="jogador-${esc(p.id)}" aria-label="Reserva ${i + 1} do ${TEAM[side]}: ${esc(p.full_name)}"`;
    return `<button class="seat${conf ? '' : ' hold'}${sel ? ' selected' : ''}${me && me.id === p.id ? ' me' : ''}" data-pid="${esc(p.id)}" ${attrs}>
      <span class="seat-ph">${okPhoto(p.photo) ? `<img src="${p.photo}" alt="">` : esc(p.full_name.slice(0, 2).toUpperCase())}${m.status === 'agendada' ? (conf ? `<i class="seat-ok">${ic('check')}</i>` : '<i class="seat-wait">…</i>') : ''}</span>
      <span class="seat-tx"><b>${esc(p.nickname || first(p.full_name))}</b><small>${POSAB[p.position] || 'RES'} · ${fmtN(t.pts)} pts</small></span>${me && me.id === p.id ? '<span class="seat-you">VOCÊ</span>' : ''}</button>`;
  }).join('');
  const empty = Math.max(0, 3 - b.length);
  return `<div class="dugout ${side}" role="group" aria-label="Banco do ${TEAM[side]}"><div class="dugout-roof"><span class="dugout-plate">${ic('users')}<span class="bn">Banco </span>${TEAM[side]}<small>${b.length}</small></span></div>
    <div class="dugout-seats">${seats}${'<span class="seat empty" aria-hidden="true"><span class="seat-ph"></span></span>'.repeat(empty)}</div></div>`;
}
function benchMenu(m) {
  if (!isAdmin() || !S.ui.bmenu || S.ui.bmenu.m !== m.id || m.status !== 'agendada') return '';
  const all = benchOf(S.D, m.id), row = all.find(x => x.player_id === S.ui.bmenu.p);
  if (!row) return '';
  const side = benchSide(row, all.indexOf(row)), i = all.filter((x, k) => benchSide(x, k) === side).indexOf(row), other = side === 'azul' ? 'vermelho' : 'azul';
  const p = player(row.player_id), g = grid(S.D, m.id);
  const head = `<div class="row"><span class="grow"><small class="pop-k ${side}">Banco do ${TEAM[side]} · reserva ${i + 1}</small><b class="pop-name">${esc(p.full_name)}</b><small class="pop-st ${row.confirmed ? 'ok' : ''}">${row.confirmed ? 'Presença confirmada' : 'Ainda não confirmou'}</small></span><button class="icon-btn" data-act="menuclose" aria-label="Fechar">${ic('x')}</button></div>`;
  const cur = `<div class="wrap"><button class="btn ${row.confirmed ? '' : 'primary '}sm" data-act="admconfirm" data-id="${esc(m.id)}" data-p="${esc(p.id)}" data-v="${row.confirmed ? '0' : '1'}">${row.confirmed ? 'Tirar presença' : 'Confirmar presença'} de ${esc(first(p.full_name))}</button><button class="btn sm" data-act="tobench" data-id="${esc(m.id)}" data-p="${esc(p.id)}" data-side="${other}">${ic('users')}Mudar para o banco do ${TEAM[other]}</button><button class="btn danger sm" data-act="admrelease" data-id="${esc(m.id)}" data-p="${esc(p.id)}">Tirar da partida</button></div>`;
  const spot = (t, sl) => {
    const r = g[t][sl], q = r && player(r.player_id);
    return `<button class="sub-chip ${t}" data-act="sub" data-id="${esc(m.id)}" data-p="${esc(p.id)}" data-t="${t}" data-s="${sl}">${q ? avatar(q) : `<span class="av free">${ic('plus')}</span>`}<span><b>${q ? esc(q.nickname || first(q.full_name)) : 'Vaga livre'}</b><small>${slotAb(m.id, sl)}${q ? ' · vai para o banco' : ''}</small></span></button>`;
  };
  const teams = [side, other].map(t => `<div class="subs"><span class="subs-t t-${t}">Entrar no ${TEAM[t]}</span><div class="subs-row">${[...Array(md(m.id).n).keys()].map(sl => spot(t, sl)).join('')}</div></div>`).join('');
  return `<div class="pop-scrim" data-act="menuclose" aria-hidden="true"></div><div class="sheet-inline pop" role="dialog" aria-modal="true" aria-label="Opções do reserva">${head}${cur}<p class="muted small">Toque na vaga em que ${esc(first(p.full_name))} vai entrar. Se tiver alguém nela, essa pessoa vai para o banco.</p>${teams}</div>`;
}
function rsvpBox(m) {
  const me = myPlayer(), rows = slotsOf(S.D, m.id), mine = me && rows.find(s => s.player_id === me.id), free = 2 * md(m.id).n - fieldOf(S.D, m.id).length;
  const spn = spotName;
  const step = (n, label, state) => `<span class="step ${state}"><i>${state === 'done' ? ic('check') : n}</i>${label}</span>`;
  let btn, hint, s1 = 'now', s2 = 'todo';
  if (!me || !canPlay()) {
    btn = `<button class="btn big block" disabled>Confirmar presença</button>`;
    hint = !me ? 'Seu cadastro de jogador não foi encontrado. Fale com a Diretoria.' : 'Seu acesso está suspenso. Fale com a Diretoria.';
  } else if (mine && mine.confirmed) {
    s1 = s2 = 'done';
    btn = `<button class="btn big done block" data-act="confirm" data-id="${esc(m.id)}" data-v="0" aria-pressed="true">${ic('check')}Presença confirmada</button>`;
    hint = mine.team === 'banco' ? `<b>${spn(mine)}</b>. ${free ? 'Tem vaga livre: toque nela para virar titular.' : 'Você entra quando abrir vaga ou numa substituição.'}` : `<b>${spn(mine)}</b>. Para trocar, toque em outra vaga livre.`;
  } else if (mine) {
    s1 = 'done';
    s2 = 'now';
    btn = `<div class="btnrow"><button class="btn" data-act="release" data-id="${esc(m.id)}" aria-label="Liberar vaga">${ic('x')}</button><button class="btn big primary grow" data-act="confirm" data-id="${esc(m.id)}" data-v="1">Confirmar presença</button></div>`;
    hint = `Vaga guardada: <b>${spn(mine)}</b>.`;
  } else {
    btn = free ? `<button class="btn big block" disabled>Confirmar presença</button>` : `<button class="btn big primary block" data-act="benchjoin" data-id="${esc(m.id)}">${ic('users')}Confirmar e ir para o banco</button>`;
    hint = free ? 'Toque numa vaga <b>Livre</b> no campo.' : 'O campo está cheio. Você confirma presença e senta no banco de reservas, na ordem de chegada.';
  }
  return `<section class="actionbar" aria-label="Confirmação de presença"><div class="steps">${step(1, 'Escolha a vaga', s1)}<span class="line"></span>${step(2, 'Confirme', s2)}</div>${btn}<p class="hint">${hint}</p></section>`;
}
function matchSummary(m) {
  const rows = slotsOf(S.D, m.id), conf = rows.filter(s => s.confirmed).length, free = 2 * md(m.id).n - fieldOf(S.D, m.id).length, nb = benchOf(S.D, m.id).length;
  return `<div class="msum"><div><b class="num">${fdate(m.date)}</b><span>${hhmm(m.time)} · ${md(m.id).label}</span></div><div class="msum-n"><span><b class="num">${conf}</b>confirmados</span><span><b class="num">${free}</b>vagas livres</span>${nb ? `<span><b class="num">${nb}</b>no banco</span>` : ''}</div></div>`;
}

/* ---------- votação do craque (MVP) ---------- */
const votesOf = mid => (S.D.votes || []).filter(v => v.match_id === mid);
const voteOpen = m => m.status === 'encerrada' && !m.vote_closed && !!m.vote_until && new Date(m.vote_until) > new Date();
const voteDue = m => m.status === 'encerrada' && !m.vote_closed && !!m.vote_until && new Date(m.vote_until) <= new Date();
const tally = mid => { const c = {}; votesOf(mid).forEach(v => { c[v.player_id] = (c[v.player_id] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
const inSeason = mid => (S.D.matches.find(m => m.id === mid) || { date: '' }).date.startsWith(season());
const mvpVotes = pid => (S.D.votes || []).filter(v => v.player_id === pid && inSeason(v.match_id) && (S.D.matches.find(m => m.id === v.match_id) || {}).vote_closed).length;
const mvpWins = pid => S.D.matches.filter(m => m.vote_closed && m.mvp === pid && m.date.startsWith(season()) && votesOf(m.id).length).length;
function closeDueVotes() {
  if (S.closingVotes || !S.D || !S.api.closeVote) return;
  const due = S.D.matches.filter(voteDue); if (!due.length) return;
  S.closingVotes = true;
  Promise.all(due.map(m => S.api.closeVote(m.id).catch(() => {}))).then(() => { S.closingVotes = false; reload(); });
}
function timeLeft(iso) {
  const ms = new Date(iso) - Date.now(); if (ms <= 0) return 'encerrando';
  const h = Math.floor(ms / 36e5), mi = Math.floor(ms % 36e5 / 6e4);
  return h ? `${h}h ${mi}min` : `${mi}min`;
}
function votePanel(m) {
  if (m.status !== 'encerrada') return '';
  const me = myPlayer(), mine = votesOf(m.id).find(v => v.voter_user === S.uid), adm = isAdmin();
  if (voteOpen(m)) {
    const cand = slotsOf(S.D, m.id).filter(s => played(s) && (!me || s.player_id !== me.id)).map(s => ({ s, p: player(s.player_id) })).sort((a, b) => a.p.full_name.localeCompare(b.p.full_name, 'pt-BR'));
    const sel = S.ui.vote && S.ui.vote.m === m.id ? S.ui.vote.p : null;
    const close = adm ? `<button class="btn ghost sm" data-act="closevote" data-id="${esc(m.id)}">Encerrar votação agora</button>` : '';
    if (mine) return `<section class="panel vote done">${panelHead('crown', 'Craque da partida')}<div class="vote-mine">${avatar(player(mine.player_id))}<span class="grow"><small class="muted">Seu voto</small><b>${esc(player(mine.player_id).full_name)}</b></span>${ic('check', 'ok')}</div>
      <p class="muted small"><span class="live"><i></i>Resultado em ${timeLeft(m.vote_until)}</span></p>${close}</section>`;
    if (!canPlay()) return '';
    return `<section class="panel vote">${panelHead('crown', 'Vote no craque da partida', `<span class="live"><i></i>${timeLeft(m.vote_until)}</span>`)}
      <p class="muted small">Um voto por pessoa. Não vale votar em si mesmo.</p>
      <div class="vote-grid" role="radiogroup" aria-label="Jogadores">${cand.map(({ s, p }) => `<button class="vote-opt ${s.team}" role="radio" aria-checked="${sel === p.id}" data-act="votepick" data-id="${esc(m.id)}" data-p="${esc(p.id)}">${avatar(p)}<span>${esc(p.nickname || first(p.full_name))}</span></button>`).join('')}</div>
      <button class="btn primary block" data-act="vote" data-id="${esc(m.id)}" ${sel ? '' : 'disabled'}>${sel ? `Votar em ${esc(first(player(sel).full_name))}` : 'Escolha um jogador'}</button>${close}</section>`;
  }
  const t = tally(m.id), total = votesOf(m.id).length;
  if (m.vote_closed && total) {
    const top = t[0][1], tie = t.filter(x => x[1] === top).length > 1, w = !tie && player(t[0][0]);
    return `<section class="panel vote result">${panelHead('crown', 'Craque da galera', `<small class="muted">${total} voto${total === 1 ? '' : 's'}</small>`)}
      ${w ? `<a class="vote-win" href="#jogador-${esc(w.id)}" data-go="jogador-${esc(w.id)}">${avatar(w, 'lg')}<span class="grow"><b>${esc(w.full_name)}</b><small>${top} voto${top === 1 ? '' : 's'}${mine && mine.player_id === w.id ? ' · você votou nele' : ''}</small></span>${ic('crown')}</a>`
        : `<p class="muted">Empate em ${top} voto${top === 1 ? '' : 's'}. ${m.mvp ? `Craque escolhido pela Diretoria: <b>${esc(player(m.mvp).full_name)}</b>.` : 'A Diretoria escolhe o craque no resultado da partida.'}</p>`}
      <div class="vote-bars">${t.slice(0, 5).map(([pid, n]) => `<div class="vote-bar"><span>${esc(player(pid).full_name)}</span><i style="--p:${Math.round(n / top * 100)}%"></i><b class="num">${n}</b></div>`).join('')}</div></section>`;
  }
  if (adm && m.vote_closed && !total) return `<section class="panel vote">${panelHead('crown', 'Votação do craque')}<p class="muted small">Esta partida não teve votação.</p><button class="btn sm" data-act="reopenvote" data-id="${esc(m.id)}">Abrir votação por 24 horas</button></section>`;
  return '';
}

/* ---------- telas ---------- */
function countdown(m) {
  const ms = new Date(m.date + 'T' + hhmm(m.time) + ':00') - Date.now();
  if (ms <= -2 * 36e5) return 'Hoje';
  if (ms <= 0) return 'Rolando agora';
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), mi = Math.floor(ms % 36e5 / 6e4);
  return d ? `Faltam ${d}d ${h}h` : h ? `Faltam ${h}h ${mi}min` : `Faltam ${mi}min`;
}
const fmtN = n => n == null ? '—' : String(Math.round(n * 100) / 100).replace('.', ',');
const V = {};
V.inicio = () => {
  const ms = sorted(), nx = upcoming()[0], last = ms.filter(m => m.status === 'encerrada').pop(), me = myPlayer();
  let L = `<header class="hello hero-card"><div class="hero-tx"><h1>${me ? `Fala, ${esc(me.nickname || first(me.full_name))}!` : 'Bem-vindo!'}</h1><p>Acabou o “eu joguei bem”. Agora tem número para provar!</p></div><div class="hero-mascot">${MASCOT}</div></header>`;
  if (nx) {
    const rows = slotsOf(S.D, nx.id), c = rows.filter(s => s.confirmed).length, mine = me && rows.find(s => s.player_id === me.id);
    const stt = myStatus(nx);
    L += `<section class="panel next"><div class="next-top"><h3>Próxima partida</h3><span class="live"><i></i>${countdown(nx)}</span></div><div class="when">${fdate(nx.date)}<small>Às ${hhmm(nx.time)}, Azul × Vermelho no ${md(nx.id).label}</small></div><div class="meter" role="img" aria-label="${c} de 14 vagas confirmadas"><i style="--p:${Math.min(100, Math.round(c / (2 * md(nx.id).n) * 100))}%"></i><span>${c}/14 confirmados</span></div>${stt ? `<p class="status ${stt.k}">${stt.k === 'ok' ? ic('check') : ''}${esc(stt.t)}</p>` : ''}
      <div class="counts"><div><b class="num">${c}</b><span><i class="dot" style="background:var(--ok)"></i>Confirmados</span></div><div><b class="num">${rows.length - c}</b><span><i class="dot" style="background:var(--ouro)"></i>A confirmar</span></div><div><b class="num">${2 * md(nx.id).n - fieldOf(S.D, nx.id).length}</b><span><i class="dot" style="background:var(--muted)"></i>Vagas livres</span></div></div>
      <button class="btn big ${mine && mine.confirmed ? 'done' : 'primary'} block" data-act="gojm" data-id="${esc(nx.id)}">${mine && mine.confirmed ? ic('check') + 'Presença confirmada' : mine ? 'Confirmar presença' : 'Escolher vaga'}</button></section>`;
  } else L += `<section class="panel next"><h3>Próxima partida</h3><div class="when">A definir<small>Nenhuma partida marcada ainda</small></div>${isAdmin() ? `<button class="btn primary block" data-act="newmatch">${ic('plus')}Marcar partida</button>` : '<p class="muted">A Diretoria ainda vai marcar.</p>'}</section>`;
  if (isAdmin() && (S.D.matches.length < 2 || S.D.players.length < 8)) {
    const done1 = S.D.matches.length > 0, done2 = S.D.players.length > 1, done3 = !!(nx && me && slotsOf(S.D, nx.id).some(s => s.player_id === me.id));
    const item = (ok, t, act) => `<li class="${ok ? 'ok' : ''}"><i>${ok ? ic('check') : ''}</i><span class="grow">${t}</span>${ok ? '' : act}</li>`;
    if (!(done1 && done2 && done3)) L += `<section class="panel">${panelHead('flag', 'Primeiros passos')}<ol class="checklist">
      ${item(done1, 'Marque a primeira partida', `<button class="btn sm primary" data-act="newmatch">Marcar</button>`)}
      ${item(done2, 'Chame a galera: mande o link para criarem a conta', `<button class="btn sm primary" data-act="invite">Copiar link</button>`)}
      ${item(done3, 'Escolha sua vaga no campo', nx ? `<button class="btn sm" data-act="gojm" data-id="${esc(nx.id)}">Abrir</button>` : '')}</ol></section>`;
  }
  let R = '';
  if (last) {
    const st = matchStats(S.D, last.id), top = k => Object.entries(st).filter(([, s]) => s[k] > 0).sort((a, b) => b[1][k] - a[1][k])[0], g = top('g'), a = top('a');
    const hl = [voteOpen(last) ? [ic('crown'), 'Craque: <b>em votação</b>'] : last.mvp && [ic('crown'), `Craque: <b>${esc(player(last.mvp).full_name)}</b>`], g && [ic('ball'), `Mais gols: <b>${esc(player(g[0]).full_name)}</b> (${g[1].g})`], a && [ic('assist'), `Mais assistências: <b>${esc(player(a[0]).full_name)}</b> (${a[1].a})`]].filter(Boolean);
    R += `<section class="panel">${panelHead('flag', 'Último resultado', `<button class="link" data-go="partida-${esc(last.id)}">Detalhes</button>`)}<p class="muted small">${fdate(last.date)}</p>
      <div class="score"><span class="team azul">Azul</span><b class="num">${last.score_azul} × ${last.score_vermelho}</b><span class="team vermelho">Vermelho</span></div>
      ${hl.length ? `<div class="list">${hl.map(([i, t]) => `<div class="item">${i}<span>${t}</span></div>`).join('')}</div>` : ''}</section>`;
    R += votePanel(last);
  }
  R += `<section class="panel">${panelHead('bars', 'Ranking geral', '<button class="link" data-go="ranking">Ver tudo</button>')}${rankList('pts', 5)}</section>
    <div class="tiles"><a class="tile" href="#estatisticas" data-go="estatisticas">${ic('chart')}<span><b>Estatísticas</b><br><span>Gráficos e artilharia</span></span></a><a class="tile" href="#hall" data-go="hall">${ic('trophy')}<span><b>Hall da Family</b><br><span>Os donos do mês</span></span></a></div>`;
  return `<div class="cols"><div>${L}</div><div>${R}</div></div>`;
};
V.jogos = () => {
  const u = upcoming(), m = activeMatch(), all = sorted().reverse().filter(x => x.date.startsWith(season()));
  const box = x => {
    const d = new Date(x.date + 'T12:00');
    return `<span class="datebox">${d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}<b>${x.date.slice(8)}</b></span>`;
  };
  const left = `${u.length > 1 ? `<div class="dates" role="group" aria-label="Escolher partida">${u.map(x => `<button data-act="jm" data-id="${esc(x.id)}" aria-pressed="${x === m}">${fdate(x.date)}</button>`).join('')}</div>` : ''}
    ${m ? matchSummary(m) + pitch(m) + rsvpBox(m) + (isAdmin() ? `<button class="btn block" data-go="partida-${esc(m.id)}">${ic('flag')}Registrar resultado</button>` : '') : `<section class="panel"><div class="empty"><p>Nenhuma partida marcada.</p>${isAdmin() ? `<button class="btn primary" data-act="newmatch">${ic('plus')}Marcar partida</button>` : ''}</div></section>`}`;
  const right = `<section class="panel">${panelHead('list', 'Todas as partidas', seasonSel())}${isAdmin() ? `<button class="btn sm" data-act="newmatch">${ic('plus')}Nova partida</button>` : ''}<div class="list">${all.map(x => `<a class="item mrow" href="#partida-${esc(x.id)}" data-go="partida-${esc(x.id)}">${box(x)}<span class="grow"><b>${fdate(x.date)} · ${hhmm(x.time)}</b><br>${x.status === 'encerrada' ? '<span class="badge">Encerrada</span>' : `<span class="badge ok">Agendada</span> <small class="muted">${slotsOf(S.D, x.id).filter(s => s.confirmed).length} confirmados</small>`}</span>${x.status === 'encerrada' ? `<span class="mini num"><span class="t-azul">${x.score_azul}</span> × <span class="t-vermelho">${x.score_vermelho}</span></span>` : ic('chev', 'chev')}</a>`).join('') || '<p class="muted">Nenhuma partida nesta temporada.</p>'}</div></section>`;
  return `${head('Jogos', m ? 'Toque numa vaga livre e confirme.' : 'Partidas da temporada.')}<div class="cols"><div>${left}</div><div>${right}</div></div>`;
};
V.partida = id => {
  const m = S.D.matches.find(x => x.id === id);
  if (!m) return `${head('Partida')}<p class="muted">Partida não encontrada.</p>`;
  let h = `<button class="btn ghost" data-go="jogos">${ic('back')}Jogos</button>${head(fdate(m.date) + ' · ' + hhmm(m.time), m.status === 'encerrada' ? 'Partida encerrada' : 'Partida agendada')}`;
  if (m.status === 'encerrada') {
    const st = matchStats(S.D, m.id), g = grid(S.D, m.id);
    h += `<section class="panel"><div class="score"><span class="team azul">Azul</span><b class="num">${m.score_azul} × ${m.score_vermelho}</b><span class="team vermelho">Vermelho</span></div><p class="muted" style="text-align:center">${m.score_azul === m.score_vermelho ? 'Empate' : 'Vitória do ' + (m.score_azul > m.score_vermelho ? 'Azul' : 'Vermelho')}${voteOpen(m) ? ' · Craque: <b>em votação</b>' : m.mvp ? ` · Craque: <b>${esc(player(m.mvp).full_name)}</b>` : ''}</p></section>`;
    h += votePanel(m);
    h += ['azul', 'vermelho'].map(t => `<section class="team-block ${t}"><h3>${TEAM[t]}</h3><div class="list">${g[t].filter(s => s && played(s)).map(s => {
      const x = st[s.player_id] || { g: 0, a: 0, d: 0 }, p = player(s.player_id);
      return `<a class="item" href="#jogador-${esc(p.id)}" data-go="jogador-${esc(p.id)}">${avatar(p)}<span class="grow"><b>${esc(p.full_name)}</b><br><small class="muted">${s.slot === 0 ? 'Goleiro · ' : ''}${x.g} gol${x.g === 1 ? '' : 's'} · ${x.a} assist.${s.slot === 0 ? ` · ${x.pen} pênalti${x.pen === 1 ? '' : 's'} defendido${x.pen === 1 ? '' : 's'}` : ''}</small></span>${m.mvp === p.id ? '<span class="badge gold">Craque</span>' : ''}</a>`;
    }).join('')}</div></section>`).join('');
    const miss = slotsOf(S.D, m.id).filter(s => s.confirmed && s.attended === false);
    if (miss.length) h += `<section class="panel">${panelHead('flag', 'Confirmou e não foi')}${miss.map(s => `<p>${esc(player(s.player_id).full_name)} <span class="muted">· ${s.absence_reason ? 'justificada: ' + esc(s.absence_reason) : 'sem justificativa'}</span></p>`).join('')}</section>`;
  } else h += matchSummary(m) + pitch(m) + rsvpBox(m);
  if (isAdmin()) h += resultForm(m) + `<button class="btn danger" data-act="delmatch" data-id="${esc(m.id)}">Excluir partida</button>`;
  return h;
};
function resultForm(m) {
  if (S.ui.form !== 'result-' + m.id) return `<button class="btn ${m.status === 'encerrada' ? '' : 'primary'} block" data-act="openresult" data-id="${esc(m.id)}">${m.status === 'encerrada' ? 'Editar resultado' : 'Registrar resultado'}</button>`;
  const g = grid(S.D, m.id), st = matchStats(S.D, m.id), oficial = {};
  S.D.stats.filter(e => e.match_id === m.id && e.source === 'oficial').forEach(e => oficial[e.player_id] = e);
  const rows = t => g[t].map((s, i) => {
    if (!s) return '';
    const e = oficial[s.player_id] || {}, p = player(s.player_id), pl = m.status === 'encerrada' ? played(s) : s.confirmed;
    return `<div class="res-row" data-row="${esc(s.player_id)}" data-gk="${i === 0 ? 1 : ''}"><div class="row"><b class="grow">${i === 0 ? 'Goleiro · ' : ''}${esc(p.full_name)}</b><label class="check"><input type="checkbox" data-k="played" ${pl ? 'checked' : ''}> Jogou</label></div>
      <div class="nums"><label>Gols<input data-k="goals" type="number" min="0" inputmode="numeric" value="${e.goals || 0}"></label><label>Assist.<input data-k="assists" type="number" min="0" inputmode="numeric" value="${e.assists || 0}"></label>${i === 0 ? `<label>Pênaltis def.<input data-k="penalties_saved" type="number" min="0" inputmode="numeric" value="${e.penalties_saved || 0}"></label><label>Sofridos<input data-k="conceded" type="number" min="0" inputmode="numeric" value="${e.conceded || 0}"></label>` : ''}</div>
      ${s.confirmed ? `<label class="field"><span>Se confirmou e não foi: justificativa (vazio = falta)</span><input data-k="reason" maxlength="120" value="${esc(s.absence_reason || '')}"></label>` : ''}</div>`;
  }).join('');
  const bench = benchOf(S.D, m.id).map((s, i) => {
    const e = oficial[s.player_id] || {}, p = player(s.player_id), pl = m.status === 'encerrada' ? played(s) : s.confirmed;
    return `<div class="res-row" data-row="${esc(s.player_id)}" data-bench="1"><div class="row"><b class="grow">Reserva ${i + 1} · ${esc(p.full_name)}</b><label class="check"><input type="checkbox" data-k="played" ${pl ? 'checked' : ''}> Jogou</label></div>
      <div class="nums"><label>Jogou pelo<select data-k="played_for"><option value="">—</option><option value="azul" ${s.played_for === 'azul' ? 'selected' : ''}>Azul</option><option value="vermelho" ${s.played_for === 'vermelho' ? 'selected' : ''}>Vermelho</option></select></label><label>Gols<input data-k="goals" type="number" min="0" inputmode="numeric" value="${e.goals || 0}"></label><label>Assist.<input data-k="assists" type="number" min="0" inputmode="numeric" value="${e.assists || 0}"></label></div>
      ${s.confirmed ? `<label class="field"><span>Se confirmou e não foi: justificativa (vazio = falta)</span><input data-k="reason" maxlength="120" value="${esc(s.absence_reason || '')}"></label>` : ''}</div>`;
  }).join('');
  const aux = S.D.stats.filter(e => e.match_id === m.id && e.source === 'auxiliar');
  const people = slotsOf(S.D, m.id).map(s => player(s.player_id));
  return `<section class="panel" id="resform">${panelHead('flag', m.status === 'encerrada' ? 'Editar resultado' : 'Registrar resultado')}
    <div class="two res-score"><label class="field"><span class="t-azul">Gols do Azul</span><input id="r_azul" class="auto-score" type="number" readonly tabindex="-1" value="${m.score_azul ?? 0}"></label><label class="field"><span class="t-vermelho">Gols do Vermelho</span><input id="r_vermelho" class="auto-score" type="number" readonly tabindex="-1" value="${m.score_vermelho ?? 0}"></label></div>
    <p class="muted small">O placar é a soma automática dos gols dos jogadores marcados como “Jogou” em cada time (reservas contam no time de “Jogou pelo”).</p>
    ${['azul', 'vermelho'].map(t => `<div class="team-block ${t}"><h3>${TEAM[t]}</h3><div>${rows(t) || '<p class="muted" style="padding:8px 0">Ninguém nesta equipe.</p>'}</div></div>`).join('')}
    ${bench ? `<div class="team-block banco"><h3>Banco de reservas</h3><p class="muted small">Os gols de quem entrou contam para o time escolhido em “Jogou pelo”.</p><div>${bench}</div></div>` : ''}
    ${aux.length ? `<p class="muted small">Lançamentos de auxiliares nesta partida (somados à parte): ${aux.map(e => `${esc(player(e.player_id).full_name)} +${e.goals}G +${e.assists}A`).join(' · ')}</p>` : ''}
    <label class="field"><span>Craque da partida <small class="muted">(a votação da galera define o craque; esta escolha vale no empate ou sem votos)</small></span><select id="r_mvp"><option value="">Não definido</option>${people.map(p => `<option value="${esc(p.id)}" ${m.mvp === p.id ? 'selected' : ''}>${esc(p.full_name)}</option>`).join('')}</select></label>
    <div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="saveresult" data-id="${esc(m.id)}">Salvar e encerrar</button></div></section>`;
}
V.regras = () => {
  const R = rulesFor(S.D, season()), T = table(), pt = n => fmtN(n).replace(/^(\d+)$/, '$1,0');
  const gks = order(S.D, T, 'gk'), W = GK_WEIGHTS, pct = x => Math.round(x * 100) + '%';
  const row = (k, ex) => `<div class="item"><span class="grow"><b>${RULE_NAMES[k]}</b>${ex ? `<br><small class="muted">${ex}</small>` : ''}</span><span class="big-n num">+${pt(R[k])}<small>pts</small></span></div>`;
  return `${head('Como pontua', 'Simples e transparente: tudo é recalculado sozinho quando a partida é encerrada.', seasonSel())}
  <div class="cols"><div>
    <section class="panel">${panelHead('ball', 'Pontos por partida')}<div class="list">
      ${row('gol', 'Linha e goleiro')}${row('ass', 'Linha e goleiro')}${row('craque', 'Quem ganha a votação da galera')}${row('pen', 'Só para o goleiro')}</div>
      <p class="muted small">Não contam pontos: vitória, empate, derrota, cartões, faltas ou punições.</p></section>
    <section class="panel">${panelHead('list', 'Exemplos')}
      <p><b>Atacante</b>: 2 gols, 1 assistência e MVP<br><span class="num">2 × ${pt(R.gol)} + 1 × ${pt(R.ass)} + ${pt(R.craque)} = <b>${pt(2 * R.gol + R.ass + R.craque)} pts</b></span></p>
      <p><b>Goleiro</b>: 1 pênalti defendido e 1 assistência<br><span class="num">${pt(R.pen)} + ${pt(R.ass)} = <b>${pt(R.pen + R.ass)} pts</b></span></p>
      <p class="muted small">Goleiro é quem jogou na vaga GOL da partida. A pontuação de goleiro e de linha é a mesma; só o goleiro soma pênaltis defendidos.</p></section>
    <section class="panel">${panelHead('shuffle', 'Sortear Times')}<ul class="rules">
      <li>Só entram jogadores com presença confirmada, e nenhum fica de fora: quem não cabe no campo vai para o banco do time.</li>
      <li>Força de cada jogador = 2 + 2 × pontos por jogo + 1,5 × votos de MVP por jogo + participação (até +1 com 10 jogos). Goleiro soma o índice de goleiro. Quem ainda não jogou recebe a força do meio do grupo.</li>
      <li>Os dois goleiros vão um para cada lado. Os outros são divididos por setor (defesa, meio e ataque), buscando a soma de forças mais parecida possível.</li>
      <li>Entre as melhores combinações, uma é escolhida por sorteio: os times mudam a cada sorteio.</li>
      <li>Depois do sorteio, a Diretoria pode mexer à vontade. As confirmações de presença não mudam.</li></ul></section>
    <section class="panel">${panelHead('crown', 'Votação do MVP')}<ul class="rules">
      <li>Abre sozinha por 24 horas quando a partida é encerrada.</li>
      <li>Cada pessoa tem um voto por partida e não pode votar em si mesma.</li>
      <li>Só quem jogou pode receber voto. O voto é secreto até a apuração.</li>
      <li>Quem tiver mais votos é o MVP e ganha +${pt(R.craque)} pts. Em empate, vale a escolha da Diretoria.</li></ul></section>
  </div><div>
    <section class="panel">${panelHead('glove', 'Melhor goleiro')}
      <p>Entra no ranking quem jogou <b>pelo menos ${GK_MIN} partidas no gol</b> na temporada. O índice vai de 0 a 100:</p>
      <div class="weights">${[['Média de gols sofridos por partida', W.media, 'quanto menor, melhor'], ['Pênaltis defendidos', W.pen, 'quanto mais, melhor'], ['Votos de MVP recebidos', W.votos, 'quanto mais, melhor']].map(([n, w, d]) => `<div class="weight"><span><b>${n}</b><small>${d}</small></span><i style="--p:${pct(w)}"></i><b class="num">${pct(w)}</b></div>`).join('')}</div>
      <p class="muted small">Cada critério vira uma nota de 0 a 1 comparando os goleiros do ranking: a menor média de gols sofridos vale 1 e a maior vale 0; quem mais defendeu pênaltis vale 1; quem mais recebeu votos de MVP vale 1. Índice = (60% × nota da média + 20% × nota dos pênaltis + 20% × nota dos votos) × 100.</p></section>
    <section class="panel">${panelHead('bars', 'Goleiros agora')}${gks.length ? `<div class="table-wrap"><table class="gk-table"><thead><tr><th>Goleiro</th><th>Jogos</th><th>Sofridos</th><th>Média</th><th>Pênaltis</th><th>Votos</th><th>Índice</th></tr></thead><tbody>
      ${gks.map(t => `<tr><td><a href="#jogador-${esc(t.id)}" data-go="jogador-${esc(t.id)}">${esc(player(t.id).full_name)}</a></td><td class="num">${t.gk}</td><td class="num">${t.gs}</td><td class="num">${fmtN(t.gsavg)}</td><td class="num">${t.pen}</td><td class="num">${t.mv}</td><td class="num"><b>${fmtN(t.gki)}</b></td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">Ainda ninguém jogou ${GK_MIN} partidas no gol nesta temporada.</p>`}</section>
  </div></div>`;
};
V.ranking = () => `${head('Ranking', 'Atualizado a cada partida encerrada.', seasonSel())}
  <div class="seg" role="group" aria-label="Tipo de ranking">${Object.entries(RANKS).map(([k, r]) => `<button data-act="rank" data-id="${k}" aria-pressed="${S.ui.rank === k}">${r.label}</button>`).join('')}</div>
  ${S.ui.rank === 'gk' ? `<p class="muted small">Goleiros com pelo menos ${GK_MIN} partidas no gol. Índice de 0 a 100.</p>` : ''}
  <section class="panel">${rankList(S.ui.rank)}<p class="muted small">▲▼ comparam com a rodada anterior. <a href="#regras" data-go="regras">Como a pontuação funciona</a></p></section>`;
function bars(rows, unit, fmt = v => v) {
  if (!rows.length) return '<p class="muted">Sem dados ainda.</p>';
  const mx = Math.max(1, ...rows.map(r => r.v));
  return `<div class="bars">${rows.map((r, i) => `<button class="bar" data-go="jogador-${esc(r.id)}" title="${esc(player(r.id).full_name)}: ${fmt(r.v)} ${unit}"><span class="n"><span class="rk ${i < 3 ? 'm' + (i + 1) : ''}">${i + 1}</span>${esc(player(r.id).full_name)}</span><span class="t"><span class="f" style="width:${Math.max(2, r.v / mx * 100)}%"></span></span><span class="v num">${fmt(r.v)}</span></button>`).join('')}</div>`;
}
V.estatisticas = () => {
  const ms = sorted().filter(m => m.status === 'encerrada' && m.date.startsWith(season())), T = table(), list = S.D.players.filter(p => p.active).map(p => T[p.id]).filter(t => t && t.j);
  const goals = ms.reduce((s, m) => s + m.score_azul + m.score_vermelho, 0), ast = list.reduce((s, t) => s + t.a, 0);
  const wA = ms.filter(m => m.score_azul > m.score_vermelho).length, wV = ms.filter(m => m.score_vermelho > m.score_azul).length, dr = ms.length - wA - wV;
  const top = k => list.filter(t => t[k] > 0).sort((a, b) => b[k] - a[k] || b.j - a.j).slice(0, 8).map(t => ({ id: t.id, v: t[k] }));
  const apr = list.filter(t => t.j >= 3).map(t => ({ id: t.id, v: t.apr })).sort((a, b) => b.v - a.v).slice(0, 8);
  const SK = S.ui.statSort, cols = [['j', 'J', 'Jogos'], ['v', 'V', 'Vitórias'], ['e', 'E', 'Empates'], ['d', 'D', 'Derrotas'], ['g', 'G', 'Gols'], ['a', 'A', 'Assistências'], ['pts', 'Pts', 'Pontos']];
  const mx = Math.ceil(Math.max(4, ...ms.map(m => m.score_azul + m.score_vermelho)) / 4) * 4, H = 150, bw = ms.length ? Math.min(34, 260 / ms.length) : 0, gap = ms.length ? (300 - bw * ms.length) / (ms.length + 1) : 0;
  const chart = ms.length ? `<svg class="chart" viewBox="0 0 340 ${H + 56}" role="img" aria-label="Gols por rodada">${[0, mx / 4, mx / 2, 3 * mx / 4, mx].map(t => {
    const y = 20 + H - t / mx * H;
    return `<line x1="34" x2="334" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="28" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${t}</text>`;
  }).join('')}
    ${ms.map((m, i) => {
    const x = 34 + gap + i * (bw + gap), ha = m.score_azul / mx * H, hv = m.score_vermelho / mx * H, y0 = 20 + H;
    return `<g><title>${fdate(m.date)}: Azul ${m.score_azul} × ${m.score_vermelho} Vermelho</title>${ha ? `<rect x="${x}" y="${y0 - ha}" width="${bw}" height="${ha}" rx="${Math.min(4, ha / 2)}" fill="var(--azul)"/>` : ''}${hv ? `<rect x="${x}" y="${y0 - ha - hv - (ha ? 2 : 0)}" width="${bw}" height="${hv}" rx="${Math.min(4, hv / 2)}" fill="var(--vermelho)"/>` : ''}<text x="${x + bw / 2}" y="${y0 - ha - hv - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${m.score_azul + m.score_vermelho}</text><text x="${x + bw / 2}" y="${y0 + 16}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${m.date.slice(8)}/${m.date.slice(5, 7)}</text></g>`;
  }).join('')}</svg>` : '<p class="muted">Sem partidas encerradas.</p>';
  const legend = `<div class="legend" style="justify-content:flex-start"><span><i class="lg" style="background:var(--azul)"></i>Azul</span><span><i class="lg" style="background:var(--vermelho)"></i>Vermelho</span></div>`;
  return `${head('Estatísticas', 'Desempenho da temporada.', seasonSel())}
    <div class="kpis"><div class="kpi"><b class="num">${ms.length}</b><span>Partidas</span></div><div class="kpi"><b class="num">${goals}</b><span>Gols</span></div><div class="kpi"><b class="num">${ms.length ? (goals / ms.length).toFixed(1).replace('.', ',') : '0'}</b><span>Gols por jogo</span></div><div class="kpi"><b class="num">${ast}</b><span>Assistências</span></div></div>
    <div class="cols"><div>
      <section class="panel">${panelHead('flag', 'Azul × Vermelho')}${ms.length ? `<div class="split" role="img" aria-label="Azul ${wA} vitórias, ${dr} empates, Vermelho ${wV} vitórias">${wA ? `<span style="flex:${wA};background:var(--azul)"></span>` : ''}${dr ? `<span style="flex:${dr};background:var(--muted)"></span>` : ''}${wV ? `<span style="flex:${wV};background:var(--vermelho)"></span>` : ''}</div><div class="legend" style="justify-content:flex-start"><span><i class="lg" style="background:var(--azul)"></i>Azul <b class="num">${wA}</b></span><span><i class="lg" style="background:var(--muted)"></i>Empates <b class="num">${dr}</b></span><span><i class="lg" style="background:var(--vermelho)"></i>Vermelho <b class="num">${wV}</b></span></div>` : '<p class="muted">Sem partidas encerradas.</p>'}</section>
      <section class="panel">${panelHead('ball', 'Artilharia')}${bars(top('g'), 'gols')}</section>
      <section class="panel">${panelHead('assist', 'Assistências')}${bars(top('a'), 'assistências')}</section>
    </div><div>
      <section class="panel">${panelHead('chart', 'Gols por rodada')}${legend}${chart}</section>
      <section class="panel">${panelHead('bars', 'Aproveitamento')}<p class="muted small">Pontos conquistados sobre os possíveis, com pelo menos 3 jogos.</p>${bars(apr, '%', v => v + '%')}</section>
      <section class="panel">${panelHead('crown', 'Craques da partida')}${bars(top('cr'), 'prêmios')}</section>
    </div></div>
    <section class="panel">${panelHead('list', 'Tabela completa')}<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col" style="text-align:left">Jogador</th>${cols.map(([k, a, nm]) => `<th scope="col"><button data-act="ssort" data-id="${k}" aria-pressed="${SK === k}" aria-label="Ordenar por ${nm}">${a}</button></th>`).join('')}</tr></thead>
    <tbody>${[...list].sort((a, b) => b[SK] - a[SK] || b.pts - a.pts).map(t => `<tr><th scope="row"><a href="#jogador-${esc(t.id)}" data-go="jogador-${esc(t.id)}" style="color:inherit;text-decoration:none">${esc(player(t.id).full_name)}</a></th>${cols.map(([k]) => `<td class="${SK === k ? 'on' : ''}">${t[k]}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="8" class="muted">Sem jogos registrados.</td></tr>'}</tbody></table></div></section>`;
};
V.elenco = () => {
  const ps = S.D.players.filter(p => p.active).sort((a, b) => a.full_name.localeCompare(b.full_name, 'pt-BR'));
  return `${head('Elenco', ps.length + ' jogadores')}<section class="panel"><div class="list">${ps.map(p => `<a class="item" href="#jogador-${esc(p.id)}" data-go="jogador-${esc(p.id)}">${avatar(p)}<span class="grow"><b>${esc(p.full_name)}</b><br><small class="muted">${esc(p.position)}${p.nickname ? ' · “' + esc(p.nickname) + '”' : ''}</small></span>${ic('chev', 'chev')}</a>`).join('') || '<p class="muted">Ninguém cadastrado ainda.</p>'}</div></section>`;
};
function chartLine(h) {
  if (h.length < 2) return '<p class="muted">O gráfico aparece a partir de duas rodadas.</p>';
  const v = h.map(x => x.total), lo = Math.min(0, ...v), hi = Math.max(1, ...v), X = i => 34 + i * (290 / (h.length - 1)), Y = n => 110 - (n - lo) / (hi - lo) * 95;
  return `<svg class="chart" viewBox="0 0 340 135" role="img" aria-label="Pontos acumulados, ${v[v.length - 1]} no total">${[lo, hi].map(n => `<line x1="34" x2="324" y1="${Y(n)}" y2="${Y(n)}" stroke="var(--line)"/><text x="28" y="${Y(n) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${n}</text>`).join('')}<polyline fill="none" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round" points="${v.map((n, i) => X(i) + ',' + Y(n)).join(' ')}"/><circle cx="${X(v.length - 1)}" cy="${Y(v[v.length - 1])}" r="5" fill="var(--amarelo)" stroke="var(--text)" stroke-width="2"/>${[0, h.length - 1].map(i => `<text x="${X(i)}" y="130" font-size="11" fill="var(--muted)" text-anchor="${i ? 'end' : 'start'}">${h[i].date.slice(8)}/${h[i].date.slice(5, 7)}</text>`).join('')}</svg>`;
}
function statsGrid(p, t) {
  const st = [['Jogos', t.j], ['Vitórias', t.v], ['Empates', t.e], ['Derrotas', t.d], ['Gols', t.g], ['Assist.', t.a], ['Aproveit.', t.apr + '%'], ['MVP', t.cr], ['Votos de MVP', mvpVotes(p.id)], ['Presença', t.pres + '%'], ...(p.position === 'Goleiro' || t.gk ? [['Gols sofridos', t.gs], ['Sofridos/jogo', fmtN(t.gsavg)], ['Pênaltis def.', t.pen], ['Índice goleiro', t.gki == null ? `${t.gk}/${GK_MIN} jogos` : fmtN(t.gki)]] : [])];
  return `<div class="four">${st.map(([n, v]) => `<div class="stat"><b class="num">${v}</b><span>${n}</span></div>`).join('')}</div>`;
}
function recent(pid) {
  const ms = sorted().filter(m => m.status === 'encerrada' && slotsOf(S.D, m.id).some(s => s.player_id === pid && played(s))).reverse().slice(0, 5);
  if (!ms.length) return '<p class="muted">Nenhum jogo encerrado ainda.</p>';
  return `<div class="list">${ms.map(m => {
    const s = slotsOf(S.D, m.id).find(x => x.player_id === pid), a = s.team === 'azul' ? m.score_azul : m.score_vermelho, b = s.team === 'azul' ? m.score_vermelho : m.score_azul, x = matchStats(S.D, m.id)[pid] || { g: 0, a: 0 };
    const [k, c, n] = a > b ? ['V', 'v', 'Vitória'] : a < b ? ['D', 'd', 'Derrota'] : ['E', 'e', 'Empate'];
    return `<a class="item" href="#partida-${esc(m.id)}" data-go="partida-${esc(m.id)}"><span class="wl ${c}" title="${n}">${k}</span><span class="grow"><b>${fdate(m.date)}</b> · <span class="t-${s.team}">${TEAM[s.team]}</span> <span class="num">${m.score_azul} × ${m.score_vermelho}</span><br><small class="muted">${x.g} gol${x.g === 1 ? '' : 's'} · ${x.a} assist.${m.mvp === pid ? ' · craque' : ''}</small></span></a>`;
  }).join('')}</div>`;
}
V.jogador = id => {
  const p = player(id), T = table(), t = T[id] || compute({ ...S.D, matches: [] })[id] || { pts: 0, hist: [] }, rk = order(S.D, T, 'pts').map(x => x.id).indexOf(id);
  const titles = [...new Set(S.D.matches.filter(m => m.status === 'encerrada').map(m => m.date.slice(0, 7)))].filter(mm => mm < today().slice(0, 7)).flatMap(mm => winners(S.D, mm).filter(w => w.id === id).map(w => `${w.title} · ${fmonth(mm)}`));
  return `<button class="btn ghost" data-go="elenco">${ic('back')}Elenco</button>
    <section class="panel"><div class="prof-head" style="padding-right:0">${avatar(p, 'lg')}<div style="min-width:0"><h2>${esc(p.full_name)}</h2><p class="muted">${p.nickname ? '“' + esc(p.nickname) + '” · ' : ''}<span class="badge azul">${esc(p.position)}</span>${p.shirt != null ? ' · camisa ' + esc(p.shirt) : ''}</p></div><div class="pts"><b class="num">${fmtN(t.pts)}</b><span>pts${rk >= 0 ? ' · ' + (rk + 1) + 'º' : ''}</span></div></div></section>
    ${seasonSel()}${statsGrid(p, t)}
    <section class="panel">${panelHead('chart', 'Evolução dos pontos')}${chartLine(t.hist)}</section>
    ${titles.length ? `<section class="panel">${panelHead('trophy', 'Conquistas')}${titles.map(x => `<p>${esc(x)}</p>`).join('')}</section>` : ''}
    <section class="panel">${panelHead('flag', 'Últimos jogos')}${recent(id)}</section>
    ${isAdmin() ? `<section class="panel">${panelHead('cog', 'Diretoria')}
      <div class="wrap"><button class="btn sm" data-act="form" data-id="player-${esc(id)}">Editar jogador</button></div>${formSlot('player-' + id)}</section>` : ''}`;
};
V.hall = () => {
  const months = [...new Set(sorted().filter(m => m.status === 'encerrada').map(m => m.date.slice(0, 7)))].reverse(), icons = { g: 'ball', a: 'assist', gk: 'glove', pts: 'crown', pres: 'handshake' };
  return `${head('Hall da Family', 'Os donos de cada mês. Empate divide o título.')}${months.map(mm => `<section class="panel"><div class="panel-head"><h3 style="text-transform:capitalize">${ic('trophy')}${fmonth(mm)}</h3>${mm === today().slice(0, 7) ? '<span class="badge ok">Parcial</span>' : ''}</div>
    <div class="list">${winners(S.D, mm).map(w => {
    const p = player(w.id);
    return `<a class="item" href="#jogador-${esc(p.id)}" data-go="jogador-${esc(p.id)}">${avatar(p)}<span class="grow"><span class="badge gold">${ic(icons[w.k])}${w.title}</span>${w.manual ? ' <small class="muted">escolha da Diretoria</small>' : ''}<br><b>${esc(p.full_name)}</b><br><small class="muted">${w.t.j} jogos · ${w.t.g} G · ${w.t.a} A · ${w.t.v} V · ${fmtN(w.t.pts)} pts</small></span></a>`;
  }).join('') || '<p class="muted">Sem destaques.</p>'}</div>
    ${isAdmin() ? `<button class="btn sm" data-act="form" data-id="hall-${mm}">Definir destaques</button>${formSlot('hall-' + mm)}` : ''}</section>`).join('') || `<section class="panel"><div class="empty"><p>Os primeiros campeões aparecem depois do primeiro jogo encerrado.</p></div></section>`}`;
};

/* ---------- formulários embutidos ---------- */
function formSlot(key) {
  return S.ui.form === key ? `<div class="sheet-inline">${FORMS[key.split('-')[0]](key.slice(key.indexOf('-') + 1))}</div>` : '';
}
const posSel = (id, v, blank) => `<select id="${id}">${blank ? '<option value="">—</option>' : ''}${POS.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
const FORMS = {
  pun: id => `<b>Punir ${esc(player(id).full_name)}</b><div class="two"><label class="field"><span>Data</span><input id="f_date" type="date" value="${today()}"></label><label class="field"><span>Pontos a descontar</span><input id="f_pts" type="number" min="0" value="2"></label></div><label class="field"><span>Motivo</span><input id="f_reason" maxlength="140"></label><div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="savepun" data-id="${esc(id)}">Aplicar</button></div>`,
  player: id => {
    const p = id === 'new' ? { full_name: '', position: 'Meio-campo' } : player(id);
    return `<b>${id === 'new' ? 'Novo jogador' : 'Editar jogador'}</b><label class="field"><span>Nome completo</span><input id="f_name" maxlength="60" value="${esc(p.full_name)}"></label><label class="field"><span>Posição principal</span>${posSel('f_pos', p.position)}</label><label class="field"><span>Foto (opcional)</span><input id="f_photo" type="file" accept="image/*"></label><div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="saveplayer" data-id="${esc(id)}">Salvar</button></div>${id !== 'new' && isAdmin() ? `<button class="btn danger" data-act="toggleplayer" data-id="${esc(id)}">${p.active ? 'Remover do elenco' : 'Reativar jogador'}</button><p class="muted small">O histórico é mantido.</p>` : ''}`;
  },
  hall: mm => {
    const pk = (S.D.hall.find(h => h.month === mm) || {}).picks || {};
    return `<b style="text-transform:capitalize">${fmonth(mm)}</b>${HALL.map(([k, t]) => `<label class="field"><span>${t}</span><select id="h_${k}"><option value="">Automático</option>${S.D.players.filter(p => p.active).map(p => `<option value="${esc(p.id)}" ${pk[k] === p.id ? 'selected' : ''}>${esc(p.full_name)}</option>`).join('')}</select></label>`).join('')}<div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="savehall" data-id="${mm}">Salvar</button></div>`;
  },
  match: () => {
    let d = today();
    while (S.D.matches.some(m => m.date === d)) {
      const x = new Date(d + 'T12:00');
      x.setDate(x.getDate() + 1);
      d = x.toISOString().slice(0, 10);
    }
    return `<b>Nova partida</b><div class="two"><label class="field"><span>Data</span><input id="f_date" type="date" value="${d}"></label><label class="field"><span>Horário</span><input id="f_time" type="time" value="20:00"></label></div><label class="field"><span>Modalidade</span><select id="f_mode">${Object.entries(MODES).map(([k, v]) => `<option value="${k}" ${k === 'fut7' ? 'selected' : ''}>${v.label} (${v.n} por time)</option>`).join('')}</select></label><div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="savematch">Marcar</button></div>`;
  },
  stat: () => {
    const ms = sorted().filter(m => m.status === 'encerrada').reverse();
    if (!ms.length) return '<p class="muted">Ainda não há partida encerrada.</p><button class="btn" data-act="closeform">Fechar</button>';
    const pl = m => slotsOf(S.D, m.id).filter(played).map(s => `<option value="${esc(s.player_id)}">${esc(player(s.player_id).full_name)} (${TEAM[s.team]})</option>`).join('');
    return `<b>Registrar estatística</b><label class="field"><span>Partida</span><select id="a_m" data-change="auxmatch">${ms.map(m => `<option value="${esc(m.id)}">${fdate(m.date)} · Azul ${m.score_azul} × ${m.score_vermelho} Vermelho</option>`).join('')}</select></label><label class="field"><span>Jogador</span><select id="a_p">${pl(ms[0])}</select></label><div class="three"><label class="field"><span>Gols</span><input id="a_g" type="number" min="0" value="0" inputmode="numeric"></label><label class="field"><span>Assist.</span><input id="a_a" type="number" min="0" value="0" inputmode="numeric"></label><label class="field"><span>Pênaltis defendidos (goleiro)</span><input id="a_d" type="number" min="0" value="0" inputmode="numeric"></label></div><p class="muted small">Os números são somados aos da partida. Só a Diretoria pode desfazer.</p><div class="two"><button class="btn" data-act="closeform">Cancelar</button><button class="btn primary" data-act="saveaux">Registrar</button></div>`;
  },
};

/* ---------- Diretoria / Auxiliar ---------- */
V.diretoria = () => {
  const r = role(), me = myPlayer();
  if (r === 'auxiliar') {
    const mine = S.D.stats.filter(e => e.source === 'auxiliar' && e.created_by === S.uid).reverse();
    return `${head('Painel do Auxiliar', 'Você cadastra jogadores e registra estatísticas. O que for lançado não pode ser apagado por aqui.')}
      <div class="two"><button class="btn primary" data-act="form" data-id="player-new">${ic('plus')}Jogador</button><button class="btn primary" data-act="form" data-id="stat-x">${ic('plus')}Estatística</button></div>${formSlot('player-new')}${formSlot('stat-x')}
      <section class="panel">${panelHead('list', 'Meus lançamentos')}${mine.map(e => `<div class="item"><span class="grow"><b>${esc(player(e.player_id).full_name)}</b> · ${fdate(S.D.matches.find(m => m.id === e.match_id)?.date || today())}<br><small class="muted">+${e.goals} gols · +${e.assists} assist. · +${e.saves} defesas</small></span></div>`).join('') || '<p class="muted">Nada lançado ainda.</p>'}</section>`;
  }
  if (!isAdmin()) return `${head('Diretoria', 'Área da organização do futebol.')}<section class="panel">${panelHead('shield', 'Seu acesso')}<p>Cargo: <b>${ROLE[r]}</b></p><p class="muted">Você confirma presença e acompanha tudo. Alterações ficam com a Diretoria.</p></section>`;
  const R = rulesFor(S.D, season()), T = table(), comp = S.D.players.filter(p => p.active).map(p => T[p.id]).filter(t => t.j + t.faltas).sort((a, b) => a.pres - b.pres);
  const auxE = S.D.stats.filter(e => e.source === 'auxiliar').reverse();
  const users = S.D.players.filter(p => p.user_id).map(p => ({ p, uid: p.user_id, r: roleOf(p.user_id), raw: S.D.roles.find(x => x.user_id === p.user_id) }));
  const roleRow = u => u.r === 'diretor' ? `<div class="item">${avatar(u.p)}<span class="grow"><b>${esc(u.p.full_name)}</b><br><span class="badge gold">Diretor</span></span><small class="muted">Fixo</small></div>`
    : `<div class="item" style="flex-wrap:wrap">${avatar(u.p)}<span class="grow"><b>${esc(u.p.full_name)}</b><br><span class="badge ${u.r === 'co_diretor' ? 'azul' : u.r === 'auxiliar' ? 'ok' : ''}">${ROLE[u.raw?.role || 'jogador']}</span>${u.raw?.status === 'suspenso' ? ' <span class="badge">Suspenso</span>' : ''}</span>
      ${r === 'diretor' ? `<div class="wrap" style="width:100%;padding-left:54px"><select data-change="setrole" data-id="${esc(u.uid)}" aria-label="Cargo de ${esc(u.p.full_name)}" style="width:auto;min-height:38px">${['jogador', 'auxiliar', 'co_diretor'].map(k => `<option value="${k}" ${u.raw?.role === k ? 'selected' : ''}>${ROLE[k]}</option>`).join('')}</select><button class="btn sm" data-act="suspend" data-id="${esc(u.uid)}">${u.raw?.status === 'suspenso' ? 'Reativar' : 'Suspender'}</button></div>` : ''}</div>`;
  const logTxt = l => {
    const d = l.detail || {}, who = (S.D.players.find(p => p.user_id === l.actor) || {}).full_name || 'Sistema', what = { players: 'jogador ' + (d.full_name || ''), user_roles: 'cargo de ' + ((S.D.players.find(p => p.user_id === d.user_id) || {}).full_name || '') + (d.role ? ' → ' + (ROLE[d.role] || d.role) : ''), matches: 'partida ' + (d.date ? fdate(d.date) : ''), stat_entries: 'estatística de ' + ((player(d.player_id) || {}).full_name || ''), punishments: 'punição', season_rules: 'pontuação ' + (d.year || ''), hall_picks: 'Hall ' + (d.month || ''), match_slots: 'vaga' }[l.entity] || l.entity, op = { INSERT: 'Criou', UPDATE: 'Alterou', DELETE: 'Removeu' }[l.op] || l.op;
    return `<p>${op} ${esc(what)}<br><small class="muted">${esc(new Date(l.at).toLocaleString('pt-BR'))} · ${esc(who)}</small></p>`;
  };
  const tab = S.ui.dtab || 'partidas', TABS = [['partidas', 'Partidas'], ['jogadores', 'Jogadores'], ['cargos', 'Cargos'], ['pontuacao', 'Pontuação'], ['relatorios', 'Relatórios']];
  const up = upcoming(), past = sorted().filter(m => m.status === 'encerrada').reverse().slice(0, 6);
  const mrow = m => `<a class="item" href="#partida-${esc(m.id)}" data-go="partida-${esc(m.id)}"><span class="grow"><b>${fdate(m.date)} · ${hhmm(m.time)}</b><br><small class="muted">${m.status === 'encerrada' ? `Azul ${m.score_azul} × ${m.score_vermelho} Vermelho` : slotsOf(S.D, m.id).filter(s => s.confirmed).length + ' confirmados'}</small></span><span class="badge ${m.status === 'encerrada' ? '' : 'ok'}">${m.status === 'encerrada' ? 'Encerrada' : 'Agendada'}</span></a>`;
  const T_ = {
    partidas: `<div class="two"><button class="btn primary" data-act="form" data-id="match-x">${ic('plus')}Nova partida</button><button class="btn" data-act="invite">${ic('users')}Copiar link de convite</button></div>${formSlot('match-x')}
    <section class="panel">${panelHead('cal', 'Próximas')}<div class="list">${up.map(mrow).join('') || '<p class="muted">Nenhuma partida marcada.</p>'}</div></section>
    <section class="panel">${panelHead('flag', 'Últimas encerradas')}<div class="list">${past.map(mrow).join('') || '<p class="muted">Nenhuma ainda.</p>'}</div><p class="muted small">Abra uma partida para registrar ou editar o resultado.</p></section>`,
    jogadores: `<button class="btn primary" data-act="form" data-id="player-new">${ic('plus')}Cadastrar jogador</button>${formSlot('player-new')}<p class="muted small">Quem cria conta pelo link entra sozinho. Cadastre aqui só quem não vai usar o site.</p>
    <section class="panel">${panelHead('users', 'Elenco completo')}<div class="list">${[...S.D.players].sort((a, b) => a.full_name.localeCompare(b.full_name, 'pt-BR')).map(p => `<a class="item" href="#jogador-${esc(p.id)}" data-go="jogador-${esc(p.id)}">${avatar(p)}<span class="grow"><b>${esc(p.full_name)}</b><br><small class="muted">${esc(p.position)}${p.active ? '' : ' · removido'}${p.user_id ? '' : ' · sem conta'}</small></span>${ic('chev', 'chev')}</a>`).join('')}</div></section>`,
    cargos: `<section class="panel">${panelHead('key', 'Cargos e acessos')}${r === 'diretor' ? '<p class="muted small">Quem cria conta entra como Jogador. Aqui você define Co-Diretor e Auxiliar, ou suspende alguém.</p>' : '<p class="muted small">Só o Diretor altera cargos.</p>'}<div class="list">${users.sort((a, b) => (a.r === 'diretor' ? -1 : 0) - (b.r === 'diretor' ? -1 : 0) || a.p.full_name.localeCompare(b.p.full_name)).map(roleRow).join('')}</div></section>
    <div class="legendbox"><p><b>Co-Diretor</b>: administra tudo, menos cargos.</p><p><b>Auxiliar</b>: só adiciona jogadores e estatísticas.</p><p><b>Jogador</b>: escolhe vaga, confirma e edita o próprio perfil.</p></div>`,
    pontuacao: `<section class="panel">${panelHead('cog', 'Pontuação de ' + esc(season()), seasonSel())}<div class="two">${Object.keys(DEF_RULES).map(k => `<label class="field"><span>${RULE_NAMES[k]}</span><input id="r_${k}" type="number" step="0.5" min="0" inputmode="decimal" value="${R[k]}"></label>`).join('')}</div><button class="btn" data-act="saverules">Salvar pontuação</button><p class="muted small">Vale para todas as partidas da temporada; o ranking é recalculado na hora.</p></section>`,
    relatorios: `<section class="panel">${panelHead('list', 'Lançamentos dos auxiliares')}${auxE.map(e => `<div class="item"><span class="grow"><b>${esc(player(e.player_id).full_name)}</b> · ${fdate(S.D.matches.find(m => m.id === e.match_id)?.date || today())}<br><small class="muted">+${e.goals} G · +${e.assists} A · +${e.saves} D · por ${esc((S.D.players.find(p => p.user_id === e.created_by) || {}).full_name || 'auxiliar')}</small></span><button class="btn danger sm" data-act="delstat" data-id="${esc(e.id)}">Remover</button></div>`).join('') || '<p class="muted">Nenhum lançamento.</p>'}</section>
    <section class="panel">${panelHead('flag', 'Comprometimento')}${comp.map(t => `<p>${esc(player(t.id).full_name)}: <b class="num">${t.pres}%</b> <span class="muted">(${t.faltas} faltas, ${t.just} justificadas)</span></p>`).join('') || '<p class="muted">Sem partidas encerradas.</p>'}</section>
    <section class="panel">${panelHead('list', 'Registro de alterações')}${S.D.log.slice(0, 40).map(logTxt).join('') || '<p class="muted">Nada registrado.</p>'}</section>`
  };
  return `${head('Diretoria', r === 'diretor' ? 'Você é o Diretor. Tudo o que muda aqui fica registrado.' : 'Você é Co-Diretor. Tudo o que muda aqui fica registrado.')}
    <div class="seg tabs" role="tablist" aria-label="Seções da Diretoria">${TABS.map(([k, n]) => `<button role="tab" data-act="dtab" data-id="${k}" aria-pressed="${tab === k}" aria-selected="${tab === k}">${n}</button>`).join('')}</div>
    <div class="stack-lg" role="tabpanel">${T_[tab]}</div>`;
};

/* ---------- painel do perfil ---------- */
function sheet() {
  const me = myPlayer();
  const body = !me ? `<h2>Meu perfil</h2><p class="muted">Seu cadastro de jogador não foi encontrado.</p>` : S.ui.sheetEdit ? `<div class="prof-head">${avatar(me, 'lg')}<div><h2>Meus dados</h2><p class="muted small">Nome e posição principal ficam com a Diretoria.</p></div></div>
      <label class="field"><span>Apelido (aparece na cartinha)</span><input id="m_nick" maxlength="24" value="${esc(me.nickname || '')}"></label>
      <div class="two"><label class="field"><span>Número da camisa</span><input id="m_shirt" inputmode="numeric" maxlength="3" value="${esc(me.shirt ?? '')}"></label><label class="field"><span>Pé preferido</span><select id="m_foot">${['', 'Direito', 'Esquerdo', 'Ambos'].map(x => `<option ${x === (me.foot || '') ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>
      <label class="field"><span>Posição secundária</span>${posSel('m_pos2', me.pos2, true)}</label><label class="field"><span>Minha foto</span><input id="m_photo" type="file" accept="image/*"></label>
      <div class="two"><button class="btn" data-act="sheetedit">Cancelar</button><button class="btn primary" data-act="saveme">Salvar</button></div>`
    : (() => {
      const T = table(), t = T[me.id] || { pts: 0, hist: [], j: 0, v: 0, e: 0, d: 0, g: 0, a: 0, apr: 0, cr: 0, pres: 0, faltas: 0 }, rk = order(S.D, T, 'pts').map(x => x.id).indexOf(me.id);
      return `<div class="prof-head"><label class="ph-edit" title="Trocar foto">${avatar(me, 'lg')}<span class="cam">${ic('camera')}</span><input type="file" accept="image/*" data-change="quickphoto" class="sr" aria-label="Trocar foto de perfil"></label><div style="min-width:0"><h2>${esc(me.full_name)}</h2><p class="muted">${me.nickname ? '“' + esc(me.nickname) + '” · ' : ''}<span class="badge azul">${esc(me.position)}</span></p></div><div class="pts"><b class="num">${fmtN(t.pts)}</b><span>pts${rk >= 0 ? ' · ' + (rk + 1) + 'º' : ''}</span></div></div>
      ${statsGrid(me, t)}<section class="stack">${panelHead('chart', 'Evolução dos pontos')}${chartLine(t.hist)}</section><section class="stack">${panelHead('flag', 'Últimos jogos')}${recent(me.id)}</section>
      <section class="stack">${panelHead('person', 'Dados do perfil')}<dl class="dl">${[['Nome completo', me.full_name], ['Apelido', me.nickname], ['Posição', me.position], ['Posição secundária', me.pos2], ['Camisa', me.shirt], ['Pé preferido', me.foot], ['Cargo', ROLE[role()]]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v != null && v !== '' ? esc(v) : '<span class="muted">—</span>'}</dd></div>`).join('')}</dl><button class="btn" data-act="sheetedit">Editar meus dados</button></section>`;
    })();
  return `<div class="sheet-scrim" data-act="sheet"></div><aside class="sheet" role="dialog" aria-modal="true" aria-label="Meu perfil"><button class="icon-btn x" data-act="sheet" aria-label="Fechar">${ic('x')}</button><div class="inner">${body}</div></aside>`;
}

/* ---------- entrar / criar conta ---------- */
function authView(err = '') {
  const up = S.authMode === 'up';
  const mini = (cls, n, pos, name, d, x, y, z) => `<div class="mc ${cls}" style="--d:${d};--x:${x}%;--y:${y}%;--z:${z}"><div class="mc-in"><b>${n}</b><small>${pos}</small><i>${cls === 'free' ? ic('plus') : cls.includes('you') ? '<img src="mascote.svg" alt="">' : ic('person')}</i><u>${name}</u></div></div>`;
  return `<div class="auth">
    <section class="auth-hero" aria-hidden="true"><span class="ah-grid"></span>
      <div class="ah-pitch"><span class="ah-line"></span><span class="ah-circle"></span><span class="ah-box t"></span><span class="ah-box b"></span><span class="ah-ball"></span></div>
      <div class="ah-cards">${mini('vm', 88, 'GOL', 'Rafa', 0, 50, 17, .6)}${mini('vm', 84, 'ZAG', 'Thiago', 1, 24, 36, .9)}${mini('free', '', 'MEI', 'Livre', 2, 76, 36, .9)}${mini('az you', 91, 'ATA', 'Você?', 3, 50, 57, 1.4)}${mini('az', 86, 'MEI', 'Bruno', 4, 25, 79, 1.1)}${mini('az', 85, 'ZAG', 'Caio', 5, 75, 79, 1.1)}</div><span class="ah-scan"></span>
    </section>
    <form class="auth-box" data-form="auth" novalidate>
    <div class="auth-title"><div class="auth-mascot">${MASCOT}</div><h1>Talento <b>Futebol</b></h1><p>Acabou o “eu joguei bem”. Agora tem número para provar!</p>
      <ul class="ah-chips"><li>${ic('cal')}Escalação</li><li>${ic('check')}Presença</li><li>${ic('chart')}Ranking</li></ul></div>
    <div class="seg auth-seg" role="group" aria-label="Entrar ou criar conta"><span class="seg-pill" style="transform:translateX(${up ? '100%' : '0'})"></span><button type="button" data-act="authmode" data-id="in" aria-pressed="${!up}">Entrar</button><button type="button" data-act="authmode" data-id="up" aria-pressed="${up}">Criar conta</button></div>
    <section class="panel auth-panel">
      ${up ? `<label class="field"><span>Nome completo</span><input id="u_name" autocomplete="name" maxlength="60" required></label><label class="field"><span>Posição em que costuma jogar</span>${posSel('u_pos', 'Meio-campo')}</label>` : ''}
      <label class="field"><span>E-mail</span><input id="u_email" type="email" autocomplete="email" inputmode="email" required></label>
      <label class="field"><span>Senha${up ? ' (mínimo 6 caracteres)' : ''}</span><input id="u_pass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" minlength="6" required></label>
      ${err ? `<p class="err" role="alert">${esc(err)}</p>` : ''}
      <button class="btn primary big block shine" type="submit">${up ? 'Criar conta e entrar' : 'Entrar'}</button>
      ${up ? '<p class="muted small">O acesso é liberado na hora. Você entra como Jogador.</p>' : ''}
    </section>
    <div class="auth-foot"><button type="button" class="btn ghost" data-act="demo">${ic('play')}Ver demonstração</button>
    <button type="button" class="btn ghost" data-act="theme">${ic(isDark() ? 'sun' : 'moon')}${isDark() ? 'Modo claro' : 'Modo noturno'}</button></div></form></div>`;
}

/* ---------- animação de substituição: o jogador desliza do lugar antigo para o novo ---------- */
function flipFirst() {
  const r = {};
  document.querySelectorAll('.stadium [data-pid]').forEach(e => { r[e.dataset.pid] = e.getBoundingClientRect(); });
  return r;
}
function flipPlay(before) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.stadium [data-pid]').forEach(e => {
    const a = before[e.dataset.pid]; if (!a) return;
    const b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    e.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width || 1})`, zIndex: 9 }, { transform: 'none', zIndex: 9 }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
  });
}

/* ---------- render ---------- */
function render() {
  if (!S.api) return;
  document.body.classList.toggle('is-auth', !S.uid || !S.D);
  if (!S.uid) { root().innerHTML = authView(S.authErr); return; }
  if (!S.D) {
    root().innerHTML = S.loadErr ? `<div class="auth"><div class="auth-box"><div class="auth-title"><div class="auth-mascot">${MASCOT}</div><h1>Talento <b>Futebol</b></h1><p>${esc(S.loadErr)}</p></div><button class="btn primary" onclick="location.reload()">Recarregar</button><button class="btn ghost" data-act="signout">Sair da conta</button></div></div>` : `<div class="loader" role="status"><div class="loader-mascot">${MASCOT}</div><p>Aquecendo o time…</p></div>`;
    return;
  }
  const [v, ...rest] = S.route.split('-'), id = rest.join('-');
  const html = (V[v] || V.inicio)(id);
  const keep = document.activeElement && document.activeElement.id, y = scrollY;
  const before = flipFirst();
  root().innerHTML = frame(html);
  flipPlay(before);
  document.querySelectorAll('body > .pop, body > .pop-scrim').forEach(x => x.remove());
  root().querySelectorAll('.pop-scrim, .pop').forEach(x => document.body.appendChild(x));
  sumScore();
  if (S.prevRoute !== S.route) {
    const mn = document.getElementById('main');
    if (mn) mn.classList.add('enter');
    S.prevRoute = S.route;
  }
  if (keep && document.getElementById(keep)) document.getElementById(keep).focus({ preventScroll: true });
  scrollTo(0, y);
}

/* placar do formulário de resultado = soma dos gols de quem jogou em cada time */
function sumScore() {
  const f = $('#resform'); if (!f) return;
  for (const t of ['azul', 'vermelho']) {
    let n = 0;
    f.querySelectorAll(`.team-block.${t} .res-row, .team-block.banco .res-row`).forEach(r => {
      const pl = r.querySelector('[data-k="played"]'), g = r.querySelector('[data-k="goals"]'), pf = r.querySelector('[data-k="played_for"]');
      if (pf && pf.value !== t) return;
      if (pl && pl.checked && g) n += Math.max(0, Math.floor(+g.value || 0));
    });
    const out = $('#r_' + t); if (out && +out.value !== n) { out.value = n; out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump'); }
  }
}
document.addEventListener('input', e => { if (e.target.closest && e.target.closest('#resform .res-row')) sumScore(); });
document.addEventListener('change', e => { if (e.target.matches && e.target.matches('#resform [data-k="played_for"]')) sumScore(); });

/* ---------- ações ---------- */
const val = s => ($(s) || {}).value;
const int = s => Math.max(0, Math.round(+val(s) || 0));
async function run(fn, msg) {
  try { await fn(); await reload(); if (msg) toast(msg); } catch (e) { console.error(e); say(e); }
}
const A = {
  drawer() { S.ui.drawer = !S.ui.drawer; render(); },
  theme() { setTheme(isDark() ? 'light' : 'dark'); render(); },
  sheet() { S.ui.sheet = !S.ui.sheet; S.ui.sheetEdit = false; S.ui.drawer = false; render(); },
  sheetedit() { S.ui.sheetEdit = !S.ui.sheetEdit; render(); },
  rank(b) { S.ui.rank = b.dataset.id; render(); },
  ssort(b) { S.ui.statSort = b.dataset.id; render(); },
  jm(b) { S.ui.jm = b.dataset.id; S.ui.menu = null; render(); },
  gojm(b) { S.ui.jm = b.dataset.id; go('jogos'); },
  form(b) { S.ui.form = S.ui.form === b.dataset.id ? null : b.dataset.id; render(); },
  closeform() { S.ui.form = null; render(); },
  dtab(b) { S.ui.dtab = b.dataset.id; S.ui.form = null; render(); },
  async invite() {
    const u = inviteURL();
    try {
      await navigator.clipboard.writeText(u);
      toast('Link copiado. Cole no grupo do WhatsApp.');
    } catch { prompt('Copie o link:', u); }
  },
  newmatch() { if (S.route !== 'diretoria') go('diretoria'); S.ui.dtab = 'partidas'; S.ui.form = 'match-x'; render(); },
  menuclose() { S.ui.menu = S.ui.bmenu = null; render(); },
  votepick(b) { S.ui.vote = { m: b.dataset.id, p: b.dataset.p }; render(); },
  async vote(b) {
    const v = S.ui.vote; if (!v || v.m !== b.dataset.id) return toast('Escolha um jogador.');
    S.ui.vote = null;
    try { await S.api.vote(v.m, v.p); await reload(); toast(`Voto registrado em ${first(player(v.p).full_name)}.`); }
    catch (e) { console.error(e); await reload(); toast(e && e.code === '23505' ? 'Você já votou nesta partida.' : 'Não deu para votar: a votação pode ter encerrado.'); }
  },
  async closevote(b) { if (S.ui.form !== 'cv-' + b.dataset.id) { S.ui.form = 'cv-' + b.dataset.id; return toast('Toque de novo para encerrar a votação.'); } S.ui.form = null; await run(() => S.api.closeVote(b.dataset.id), 'Votação encerrada.'); },
  async reopenvote(b) { await run(() => S.api.reopenVote(b.dataset.id), 'Votação aberta por 24 horas.'); },
  cardmenu(b) {
    const k = { m: b.dataset.id, sp: b.dataset.sp };
    S.ui.menu = S.ui.menu && S.ui.menu.m === k.m && S.ui.menu.sp === k.sp ? null : k;
    S.ui.bmenu = null;
    render();
  },
  benchmenu(b) {
    const k = { m: b.dataset.id, p: b.dataset.p };
    S.ui.bmenu = S.ui.bmenu && S.ui.bmenu.m === k.m && S.ui.bmenu.p === k.p ? null : k;
    S.ui.menu = null;
    render();
  },
  authmode(b) { S.authMode = b.dataset.id; S.authErr = ''; render(); },
  async pick(b) {
    const me = myPlayer();
    if (!me) return toast('Seu cadastro de jogador não foi encontrado.');
    if (!canPlay()) return toast('Seu acesso está suspenso.');
    const mine = slotsOf(S.D, b.dataset.id).find(s => s.player_id === me.id);
    await run(() => S.api.pick(S.D, b.dataset.id, b.dataset.team, +b.dataset.slot, me.id), mine && mine.confirmed ? `Você mudou para ${TEAM[b.dataset.team]} · ${slotNm(b.dataset.id, +b.dataset.slot)}.` : `Vaga ${TEAM[b.dataset.team]} · ${slotNm(b.dataset.id, +b.dataset.slot)} com seu nome. Agora confirme.`);
  },
  async confirm(b) {
    const me = myPlayer();
    await run(() => S.api.confirm(b.dataset.id, me.id, b.dataset.v === '1'), b.dataset.v === '1' ? 'Presença confirmada.' : 'Presença desmarcada.');
  },
  async release(b) { await run(() => S.api.release(b.dataset.id, myPlayer().id), 'Vaga liberada.'); },
  async takespot(b) {
    const { team, slot } = spParse(S.ui.menu.sp);
    S.ui.menu = null;
    await run(() => S.api.place(b.dataset.id, team, slot, myPlayer().id, false), 'Você está na vaga. Agora confirme.');
  },
  async sub(b) {
    const mid = b.dataset.id, pid = b.dataset.p, t = b.dataset.t, sl = +b.dataset.s, out = grid(S.D, mid)[t][sl];
    S.ui.menu = S.ui.bmenu = null;
    await run(() => S.api.place(mid, t, sl, pid), `${first(player(pid).full_name)} entrou: ${TEAM[t]} · ${slotNm(mid, sl)}.${out && out.player_id !== pid ? ` ${first(player(out.player_id).full_name)} foi para o banco do ${TEAM[t]}.` : ''}`);
  },
  async tobench(b) {
    S.ui.menu = S.ui.bmenu = null;
    await run(() => S.api.place(b.dataset.id, 'banco', 0, b.dataset.p, null, b.dataset.side || null), `${first(player(b.dataset.p).full_name)} foi para o banco${b.dataset.side ? ' do ' + TEAM[b.dataset.side] : ''}.`);
  },
  async draw(b) {
    const mid = b.dataset.id, m = S.D.matches.find(x => x.id === mid), T = compute(S.D, () => true);
    const conf = slotsOf(S.D, mid).filter(s => s.confirmed).sort((x, y) => String(x.confirmed_at || '9').localeCompare(String(y.confirmed_at || '9')));
    if (conf.length < 2) return toast('Precisa de pelo menos 2 confirmados.');
    const ps = conf.map((s, i) => { const p = player(s.player_id); return { id: p.id, pos: p.position, r: strength(T, p.id, p.position), order: i }; });
    const d = drawTeams(ps, md(mid));
    S.ui.menu = S.ui.bmenu = null; S.ui.lastDraw = mid;
    await run(() => S.api.applyLineup(mid, d.lineup), `Times sorteados: Vermelho ${fmtN(d.total.vermelho)} × ${fmtN(d.total.azul)} Azul.`);
  },
  async benchjoin(b) {
    if (!myPlayer()) return toast('Seu cadastro de jogador não foi encontrado.');
    await run(() => S.api.joinBench(b.dataset.id), 'Presença confirmada. Você está no banco de reservas.');
  },
  async admconfirm(b) {
    await run(() => S.api.confirm(b.dataset.id, b.dataset.p, b.dataset.v === '1'), b.dataset.v === '1' ? 'Presença confirmada.' : 'Presença desmarcada.');
  },
  async admplace(b) {
    const pid = val('#adm_p');
    if (!pid) return toast('Escolha o jogador.');
    const { team, slot } = spParse(S.ui.menu.sp), c = b.dataset.c === '1', nm = first(player(pid).full_name);
    S.ui.menu = null;
    await run(() => S.api.place(b.dataset.id, team, slot, pid, c), `${nm} em ${TEAM[team]} · ${slotNm(b.dataset.id, slot)}${c ? ', com presença confirmada.' : '. Falta confirmar.'}`);
  },
  async admrelease(b) {
    S.ui.menu = null;
    await run(() => S.api.release(b.dataset.id, b.dataset.p), 'Vaga liberada.');
  },
  openresult(b) { S.ui.form = 'result-' + b.dataset.id; render(); },
  async saveresult(b) {
    const mid = b.dataset.id, attendance = [], stats = [];
    document.querySelectorAll('[data-row]').forEach(r => {
      const q = k => r.querySelector(`[data-k="${k}"]`), pid = r.dataset.row, pl = q('played').checked;
      attendance.push({ player_id: pid, attended: pl, reason: !pl && q('reason') ? q('reason').value.trim() : null, ...(q('played_for') ? { played_for: q('played_for').value || null } : {}) });
      if (pl) stats.push({ player_id: pid, goals: Math.max(0, +q('goals').value || 0), assists: Math.max(0, +q('assists').value || 0), penalties_saved: q('penalties_saved') ? Math.max(0, +q('penalties_saved').value || 0) : 0, conceded: q('conceded') ? Math.max(0, +q('conceded').value || 0) : 0 });
    });
    const azul = int('#r_azul'), vermelho = int('#r_vermelho'), mvp = val('#r_mvp');
    const g = grid(S.D, mid);
    for (const t of ['azul', 'vermelho']) {
      const sum = g[t].filter(Boolean).reduce((s, x) => s + (stats.find(y => y.player_id === x.player_id)?.goals || 0), 0);
      if (sum > (t === 'azul' ? azul : vermelho)) return toast(`Há mais gols de jogadores do que no placar do ${TEAM[t]}.`);
    }
    S.ui.form = null;
    await run(() => S.api.saveResult(mid, { azul, vermelho, mvp, attendance, stats }), 'Partida salva.');
  },
  async delmatch(b) {
    if (S.ui.form !== 'del-' + b.dataset.id) {
      S.ui.form = 'del-' + b.dataset.id;
      toast('Toque de novo em Excluir para confirmar.');
      return;
    }
    S.ui.form = null;
    await run(() => S.api.deleteMatch(b.dataset.id), 'Partida excluída.');
    go('jogos');
  },
  async savematch() {
    const date = val('#f_date'), time = val('#f_time') || '20:00';
    if (!date) return toast('Escolha a data.');
    if (S.D.matches.some(m => m.date === date)) return toast('Já existe partida nesta data.');
    S.ui.form = null;
    await run(() => S.api.createMatch(date, time, val('#f_mode') || 'fut7'), 'Partida marcada.');
  },
  async saveplayer(b) {
    const name = (val('#f_name') || '').trim().replace(/\s+/g, ' ');
    if (name.length < 2) return toast('Digite o nome.');
    const f = $('#f_photo') && $('#f_photo').files[0];
    const data = { full_name: name, position: val('#f_pos') };
    try { if (f) data.photo = await photoFromFile(f); } catch {
      return toast('Não consegui ler essa foto. Tente outra.');
    }
    S.ui.form = null;
    await run(() => b.dataset.id === 'new' ? S.api.addPlayer(data) : S.api.updatePlayer(b.dataset.id, data), 'Jogador salvo.');
  },
  async toggleplayer(b) {
    const p = player(b.dataset.id);
    S.ui.form = null;
    await run(() => S.api.updatePlayer(p.id, { active: !p.active }), p.active ? 'Jogador removido do elenco.' : 'Jogador reativado.');
  },
  async savepun(b) {
    const reason = (val('#f_reason') || '').trim();
    if (reason.length < 2) return toast('Escreva o motivo.');
    S.ui.form = null;
    await run(() => S.api.addPun({ player_id: b.dataset.id, date: val('#f_date') || today(), points: int('#f_pts'), reason }), 'Punição aplicada.');
  },
  async voidpun(b) {
    const reason = 'Anulada pela Diretoria';
    await run(() => S.api.voidPun(b.dataset.id, reason), 'Punição anulada.');
  },
  async savehall(b) {
    const picks = {};
    HALL.forEach(([k]) => { const v = val('#h_' + k); if (v) picks[k] = v; });
    S.ui.form = null;
    await run(() => S.api.saveHall(b.dataset.id, picks), 'Destaques salvos.');
  },
  async saverules() {
    const r = {};
    Object.keys(DEF_RULES).forEach(k => r[k] = Math.max(0, Math.round(2 * (+String(val('#r_' + k)).replace(',', '.') || 0)) / 2));
    await run(() => S.api.saveRules(+season(), r), 'Pontuação salva.');
  },
  async delstat(b) { await run(() => S.api.deleteStat(b.dataset.id), 'Lançamento removido.'); },
  async saveaux() {
    const e = { match_id: val('#a_m'), player_id: val('#a_p'), source: 'auxiliar', goals: int('#a_g'), assists: int('#a_a'), penalties_saved: int('#a_d'), conceded: 0 };
    if (!e.goals && !e.assists && !e.penalties_saved) return toast('Informe pelo menos um número.');
    S.ui.form = null;
    await run(() => S.api.addStat(e), 'Estatística registrada.');
  },
  async suspend(b) {
    const r = S.D.roles.find(x => x.user_id === b.dataset.id);
    await run(() => S.api.setRole(r.user_id, r.role, r.status === 'suspenso' ? 'ativo' : 'suspenso'), r.status === 'suspenso' ? 'Acesso reativado.' : 'Acesso suspenso.');
  },
  async saveme() {
    const me = myPlayer(), f = $('#m_photo') && $('#m_photo').files[0], shirt = (val('#m_shirt') || '').replace(/\D/g, '').slice(0, 3);
    const data = { nickname: (val('#m_nick') || '').trim() || null, shirt: shirt === '' ? null : +shirt, foot: val('#m_foot') || null, pos2: val('#m_pos2') || null };
    try { if (f) data.photo = await photoFromFile(f); } catch { return toast('Não consegui ler essa foto.'); }
    S.ui.sheetEdit = false;
    await run(() => S.api.updatePlayer(me.id, data), 'Dados salvos.');
  },
  async signout() { await S.api.signOut(); S.uid = null; S.D = null; render(); },
  async demo() {
    S.api = demoApi();
    S.uid = 'demo-me';
    S.ui.season = '2027';
    S.D = await S.api.load();
    go('jogos');
    toast('Demonstração: nada é salvo.');
  },
  exitdemo() { location.hash = ''; location.reload(); },
};
document.addEventListener('pointermove', e => {
  const h = e.target.closest && e.target.closest('.auth-hero');
  if (!h || e.pointerType !== 'mouse') return;
  const r = h.getBoundingClientRect();
  h.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
  h.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
});
document.addEventListener('click', async e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); return go(g.dataset.go); }
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled || A.busy) return;
  if (b.tagName === 'A') e.preventDefault();
  A.busy = true;
  b.setAttribute('aria-busy', 'true');
  try { await A[b.dataset.act](b); } finally { A.busy = false; b.removeAttribute('aria-busy'); }
});
document.addEventListener('change', async e => {
  const k = e.target.dataset.change;
  if (!k) return;
  if (k === 'modality') {
    const mid = e.target.dataset.id, mode = e.target.value;
    await run(() => S.api.setModality(mid, mode), `Modalidade: ${MODES[mode].label}. Quem não coube em campo foi para o banco.`);
    return;
  }
  if (k === 'quickphoto') {
    const f = e.target.files[0], me = myPlayer();
    if (!f || !me) return;
    try {
      const photo = await photoFromFile(f);
      await run(() => S.api.updatePlayer(me.id, { photo }), 'Foto atualizada.');
    } catch { toast('Não consegui ler essa foto. Tente outra.'); }
    return;
  }
  if (k === 'season') { S.ui.season = e.target.value; render(); }
  if (k === 'auxmatch') {
    const ps = slotsOf(S.D, e.target.value).filter(played);
    $('#a_p').innerHTML = ps.map(s => `<option value="${esc(s.player_id)}">${esc(player(s.player_id).full_name)} (${TEAM[s.team]})</option>`).join('');
  }
  if (k === 'setrole') {
    const r = S.D.roles.find(x => x.user_id === e.target.dataset.id);
    await run(() => S.api.setRole(r.user_id, e.target.value, r.status), 'Cargo atualizado.');
  }
});
document.addEventListener('submit', async e => {
  if (e.target.dataset.form !== 'auth') return;
  e.preventDefault();
  const email = (val('#u_email') || '').trim(), password = val('#u_pass') || '', btn = e.target.querySelector('[type=submit]');
  if (!email || password.length < 6) {
    S.authErr = 'Preencha o e-mail e uma senha de pelo menos 6 caracteres.';
    return render();
  }
  btn.disabled = true;
  btn.textContent = 'Aguarde…';
  try {
    if (S.authMode === 'up') {
      const full_name = (val('#u_name') || '').trim();
      if (full_name.length < 2) throw new Error('Digite seu nome.');
      await S.api.signUp({ email, password, full_name, position: val('#u_pos') });
    } else await S.api.signIn(email, password);
    S.authErr = '';
    S.uid = await S.api.session();
    S.D = null;
    render();
    await reload();
    if (S.authMode === 'up') toast('Bem-vindo! Cadastro concluído.');
  } catch (err) { S.authErr = err.message || 'Não foi possível entrar.'; render(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (S.ui.sheet || S.ui.drawer || S.ui.menu || S.ui.bmenu)) {
    S.ui.sheet = S.ui.drawer = false;
    S.ui.menu = S.ui.bmenu = null;
    render();
  }
});

/* ---------- início ---------- */
(async function start() {
  S.route = location.hash.slice(1) || 'inicio';
  if (new URLSearchParams(location.search).has('demo')) { await A.demo(); return; }
  try { S.api = await liveApi(); } catch (e) {
    console.error(e);
    root().innerHTML = `<div class="auth"><div class="auth-box"><div class="auth-title"><div class="auth-mascot">${MASCOT}</div><h1>Talento <b>Futebol</b></h1><p>Não foi possível conectar. Confira a internet e recarregue a página.</p></div><button class="btn ghost" data-act="demo">${ic('play')}Ver demonstração</button></div></div>`;
    S.api = { demo: false };
    return;
  }
  S.uid = await S.api.session();
  S.api.onAuth(uid => { if (uid !== S.uid) { S.uid = uid; S.D = null; uid ? reload() : render(); } });
  S.api.subscribe(() => S.uid && reload());
  render();
  if (S.uid) await reload();
})();
