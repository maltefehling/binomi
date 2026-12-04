/* Gleichungs-Parcours – Zeichnungen (SVG, selbst gezeichnet, keine Fotos):
   Sportplatz am Schloss, neue Sporthalle, alte Sporthalle, Steckenpferd mit Reiterin, Hindernis und der Bär. viewBox 1000 × 420, Boden bei y = 380. */
"use strict";
const GY = 380;   // Boden, auf dem geritten wird

function fensterReihe(x0, y, n, dx, w, h, farbe = '#3d4c59', laden = false) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * dx;
    if (laden) s += `<rect x="${x - 5}" y="${y}" width="4" height="${h}" fill="#8f979e"/><rect x="${x + w + 1}" y="${y}" width="4" height="${h}" fill="#8f979e"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${farbe}"/><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="#eef" stroke-width="1"/><line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="#eef" stroke-width="1"/>`;
  }
  return s;
}
function baum(x, y, r, farbe = '#4f7a35') {
  return `<rect x="${x - 4}" y="${y}" width="8" height="${r * 1.2}" fill="#5b4632"/><circle cx="${x}" cy="${y - r * .2}" r="${r}" fill="${farbe}"/><circle cx="${x - r * .6}" cy="${y + r * .2}" r="${r * .7}" fill="${farbe}"/><circle cx="${x + r * .6}" cy="${y + r * .15}" r="${r * .75}" fill="${farbe}"/>`;
}

/* ---------- Sportplatz am Schloss (abends = Großer Preis) ---------- */
function szeneSportplatz(abend = false) {
  const himmel = abend ? '<stop offset="0" stop-color="#3b3b78"/><stop offset=".55" stop-color="#c76b6b"/><stop offset="1" stop-color="#f3b27a"/>'
    : '<stop offset="0" stop-color="#dfe5ea"/><stop offset="1" stop-color="#f5f6f7"/>';
  const licht = abend ? 0.82 : 1;
  let s = `<defs><linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1">${himmel}</linearGradient></defs>
  <rect width="1000" height="420" fill="url(#himmel)"/>
  <g opacity="${licht}">
  <!-- Glockenturm -->
  <rect x="58" y="70" width="46" height="230" fill="#e9e9e4" stroke="#c9c9c2"/>
  <g fill="#9aa3aa">${[0, 1, 2, 3].map(i => `<rect x="66" y="${84 + i * 16}" width="30" height="10"/>`).join('')}</g>
  <rect x="78" y="80" width="6" height="66" fill="#e9e9e4"/>
  ${baum(170, 150, 70, '#6f8f3a')}
  <!-- flacher heller Bau links -->
  <rect x="0" y="250" width="185" height="95" fill="#f1f1ee" stroke="#d0d0cb"/><rect x="0" y="250" width="185" height="16" fill="#e2e2dd"/>
  ${fensterReihe(12, 280, 2, 70, 55, 50, '#4b3f37')}
  <!-- Bau aus gelbem Klinker mit Treppe -->
  <rect x="190" y="180" width="300" height="85" fill="#e4d6a6"/><rect x="190" y="180" width="300" height="6" fill="#d3c28c"/>
  ${fensterReihe(215, 205, 6, 38, 30, 22, '#6c6a63')}
  <rect x="190" y="265" width="270" height="50" fill="#bfc4c8"/>${fensterReihe(205, 272, 5, 50, 40, 30, '#5f6d78')}
  <rect x="330" y="265" width="160" height="95" fill="#e4d6a6"/>
  <polygon points="150,345 330,265 345,265 345,360 150,360" fill="#79a64a"/>
  <g stroke="#b9b9b2" stroke-width="5">${[0, 1, 2, 3].map(i => `<line x1="${200 + i * 30}" y1="${330 - i * 12}" x2="${300 + i * 20}" y2="${330 - i * 12}"/>`).join('')}</g>
  <!-- Steg, Nebengebäude -->
  <rect x="490" y="268" width="140" height="10" fill="#8d959b"/>
  <polygon points="505,210 560,170 620,210 620,268 505,268" fill="#bdb6a6"/><polygon points="500,212 560,168 625,212" fill="#5c5650"/>
  ${baum(470, 210, 40, '#3f6b33')}
  <!-- Schloss -->
  <polygon points="615,180 715,95 815,180" fill="#6b6258"/>
  <rect x="625" y="175" width="180" height="160" fill="#f4f4f1" stroke="#d6d6cf"/>
  <polygon points="630,180 715,103 800,180" fill="#f4f4f1"/>
  <g fill="#6f7a80">${[0, 1].map(r => [0, 1, 2].map(c => `<rect x="${688 + c * 22}" y="${128 + r * 22}" width="12" height="14"/>`).join('')).join('')}
  ${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => `<rect x="${645 + c * 42}" y="${190 + r * 30}" width="20" height="20"/><rect x="${640 + c * 42}" y="${190 + r * 30}" width="4" height="20" fill="#7f8a90"/><rect x="${666 + c * 42}" y="${190 + r * 30}" width="4" height="20" fill="#7f8a90"/>`).join('')).join('')}</g>
  <!-- Mauer -->
  <rect x="440" y="290" width="540" height="58" fill="#cfccc2" stroke="#b8b5ab"/>
  ${baum(880, 220, 62, '#4e7d36')}${baum(960, 250, 50, '#5b8a3c')}${baum(820, 260, 40, '#3f6b33')}
  <!-- Fußballtor -->
  <g stroke="#fff" stroke-width="3" fill="none"><rect x="540" y="310" width="110" height="42"/></g>
  <g stroke="#ffffff" stroke-width="1" opacity=".7">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="${540 + i * 11}" y1="310" x2="${540 + i * 11}" y2="352"/>`).join('')}${[1, 2, 3].map(i => `<line x1="540" y1="${310 + i * 10.5}" x2="650" y2="${310 + i * 10.5}"/>`).join('')}</g>
  <!-- Rasen -->
  <rect x="0" y="345" width="1000" height="25" fill="#5fae3a"/>
  </g>
  <rect x="0" y="345" width="1000" height="25" fill="#000" opacity="${abend ? .12 : 0}"/>`;
  return s;
}
const bodenSportplatz = abend => `<rect x="0" y="368" width="1000" height="52" fill="${abend ? '#a8492f' : '#c4553a'}"/><rect x="0" y="366" width="1000" height="4" fill="#d9d9d9"/>
  <g class="laufband"><line x1="-200" y1="392" x2="1200" y2="392" stroke="#fff" stroke-width="2"/><line x1="-200" y1="412" x2="1200" y2="412" stroke="#fff" stroke-width="2"/>
  ${Array.from({ length: 14 }, (_, i) => `<rect x="${-200 + i * 100}" y="380" width="3" height="10" fill="#fff" opacity=".6"/>`).join('')}</g>`;

/* ---------- Neue Sporthalle: Holzwände, helle Decke, Fensterband links ---------- */
function szeneNeueHalle() {
  return `<rect width="1000" height="420" fill="#f6f1e6"/>
  <g stroke="#ece4d2" stroke-width="10">${[0, 1, 2, 3, 4, 5].map(i => `<line x1="0" y1="${20 + i * 22}" x2="1000" y2="${20 + i * 22}"/>`).join('')}</g>
  <rect x="0" y="150" width="1000" height="100" fill="#f1ead9"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${20 + i * 52}" y="160" width="38" height="80" fill="#9fb6c2"/><rect x="${18 + i * 52}" y="158" width="42" height="84" fill="none" stroke="#d6b27a" stroke-width="4"/>`).join('')}
  <rect x="780" y="165" width="80" height="70" fill="#a9c0c9"/><rect x="778" y="163" width="84" height="74" fill="none" stroke="#d6b27a" stroke-width="4"/>
  <rect x="0" y="245" width="1000" height="110" fill="#e2bf86"/>
  <g stroke="#cfa767" stroke-width="2">${[0, 1, 2, 3, 4].map(i => `<line x1="0" y1="${265 + i * 20}" x2="1000" y2="${265 + i * 20}"/>`).join('')}</g>
  <g stroke="#d8b479" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 90 + 40}" y1="245" x2="${i * 90 + 40}" y2="355"/>`).join('')}</g>
  <!-- Korb an der Stirnwand -->
  <rect x="580" y="170" width="90" height="64" fill="#fff" stroke="#b9b9b9" stroke-width="3"/><rect x="608" y="196" width="34" height="26" fill="none" stroke="#c0392b" stroke-width="3"/>
  <ellipse cx="625" cy="240" rx="18" ry="4" fill="none" stroke="#e8742a" stroke-width="3"/>
  <!-- Sprossenwand -->
  <g stroke="#c49a5c" stroke-width="4"><line x1="900" y1="250" x2="900" y2="355"/><line x1="950" y1="250" x2="950" y2="355"/></g>
  <g stroke="#c49a5c" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<line x1="900" y1="${262 + i * 17}" x2="950" y2="${262 + i * 17}"/>`).join('')}</g>
  <!-- Ringe an der Decke -->
  <g stroke="#a7a7a7" stroke-width="3"><line x1="120" y1="0" x2="120" y2="40"/><line x1="200" y1="0" x2="200" y2="40"/></g>
  <rect x="104" y="40" width="30" height="10" fill="#f2b61e"/><rect x="184" y="40" width="30" height="10" fill="#f2b61e"/>
  <rect x="0" y="352" width="1000" height="16" fill="#ead2a3"/>`;
}
const bodenNeueHalle = () => `<rect x="0" y="366" width="1000" height="54" fill="#efd7a6"/>
  <g class="laufband"><g stroke="#e4c993" stroke-width="1">${Array.from({ length: 30 }, (_, i) => `<line x1="${-200 + i * 50}" y1="366" x2="${-200 + i * 50}" y2="420"/>`).join('')}</g>
  <line x1="-200" y1="400" x2="1200" y2="400" stroke="#2e8b57" stroke-width="3"/><line x1="-200" y1="412" x2="1200" y2="412" stroke="#c0392b" stroke-width="2"/>
  <path d="M100 420 Q 300 372 500 420" fill="none" stroke="#333" stroke-width="2"/><path d="M700 420 Q 900 372 1100 420" fill="none" stroke="#333" stroke-width="2"/></g>`;

/* ---------- Alte Sporthalle: blauer Boden, Klinkerwand, Holzempore ---------- */
function szeneAlteHalle() {
  let klinker = '';
  for (let r = 0; r < 12; r++) for (let c = 0; c < 9; c++) klinker += `<rect x="${640 + c * 42 + (r % 2) * 21}" y="${120 + r * 15}" width="40" height="13" fill="#eadcae"/>`;
  return `<rect width="1000" height="420" fill="#d9c79a"/>
  <rect x="0" y="0" width="1000" height="70" fill="#b8844d"/>
  <g stroke="#a07042" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 6}" x2="1000" y2="${i * 6}"/>`).join('')}</g>
  <g fill="#fffbe8">${[0, 1, 2].map(i => `<rect x="${60 + i * 320}" y="54" width="230" height="6" rx="3"/>`).join('')}</g>
  <!-- Empore mit dunklen Fenstern -->
  <rect x="0" y="70" width="640" height="90" fill="#2f3a44"/>
  <g stroke="#b5793e" stroke-width="10">${[0, 1, 2, 3, 4].map(i => `<line x1="${i * 160}" y1="70" x2="${i * 160}" y2="160"/>`).join('')}</g>
  <g stroke="#55626d" stroke-width="2">${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${82 + i * 10}" x2="640" y2="${82 + i * 10}"/>`).join('')}</g>
  <rect x="0" y="160" width="640" height="70" fill="#c27f42"/>
  <g stroke="#a96a33" stroke-width="2">${[0, 1, 2, 3, 4, 5].map(i => `<line x1="0" y1="${170 + i * 11}" x2="640" y2="${170 + i * 11}"/>`).join('')}</g>
  <rect x="0" y="230" width="640" height="125" fill="#3e4a55"/>
  <g stroke="#b5793e" stroke-width="6">${[0, 1, 2, 3, 4].map(i => `<line x1="${i * 160}" y1="230" x2="${i * 160}" y2="355"/>`).join('')}</g>
  <!-- Klinkerwand rechts -->
  <rect x="640" y="70" width="360" height="285" fill="#d8c894"/>${klinker}
  <rect x="640" y="270" width="360" height="85" fill="#b3633a"/><g stroke="#9c5430" stroke-width="2">${[0, 1, 2, 3].map(i => `<line x1="640" y1="${285 + i * 18}" x2="1000" y2="${285 + i * 18}"/>`).join('')}</g>
  <!-- blaue Matten und Sprossenwand -->
  <rect x="660" y="232" width="70" height="120" fill="#1f4fb5" rx="4"/><rect x="930" y="248" width="50" height="104" fill="#1f4fb5" rx="4"/>
  <g stroke="#c08a4d" stroke-width="4"><line x1="760" y1="150" x2="760" y2="355"/><line x1="810" y1="150" x2="810" y2="355"/></g>
  <g stroke="#c08a4d" stroke-width="3">${Array.from({ length: 11 }, (_, i) => `<line x1="760" y1="${160 + i * 18}" x2="810" y2="${160 + i * 18}"/>`).join('')}</g>
  <!-- Basketballbretter -->
  <rect x="290" y="168" width="80" height="58" fill="#fff" stroke="#333" stroke-width="2"/><rect x="315" y="190" width="30" height="22" fill="none" stroke="#333" stroke-width="2"/><ellipse cx="330" cy="232" rx="15" ry="4" fill="none" stroke="#e8742a" stroke-width="3"/>
  <rect x="845" y="120" width="80" height="56" fill="#fff" stroke="#333" stroke-width="2"/><rect x="870" y="140" width="30" height="22" fill="none" stroke="#333" stroke-width="2"/><ellipse cx="885" cy="182" rx="15" ry="4" fill="none" stroke="#e8742a" stroke-width="3"/>
  <rect x="0" y="352" width="1000" height="16" fill="#b6cbe0"/>`;
}
const bodenAlteHalle = () => `<rect x="0" y="366" width="1000" height="54" fill="#a9c2dc"/>
  <g class="laufband"><line x1="-200" y1="384" x2="1200" y2="384" stroke="#2e9e45" stroke-width="3"/><line x1="-200" y1="400" x2="1200" y2="400" stroke="#2c6fd1" stroke-width="3"/>
  ${Array.from({ length: 28 }, (_, i) => `<rect x="${-200 + i * 50}" y="410" width="22" height="3" fill="#d0342c"/>`).join('')}
  <path d="M200 420 Q 400 366 600 420" fill="none" stroke="#222" stroke-width="2"/></g>`;

const ORTE = {
  sportplatz: { name: 'Sportplatz am Schloss', bg: () => szeneSportplatz(false), boden: () => bodenSportplatz(false) },
  abend: { name: 'Sportplatz am Schloss, abends', bg: () => szeneSportplatz(true), boden: () => bodenSportplatz(true) },
  neuehalle: { name: 'Neue Sporthalle', bg: szeneNeueHalle, boden: bodenNeueHalle },
  altehalle: { name: 'Alte Sporthalle', bg: szeneAlteHalle, boden: bodenAlteHalle },
};

/* ---------- Reiter/Reiterin mit Steckenpferd (Füße bei y = 0) ---------- */
const PFERDE = { braun: ['#8b5a2b', '#3b2412'], rappe: ['#2b2b2b', '#111'], schimmel: ['#f2efe8', '#b9b2a4'], fuchs: ['#c8642b', '#f1d9a8'] };
const HAARE = { blond: '#e2c068', braun: '#5a3a22', schwarz: '#1d1a18', rot: '#b5482a' };
function haarSvg(fig = 'w', haar = 'braun') {
  const c = HAARE[haar] || HAARE.braun;
  if (fig === 'm')   // kurze Haare
    return `<path d="M-14 -112 Q -15 -130 0 -129 Q 15 -129 14 -113 L 11 -118 Q 6 -121 2 -119 Q -4 -123 -9 -118 Z" fill="${c}"/>`;
  // längere Haare + Pferdeschwanz nach hinten
  return `<path class="zopf" d="M-11 -120 Q -30 -118 -30 -98 Q -24 -104 -20 -102 Q -24 -112 -11 -114 Z" fill="${c}"/>
    <path d="M-14 -104 Q -18 -132 2 -129 Q 17 -127 14 -110 L 11 -117 Q 0 -124 -10 -114 Q -11 -108 -14 -104 Z" fill="${c}"/>
    <circle cx="-12" cy="-117" r="2.4" fill="#c0392b"/>`;
}
function reiterSvg(farbe = 'braun', shirt = '#1f6fa8', fig = 'w', haar = 'braun') {
  const [fell, mähne] = PFERDE[farbe] || PFERDE.braun;
  return `<g class="beine"><line class="bein b1" x1="0" y1="-48" x2="-8" y2="0" stroke="#253445" stroke-width="9" stroke-linecap="round"/>
    <line class="bein b2" x1="0" y1="-48" x2="10" y2="0" stroke="#2f4256" stroke-width="9" stroke-linecap="round"/></g>
  <line x1="-46" y1="-4" x2="52" y2="-58" stroke="#a7825a" stroke-width="5" stroke-linecap="round"/>
  <rect x="-12" y="-98" width="24" height="54" rx="10" fill="${shirt}"/>
  <circle cx="0" cy="-112" r="14" fill="#f1c9a5"/>${haarSvg(fig, haar)}<circle cx="7" cy="-113" r="1.6" fill="#222"/>
  <line x1="6" y1="-88" x2="34" y2="-66" stroke="#f1c9a5" stroke-width="6" stroke-linecap="round"/>
  <g transform="translate(52,-58)">
    <path d="M-6 6 Q -4 -26 14 -30 Q 34 -30 42 -14 Q 46 -4 36 0 Q 22 2 12 -6 Q 8 4 4 10 Z" fill="${fell}" stroke="#00000030"/>
    <path d="M-6 4 Q -12 -14 -2 -28 Q 4 -20 2 -6 Z" fill="${mähne}"/><path d="M2 -28 L 6 -40 L 12 -28 Z" fill="${fell}" stroke="#00000030"/>
    <circle cx="22" cy="-18" r="2.6" fill="#111"/><path d="M38 -10 Q 34 -4 28 -6" stroke="#00000060" fill="none"/>
    <path d="M8 -12 L 36 -2" stroke="#c0392b" stroke-width="2.5"/>
    <path class="traene t1" d="M21 -15 q -5 8 0 11 q 5 -3 0 -11" fill="#3a9ad9" stroke="#1f6fa8" stroke-width="1"/>
    <path class="traene t2" d="M25 -15 q -5 8 0 11 q 5 -3 0 -11" fill="#3a9ad9" stroke="#1f6fa8" stroke-width="1"/>
    <g class="schluchz"><path d="M44 -44 h 46 a 8 8 0 0 1 8 8 v 12 a 8 8 0 0 1 -8 8 h -34 l -10 8 l 2 -8 h -4 a 8 8 0 0 1 -8 -8 v -12 a 8 8 0 0 1 8 -8 z" fill="#fff" stroke="#1f4e79" stroke-width="1.5"/>
      <text x="67" y="-26" text-anchor="middle" font-size="13" font-weight="700" fill="#1f4e79" font-family="system-ui,sans-serif">Buhuu!</text></g>
  </g>`;
}

/* ---------- Hindernis (Steilsprung), Höhe je Turnier ---------- */
function hindernisSvg(hoehe = 50, farbe = '#c0392b') {
  const stange = (y, i) => `<g class="stange s${i}"><rect x="-4" y="${y - 4}" width="88" height="8" rx="3" fill="#fff" stroke="#999"/>
    ${[0, 1, 2, 3].map(k => `<rect x="${4 + k * 22}" y="${y - 4}" width="11" height="8" fill="${farbe}"/>`).join('')}</g>`;
  return `<rect x="-10" y="${-hoehe - 30}" width="8" height="${hoehe + 30}" fill="#fff" stroke="#888"/><rect x="82" y="${-hoehe - 30}" width="8" height="${hoehe + 30}" fill="#fff" stroke="#888"/>
    <rect x="-18" y="-4" width="24" height="5" fill="#777"/><rect x="74" y="-4" width="24" height="5" fill="#777"/>
    ${stange(-hoehe * .45, 0)}${stange(-hoehe, 1)}`;
}

/* ---------- Der Bär (frei erfunden, kein Vereinslogo) mit blau-weißer Fahne ---------- */
function baerSvg() {
  return `<g class="baerkoerper">
    <line x1="34" y1="-150" x2="30" y2="-60" stroke="#6b5b4b" stroke-width="4"/>
    <g class="fahne"><rect x="34" y="-150" width="66" height="40" fill="#fff" stroke="#9aa"/><rect x="34" y="-150" width="22" height="40" fill="#1f5fbf"/><rect x="78" y="-150" width="22" height="40" fill="#1f5fbf"/></g>
    <g class="bb1"><rect x="-20" y="-40" width="16" height="40" rx="8" fill="#7a4f2a"/></g><g class="bb2"><rect x="6" y="-40" width="16" height="40" rx="8" fill="#6c4524"/></g>
    <ellipse cx="0" cy="-60" rx="32" ry="36" fill="#8a5a30"/>
    <rect x="-24" y="-82" width="48" height="40" rx="12" fill="#1f5fbf"/><rect x="-4" y="-82" width="8" height="40" fill="#fff"/>
    <line x1="22" y1="-74" x2="34" y2="-96" stroke="#8a5a30" stroke-width="12" stroke-linecap="round"/>
    <circle cx="0" cy="-110" r="27" fill="#8a5a30"/><circle cx="-20" cy="-132" r="9" fill="#8a5a30"/><circle cx="20" cy="-132" r="9" fill="#8a5a30"/>
    <circle cx="-20" cy="-132" r="4.5" fill="#c99a6b"/><circle cx="20" cy="-132" r="4.5" fill="#c99a6b"/>
    <ellipse cx="6" cy="-100" rx="13" ry="10" fill="#d9b48a"/><circle cx="9" cy="-104" r="4" fill="#2b1a10"/>
    <circle cx="-8" cy="-116" r="3" fill="#111"/><circle cx="12" cy="-118" r="3" fill="#111"/>
    <path d="M2 -94 Q 9 -89 15 -94" stroke="#2b1a10" stroke-width="2" fill="none"/>
  </g>
  <g class="ruf"><rect x="-60" y="-210" width="120" height="36" rx="14" fill="#fff" stroke="#1f5fbf" stroke-width="3"/><path d="M-6 -174 L 2 -160 L 10 -174 Z" fill="#fff" stroke="#1f5fbf" stroke-width="3"/>
    <text x="0" y="-185" text-anchor="middle" font-size="20" font-weight="800" fill="#1f5fbf" font-family="system-ui,sans-serif">Ha Ho He!</text></g>`;
}
