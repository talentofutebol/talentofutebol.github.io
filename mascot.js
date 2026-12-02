// Mascote do Talento Futebol: jogador gordinho e simpático (desenho original).
// Aparece no início, na entrada e no carregamento. As classes mk-* são animadas no app.css.
export const MASCOT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" class="mascot" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="mk-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfb0"/><stop offset="1" stop-color="#e7ad8a"/></linearGradient>
    <linearGradient id="mk-shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset=".55" stop-color="#ffc61a"/><stop offset="1" stop-color="#e0a400"/></linearGradient>
    <linearGradient id="mk-beard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b211b"/><stop offset="1" stop-color="#15100c"/></linearGradient>
  </defs>
  <ellipse class="mk-shadow" cx="80" cy="192" rx="46" ry="6" fill="#000" opacity=".22"/>
  <g class="mk-body">
    <!-- pernas -->
    <path d="M58 150h16v28H58z" fill="url(#mk-skin)"/>
    <path d="M86 150h16v28H86z" fill="url(#mk-skin)"/>
    <path d="M57 160h18v18H57zM85 160h18v18H85z" fill="#ffc61a"/>
    <path d="M57 165h18M85 165h18" stroke="#111" stroke-width="3"/>
    <path d="M52 178h24a4 4 0 0 1 4 4v4H48v-3a5 5 0 0 1 4-5z" fill="#111"/>
    <path d="M84 178h24a5 5 0 0 1 4 5v3H80v-4a4 4 0 0 1 4-4z" fill="#111"/>
    <path d="M52 186h4M60 186h4M68 186h4M88 186h4M96 186h4M104 186h4" stroke="#ffc61a" stroke-width="2"/>
    <!-- calção -->
    <path d="M44 128h72l-4 30H86l-6-8-6 8H48z" fill="#141414"/>
    <path d="M112 132l-3 24" stroke="#ffc61a" stroke-width="3"/>
    <path d="M48 132l3 24" stroke="#ffc61a" stroke-width="3"/>
    <!-- braço esquerdo na cintura -->
    <path d="M38 98c-10 6-12 20-6 30l9-2c-3-8-1-15 5-19z" fill="url(#mk-shirt)"/>
    <circle cx="37" cy="128" r="7" fill="url(#mk-skin)"/>
    <!-- barriga / camisa -->
    <path d="M80 78c-30 0-46 18-46 44 0 14 8 22 22 24h48c14-2 22-10 22-24 0-26-16-44-46-44z" fill="url(#mk-shirt)"/>
    <path d="M38 104c4-6 9-10 15-13M122 104c-4-6-9-10-15-13" stroke="#111" stroke-width="4" stroke-linecap="round"/>
    <path d="M68 80l12 12 12-12" fill="none" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
    <path d="M70 80l10 9 10-9z" fill="#e7ad8a"/>
    <text x="80" y="128" text-anchor="middle" font-family="'Barlow Condensed',Impact,Arial Black,sans-serif" font-weight="800" font-style="italic" font-size="30" fill="#111">10</text>
    <path d="M60 140c12 5 28 5 40 0" stroke="#e0a400" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- braço direito acenando -->
    <g class="mk-arm">
      <path d="M118 96c8-4 14-14 16-26l-9-3c-2 9-6 15-12 18z" fill="url(#mk-shirt)"/>
      <path d="M121 92c6-4 10-11 11-19" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" opacity=".0"/>
      <circle cx="131" cy="64" r="7.5" fill="url(#mk-skin)"/>
      <path d="M127 58v-6M131 57v-7M135 58v-6" stroke="#e7ad8a" stroke-width="3.2" stroke-linecap="round"/>
    </g>
    <!-- cabeça -->
    <g class="mk-head">
      <ellipse cx="51" cy="50" rx="6" ry="9" fill="url(#mk-skin)"/>
      <ellipse cx="109" cy="50" rx="6" ry="9" fill="url(#mk-skin)"/>
      <path d="M52 44c0-20 12-32 28-32s28 12 28 32v8c0 20-12 32-28 32S52 72 52 52z" fill="url(#mk-skin)"/>
      <path d="M51 46c-2-22 10-36 29-36s31 14 29 36c-1-7-4-12-8-15-6-4-14-3-21-4-7 1-15 0-21 4-4 3-7 8-8 15z" fill="#1c1612"/>
      <path d="M62 22c7-5 16-6 25-4" stroke="#3b2f27" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M52 54c0 22 12 34 28 34s28-12 28-34c-3 6-7 10-12 11-4-4-9-5-16-5s-12 1-16 5c-5-1-9-5-12-11z" fill="url(#mk-beard)"/>
      <path d="M68 64c4-4 8-4 12-2 4-2 8-2 12 2-4 2-8 2-12 1-4 1-8 1-12-1z" fill="#1a1410"/>
      <path d="M69 67c3 8 19 8 22 0-7 2-15 2-22 0z" fill="#fff" stroke="#6a2d25" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M80 46c-1 5-3 8-4 10 2 1.5 6 1.5 8 0" fill="none" stroke="#c98463" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="62" cy="58" rx="5" ry="3" fill="#ef8f7a" opacity=".4"/>
      <ellipse cx="98" cy="58" rx="5" ry="3" fill="#ef8f7a" opacity=".4"/>
      <g class="mk-eyes">
        <ellipse cx="69" cy="47" rx="4.6" ry="4" fill="#fff"/><ellipse cx="91" cy="47" rx="4.6" ry="4" fill="#fff"/>
        <circle cx="69.6" cy="47.4" r="2.8" fill="#3a2418"/><circle cx="90.4" cy="47.4" r="2.8" fill="#3a2418"/>
        <circle cx="70.6" cy="46.3" r=".9" fill="#fff"/><circle cx="91.4" cy="46.3" r=".9" fill="#fff"/>
      </g>
      <path d="M61 39c4-3 9-3 13-1M86 38c4-2 9-2 13 1" stroke="#1c1612" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <rect x="61" y="41" width="17" height="12.5" rx="4" fill="#dff0ff" fill-opacity=".14" stroke="#9aa1a9" stroke-width="1.6"/>
      <rect x="82" y="41" width="17" height="12.5" rx="4" fill="#dff0ff" fill-opacity=".14" stroke="#9aa1a9" stroke-width="1.6"/>
      <path d="M78 46c1.3-1 2.7-1 4 0M61 45l-8-2M99 45l8-2" stroke="#9aa1a9" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g>
  </g>
  <!-- bola -->
  <g class="mk-ball">
    <circle cx="128" cy="180" r="12" fill="#fff" stroke="#111" stroke-width="2"/>
    <path d="M128 173.5l5.4 3.9-2 6.3h-6.8l-2-6.3z" fill="#111"/>
    <path d="M128 168v5.5M140 178l-6.6-.6M135 190l-3.6-6.3M121 190l3.6-6.3M116 178l6.6-.6" stroke="#111" stroke-width="1.5"/>
  </g>
</svg>`;
