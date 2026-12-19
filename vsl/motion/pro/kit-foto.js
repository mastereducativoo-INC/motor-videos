// KIT FOTOGRÁFICO DEL NICHO (Christian, 22 nov 2026, al rehacer Canto y Recetas para bebés: «cada video debe tener una identidad
// visual completamente relacionada con su nicho… imágenes hiperrealistas… los materiales deben verse como productos reales…
// la música, los colores, las escenas y las transiciones deben adaptarse al producto… no reutilices fondos, objetos, música o
// estilos de otros cursos… no quiero seguir repitiendo las mismas correcciones»).
// Sobre cualquiera de los 9 diseños pone el NICHO con FOTOS reales del Laboratorio (no dibujos):
//   · fondo: la foto hiperrealista del diseño (kf0–kf8) con movimiento lento de cámara y un velo para que el texto se lea
//   · firma del nicho encima del fondo: ondas de voz y reflectores (canto), burbujas suaves (bebés), fórmulas de gis (matemáticas),
//     átomo y ondas (física), ruta con pines (airbnb), círculos que respiran y pétalos (yoga facial), letras cirílicas y nieve (ruso),
//     mástil con cuerdas que vibran y púas (guitarra), formas con su caja de selección y cursor (canva),
//     tubería con agua que corre, gotas y manómetro (plomería)
//   · objetos reales del nicho (ko1–ko8, recortados) que flotan en las orillas de cada escena, sin tapar ningún texto ni imagen
//   · ráfaga del nicho en los momentos clave (notas musicales, corazones, símbolos matemáticos)
//   · transiciones propias del nicho, paleta, letras y vocabulario del nicho (la música la elige temas.kit_de)
// Configuración: vsl/motion/pro/nichos.json (un nicho nuevo se agrega ahí). Lo activa estudio3.py con E.kitf.
(() => {
const X = window.PRO; if (!X) return;
const {E, P, IM, $, rgba} = X;
const K = E.kitf; if (!K || !E.kit || !Array.isArray(K.paleta)) return;
const NICHO = E.kit, v = +E.kitv || 0;
let sd = 29 + v * 157 + NICHO.length * 13;
const r = () => { sd |= 0; sd = sd + 0x6D2B79F5 | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const lum = (h) => { const n = parseInt(String(h).slice(1), 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11); };

// ---------------- paleta, letras y transiciones del nicho ----------------
const [bg, sup, ink, mut, a, c, b, sobre, vig] = K.paleta;
const PL = Object.assign({bg, sup, ink, mut, a, c, b, sobre, vig}, E.colores && typeof E.colores === 'object' ? E.colores : {});  // V6: colores pedidos mandan
Object.assign(P, PL);
const CLARO = lum(P.bg) > 150;
// Estilo pedido para ESTA versión en una corrección (E.ver, viene de v.estilo del panel). 23 nov, Recetas para bebés #13 (Christian):
// «colores pastel… tipografía más amigable como la Montserrat ultranegrita… gráficos e ilustraciones más animados, que no se vean tan
// realistas… cuidado con el fondo de las ilustraciones… 3D y flotantes en PNG». letra = familia de títulos; fondo 'pastel' = fondo
// gráfico animado (sin foto); ilus = objetos 3D ilustrados (ki1–ki8) en lugar de las fotos reales (ko1–ko8).
const VER = E.ver && typeof E.ver === 'object' ? E.ver : {};
let LET = (K.letras || [])[v % Math.max(1, (K.letras || []).length)] || {ft: 'Outfit', fw: 700, fb: 'Manrope', fn: 'Outfit', fk: 'Caveat', ls: '-.01em'};
if (VER.letra) LET = Object.assign({}, LET, {ft: VER.letra, fw: VER.peso || 900, fb: VER.letra, fn: VER.letra, ls: '-.02em'});
Object.assign(E, {dirFt: LET.ft, dirFw: LET.fw, dirLs: LET.ls, fb: LET.fb});
if (Array.isArray(K.trs) && K.trs.length) E.trs = K.trs;
if (X.PAPEL) Object.assign(X.PAPEL, {bg: CLARO ? '#ffffff' : '#fbf7f2', sup: CLARO ? P.sup : '#efe8df', ink: CLARO ? P.ink : '#211c22', mut: CLARO ? P.mut : '#6d6470', a: P.a, c: P.c, b: CLARO ? P.b : '#d9cfc4', sobre: '#ffffff'});
const SUB = (col) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 30' preserveAspectRatio='none'><path d='M4 19C60 9 120 25 180 14S270 9 296 15' fill='none' stroke='${col}' stroke-width='7' stroke-linecap='round'/></svg>`)}")`;
const R = document.documentElement.style;
Object.entries({bg: P.bg, a: P.a, b: P.b, c: P.c, sup: P.sup, ink: P.ink, mut: P.mut, sobre: P.sobre, aB: rgba(P.a, .5), aS: rgba(P.a, .32), halo: rgba(P.a, .22), luz: rgba(P.b, .3), luz2: rgba(P.a, .08),
  mutB: rgba(P.mut, .3), inkB: rgba(P.ink, .42), ft: LET.ft, fb: LET.fb, fw: LET.fw, ls: LET.ls, fn: LET.fn, fk: LET.fk, vig: PL.vig || 'rgba(0,0,0,.5)', trazo: SUB(P.a), goma: P.c, kst: 'normal'})
  .forEach(([k, val]) => R.setProperty('--' + k, val));
document.body.classList.add('kit', 'kit-foto', 'kit-' + NICHO, 'kitv' + v, CLARO ? 'kf-claro' : 'kf-oscuro');
X.precarga.push(() => Promise.all([LET.ft, LET.fb, LET.fn, LET.fk].flatMap((f) => [400, 600, 700, 800, 900].map((w) => document.fonts.load(`${w} 60px ${f}`).catch(() => null)))));

// ---------------- emblema del nicho (en lugar de repetir el logo) ----------------
const svg = (w, h, inner, vb) => `<svg width="${w}" height="${h}" viewBox="${vb || `0 0 ${w} ${h}`}" style="overflow:visible">${inner}</svg>`;
const EMB = {
  microfono: (h, col) => svg(h * .62, h, `<rect x="18" y="4" width="26" height="46" rx="13" fill="${col}"/><path d="M10 34c0 14 10 24 21 24s21-10 21-24" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/><path d="M31 58v14M19 74h24" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`, '0 0 62 80'),
  biberon: (h, col) => svg(h * .5, h, `<path d="M16 2h8l2 8h-12z" fill="${col}"/><rect x="9" y="10" width="22" height="8" rx="3" fill="${col}"/><rect x="7" y="18" width="26" height="58" rx="10" fill="none" stroke="${col}" stroke-width="5"/><path d="M12 44h16M12 54h12M12 64h16" stroke="${col}" stroke-width="3.4" stroke-linecap="round"/>`, '0 0 40 80'),
  // 7 dic 2026: Física, Airbnb, Yoga facial y Ruso
  atomo: (h, col) => svg(h, h, `<g fill="none" stroke="${col}" stroke-width="4.5"><ellipse cx="40" cy="40" rx="34" ry="13"/><ellipse cx="40" cy="40" rx="34" ry="13" transform="rotate(60 40 40)"/><ellipse cx="40" cy="40" rx="34" ry="13" transform="rotate(-60 40 40)"/></g><circle cx="40" cy="40" r="7" fill="${col}"/>`, '0 0 80 80'),
  casa: (h, col) => svg(h, h, `<path d="M8 38L40 10l32 28" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 34v38h48V34" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round"/><circle cx="40" cy="50" r="7" fill="none" stroke="${col}" stroke-width="5"/><path d="M40 57v10" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`, '0 0 80 80'),
  loto: (h, col) => svg(h * 1.2, h, `<g fill="none" stroke="${col}" stroke-width="4.5" stroke-linejoin="round"><path d="M48 70C36 56 36 30 48 12c12 18 12 44 0 58z"/><path d="M46 70C30 66 18 50 18 30c16 4 26 20 28 40z"/><path d="M50 70c16-4 28-20 28-40-16 4-26 20-28 40z"/><path d="M44 72C26 74 10 66 4 54c14-4 30 4 40 18zM52 72c18 2 34-6 40-18-14-4-30 4-40 18z"/></g>`, '0 0 96 80'),
  cupula: (h, col) => svg(h * .8, h, `<path d="M32 4v8" stroke="${col}" stroke-width="4" stroke-linecap="round"/><path d="M32 12c-14 10-22 18-22 28 0 8 10 12 22 12s22-4 22-12c0-10-8-18-22-28z" fill="${col}"/><rect x="14" y="52" width="36" height="24" rx="2" fill="none" stroke="${col}" stroke-width="4.5"/><path d="M26 76V64a6 6 0 0112 0v12" fill="none" stroke="${col}" stroke-width="4"/>`, '0 0 64 80'),
  // 19 dic 2026: Guitarra y Canva
  guitarra: (h, col) => svg(h * .42, h, `<rect x="15" y="2" width="8" height="10" rx="2" fill="${col}"/><rect x="17" y="10" width="4" height="34" fill="${col}"/><path d="M19 40c-8 0-12 6-10 12-6 3-8 10-5 16 3 7 10 10 15 10s12-3 15-10c3-6 1-13-5-16 2-6-2-12-10-12z" fill="${col}"/><circle cx="19" cy="56" r="4.5" fill="#ffffff" opacity=".9"/><rect x="13" y="66" width="12" height="3" rx="1.5" fill="#ffffff" opacity=".9"/>`, '0 0 38 80'),
  cursor: (h, col) => svg(h * .9, h, `<path d="M10 6l44 30-19 5 11 23-9 4-11-23-16 13z" fill="${col}"/><path d="M58 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${col}"/>`, '0 0 72 80'),
  llave: (h, col) => svg(h, h, `<path d="M58 8a18 18 0 00-17 24L10 63a7 7 0 0010 10l31-31a18 18 0 0024-17l-10 10-9-2-2-9z" fill="${col}"/>`, '0 0 80 80'),
  compas: (h, col) => svg(h * .8, h, `<circle cx="32" cy="10" r="7" fill="${col}"/><path d="M29 16L8 76M35 16l21 60" stroke="${col}" stroke-width="5.5" stroke-linecap="round"/><path d="M14 56c10 6 26 6 36 0" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`, '0 0 64 80'),
};
X.KIT = {nicho: NICHO, v, foto: true, icono: (h, col) => (EMB[K.emblema] || EMB.compas)(h, col)};

// ---------------- FONDO: la foto del nicho, viva ----------------
const capa = (L, html, st = '') => { const e = $(`<div style="position:absolute;${st}">${html}</div>`); L.appendChild(e); return e; };
const fotoFondo = () => { const k = 'kf' + (v % 9); if (IM[k] && IM[k].ok) return k;
  for (let j = 1; j < 9; j++) { const q = 'kf' + ((v + j) % 9); if (IM[q] && IM[q].ok) return q; } return null; };
const ups = [];
const FIRMA = {
  ondas: (L) => { // canto: reflectores rosas que se mueven + ondas de voz + ecualizador suave abajo
    const haces = [0, 1, 2, 3].map((j) => capa(L, '', `left:${180 + j * 470}px;top:-260px;width:260px;height:1500px;transform-origin:50% 0;background:linear-gradient(180deg,${rgba(P.a, CLARO ? .18 : .26)},${rgba(P.a, 0)} 78%);filter:blur(18px);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%)`));
    const ondas = capa(L, svg(1920, 260, [0, 1, 2].map((j) => `<path class="kw${j}" fill="none" stroke="${j === 1 ? P.c : P.a}" stroke-width="${5 - j}" stroke-linecap="round" opacity="${.55 - j * .12}"/>`).join('')), 'left:0;top:820px');
    const barras = Array.from({length: 46}, (_, j) => capa(L, '', `left:${j * 42 + 4}px;bottom:0;width:26px;height:120px;border-radius:13px 13px 0 0;background:linear-gradient(0deg,${rgba(P.a, .5)},${rgba(P.c, .12)});transform-origin:50% 100%`));
    const pth = ondas.querySelectorAll('path');
    return (t) => {
      haces.forEach((e, j) => { e.style.transform = `rotate(${Math.sin(t * .5 + j * 1.3) * 16}deg)`; e.style.opacity = .7 + .3 * Math.sin(t * .9 + j); });
      pth.forEach((p, j) => { let d = ''; for (let x = 0; x <= 1920; x += 24) { const y = 130 + Math.sin(x / (160 + j * 50) + t * (2.1 + j * .4)) * (52 - j * 12) * (.55 + .45 * Math.sin(x / 520 + t)); d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } p.setAttribute('d', d); });
      barras.forEach((e, j) => { e.style.transform = `scaleY(${.12 + .55 * Math.abs(Math.sin(t * 3.1 + j * .7) * Math.cos(t * 1.7 + j * .23))})`; });
    };
  },
  burbujas: (L) => { // bebés: burbujas y luces suaves que suben + corazones y estrellitas
    const cols = [P.a, P.c, P.b, '#ffffff'];
    const ob = CLARO ? 1 : .55;  // en fondos oscuros las burbujas van más suaves (si no, se ven grises)
    const bs = Array.from({length: CLARO ? 22 : 15}, (_, j) => { const s = 40 + r() * 150, x = r() * 1920, y0 = r() * 1300, vel = 14 + r() * 26, col = cols[j % 3];
      return {e: capa(L, '', `left:${x}px;top:0;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,${rgba('#ffffff', .5 * ob)},${rgba(col, .34 * ob)} 45%,${rgba(col, .05)} 72%,transparent);filter:blur(${r() < .4 ? 3 : 0}px)`), y0, vel, s}; });
    const fig = (k, s, col) => k ? svg(s, s, `<path d="M12 21s-7-4.6-9.5-9C.6 8.4 2.6 4 6.6 4 9 4 10.6 5.5 12 7.4 13.4 5.5 15 4 17.4 4c4 0 6 4.4 4.1 8-2.5 4.4-9.5 9-9.5 9z" fill="${col}"/>`, '0 0 24 24')
      : svg(s, s, `<path d="M12 2l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.3 6.1 20l1.7-6.7L2.5 8.9l6.9-.5z" fill="${col}"/>`, '0 0 24 24');
    const fs = Array.from({length: 10}, (_, j) => ({e: capa(L, fig(j % 2, 30 + r() * 22, rgba(j % 3 ? P.a : P.c, .55)), `left:${r() * 1860}px;top:0`), y0: r() * 1200, vel: 20 + r() * 20, f: r() * 6}));
    return (t) => {
      bs.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1320 + 1320) % 1320 - 200; q.e.style.transform = `translate(${Math.sin(t * .6 + q.y0) * 26}px,${y}px)`; });
      fs.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1260 + 1260) % 1260 - 120; q.e.style.transform = `translate(${Math.sin(t + q.f) * 18}px,${y}px) rotate(${Math.sin(t * .8 + q.f) * 16}deg)`; });
    };
  },
  pastel: (L) => { // fondo gráfico pastel (sin foto): degradado suave que respira, manchas de color, nubes 3D, lunares y figuras tiernas que flotan
    L.style.background = `linear-gradient(160deg,${P.bg} 0%,${P.sup} 46%,${P.bg} 100%)`;
    const cols = [P.a, P.c, P.b, '#ffe7a8', '#d9c7f5'];
    const manchas = [[-260, -220, 900], [1240, -300, 980], [-200, 640, 820], [1300, 620, 900], [620, 300, 760]].map(([x, y, s], j) => ({e: capa(L, '', `left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle,${rgba(cols[j % cols.length], .42)},${rgba(cols[j % cols.length], 0)} 68%);filter:blur(10px)`), f: j * 1.7}));
    const lun = capa(L, '', `inset:-80px;background-image:radial-gradient(${rgba(P.a, .16)} 7px,transparent 8px),radial-gradient(${rgba(P.c, .14)} 5px,transparent 6px);background-size:150px 150px,150px 150px;background-position:0 0,75px 75px`);
    const nube = (s, col) => svg(s, s * .62, `<defs><linearGradient id="gn${Math.round(s)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${col}"/></linearGradient></defs><path d="M30 92c-22 0-30-26-12-38-4-24 22-38 40-26 8-22 44-26 54 0 22-6 40 14 32 34 18 8 12 30-8 30z" fill="url(#gn${Math.round(s)})"/><path d="M30 92h106" stroke="${rgba('#000000', .06)}" stroke-width="5" stroke-linecap="round"/>`, '0 0 160 100');
    const nubes = [[60, 120, 260], [1500, 90, 300], [1580, 860, 240], [90, 840, 230], [760, 40, 190]].map(([x, y, s], j) => ({e: capa(L, nube(s, rgba(j % 2 ? P.c : P.a, .5)), `left:${x}px;top:${y}px;opacity:.85;filter:drop-shadow(0 18px 18px ${rgba(P.a, .18)})`), x, f: j * 1.3}));
    const bola = (s, col) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff,${col} 52%,${rgba(col, .95)});box-shadow:inset -6px -10px 0 ${rgba('#000000', .06)},0 14px 22px ${rgba(col, .35)}"></div>`;
    const cor = (s, col) => svg(s, s, `<defs><radialGradient id="gc${Math.round(s)}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${col}"/></radialGradient></defs><path d="M12 21s-7-4.6-9.5-9C.6 8.4 2.6 4 6.6 4 9 4 10.6 5.5 12 7.4 13.4 5.5 15 4 17.4 4c4 0 6 4.4 4.1 8-2.5 4.4-9.5 9-9.5 9z" fill="url(#gc${Math.round(s)})"/>`, '0 0 24 24');
    const est = (s, col) => svg(s, s, `<path d="M12 2l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.3 6.1 20l1.7-6.7L2.5 8.9l6.9-.5z" fill="${col}" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>`, '0 0 24 24');
    const fig = Array.from({length: 14}, (_, j) => { const s = 34 + r() * 46, col = cols[j % cols.length], x = j % 2 ? 1500 + r() * 380 : 10 + r() * 380;
      const html = j % 3 === 0 ? cor(s, col) : j % 3 === 1 ? bola(s * .8, col) : est(s, col);
      return {e: capa(L, html, `left:${x}px;top:0;filter:drop-shadow(0 10px 12px ${rgba(col, .3)})`), y0: r() * 1300, vel: 16 + r() * 22, f: r() * 6}; });
    return (t) => {
      L.style.backgroundPosition = `${Math.sin(t * .1) * 40}px 0`;
      manchas.forEach((q) => { q.e.style.transform = `translate(${Math.sin(t * .22 + q.f) * 70}px,${Math.cos(t * .18 + q.f) * 50}px) scale(${1 + .08 * Math.sin(t * .3 + q.f)})`; });
      lun.style.transform = `translate(${(t * 10) % 150}px,${(t * 6) % 150}px)`;
      nubes.forEach((q) => { q.e.style.transform = `translate(${Math.sin(t * .25 + q.f) * 40}px,${Math.sin(t * .5 + q.f) * 12}px)`; });
      fig.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1340 + 1340) % 1340 - 160; q.e.style.transform = `translate(${Math.sin(t * .7 + q.f) * 20}px,${y}px) rotate(${Math.sin(t * .9 + q.f) * 18}deg)`; });
    };
  },
  formulas: (L) => { // matemáticas: fórmulas de gis que aparecen y se borran, y figuras que se trazan solas
    const F = ['a² + b² = c²', 'y = mx + b', 'x = (−b ± √(b² − 4ac)) / 2a', 'sen²θ + cos²θ = 1', 'A = πr²', 'Σ n = n(n+1)/2', '(a + b)² = a² + 2ab + b²', 'Δ = b² − 4ac', 'V = l³', 'f(x) = x²', 'π ≈ 3.1416', '√144 = 12'];
    const lug = [[60, 70], [1300, 90], [80, 930], [1260, 960], [40, 470], [1560, 520], [700, 40], [620, 1000]];
    const col = CLARO ? rgba(P.ink, .24) : rgba('#f4f1e8', .26);
    const fx = lug.map(([x, y], j) => ({e: capa(L, `<span style="font-family:${LET.fk},cursive;font-size:${38 + (j % 3) * 8}px;color:${j % 3 === 1 ? rgba(P.a, .38) : col};white-space:nowrap">${F[(j + v * 3) % F.length]}</span>`, `left:${x}px;top:${y}px`), f: j * 1.37}));
    const tri = capa(L, svg(1920, 1080, `<path d="M1500 360L1820 360L1820 140Z" fill="none" stroke="${rgba(P.a, .3)}" stroke-width="5" pathLength="1" stroke-dasharray="1 1"/><circle cx="230" cy="330" r="120" fill="none" stroke="${rgba(P.c, .26)}" stroke-width="5" pathLength="1" stroke-dasharray="1 1"/><path d="M230 330L350 330" stroke="${rgba(P.c, .3)}" stroke-width="4"/>`), 'inset:0');
    const ps = tri.querySelectorAll('[pathLength]');
    return (t) => {
      fx.forEach((q) => { const ph = ((t * .32 + q.f) % 3) / 3; q.e.style.opacity = ph < .15 ? ph / .15 : ph < .75 ? 1 : 1 - (ph - .75) / .25; q.e.style.transform = `translateY(${Math.sin(t * .4 + q.f) * 8}px)`; });
      ps.forEach((p, j) => { const f = ((t + j * 2) % 8) / 8; p.style.strokeDashoffset = f < .5 ? 1 - f / .5 : f < .85 ? 0 : -(f - .85) / .15; });
    };
  },
  mates: (L) => { // matemáticas (23 nov, Christian: «fondo de matemáticas… más educativo… dinámico, nada aburrido»): hoja cuadriculada viva,
    // símbolos de colores que flotan, un plano cartesiano que dibuja su parábola, un cubo 3D que gira y fórmulas de gis que aparecen y se borran
    const lin = CLARO ? rgba(P.a, .13) : rgba('#ffffff', .07), lin2 = CLARO ? rgba(P.a, .22) : rgba('#ffffff', .13);
    const hoja = capa(L, '', `left:-300px;top:-300px;width:2520px;height:1680px;background-image:linear-gradient(${lin2} 3px,transparent 3px),linear-gradient(90deg,${lin2} 3px,transparent 3px),linear-gradient(${lin} 1px,transparent 1px),linear-gradient(90deg,${lin} 1px,transparent 1px);background-size:300px 300px,300px 300px,60px 60px,60px 60px`);
    capa(L, '', `inset:0;background:radial-gradient(1200px 760px at 50% 46%,${rgba(P.bg, CLARO ? .55 : .5)},transparent 72%)`);  // el centro más limpio: ahí van los textos
    // plano cartesiano con parábola que se dibuja y un punto que la recorre
    const pc = CLARO ? P.a : '#ffffff';
    const plano = capa(L, svg(620, 440, `<path d="M40 380H600M320 420V20" stroke="${rgba(pc, .55)}" stroke-width="5" stroke-linecap="round"/>${Array.from({length: 9}, (_, j) => `<path d="M${80 + j * 60} 372v16M312 ${80 + j * 34}h16" stroke="${rgba(pc, .45)}" stroke-width="3"/>`).join('')}<path class="par" d="M70 40Q320 720 570 40" fill="none" stroke="${P.c}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><circle class="pto" r="13" fill="${P.a}" stroke="#fff" stroke-width="4"/>`, '0 0 620 440'), `left:${v % 2 ? 40 : 1290}px;top:${v % 3 ? 610 : 590}px;opacity:${CLARO ? .7 : .62}`);
    const par = plano.querySelector('.par'), pto = plano.querySelector('.pto');
    // cubo 3D en alambre que gira
    const cubo = capa(L, svg(220, 220, `<g fill="none" stroke="${P.a}" stroke-width="5" stroke-linejoin="round" opacity=".85"><path class="cb"/></g>`, '0 0 260 260'), `left:1660px;top:${v % 2 ? 820 : 40}px;opacity:.7`);
    const cb = cubo.querySelector('.cb'), V3 = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], AR = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    // símbolos de colores (como fichas 3D) que suben despacio por las orillas
    const SY = ['+', '×', '÷', '=', 'π', '√', '%', 'Σ', 'x²', '½', '∞', '−', '7', '3'];
    const cols = [[P.a, CLARO ? '#16285a' : '#1b1b1b'], [P.c, '#ffffff'], ['#ffffff', P.bg === '#ffffff' ? P.a : P.bg], [CLARO ? P.a : '#5ec8ff', '#ffffff']];
    const fichas = Array.from({length: 16}, (_, j) => { const s = 58 + r() * 44, orilla = j % 2 ? 1800 + r() * 70 : 8 + r() * 70, [fo, tx] = cols[j % cols.length];
      const e = capa(L, `<div style="width:${s}px;height:${s}px;border-radius:${j % 3 ? 26 : 50}%;background:linear-gradient(160deg,${rgba('#ffffff', .55)},${fo} 38%,${fo});box-shadow:inset 0 -8px 0 ${rgba('#000000', .18)},0 18px 26px ${rgba('#000000', CLARO ? .14 : .32)};display:flex;align-items:center;justify-content:center;font:900 ${Math.round(s * .5)}px Rubik,sans-serif;color:${tx}">${SY[(j + v * 5) % SY.length]}</div>`, `left:${orilla}px;top:0`);
      return {e, y0: r() * 1300, vel: 22 + r() * 30, f: r() * 6}; });
    // fórmulas de gis que se escriben y se borran (en las orillas)
    const F = ['a² + b² = c²', 'y = mx + b', 'A = πr²', 'sen²θ + cos²θ = 1', 'Δ = b² − 4ac', 'f(x) = x²', '√144 = 12', '(a+b)² = a²+2ab+b²', 'V = l³'];
    const lug = [[330, 60], [1180, 70], [360, 960], [1150, 980]];
    const fx = lug.map(([x, y], j) => ({e: capa(L, `<span style="font-family:Kalam,cursive;font-weight:700;font-size:44px;color:${CLARO ? rgba(P.ink, .3) : rgba('#ffffff', .34)};white-space:nowrap">${F[(j + v * 2) % F.length]}</span>`, `left:${x}px;top:${y}px`), f: j * 1.9}));
    return (t) => {
      hoja.style.transform = `translate(${(t * 18) % 300}px,${(t * 11) % 300}px)`;
      const f = (t % 6) / 6, k = f < .55 ? f / .55 : f < .9 ? 1 : 1 - (f - .9) / .1; par.style.strokeDashoffset = 1 - k;
      const u = Math.min(1, f / .55), px = 70 + 500 * u, py = 40 + 680 * u * (1 - u); pto.setAttribute('cx', px.toFixed(1)); pto.setAttribute('cy', py.toFixed(1)); pto.style.opacity = f < .9 ? 1 : 0;
      const a1 = t * .7, a2 = t * .45, P2 = V3.map(([x, y, z]) => { const x1 = x * Math.cos(a1) - z * Math.sin(a1), z1 = x * Math.sin(a1) + z * Math.cos(a1); const y1 = y * Math.cos(a2) - z1 * Math.sin(a2); return [130 + x1 * 62, 130 + y1 * 62]; });
      cb.setAttribute('d', AR.map(([i0, i1]) => `M${P2[i0][0].toFixed(1)} ${P2[i0][1].toFixed(1)}L${P2[i1][0].toFixed(1)} ${P2[i1][1].toFixed(1)}`).join(''));
      fichas.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1380 + 1380) % 1380 - 180; q.e.style.transform = `translate(${Math.sin(t * .7 + q.f) * 22}px,${y}px) rotate(${Math.sin(t * .9 + q.f) * 18}deg)`; });
      fx.forEach((q) => { const ph = ((t * .28 + q.f) % 3) / 3; q.e.style.opacity = ph < .2 ? ph / .2 : ph < .75 ? 1 : 1 - (ph - .75) / .25; q.e.style.clipPath = ph < .2 ? `inset(0 ${(100 - ph / .2 * 100).toFixed(0)}% 0 0)` : 'none'; });
    };
  },
  // ---------------- 7 dic 2026 (Christian: «se me están quedando frenados… porque no tiene el kit de diseño»): 4 nichos nuevos ----------------
  campos: (L) => { // física: un átomo con electrones que giran, una onda de osciloscopio, vectores que flotan y fórmulas que aparecen y se borran
    const lc = CLARO ? rgba(P.a, .2) : rgba('#ffffff', .08);
    capa(L, '', `inset:0;background-image:radial-gradient(${lc} 2px,transparent 2.5px);background-size:64px 64px;opacity:.9`);
    capa(L, '', `inset:0;background:radial-gradient(1200px 760px at 50% 46%,${rgba(P.bg, CLARO ? .55 : .45)},transparent 72%)`);
    const ax = v % 2 ? 140 : 1440, ay = v % 3 ? 70 : 640;
    const atomo = capa(L, svg(380, 380, `<g fill="none" stroke-width="4">${[0, 60, 120].map((g, j) => `<ellipse cx="190" cy="190" rx="170" ry="62" stroke="${j === 1 ? P.c : P.a}" opacity=".55" transform="rotate(${g} 190 190)"/>`).join('')}</g><circle cx="190" cy="190" r="22" fill="${P.a}" opacity=".85"/>${[0, 1, 2].map((j) => `<circle class="el${j}" r="11" fill="${j === 1 ? P.a : P.c}" stroke="#fff" stroke-width="3"/>`).join('')}`, '0 0 380 380'), `left:${ax}px;top:${ay}px;opacity:${CLARO ? .7 : .62}`);
    const els = [0, 1, 2].map((j) => atomo.querySelector('.el' + j));
    const osc = capa(L, svg(1920, 200, [0, 1].map((j) => `<path class="ow${j}" fill="none" stroke="${j ? P.c : P.a}" stroke-width="${4 - j}" stroke-linecap="round" opacity="${.5 - j * .15}"/>`).join('')), 'left:0;top:880px');
    const ow = osc.querySelectorAll('path');
    const flecha = (col) => svg(120, 40, `<path d="M4 20H100" stroke="${col}" stroke-width="5" stroke-linecap="round"/><path d="M88 6l26 14-26 14z" fill="${col}"/>`, '0 0 120 40');
    const vec = Array.from({length: 8}, (_, j) => ({e: capa(L, flecha(rgba(j % 2 ? P.c : P.a, .5)), `left:${j % 2 ? 1720 + r() * 120 : 30 + r() * 120}px;top:0`), y0: r() * 1200, vel: 18 + r() * 20, f: r() * 6, g: -40 + r() * 80}));
    const F = ['F = m · a', 'E = mc²', 'v = d / t', 'λ = c / f', 'W = F · d', 'p = m · v', 'V = I · R', 'g = 9.8 m/s²', 'Eₖ = ½ mv²'];
    const lug = [[330, 60], [1200, 70], [360, 980], [1180, 990]];
    const fx = lug.map(([x, y], j) => ({e: capa(L, `<span style="font-family:${LET.fk},cursive;font-weight:700;font-size:42px;color:${CLARO ? rgba(P.ink, .3) : rgba('#ffffff', .32)};white-space:nowrap">${F[(j + v * 2) % F.length]}</span>`, `left:${x}px;top:${y}px`), f: j * 1.7}));
    return (t) => {
      els.forEach((e, j) => { const g = [0, 60, 120][j] * Math.PI / 180, a = t * (1.6 + j * .35) + j * 2.1, x = 170 * Math.cos(a), y = 62 * Math.sin(a);
        e.setAttribute('cx', (190 + x * Math.cos(g) - y * Math.sin(g)).toFixed(1)); e.setAttribute('cy', (190 + x * Math.sin(g) + y * Math.cos(g)).toFixed(1)); });
      ow.forEach((pp, j) => { let d = ''; for (let x = 0; x <= 1920; x += 20) { const y = 100 + Math.sin(x / (90 + j * 60) - t * (3 + j)) * (54 - j * 18) * (.6 + .4 * Math.sin(x / 700 + t * .5)); d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1); } pp.setAttribute('d', d); });
      vec.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1300 + 1300) % 1300 - 120; q.e.style.transform = `translate(${Math.sin(t * .6 + q.f) * 18}px,${y}px) rotate(${q.g + Math.sin(t * .8 + q.f) * 14}deg)`; });
      fx.forEach((q) => { const ph = ((t * .28 + q.f) % 3) / 3; q.e.style.opacity = ph < .2 ? ph / .2 : ph < .75 ? 1 : 1 - (ph - .75) / .25; q.e.style.clipPath = ph < .2 ? `inset(0 ${(100 - ph / .2 * 100).toFixed(0)}% 0 0)` : 'none'; });
    };
  },
  viajes: (L) => { // airbnb: una ruta punteada que se dibuja entre pines de ubicación que caen y rebotan, estrellas de reseña y casitas que flotan
    const pin = (s, col) => svg(s * .75, s, `<path d="M24 62C12 44 2 34 2 22a22 22 0 0144 0c0 12-10 22-22 40z" fill="${col}"/><circle cx="24" cy="22" r="8" fill="#ffffff"/>`, '0 0 48 64');
    const ruta = capa(L, svg(1920, 1080, `<path class="rt" d="M80 1000C30 700 130 380 80 110S900 30 1840 110 1790 700 1840 1000" fill="none" stroke="${rgba(P.a, CLARO ? .45 : .5)}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 22" pathLength="1000"/>`), 'inset:0');
    const rt = ruta.querySelector('.rt');
    const PTS = [[80, 1000], [80, 110], [1840, 110], [1840, 1000]];  // en las orillas: nunca encima de los textos
    const pins = PTS.map(([x, y], j) => ({e: capa(L, pin(64, j % 2 ? P.c : P.a), `left:${x - 24}px;top:${y - 64}px;filter:drop-shadow(0 10px 10px ${rgba('#000000', .25)})`), f: j * 1.3}));
    const est = (s, col) => svg(s, s, `<path d="M12 2l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.3 6.1 20l1.7-6.7L2.5 8.9l6.9-.5z" fill="${col}"/>`, '0 0 24 24');
    const casa = (s, col) => svg(s, s, `<path d="M4 22L24 6l20 16v20H4z" fill="${col}"/><rect x="19" y="28" width="10" height="14" rx="2" fill="#ffffff" opacity=".85"/>`, '0 0 48 48');
    const fl = Array.from({length: 12}, (_, j) => ({e: capa(L, j % 3 ? est(26 + r() * 20, rgba(j % 2 ? P.c : '#f4c542', .7)) : casa(40 + r() * 20, rgba(P.a, .45)), `left:${j % 2 ? 1700 + r() * 180 : 20 + r() * 180}px;top:0`), y0: r() * 1200, vel: 16 + r() * 18, f: r() * 6}));
    return (t) => {
      const f = (t % 9) / 9, k = f < .7 ? f / .7 : 1; rt.style.strokeDashoffset = String(1000 - 1000 * k); rt.style.opacity = f < .9 ? 1 : 1 - (f - .9) / .1;
      pins.forEach((q, j) => { const lleg = Math.max(0, Math.min(1, (f * 9 - j * 1.6) / .5)); const b = lleg < 1 ? -120 * (1 - lleg) * (1 - lleg) : Math.sin(t * 2 + q.f) * 5; q.e.style.transform = `translateY(${b.toFixed(1)}px)`; q.e.style.opacity = f < .92 ? Math.min(1, lleg * 2) : 1 - (f - .92) / .08; });
      fl.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1300 + 1300) % 1300 - 120; q.e.style.transform = `translate(${Math.sin(t * .6 + q.f) * 18}px,${y}px) rotate(${Math.sin(t * .8 + q.f) * 12}deg)`; });
    };
  },
  respira: (L) => { // yoga facial: círculos que respiran (inhala, exhala), pétalos que caen despacio y destellos suaves de luz
    const rc = capa(L, '', `left:${v % 2 ? 1380 : -180}px;top:${v % 3 ? 560 : -160}px;width:720px;height:720px`);
    const aros = [0, 1, 2, 3].map((j) => { const e = $(`<div style="position:absolute;left:50%;top:50%;width:${200 + j * 150}px;height:${200 + j * 150}px;margin:${-(100 + j * 75)}px 0 0 ${-(100 + j * 75)}px;border-radius:50%;border:${j ? 3 : 0}px solid ${rgba(j % 2 ? P.c : P.a, .35)};background:${j ? 'transparent' : `radial-gradient(circle,${rgba(P.a, .35)},${rgba(P.a, 0)} 70%)`}"></div>`); rc.appendChild(e); return e; });
    const petalo = (s, col) => svg(s, s, `<path d="M12 2C6 8 6 16 12 22c6-6 6-14 0-20z" fill="${col}"/>`, '0 0 24 24');
    const pet = Array.from({length: 16}, (_, j) => ({e: capa(L, petalo(26 + r() * 26, rgba(j % 3 ? P.a : P.c, .55)), `left:${r() * 1880}px;top:0`), y0: r() * 1200, vel: 14 + r() * 16, f: r() * 6, g: r() * 360}));
    const luz = Array.from({length: 10}, (_, j) => ({e: capa(L, '', `left:${r() * 1860}px;top:${r() * 1020}px;width:${30 + r() * 60}px;height:${30 + r() * 60}px;border-radius:50%;background:radial-gradient(circle,${rgba('#ffffff', CLARO ? .7 : .35)},transparent 70%)`), f: r() * 6}));
    return (t) => {
      const res = .5 - .5 * Math.cos(t * 2 * Math.PI / 8);  // un ciclo de respiración cada 8 s
      aros.forEach((e, j) => { e.style.transform = `scale(${.82 + .22 * res + j * .02 * Math.sin(t + j)})`; e.style.opacity = .55 + .45 * res; });
      pet.forEach((q) => { const y = ((q.y0 + t * q.vel) % 1300 + 1300) % 1300 - 120; q.e.style.transform = `translate(${Math.sin(t * .5 + q.f) * 40}px,${y}px) rotate(${q.g + t * 20}deg)`; });
      luz.forEach((q) => { q.e.style.opacity = (.35 + .65 * Math.abs(Math.sin(t * .6 + q.f))).toFixed(2); });
    };
  },
  cirilico: (L) => { // ruso: letras del alfabeto cirílico que flotan, palabras en ruso que aparecen y se borran, y nieve suave que cae
    const AB = ['А', 'Б', 'В', 'Г', 'Д', 'Ж', 'З', 'И', 'Л', 'П', 'Ф', 'Ц', 'Ч', 'Ш', 'Щ', 'Ы', 'Э', 'Ю', 'Я'];
    const cols = [P.a, P.c, CLARO ? P.ink : '#ffffff'];
    const le = Array.from({length: 16}, (_, j) => { const s = 54 + r() * 50;
      return {e: capa(L, `<span style="font:800 ${Math.round(s)}px Rubik,Montserrat,serif;color:${rgba(cols[j % 3], CLARO ? .28 : .3)}">${AB[(j + v * 3) % AB.length]}</span>`, `left:${j % 2 ? 1700 + r() * 160 : 30 + r() * 160}px;top:0`), y0: r() * 1200, vel: 16 + r() * 20, f: r() * 6}; });
    const W = [['Привет', 'hola'], ['Спасибо', 'gracias'], ['Да', 'sí'], ['Мир', 'mundo'], ['Друг', 'amigo'], ['Россия', 'Rusia'], ['Учиться', 'aprender'], ['Хорошо', 'bien']];
    const lug = [[60, 30], [1480, 30], [60, 1020], [1480, 1020]];  // esquinas: nunca encima de los títulos
    const pal = lug.map(([x, y], j) => { const [ru, es] = W[(j + v * 2) % W.length];
      return {e: capa(L, `<span style="font:700 46px Playfair,Rubik,serif;color:${CLARO ? rgba(P.ink, .32) : rgba('#ffffff', .34)};white-space:nowrap">${ru} <small style="font:600 26px ${LET.fk},cursive;opacity:.8">· ${es}</small></span>`, `left:${x}px;top:${y}px`), f: j * 1.8}; });
    const nieve = Array.from({length: CLARO ? 26 : 40}, () => ({e: capa(L, '', `left:${r() * 1920}px;top:0;width:${4 + r() * 8}px;height:${4 + r() * 8}px;border-radius:50%;background:${CLARO ? rgba(P.b, .9) : rgba('#ffffff', .75)}`), y0: r() * 1200, vel: 30 + r() * 40, f: r() * 6}));
    return (t) => {
      le.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1300 + 1300) % 1300 - 120; q.e.style.transform = `translate(${Math.sin(t * .6 + q.f) * 20}px,${y}px) rotate(${Math.sin(t * .7 + q.f) * 14}deg)`; });
      pal.forEach((q) => { const ph = ((t * .26 + q.f) % 3) / 3; q.e.style.opacity = ph < .2 ? ph / .2 : ph < .75 ? 1 : 1 - (ph - .75) / .25; q.e.style.clipPath = ph < .2 ? `inset(0 ${(100 - ph / .2 * 100).toFixed(0)}% 0 0)` : 'none'; });
      nieve.forEach((q) => { const y = ((q.y0 + t * q.vel) % 1200 + 1200) % 1200 - 60; q.e.style.transform = `translate(${Math.sin(t * .8 + q.f) * 26}px,${y}px)`; });
    };
  },
  // ---------------- 19 dic 2026 (Christian: «ayúdame a crear el kit de guitarra… sucede lo mismo con canva»): 2 nichos nuevos ----------------
  cuerdas: (L) => { // guitarra: un mástil en la orilla con 6 cuerdas que vibran y trastes que corren, púas que flotan del otro lado y diagramas de acordes que aparecen y se borran
    const izq = v % 2 === 0, mx = izq ? 0 : 1790;
    const madera = CLARO ? rgba(P.ink, .1) : rgba('#ffffff', .06);
    const mastil = capa(L, '', `left:${mx}px;top:0;width:130px;height:1080px;background:linear-gradient(90deg,transparent,${madera} 18%,${madera} 82%,transparent);overflow:hidden`);
    const trastes = Array.from({length: 9}, (_, j) => { const e = $(`<i style="position:absolute;left:14px;width:102px;height:5px;border-radius:3px;background:${rgba(P.b === P.bg ? P.a : P.b, CLARO ? .7 : .55)}"></i>`); mastil.appendChild(e); return e; });
    const marcas = Array.from({length: 4}, () => { const e = $(`<i style="position:absolute;left:57px;width:16px;height:16px;border-radius:50%;background:${rgba(P.a, .45)}"></i>`); mastil.appendChild(e); return e; });
    const cs = capa(mastil, svg(130, 1080, Array.from({length: 6}, (_, j) => `<path class="cu${j}" fill="none" stroke="${j < 3 ? P.a : (CLARO ? P.ink : '#ffffff')}" stroke-width="${3.6 - j * .4}" stroke-linecap="round" opacity="${CLARO ? .55 : .6}"/>`).join(''), '0 0 130 1080'), 'left:0;top:0');
    const cu = [...cs.querySelectorAll('path')];
    const pua = (s, col) => svg(s * .86, s, `<path d="M21 46C10 34 2 20 4 11 6 3 14 1 21 1s15 2 17 10c2 9-6 23-17 35z" fill="${col}"/><path d="M12 10c4-3 14-3 18 0" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".55" fill="none"/>`, '0 0 42 48');
    const px0 = izq ? 1700 : 30;
    const puas = Array.from({length: 10}, (_, j) => ({e: capa(L, pua(38 + r() * 30, rgba([P.a, P.c, '#f4c542'][j % 3], .72)), `left:${px0 + r() * 180}px;top:0`), y0: r() * 1200, vel: 16 + r() * 20, f: r() * 6, g: -30 + r() * 60}));
    // diagramas de acordes (6 cuerdas × 4 trastes con sus dedos) en las esquinas libres
    const ACORDES = [['Do', [[1, 1], [2, 3], [3, 4]]], ['Sol', [[0, 2], [1, 1], [5, 2]]], ['Re', [[3, 1], [4, 2], [5, 1]]], ['Mi', [[1, 1], [2, 1], [3, 0]]], ['La', [[2, 1], [3, 1], [4, 1]]], ['Mim', [[1, 1], [2, 1]]]];
    const tinta = CLARO ? rgba(P.ink, .38) : rgba('#ffffff', .4);
    const diag = ([n, dd]) => `<div style="text-align:center"><b style="font:700 30px ${LET.fn},sans-serif;color:${tinta}">${n}</b>${svg(110, 120, `${[0, 1, 2, 3, 4, 5].map((c) => `<line x1="${10 + c * 18}" y1="8" x2="${10 + c * 18}" y2="112" stroke="${tinta}" stroke-width="2"/>`).join('')}${[0, 1, 2, 3, 4].map((t) => `<line x1="10" y1="${8 + t * 26}" x2="100" y2="${8 + t * 26}" stroke="${tinta}" stroke-width="${t ? 2 : 6}"/>`).join('')}${dd.map(([c, t]) => `<circle cx="${10 + c * 18}" cy="${21 + t * 26}" r="8" fill="${rgba(P.a, .85)}"/>`).join('')}`, '0 0 110 120')}</div>`;
    const lug = izq ? [[1690, 40], [1690, 860]] : [[180, 40], [180, 860]];
    const ac = lug.map(([x, y], j) => ({e: capa(L, diag(ACORDES[(j + v * 2) % ACORDES.length]), `left:${x}px;top:${y}px`), f: j * 1.9}));
    let toque = 0;
    return (t) => {
      const desp = (t * 60) % 120;
      trastes.forEach((e, j) => { e.style.top = ((j * 120 + desp) % 1080) + 'px'; });
      marcas.forEach((e, j) => { e.style.top = (((j * 2 + 1) * 120 + 52 + desp) % 1080) + 'px'; });
      const golpe = (t % 2.2) / 2.2, amp = 18 * Math.exp(-golpe * 5);
      cu.forEach((pp, j) => { const x = 22 + j * 17; let d = ''; for (let y = 0; y <= 1080; y += 24) { const dx = Math.sin(y / 1080 * Math.PI) * amp * Math.sin(t * (38 + j * 6) + j) * (1 - j * .08); d += (y ? 'L' : 'M') + (x + dx).toFixed(1) + ' ' + y; } pp.setAttribute('d', d); });
      puas.forEach((q) => { const y = ((q.y0 - t * q.vel) % 1300 + 1300) % 1300 - 120; q.e.style.transform = `translate(${Math.sin(t * .6 + q.f) * 18}px,${y}px) rotate(${q.g + Math.sin(t * .9 + q.f) * 22}deg)`; });
      ac.forEach((q) => { const ph = ((t * .24 + q.f) % 3) / 3; q.e.style.opacity = ph < .18 ? ph / .18 : ph < .78 ? 1 : 1 - (ph - .78) / .22; q.e.style.transform = `scale(${ph < .18 ? .85 + ph / .18 * .15 : 1})`; });
    };
  },
  lienzo: (L) => { // canva: formas de colores con su caja de selección (asas en las esquinas) que se agrandan, un cursor que las va tocando, guías de alineación rosas y muestras de color
    const guia = CLARO ? '#ff3e9d' : '#ff6fb8';
    const G = [150, 1770].map((x) => capa(L, '', `left:${x}px;top:0;width:2px;height:1080px;background:${guia};opacity:0`));
    const FORMAS = ['<circle cx="50" cy="50" r="44"/>', '<rect x="8" y="8" width="84" height="84" rx="16"/>', '<path d="M50 6l12 30 32 2-25 21 8 32-27-18-27 18 8-32L6 38l32-2z"/>', '<path d="M50 8l44 80H6z"/>', '<path d="M50 90C20 66 6 48 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 16-14 34-44 58z"/>'];
    const pos = [[20, 140], [1790, 120], [24, 560], [1784, 520], [30, 900], [1790, 880]];
    const fs = pos.map(([x, y], j) => { const s = 96 + (j % 3) * 14, col = [P.a, P.c, '#ffc845', '#4d7cff', '#ff7a59'][(j + v) % 5];
      const e = capa(L, `<div style="position:relative;width:${s}px;height:${s}px">${svg(s, s, `<g fill="${rgba(col, .78)}">${FORMAS[(j + v) % FORMAS.length]}</g>`, '0 0 100 100')}<div class="sel" style="position:absolute;inset:-10px;border:2.5px solid ${P.a === '#ffffff' ? P.c : '#8b5cf6'};border-radius:4px">${[[-7, -7], [-7, 'r'], ['b', -7], ['b', 'r']].map(([tp, lf]) => `<i style="position:absolute;${tp === 'b' ? 'bottom:-7px' : 'top:-7px'};${lf === 'r' ? 'right:-7px' : 'left:-7px'};width:12px;height:12px;border-radius:50%;background:#fff;border:2.5px solid #8b5cf6"></i>`).join('')}</div></div>`, `left:${x}px;top:${y}px`);
      return {e, sel: e.querySelector('.sel'), f: j * 1.1, s}; });
    const cur = capa(L, svg(40, 46, `<path d="M4 3l30 20-13 3 8 16-6 3-8-16-11 9z" fill="#ffffff" stroke="#1e1838" stroke-width="2.5" stroke-linejoin="round"/>`, '0 0 40 46'), 'left:0;top:0;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))');
    const SW = ['#7d2ae8', '#ff5c8a', '#ffc845', '#4d7cff', '#ff7a59', '#a66bff'];
    const sx = v % 2 ? 1500 : 240;
    const mu = capa(L, `<div style="display:flex;gap:10px;padding:10px 12px;border-radius:16px;background:${rgba(CLARO ? '#ffffff' : P.sup, .75)};box-shadow:0 8px 24px ${rgba('#000000', .18)}">${SW.map((c) => `<i style="width:30px;height:30px;border-radius:50%;background:${c};display:block"></i>`).join('')}</div>`, `left:${sx}px;top:1000px`);
    return (t) => {
      const k = Math.floor(t / 1.6) % fs.length, ph = (t % 1.6) / 1.6;
      fs.forEach((q, j) => { const act = j === k; q.sel.style.opacity = act ? (ph < .12 ? ph / .12 : 1) : 0;
        const sc = act ? 1 + .14 * Math.sin(Math.min(1, ph / .6) * Math.PI) : 1; q.e.style.transform = `translateY(${Math.sin(t * .7 + q.f) * 10}px) scale(${sc.toFixed(3)}) rotate(${Math.sin(t * .4 + q.f) * 5}deg)`; });
      const [ax, ay] = pos[(k + fs.length - 1) % fs.length], [bx, by] = pos[k], e = Math.min(1, ph / .35), ee = e * e * (3 - 2 * e);
      cur.style.transform = `translate(${(ax + (bx - ax) * ee + 70).toFixed(1)}px,${(ay + (by - ay) * ee + 70).toFixed(1)}px)`;
      G.forEach((g, j) => { g.style.opacity = (j === (bx > 900 ? 1 : 0) && ph > .3 && ph < .7) ? .55 : 0; });
      mu.style.opacity = (.55 + .45 * Math.abs(Math.sin(t * .5))).toFixed(2); mu.style.transform = `translateY(${Math.sin(t * .8) * 6}px)`;
    };
  },
  tuberia: (L) => { // plomería: una tubería en las orillas por la que corre el agua, codos y llaves de paso, gotas que caen y un manómetro cuya aguja se mueve
    const tubo = CLARO ? rgba(P.ink, .16) : rgba('#ffffff', .1), agua = P.c;
    const D = 'M60 -20V360Q60 420 120 420H200 M1860 1100V700Q1860 640 1800 640H1720 M60 1100V760 M1860 -20V300';
    capa(L, svg(1920, 1080, `<path d="${D}" fill="none" stroke="${tubo}" stroke-width="34" stroke-linecap="round"/><path class="ag" d="${D}" fill="none" stroke="${agua}" stroke-width="12" stroke-linecap="round" stroke-dasharray="26 40" opacity=".7"/>${[[60, 200], [1860, 860], [60, 900], [1860, 150]].map(([x, y]) => `<rect x="${x - 26}" y="${y - 12}" width="52" height="24" rx="6" fill="${rgba(P.a, .65)}"/>`).join('')}`), 'inset:0');
    const ag = L.querySelector('.ag');
    const gota = (s2, col) => svg(s2 * .72, s2, `<path d="M18 2C10 14 3 22 3 31a15 15 0 0030 0C33 22 26 14 18 2z" fill="${col}"/><ellipse cx="12" cy="30" rx="3" ry="5" fill="#ffffff" opacity=".55"/>`, '0 0 36 48');
    const gs = Array.from({length: 12}, (_, j) => ({e: capa(L, gota(26 + r() * 22, rgba(j % 3 ? agua : P.a, .7)), `left:${j % 2 ? 1720 + r() * 120 : 110 + r() * 120}px;top:0`), y0: r() * 1200, vel: 40 + r() * 40, f: r() * 6}));
    const mx = v % 2 ? 230 : 1530, my = v % 3 ? 40 : 880;
    const man = capa(L, svg(150, 150, `<circle cx="75" cy="75" r="66" fill="${rgba(CLARO ? '#ffffff' : P.sup, .8)}" stroke="${rgba(P.a, .8)}" stroke-width="8"/>${Array.from({length: 9}, (_, j) => { const a2 = (-225 + j * 33.75) * Math.PI / 180; return `<line x1="${75 + 46 * Math.cos(a2)}" y1="${75 + 46 * Math.sin(a2)}" x2="${75 + 56 * Math.cos(a2)}" y2="${75 + 56 * Math.sin(a2)}" stroke="${CLARO ? P.ink : '#ffffff'}" stroke-width="3" opacity=".6"/>`; }).join('')}<line class="aguja" x1="75" y1="75" x2="75" y2="28" stroke="${P.a}" stroke-width="5" stroke-linecap="round"/><circle cx="75" cy="75" r="8" fill="${P.a}"/>`, '0 0 150 150'), `left:${mx}px;top:${my}px;opacity:.85`);
    const aguja = man.querySelector('.aguja');
    return (t) => {
      ag.style.strokeDashoffset = String(-t * 120);
      gs.forEach((q) => { const y = ((q.y0 + t * q.vel) % 1250 + 1250) % 1250 - 80; q.e.style.transform = `translate(${Math.sin(t * .7 + q.f) * 8}px,${y}px)`; });
      aguja.setAttribute('transform', `rotate(${(-60 + 100 * (.5 + .5 * Math.sin(t * .6)) + Math.sin(t * 9) * 2).toFixed(1)} 75 75)`);
    };
  },
};
X.alMontar.push(({bg: B}) => {
  const L = $('<div class="kbg"></div>'); B.appendChild(L); L.style.background = P.bg;
  if (VER.fondo === 'pastel') { const fp = FIRMA.pastel(L), fi2 = FIRMA[K.firma] ? FIRMA[K.firma](L) : null; L.appendChild($('<div class="vig" style="opacity:.25"></div>')); ups.push((t) => { fp(t); if (fi2) fi2(t); }); return; }
  const GRAF = K.fondo === 'grafico';  // 23 nov: Matemáticas no lleva foto de fondo, lleva un fondo gráfico vivo del nicho (colores del curso principal)
  if (GRAF) L.style.background = `radial-gradient(1500px 1000px at 28% 18%,${P.sup},${P.bg} 72%)`;
  const k = GRAF ? null : fotoFondo(); let foto = null;
  if (k) foto = capa(L, '', `left:-60px;top:-40px;width:2040px;height:1160px;background:url("${IM[k].src}") center/cover no-repeat;filter:blur(${CLARO ? 2 : 1.5}px) saturate(1.06)`);
  // velo: la foto se ve y el texto se lee (más denso del lado donde suelen ir los títulos)
  if (!GRAF) capa(L, '', `inset:0;background:linear-gradient(100deg,${rgba(P.bg, CLARO ? .86 : .82)} 0%,${rgba(P.bg, CLARO ? .62 : .5)} 48%,${rgba(P.bg, CLARO ? .74 : .66)} 100%)`);
  const fi = FIRMA[K.firma] ? FIRMA[K.firma](L) : null;
  L.appendChild($('<div class="vig"></div>'));
  ups.push((t) => { if (foto) foto.style.transform = `scale(${1.04 + .035 * Math.sin(t * .07)}) translate(${Math.sin(t * .05) * 22}px,${Math.cos(t * .04) * 12}px)`; if (fi) fi(t); });
});
X.alSeek.push((t) => ups.forEach((u) => u(t)));

// ---------------- ESCENAS: fuera los fondos de otros nichos, objetos reales del nicho, vocabulario y ráfagas ----------------
const rel = (cam, e) => { const q = cam.getBoundingClientRect(), w = e.getBoundingClientRect(), s = q.width / 1920 || 1; return {l: (w.left - q.left) / s, t: (w.top - q.top) / s, r: (w.right - q.left) / s, b: (w.bottom - q.top) / s, w: w.width / s, h: w.height / s}; };
const choca = (p, q, m = 18) => p.l - m < q.r && p.r + m > q.l && p.t - m < q.b && p.b + m > q.t;
const ocupado = (cam) => [...cam.querySelectorAll('.T,.P,.K,.chip,.fila,.btn,.bt,.num,.call,.ped,h4,.ej,.vid,img')].map((e) => rel(cam, e)).filter((q) => q.w * q.h > 60);
const PAL = (K.vocab || []).map(([re, nv]) => [new RegExp(re, 'gi'), nv]);
const vocab = (raiz) => { if (!PAL.length) return; const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { let t = n.nodeValue; if (!t || t.length < 4) continue; PAL.forEach(([re, nv]) => { t = t.replace(re, (m) => (m === m.toUpperCase() ? nv.toUpperCase() : nv)); }); if (t !== n.nodeValue) n.nodeValue = t; } };
const objetos = () => Array.from({length: 8}, (_, j) => (VER.ilus ? 'ki' : 'ko') + (j + 1)).filter((k) => IM[k] && IM[k].ok);  // ilus: solo las ilustraciones 3D (nunca se mezclan con fotos)  // se miden al armar cada escena (las imágenes cargan después)
const SIMB = {ondas: ['♪', '♫', '♬', '♩'], burbujas: ['♥', '★', '♥', '✿'], formulas: ['+', '×', '=', 'π', '√', '÷', '∑'], mates: ['+', '×', '=', 'π', '√', '÷', '%', '∑', '★'],
  campos: ['λ', 'Ω', 'Δ', '∞', 'π', '★'], viajes: ['★', '♥', '★', '✦'], respira: ['✿', '❀', '✦', '♥'], cirilico: ['Я', 'Ж', 'Д', 'Ф', 'Щ', '★'],
  cuerdas: ['♪', '♫', '★', '♬', '✦'], lienzo: ['✦', '★', '♥', '●', '▲', '■'], tuberia: ['✦', '★', '●', '◆']}[K.firma] || ['★'];
function rafaga(c, x, y, at) { const {cam, tl} = c;
  for (let j = 0; j < 14; j++) { const e = $(`<i class="kel" style="position:absolute;left:${x}px;top:${y}px;font-style:normal;font-family:${LET.fk},serif;font-weight:700;font-size:${34 + r() * 40}px;color:${[P.a, P.c, P.ink][j % 3]};z-index:3;pointer-events:none">${SIMB[j % SIMB.length]}</i>`);
    cam.appendChild(e); const ang = -Math.PI / 2 + (r() - .5) * 2.2, d = 180 + r() * 260;
    tl.fromTo(e, {x: 0, y: 0, opacity: 0, scale: .4, rotation: (r() - .5) * 60}, {x: Math.cos(ang) * d, y: Math.sin(ang) * d, opacity: .95, scale: 1, duration: .9, ease: 'power2.out'}, at + j * .03);
    tl.to(e, {opacity: 0, y: '-=60', duration: .7, ease: 'power1.in'}, at + .95 + j * .03); } }
X.alEscena.push((c) => {
  const {cam, tl, sc, i} = c;
  vocab(cam);
  // 1) los diseños traían el fondo de su nicho de origen (madera de despacho, mármol de tribunal, negro de keynote…): fuera
  [...cam.children].forEach((e) => { if (e.classList.contains('kel')) return; const q = rel(cam, e);
    if (q.w >= 1780 && q.h >= 1000 && e.children.length < 8 && !e.querySelector('img,.T,.P,.K,.num,.chip,.btn,.bt,.app,.papel,.vid,canvas') && !String(e.textContent || '').trim()) e.style.display = 'none'; });
  // 1b) Matemáticas: el tablero en perspectiva del diseño Tablero se vuelve una hoja cuadriculada con sus ejes (nada de ajedrez)
  if (K.fondo === 'grafico') [...cam.querySelectorAll('div')].forEach((e) => { if (e.children.length !== 64 || getComputedStyle(e).display !== 'grid') return;
    [...e.children].forEach((ch) => { ch.style.background = 'transparent'; });
    const gl = CLARO ? rgba(P.a, .3) : rgba('#ffffff', .2);
    Object.assign(e.style, {background: `${rgba(CLARO ? '#ffffff' : P.sup, .55)}`, backgroundImage: `linear-gradient(${rgba(P.a, .7)} 6px,transparent 6px),linear-gradient(90deg,${rgba(P.a, .7)} 6px,transparent 6px),linear-gradient(${gl} 2px,transparent 2px),linear-gradient(90deg,${gl} 2px,transparent 2px)`,
      backgroundSize: '100% 100%,100% 100%,53px 53px,53px 53px', backgroundPosition: '0 50%,50% 0,0 0,0 0', backgroundRepeat: 'no-repeat,no-repeat,repeat,repeat', borderColor: P.a});
    const sh = e.nextElementSibling; if (sh && /rgba\(0, 0, 0/.test(sh.style.background || '')) sh.style.background = `linear-gradient(180deg,${P.bg} 0%,transparent 22%)`; });
  // 1c) 7 dic: en los nichos nuevos (física, airbnb, yoga facial, ruso) el tablero en perspectiva del diseño Tablero se quita (era de ajedrez)
  if (['campos', 'viajes', 'respira', 'cirilico', 'cuerdas', 'lienzo', 'tuberia'].includes(K.firma)) [...cam.querySelectorAll('div')].forEach((e) => { if (e.children.length !== 64 || getComputedStyle(e).display !== 'grid') return;
    e.style.display = 'none'; const sh = e.nextElementSibling; if (sh && !sh.children.length && !String(sh.textContent || '').trim()) sh.style.display = 'none'; });
  // 2) objetos reales del nicho en las orillas, solo donde no tapan nada (se mide con la escena ya armada)
  const OBJ = objetos();
  if (OBJ.length) {
    tl.time(Math.min(2.6, c.D * .62), true); const ocup = ocupado(cam); tl.time(0, true);
    const lugares = [[-40, 790, 300], [1660, 800, 290], [-30, -20, 250], [1690, -30, 250], [1700, 380, 230], [-50, 390, 230]];  // nunca abajo al centro: ahí suelen ir el precio y los textos
    const n = 2 + (i % 2); let puestos = 0;
    for (let j = 0; j < lugares.length && puestos < n; j++) {
      const [x, y, s] = lugares[(j + i) % lugares.length], box = {l: x, t: y, r: x + s, b: y + s};
      if (ocup.some((q) => choca(q, box))) continue;
      const k = OBJ[(i * 2 + j + v) % OBJ.length];
      const e = $(`<div class="kel" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;display:flex;align-items:center;justify-content:center;z-index:1"><img src="${IM[k].src}" style="max-width:100%;max-height:100%;filter:drop-shadow(0 26px 30px rgba(0,0,0,${CLARO ? .22 : .5}))"></div>`);
      cam.insertBefore(e, cam.firstChild); puestos++;
      const rot = (j % 2 ? 1 : -1) * (6 + j * 4);
      tl.fromTo(e, {scale: .4, opacity: 0, rotation: rot * 2.5, y: 40}, {scale: 1, opacity: 1, rotation: rot, y: 0, duration: .9, ease: 'back.out(1.5)'}, .15 + j * .14);
      tl.to(e, {y: '-=14', rotation: rot + (j % 2 ? 3 : -3), duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: Math.ceil(c.D / 2.4) + 1}, 1.1);
    }
  }
  // 3) ráfaga del nicho en los momentos clave (compra, revelación del pack, precio y cierre)
  if (['felicita', 'revela', 'precio', 'cta2'].includes(sc.c)) rafaga(c, sc.c === 'felicita' ? 960 : 1500, sc.c === 'felicita' ? 420 : 760, sc.c === 'precio' ? 1.2 : .7);
});

// ---------------- TRANSICIONES DEL NICHO ----------------
const FXel = {};
const una = (k, FX, html) => { if (!FXel[k]) { FXel[k] = $(html); FX.appendChild(FXel[k]); } return FXel[k]; };
X.TRX.onda = ({M, t, FX}) => { // canto: una ola rosa con forma de onda de voz cruza la pantalla
  const e = una('onda', FX, `<div class="abs" style="left:0;top:0;width:2700px;height:1080px;z-index:5;transform:translateX(-2700px)"><div style="position:absolute;left:300px;top:0;width:2400px;height:1080px;background:linear-gradient(90deg,${P.a},${P.c} 45%,${P.bg})"></div>${svg(320, 1080, `<path d="M320 0C140 90 300 180 140 270S300 450 140 540 300 720 140 810 300 990 140 1080H320Z" fill="${P.a}"/>`, '0 0 320 1080')}</div>`);
  M.fromTo(e, {x: -2700}, {x: -350, duration: .34, ease: 'power3.in'}, t - .34); M.to(e, {x: 2100, duration: .4, ease: 'power3.out'}, t + .02); M.set(e, {x: -2700}, t + .5);
  return {on: t - .02, off: t + .02}; };
X.TRX.reflector = ({M, el, t, FX}) => { // canto: la escena nueva se abre como un reflector que se enciende
  const ring = una('ref', FX, `<div class="abs" style="left:960px;top:500px;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;box-shadow:0 0 0 6px ${rgba(P.c, .9)},0 0 80px 30px ${rgba(P.a, .55)};z-index:5;opacity:0"></div>`);
  M.fromTo(el, {clipPath: 'circle(0% at 50% 46%)'}, {clipPath: 'circle(75% at 50% 46%)', duration: .5, ease: 'power2.inOut'}, t - .3); M.set(el, {clipPath: 'none'}, t + .22);
  M.fromTo(ring, {scale: 1, opacity: 1}, {scale: 230, opacity: 0, duration: .55, ease: 'power2.out'}, t - .3);
  return {on: t - .3, off: t + .22}; };
X.TRX.nube = ({M, t, FX}) => { // bebés: una nube suave y esponjosa pasa y deja la escena nueva
  const e = una('nube', FX, `<div class="abs" style="left:0;top:0;width:2900px;height:1080px;z-index:5;transform:translateX(-2900px)"><div style="position:absolute;inset:0 0 0 420px;background:${CLARO ? '#ffffff' : P.sup}"></div>${[[300, 80, 260], [210, 330, 300], [330, 600, 280], [230, 860, 300], [120, 1060, 260]].map(([x, y, s]) => `<i style="position:absolute;left:${x}px;top:${y - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:${CLARO ? '#ffffff' : P.sup}"></i>`).join('')}<div style="position:absolute;inset:0 0 0 420px;background:radial-gradient(circle at 30% 40%,${rgba(P.a, .18)},transparent 50%),radial-gradient(circle at 70% 70%,${rgba(P.c, .18)},transparent 50%)"></div></div>`);
  M.fromTo(e, {x: -2900}, {x: -420, duration: .38, ease: 'power2.in'}, t - .38); M.to(e, {x: 2100, duration: .44, ease: 'power2.out'}, t + .02); M.set(e, {x: -2900}, t + .55);
  return {on: t - .02, off: t + .02}; };
X.TRX.burbuja = ({M, el, t, FX}) => { // bebés: una burbuja crece desde abajo y trae la escena nueva
  const bu = una('bur', FX, `<div class="abs" style="left:960px;top:1000px;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffff,${rgba(P.a, .5)} 60%,transparent 72%);z-index:5;opacity:0"></div>`);
  M.fromTo(el, {clipPath: 'circle(0% at 50% 92%)'}, {clipPath: 'circle(130% at 50% 92%)', duration: .55, ease: 'power2.inOut'}, t - .32); M.set(el, {clipPath: 'none'}, t + .24);
  M.fromTo(bu, {scale: 1, opacity: .9}, {scale: 80, opacity: 0, duration: .6, ease: 'power2.out'}, t - .32);
  return {on: t - .32, off: t + .24}; };
X.TRX.tiza = ({M, t, FX}) => { // matemáticas: un borrador de pizarrón con gis barre la pantalla
  const e = una('tiza', FX, `<div class="abs" style="left:-2700px;top:-300px;width:2500px;height:1680px;z-index:5;transform:skewX(-12deg);background:${CLARO ? '#2b3446' : '#3a4558'};box-shadow:0 0 120px rgba(0,0,0,.6)"><div style="position:absolute;inset:0;background:repeating-linear-gradient(92deg,rgba(255,255,255,.05) 0 3px,transparent 3px 11px)"></div><div style="position:absolute;right:0;top:0;bottom:0;width:30px;background:${P.a}"></div></div>`);
  M.fromTo(e, {x: 0}, {x: 2600, duration: .32, ease: 'power3.in'}, t - .32); M.to(e, {x: 5200, duration: .36, ease: 'power3.out'}, t + .02); M.set(e, {x: 0}, t + .45);
  return {on: t - .02, off: t + .02}; };
X.TRX.numeros = ({M, t, FX}) => { // matemáticas: una ola amarilla llena de números y símbolos barre la pantalla
  const SY = ['+', '×', '÷', '=', 'π', '√', '%', '2', '5', '9', 'x²', 'Σ'];
  const e = una('num', FX, `<div class="abs" style="left:-2700px;top:-300px;width:2500px;height:1680px;z-index:5;transform:skewX(-10deg);background:${P.a};overflow:hidden;box-shadow:0 0 0 40px ${P.c}">${Array.from({length: 60}, (_, j) => `<b style="position:absolute;left:${(j % 10) * 250 + (Math.floor(j / 10) % 2) * 120}px;top:${Math.floor(j / 10) * 280 + 40}px;font:900 150px Rubik,sans-serif;color:${rgba(j % 3 ? '#ffffff' : P.bg, .38)};transform:skewX(10deg) rotate(${(j * 37) % 40 - 20}deg)">${SY[j % SY.length]}</b>`).join('')}</div>`);
  M.fromTo(e, {x: 0}, {x: 2600, duration: .34, ease: 'power3.in'}, t - .34); M.to(e, {x: 5200, duration: .38, ease: 'power3.out'}, t + .02); M.set(e, {x: 0}, t + .48);
  return {on: t - .02, off: t + .02}; };
X.TRX.cuadricula = ({M, el, t, FX}) => { // matemáticas: la escena nueva se dibuja de arriba abajo sobre una hoja cuadriculada
  const g = una('cua', FX, `<div class="abs" style="left:0;top:0;width:1920px;height:1080px;z-index:5;opacity:0;background:${CLARO ? '#ffffff' : P.sup};background-image:linear-gradient(${rgba(P.a, .25)} 2px,transparent 2px),linear-gradient(90deg,${rgba(P.a, .25)} 2px,transparent 2px);background-size:60px 60px"></div>`);
  M.fromTo(g, {opacity: 0}, {opacity: 1, duration: .16, ease: 'none'}, t - .3); M.to(g, {opacity: 0, duration: .2, ease: 'none'}, t + .08);
  M.fromTo(el, {clipPath: 'inset(0% 0% 100% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .4, ease: 'power2.inOut'}, t - .14); M.set(el, {clipPath: 'none'}, t + .28);
  return {on: t - .14, off: t + .1}; };
// 7 dic 2026: transiciones de Física, Airbnb, Yoga facial y Ruso
X.TRX.orbita = ({M, el, t, FX}) => { // física: un anillo de órbita con su electrón gira y abre la escena nueva desde el centro
  const o = una('orb', FX, `<div class="abs" style="left:960px;top:500px;width:440px;height:440px;margin:-220px 0 0 -220px;z-index:5;opacity:0">${svg(440, 440, `<ellipse cx="220" cy="220" rx="200" ry="74" fill="none" stroke="${P.a}" stroke-width="7"/><ellipse cx="220" cy="220" rx="200" ry="74" fill="none" stroke="${P.c}" stroke-width="5" transform="rotate(60 220 220)"/><circle cx="420" cy="220" r="16" fill="${P.c}" stroke="#fff" stroke-width="4"/><circle cx="220" cy="220" r="26" fill="${P.a}"/>`, '0 0 440 440')}</div>`);
  M.fromTo(o, {opacity: 0, scale: .3, rotation: -120}, {opacity: 1, scale: 1, rotation: 0, duration: .26, ease: 'power2.out'}, t - .36);
  M.to(o, {scale: 7, rotation: 160, opacity: 0, duration: .42, ease: 'power2.in'}, t - .12);
  M.fromTo(el, {clipPath: 'circle(0% at 50% 46%)'}, {clipPath: 'circle(80% at 50% 46%)', duration: .46, ease: 'power2.inOut'}, t - .14); M.set(el, {clipPath: 'none'}, t + .34);
  return {on: t - .14, off: t + .34}; };
X.TRX.pin = ({M, el, t, FX}) => { // airbnb: cae un pin de ubicación, rebota y la escena nueva se abre desde ese punto
  const p = una('pin', FX, `<div class="abs" style="left:960px;top:540px;width:120px;height:160px;margin:-160px 0 0 -60px;z-index:5;opacity:0;filter:drop-shadow(0 16px 18px rgba(0,0,0,.35))">${svg(120, 160, `<path d="M60 156C30 112 4 86 4 56a56 56 0 01112 0c0 30-26 56-56 100z" fill="${P.a}"/><circle cx="60" cy="56" r="20" fill="#ffffff"/>`, '0 0 120 160')}</div>`);
  M.fromTo(p, {y: -700, opacity: 1}, {y: 0, duration: .3, ease: 'bounce.out'}, t - .5);
  M.fromTo(el, {clipPath: 'circle(0% at 50% 50%)'}, {clipPath: 'circle(80% at 50% 50%)', duration: .42, ease: 'power2.inOut'}, t - .16); M.set(el, {clipPath: 'none'}, t + .28);
  M.to(p, {opacity: 0, scale: .4, duration: .2, ease: 'power1.in'}, t - .1);
  return {on: t - .16, off: t + .28}; };
X.TRX.petalo = ({M, t, FX}) => { // yoga facial: una cortina suave de pétalos cruza y deja la escena nueva
  const pe = (x, y, s, g, col) => `<i style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${g}deg)">${svg(s, s, `<path d="M12 2C6 8 6 16 12 22c6-6 6-14 0-20z" fill="${col}"/>`, '0 0 24 24')}</i>`;
  const e = una('pet', FX, `<div class="abs" style="left:0;top:0;width:2900px;height:1080px;z-index:5;transform:translateX(-2900px)"><div style="position:absolute;inset:0 0 0 420px;background:linear-gradient(90deg,${CLARO ? '#ffffff' : P.sup},${P.bg})"></div>${Array.from({length: 22}, (_, j) => pe(60 + (j * 97) % 380, (j * 151) % 1040, 60 + (j % 4) * 26, j * 37, rgba(j % 3 ? P.a : P.c, .9))).join('')}</div>`);
  M.fromTo(e, {x: -2900}, {x: -420, duration: .4, ease: 'power2.in'}, t - .4); M.to(e, {x: 2100, duration: .46, ease: 'power2.out'}, t + .02); M.set(e, {x: -2900}, t + .55);
  return {on: t - .02, off: t + .02}; };
X.TRX.nieve = ({M, t, FX}) => { // ruso: una ventisca blanca con letras cirílicas barre la pantalla
  const AB = ['Я', 'Ж', 'Д', 'Ф', 'Щ', 'Б', 'Ю', 'Л'];
  const e = una('nie', FX, `<div class="abs" style="left:-2700px;top:-300px;width:2500px;height:1680px;z-index:5;transform:skewX(-10deg);background:${CLARO ? '#ffffff' : '#eef3fb'};overflow:hidden;box-shadow:0 0 0 30px ${P.a}">${Array.from({length: 46}, (_, j) => j % 3 ? `<i style="position:absolute;left:${(j * 53) % 2400}px;top:${(j * 137) % 1600}px;width:${10 + (j % 5) * 6}px;height:${10 + (j % 5) * 6}px;border-radius:50%;background:${rgba(P.b, .9)}"></i>` : `<b style="position:absolute;left:${(j * 53) % 2400}px;top:${(j * 137) % 1600}px;font:900 ${90 + (j % 4) * 30}px Rubik,serif;color:${rgba(P.a, .5)}">${AB[j % AB.length]}</b>`).join('')}</div>`);
  M.fromTo(e, {x: 0}, {x: 2600, duration: .34, ease: 'power3.in'}, t - .34); M.to(e, {x: 5200, duration: .38, ease: 'power3.out'}, t + .02); M.set(e, {x: 0}, t + .48);
  return {on: t - .02, off: t + .02}; };
// 19 dic 2026: transiciones de Guitarra y Canva
X.TRX.rasgueo = ({M, el, t, FX}) => { // guitarra: seis cuerdas cruzan la pantalla vibrando (un rasgueo) y abren la escena nueva
  const c = una('ras', FX, `<div class="abs" style="left:0;top:0;width:1920px;height:1080px;z-index:5;opacity:0">${svg(1920, 1080, Array.from({length: 6}, (_, j) => `<path d="M-40 ${300 + j * 96}C480 ${300 + j * 96 - 70} 1440 ${300 + j * 96 + 70} 1960 ${300 + j * 96}" fill="none" stroke="${j < 3 ? P.a : P.c}" stroke-width="${12 - j * 1.4}" stroke-linecap="round"/>`).join(''))}</div>`);
  M.fromTo(c, {opacity: 0, scaleY: .2, skewX: -18}, {opacity: 1, scaleY: 1, skewX: 0, duration: .22, ease: 'power2.out'}, t - .34);
  M.to(c, {scaleY: 2.6, opacity: 0, duration: .36, ease: 'power2.in'}, t - .1);
  M.fromTo(el, {clipPath: 'inset(50% 0% 50% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .42, ease: 'power3.inOut'}, t - .14); M.set(el, {clipPath: 'none'}, t + .3);
  return {on: t - .14, off: t + .3}; };
X.TRX.capas = ({M, el, t, FX}) => { // canva: capas de colores entran una sobre otra como en el editor y dejan la escena nueva
  const cols = [P.a, P.c, '#ffc845', CLARO ? '#ffffff' : P.sup];
  const e = una('cap', FX, `<div class="abs" style="left:0;top:0;width:1920px;height:1080px;z-index:5;pointer-events:none">${cols.map((col, j) => `<div class="cp${j}" style="position:absolute;left:${120 + j * 60}px;top:${90 + j * 50}px;width:${1680 - j * 120}px;height:${900 - j * 100}px;border-radius:28px;background:${col};transform:translateY(1300px)"></div>`).join('')}<div class="cps" style="position:absolute;left:290px;top:230px;width:1340px;height:600px;border:4px solid #8b5cf6;opacity:0"></div></div>`);
  const ps = [...e.querySelectorAll('[class^=cp]')].filter((x) => x.className !== 'cps'), sel = e.querySelector('.cps');
  ps.forEach((p, j) => { M.fromTo(p, {y: 1300}, {y: 0, duration: .22, ease: 'power3.out'}, t - .42 + j * .05); M.to(p, {y: -1300, duration: .26, ease: 'power3.in'}, t + .02 + (ps.length - 1 - j) * .04); M.set(p, {y: 1300}, t + .5); });
  M.fromTo(sel, {opacity: 0, scale: .9}, {opacity: 1, scale: 1, duration: .14}, t - .2); M.to(sel, {opacity: 0, duration: .12}, t + .02);
  return {on: t - .02, off: t + .02}; };
X.TRX.agua = ({M, el, t, FX}) => { // plomería: una ola de agua sube por la pantalla y deja la escena nueva
  const e = una('agu', FX, `<div class="abs" style="left:0;top:0;width:1920px;height:1500px;z-index:5;transform:translateY(1100px)">${svg(1920, 1500, `<path d="M0 120Q240 40 480 120T960 120T1440 120T1920 120V1500H0z" fill="${P.c}"/><path d="M0 190Q240 110 480 190T960 190T1440 190T1920 190V1500H0z" fill="${P.a}" opacity=".9"/>${Array.from({length: 14}, (_, j) => `<circle cx="${(j * 149) % 1900}" cy="${260 + (j * 97) % 900}" r="${8 + (j % 4) * 6}" fill="#ffffff" opacity=".35"/>`).join('')}`, '0 0 1920 1500')}</div>`);
  M.fromTo(e, {y: 1100}, {y: -200, duration: .36, ease: 'power2.in'}, t - .36); M.to(e, {y: -1600, duration: .36, ease: 'power2.out'}, t); M.set(e, {y: 1100}, t + .4);
  return {on: t - .02, off: t + .02}; };
})();
