// MUNDOS DEL NICHO para el video del Marketplace (motor mkt) · 23 nov 2026
// Christian (23 nov, Dibujo): «me lo hiciste con todo el diseño y estilo de DJ… eso no puede volver a pasar». Los 5 directores del
// motor mkt (Club, Vinilo, Cabina, Cartel, Cine) nacieron en DJ: láseres, disco de vinilo, decks con BPM, ondas de audio, ecualizador.
// Este archivo pone el NICHO encima de cada director: colores, letras, fondo animado, objetos, textos de las ventanas, transiciones
// y el objeto que gira (en vez del disco). Lo que cuenta cada escena (módulos, logros, alumnos, garantía) lo sigue armando mkt.js.
// Un nicho nuevo = una entrada nueva en MUNDOS. Si el nicho no está aquí, el panel NO deja generar los videos (regla V8).
(() => {
const rgba = (hex, a) => { const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const svg = (w, h, inner, st = '', vb) => `<svg width="${w}" height="${h}" viewBox="${vb || `0 0 ${w} ${h}`}" style="overflow:visible;${st}">${inner}</svg>`;
const engranePath = (R0, n) => { const ri = R0 * .8, w = Math.PI / n; let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; [[ri, a - w * .55], [R0, a - w * .32], [R0, a + w * .32], [ri, a + w * .55]].forEach(([rr, aa], j) => { d += (i === 0 && j === 0 ? 'M' : 'L') + (rr * Math.cos(aa)).toFixed(1) + ' ' + (rr * Math.sin(aa)).toFixed(1); }); }
  const h = R0 * .32; return d + 'Z' + `M${h} 0A${h} ${h} 0 1 0 ${-h} 0A${h} ${h} 0 1 0 ${h} 0Z`; };
// objetos del nicho (SVG; los mismos del kit de la Fábrica)
const ICO = {
  lapiz: (s, col) => svg(s, s * .14, `<path d="M18 2h150v24H18z" fill="${col}"/><path d="M18 10h150M18 18h150" stroke="rgba(0,0,0,.14)" stroke-width="2"/><path d="M168 2l26 12-26 12z" fill="#e9c9a0"/><path d="M186 10l8 4-8 4z" fill="#2b2b2b"/><rect x="4" y="1" width="16" height="26" rx="2" fill="#b9bdc3"/><path d="M4 1h-2a4 4 0 0 0 0 26h2z" fill="#f29bb0"/>`, '', '0 0 200 28'),
  goma: (s, col) => svg(s, s * .5, `<rect x="2" y="2" width="96" height="46" rx="10" fill="#f6d3db"/><rect x="2" y="2" width="44" height="46" rx="10" fill="${col}"/><rect x="36" y="2" width="12" height="46" fill="${col}"/>`, '', '0 0 100 50'),
  regla: (s, col) => svg(s, s * .16, `<rect x="0" y="0" width="300" height="48" rx="4" fill="${col}" opacity=".92"/>${Array.from({length: 29}, (_, j) => `<path d="M${10 + j * 10} 0v${j % 5 ? 12 : 22}" stroke="rgba(0,0,0,.5)" stroke-width="2"/>`).join('')}`, '', '0 0 300 48'),
  pincel: (s, col) => svg(s, s * .12, `<path d="M0 10h120l10-4v16l-10-4H0z" fill="#3b2b22"/><rect x="128" y="3" width="30" height="22" rx="3" fill="#c9ccd1"/><path d="M158 4c24 0 40 6 46 10-6 4-22 10-46 10z" fill="${col}"/>`, '', '0 0 210 28'),
  paleta: (s, bg, cols) => svg(s, s * .8, `<path d="M60 4C24 4 2 28 2 52s20 44 52 44c12 0 14-10 8-18s0-16 12-16h12c14 0 22-8 22-22C108 20 90 4 60 4z" fill="#e8d5b5"/><circle cx="74" cy="64" r="9" fill="${bg}"/>${[[30, 30], [56, 20], [84, 30], [26, 58], [44, 78]].map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="9" fill="${cols[j % cols.length]}"/>`).join('')}`, '', '0 0 110 100'),
  sacapuntas: (s, col) => svg(s * .7, s * .5, `<rect x="2" y="6" width="60" height="38" rx="6" fill="${col}"/><path d="M14 18l26 7-26 7z" fill="#2b2b2b"/><rect x="40" y="10" width="18" height="30" rx="3" fill="#c9ccd1"/>`, '', '0 0 64 50'),
  engrane: (s, col, n = 12) => svg(s, s, `<g transform="translate(${s / 2} ${s / 2})"><path class="gira" d="${engranePath(s / 2, n)}" fill="${col}" fill-rule="evenodd"/></g>`),
  llave: (s, col) => svg(s, s * .3, `<g fill="${col}"><rect x="34" y="22" width="132" height="16" rx="7"/><path fill-rule="evenodd" d="M28 6a24 24 0 1 0 .1 0ZM2 23H30V37H2Z"/><path fill-rule="evenodd" d="M174 7a23 23 0 1 0 .1 0ZM174 18a12 12 0 1 0 .1 0Z"/></g>`, '', '0 0 200 60'),
  tuerca: (s, col, bg) => svg(s, s, `<path d="M50 4l40 23v46L50 96 10 73V27z" fill="${col}"/><circle cx="50" cy="50" r="19" fill="${bg}"/>`, '', '0 0 100 100'),
  bujia: (s, col) => svg(s * .36, s, `<rect x="14" y="0" width="22" height="40" rx="4" fill="#e9e9ea"/><rect x="6" y="40" width="38" height="34" rx="3" fill="${col}"/><path d="M6 46h38M6 54h38M6 62h38" stroke="rgba(0,0,0,.35)" stroke-width="3"/><rect x="12" y="74" width="26" height="40" fill="#c9ccd1"/><path d="M12 82h26M12 92h26M12 102h26" stroke="#8b9097" stroke-width="3"/><path d="M25 114v14h10" fill="none" stroke="#c9ccd1" stroke-width="4"/>`, '', '0 0 50 140'),
  llanta: (s, col) => svg(s, s, `<circle cx="50" cy="50" r="46" fill="#151618"/><circle cx="50" cy="50" r="46" fill="none" stroke="#2a2c30" stroke-width="8" stroke-dasharray="6 5"/><circle cx="50" cy="50" r="28" fill="${col}"/><g class="gira" style="transform-origin:50px 50px">${[0, 72, 144, 216, 288].map((a) => `<rect x="47" y="25" width="6" height="22" rx="3" fill="rgba(0,0,0,.45)" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="7" fill="#151618"/>`, '', '0 0 100 100'),
  carro: (w, col) => svg(w, w * .36, `<ellipse cx="210" cy="140" rx="196" ry="9" fill="rgba(0,0,0,.45)"/><path d="M18 108L26 82Q32 68 52 64L122 57Q152 30 198 24L262 22Q302 24 332 52L374 60Q400 65 406 86L410 106Q410 118 398 120L24 120Q12 118 18 108Z" fill="${col}"/><path d="M140 57Q164 36 200 32L254 31Q286 33 306 55Z" fill="#0f151c"/><rect x="392" y="72" width="16" height="12" rx="4" fill="#fff3c4"/><rect x="18" y="74" width="12" height="14" rx="3" fill="#ff3b30"/>${[100, 322].map((cx) => `<g class="rueda" style="transform-origin:${cx}px 114px"><circle cx="${cx}" cy="114" r="31" fill="#111214"/><circle cx="${cx}" cy="114" r="19" fill="#c9ccd1"/>${[0, 72, 144, 216, 288].map((a) => `<rect x="${cx - 3}" y="97" width="6" height="15" rx="3" fill="#6d727a" transform="rotate(${a} ${cx} 114)"/>`).join('')}</g>`).join('')}`, '', '0 0 420 150'),
  // canto (23 nov 2026)
  micro: (s, col) => svg(s * .42, s, `<rect x="6" y="2" width="72" height="104" rx="36" fill="#2a2a2e"/><g fill="rgba(255,255,255,.16)">${Array.from({length: 40}, (_, j) => `<circle cx="${16 + (j % 5) * 13}" cy="${14 + Math.floor(j / 5) * 11}" r="2.6"/>`).join('')}</g><rect x="4" y="58" width="76" height="10" rx="5" fill="${col}"/><path d="M42 106v44" stroke="${col}" stroke-width="10"/><path d="M14 92c0 22 12 34 28 34s28-12 28-34" fill="none" stroke="${col}" stroke-width="7"/><rect x="18" y="150" width="48" height="10" rx="5" fill="${col}"/>`, '', '0 0 84 200'),
  audifonos: (s, col) => svg(s, s * .9, `<path d="M18 82V60a52 52 0 0 1 104 0v22" fill="none" stroke="#2b2b30" stroke-width="12" stroke-linecap="round"/><rect x="4" y="70" width="30" height="46" rx="12" fill="${col}"/><rect x="106" y="70" width="30" height="46" rx="12" fill="${col}"/>`, '', '0 0 140 126'),
  nota: (s, col) => svg(s * .7, s, `<ellipse cx="22" cy="84" rx="20" ry="14" fill="${col}" transform="rotate(-20 22 84)"/><path d="M40 80V8c18 6 30 16 30 34" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`, '', '0 0 72 100'),
  // ajedrez (24 nov 2026): piezas Staunton de perfil (s = alto), el reloj de torneo y un tablero visto de arriba
  pieza: (tipo, s, col, borde) => { const B = 'M18 156H82V146Q82 137 72 135', st = borde ? ` stroke="${borde}" stroke-width="2.5"` : '';
    const D = {
      peon: `${B}L64 132Q57 112 60 96H68V88H32V96H40Q43 112 36 132L28 135Q18 137 18 146Z M50 50a17 17 0 1 0 .1 0Z`,
      torre: `${B}L67 96H74V62H64V72H56V62H44V72H36V62H26V96H33L28 135Q18 137 18 146Z`,
      alfil: `${B}L62 104H70V96H30V104H38L28 135Q18 137 18 146Z M50 34C66 48 71 70 62 90H38C29 70 34 48 50 34Z M50 22a7 7 0 1 0 .1 0Z`,
      dama: `${B}L62 100H70V92H30V100H38L28 135Q18 137 18 146Z M31 90L23 50L38 70L43 40L50 66L57 40L62 70L77 50L69 90Z M23 46a5 5 0 1 0 .1 0ZM43 36a5 5 0 1 0 .1 0ZM57 36a5 5 0 1 0 .1 0ZM77 46a5 5 0 1 0 .1 0Z`,
      rey: `${B}L62 100H70V92H30V100H38L28 135Q18 137 18 146Z M33 90C27 72 30 56 50 52C70 56 73 72 67 90Z M46 18H54V30H64V38H54V50H46V38H36V30H46Z`,
      caballo: 'M20 156H84V146Q84 137 74 135L72 118C79 96 77 70 62 50C55 40 44 33 34 31L36 42C27 45 19 56 15 69C13 76 18 80 25 78C32 76 37 73 42 75C35 87 29 101 31 118L29 135Q20 137 20 146Z',
    };
    const ojo = tipo === 'caballo' ? `<circle cx="38" cy="52" r="3.5" fill="rgba(0,0,0,.55)"/>` : '';
    return svg(s * .64, s, `<path d="${D[tipo] || D.peon}" fill="${col}" fill-rule="nonzero"${st}/>${ojo}`, '', '0 0 100 160'); },
  // reloj de ajedrez de dos caras; .ag1 y .ag2 son las agujas (se giran desde fondo())
  reloj: (s, col, cara) => svg(s, s * .62, `<rect x="6" y="40" width="288" height="140" rx="18" fill="${col}"/><rect x="58" y="22" width="44" height="22" rx="6" fill="${col}"/><rect x="198" y="16" width="44" height="28" rx="6" fill="${col}"/>
    ${[78, 222].map((cx, j) => `<circle cx="${cx}" cy="110" r="52" fill="${cara}" stroke="rgba(0,0,0,.35)" stroke-width="4"/>${Array.from({length: 12}, (_, k) => { const a = k * Math.PI / 6; return `<path d="M${cx + Math.cos(a) * 44} ${110 + Math.sin(a) * 44}L${cx + Math.cos(a) * 50} ${110 + Math.sin(a) * 50}" stroke="#222" stroke-width="3"/>`; }).join('')}<g class="ag${j + 1}" style="transform-origin:${cx}px 110px"><path d="M${cx - 3} 110L${cx} 66L${cx + 3} 110Z" fill="#c0392b"/></g><circle cx="${cx}" cy="110" r="5" fill="#222"/>`).join('')}`, '', '0 0 300 186'),
  // tablero 8×8 visto de arriba (claras, oscuras), con o sin coordenadas
  tablero: (s, cl, os, coord) => svg(s, s, `${Array.from({length: 64}, (_, k) => { const f = Math.floor(k / 8), c = k % 8; return `<rect x="${c * 100}" y="${f * 100}" width="100" height="100" fill="${(f + c) % 2 ? os : cl}"/>`; }).join('')}${coord ? 'abcdefgh'.split('').map((l, j) => `<text x="${j * 100 + 88}" y="794" font-family="Manrope" font-weight="700" font-size="20" fill="${j % 2 ? cl : os}">${l}</text>`).join('') + Array.from({length: 8}, (_, j) => `<text x="6" y="${j * 100 + 24}" font-family="Manrope" font-weight="700" font-size="20" fill="${j % 2 ? cl : os}">${8 - j}</text>`).join('') : ''}`, '', '0 0 800 800'),
  // legal (24 nov 2026): mazo de juez, bloque de sonido, balanza, columna, sello de lacre, pluma y carpeta de expediente
  mazo: (s, wood, gold) => svg(s, s * 1.25, `<g class="golpe" style="transform-origin:80px 190px"><rect x="71" y="62" width="18" height="128" rx="9" fill="${wood}"/><rect x="71" y="62" width="18" height="128" rx="9" fill="url(#vt)" opacity=".5"/><rect x="8" y="16" width="144" height="56" rx="16" fill="${wood}"/><rect x="8" y="16" width="144" height="18" rx="9" fill="rgba(255,255,255,.12)"/><rect x="8" y="16" width="22" height="56" rx="8" fill="${gold}"/><rect x="130" y="16" width="22" height="56" rx="8" fill="${gold}"/><rect x="62" y="20" width="10" height="48" fill="${gold}" opacity=".85"/><rect x="88" y="20" width="10" height="48" fill="${gold}" opacity=".85"/></g><defs><linearGradient id="vt" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>`, '', '0 0 160 200'),
  bloque: (s, wood, gold) => svg(s, s * .32, `<ellipse cx="100" cy="52" rx="96" ry="12" fill="rgba(0,0,0,.45)"/><rect x="18" y="18" width="164" height="30" rx="8" fill="${wood}"/><ellipse cx="100" cy="18" rx="82" ry="14" fill="${wood}"/><ellipse cx="100" cy="18" rx="82" ry="14" fill="none" stroke="${gold}" stroke-width="4"/>`, '', '0 0 200 64'),
  balanza: (s, col, base) => svg(s, s * .9, `<rect x="96" y="34" width="8" height="128" fill="${col}"/><path d="M62 172h76l-10-14H72z" fill="${base || col}"/><circle cx="100" cy="26" r="10" fill="${col}"/><g class="brazo" style="transform-origin:100px 40px"><path d="M14 40H186" stroke="${col}" stroke-width="7" stroke-linecap="round"/><g class="pi"><path d="M14 40L-6 104M14 40L34 104" stroke="${col}" stroke-width="2.5"/><path d="M-14 104h56c-4 16-16 22-28 22s-24-6-28-22z" fill="${col}"/></g><g class="pd"><path d="M186 40L166 104M186 40L206 104" stroke="${col}" stroke-width="2.5"/><path d="M158 104h56c-4 16-16 22-28 22s-24-6-28-22z" fill="${col}"/></g></g>`, '', '-20 0 240 180'),
  columna: (s, col, sombra) => svg(s * .3, s, `<rect x="0" y="0" width="120" height="22" fill="${col}"/><path d="M6 22h108l-8 18H14z" fill="${col}"/><circle cx="14" cy="34" r="11" fill="none" stroke="${col}" stroke-width="6"/><circle cx="106" cy="34" r="11" fill="none" stroke="${col}" stroke-width="6"/><rect x="18" y="40" width="84" height="320" fill="${col}"/>${[30, 46, 62, 78, 94].map((x) => `<path d="M${x} 46v308" stroke="${sombra}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M10 360h100v14H10zM2 374h116v26H2z" fill="${col}"/>`, '', '0 0 120 400'),
  sello: (s, col, ink) => svg(s, s, `<path d="${Array.from({length: 24}, (_, j) => { const a = j / 24 * Math.PI * 2, r = j % 2 ? 46 : 50; return (j ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1); }).join('')}Z" fill="${col}"/><circle cx="50" cy="50" r="34" fill="none" stroke="${ink}" stroke-width="2.5" opacity=".7"/><path d="M50 30v34M34 38h32M34 38l-7 15h14zM66 38l-7 15h14zM42 66h16" fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round" opacity=".85"/>`, '', '0 0 100 100'),
  pluma: (s, col, gold) => svg(s, s * .16, `<path d="M0 16L150 6Q168 6 168 16T150 26L0 16Z" fill="${col}"/><rect x="40" y="10" width="10" height="12" fill="${gold}"/><path d="M168 10l34 6-34 6z" fill="${gold}"/><path d="M178 16h20" stroke="rgba(0,0,0,.4)" stroke-width="1.5"/>`, '', '0 0 204 32'),
  carpeta: (s, col, papel) => svg(s, s * .78, `<path d="M4 18h70l14 14h108v126H4z" fill="${col}"/><rect x="14" y="30" width="172" height="118" fill="${papel}" transform="rotate(-2 100 90)"/>${[52, 70, 88, 106, 124].map((y) => `<path d="M30 ${y}h${y === 124 ? 80 : 140}" stroke="rgba(0,0,0,.18)" stroke-width="4" transform="rotate(-2 100 90)"/>`).join('')}<path d="M4 44h192v114H4z" fill="${col}" opacity=".92"/><rect x="70" y="80" width="60" height="14" rx="3" fill="rgba(255,255,255,.75)"/>`, '', '0 0 200 160'),
};
const P = (bg, ink, mut, a, b, c, sobre, panel, line, sombra, ft, fw, fb, fm, tt, ls, rad) => ({bg, ink, mut, a, b, c, sobre, panel, line, sombra, ft, fw, fb, fm, tt, ls, rad, acc: `linear-gradient(90deg,${a},${c},${a})`});

// ======================= DIBUJO =======================
const DIBUJO = {
  nombres: ['Mesa de dibujo', 'Rueda de color', 'App de dibujo', 'Cuaderno de bocetos', 'Galería'],
  pal: [
    P('#f3ede1', '#1f1c1a', '#5f584f', '#2747c9', '#e4572e', '#f2a900', '#ffffff', 'rgba(39,71,201,.07)', 'rgba(39,71,201,.32)', 'rgba(80,60,30,.30)', 'Fraunces', 700, 'DMSans', 'DMSans', 'none', '-.015em', '14px'),
    P('#1b1512', '#f6efe4', '#c9bba8', '#f2a03d', '#e4572e', '#ffc86b', '#1b1512', 'rgba(246,239,228,.06)', 'rgba(242,160,61,.42)', 'rgba(0,0,0,.6)', 'DMSerif', 400, 'DMSans', 'DMSans', 'none', '-.01em', '999px'),
    P('#1d1e23', '#f4f4f6', '#a3a5ae', '#ff6b3d', '#7cc3ff', '#ffb03a', '#ffffff', '#2a2b31', '#3a3c44', 'rgba(255,107,61,.25)', 'Fraunces', 650, 'DMSans', 'DMSans', 'none', '-.015em', '12px'),
    P('#f8f4eb', '#24211f', '#3d3934', '#1f6feb', '#24211f', '#f2a900', '#ffffff', '#24211f', '#24211f', 'rgba(60,45,25,.3)', 'Fraunces', 800, 'DMSans', 'DMSans', 'none', '-.02em', '6px'),
    P('#1c1714', '#f7f0e6', '#d0c3b0', '#d6a54a', '#8a6a3a', '#f0cf7d', '#1c1714', 'rgba(255,255,255,.06)', 'rgba(214,165,74,.45)', 'rgba(0,0,0,.6)', 'Instrument', 400, 'DMSans', 'DMSans', 'none', '-.01em', '6px'),
  ],
  musica: ['sounds-good', 'light-it-up-boy', 'funky-martian', 'year-2001', 'dirty-thinkin'],
  // textos de las ventanas (director 3) y etiquetas que en DJ decían DECK, BPM, ERROR…
  txt: {deck: (i) => 'CAPA ' + (i + 1), bpm: 'PINCEL · 12 PX', error: (j) => 'BOCETO ' + (j + 1), registro: 'BOCETOS', biblioteca: 'MIS LIENZOS', nuevas: 'NUEVAS TÉCNICAS', desbloq: 'APRENDIDAS', cert: 'CERTIFICADO.PNG', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja del cuaderno
  cartel: [['#f8f4eb', '#24211f', '#1f6feb'], ['#1f6feb', '#ffffff', '#f2c94c'], ['#f2c94c', '#24211f', '#1f6feb'], ['#24211f', '#f8f4eb', '#f2c94c']],
  barras: ['#f8f4eb', '#f2c94c', '#1f6feb'],
  css: `
body.mu-dibujo .trama{background-image:repeating-linear-gradient(0deg,transparent 0 46px,rgba(31,111,235,.22) 46px 48px),linear-gradient(90deg,transparent 0 150px,rgba(228,87,46,.45) 150px 153px,transparent 153px);opacity:.9}
body.mu-dibujo .franja{height:96px;background:rgba(242,201,76,.85);background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 18px,transparent 18px 36px);clip-path:polygon(0 8%,2% 0,98% 6%,100% 0,100% 92%,98% 100%,2% 94%,0 100%);opacity:.95}
body.mu-dibujo .ui{background:#25262c;border:2px solid #3a3c44;border-radius:14px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
body.mu-dibujo .ui .bar{background:#2f3037;border-bottom:2px solid #3a3c44;color:#b9bbc4;font-family:DMSans}
body.mu-dibujo.d3 .fila{background:#2a2b31;border:2px solid #3a3c44}
body.mu-dibujo .disco{background:conic-gradient(from 0deg,#e4572e,#f2a03d,#f2c94c,#9bd06a,#3fb39b,#3a86ff,#5b4bd6,#b04bd6,#e85d75,#e4572e);box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 0 0 14px rgba(255,255,255,.08)}
body.mu-dibujo .disco::before{background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,.35) 55%,transparent 72%);mix-blend-mode:normal}
body.mu-dibujo .disco .lab{background:#f6efe4;color:#1b1512;font-family:DMSerif}
body.mu-dibujo .disco .lab::after{display:none}
body.mu-dibujo .fuga{background:radial-gradient(closest-side,rgba(214,165,74,.3),transparent 70%)}
body.mu-dibujo .cita b{font-family:Caveat;font-size:40px;letter-spacing:0}`,
  // fondos animados de cada director: dibujos del nicho que se trazan y se mueven (nada del mundo DJ)
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    if (DIR === 1) { // papel cuadriculado, estudio de cubo y esfera que se dibuja, lápices y goma sobre la mesa
      bg.style.background = `linear-gradient(${rgba(p.a, .08)} 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,${rgba(p.a, .08)} 1px,transparent 1px) 0 0/44px 44px,${p.bg}`;
      const d1 = linea(bg, 'M1460 250L1700 170L1860 260L1620 340ZM1460 250V520L1620 610V340M1860 260V530L1620 610', rgba(p.ink, .2), 3, 9);
      const d2 = linea(bg, 'M200 860a150 150 0 1 0 300 0a150 150 0 1 0 -300 0M200 860c60 40 240 40 300 0', rgba(p.ink, .16), 3, 11, 4);
      const l1 = capa(bg, ICO.lapiz(420, '#f2c14e'), 'left:-90px;top:120px;transform:rotate(-18deg);opacity:.85;filter:drop-shadow(8px 10px 6px rgba(80,60,30,.25))');
      const l2 = capa(bg, ICO.lapiz(360, p.a), 'left:1560px;top:930px;transform:rotate(12deg);opacity:.85;filter:drop-shadow(8px 10px 6px rgba(80,60,30,.25))');
      capa(bg, ICO.goma(150, p.b), 'left:1750px;top:760px;transform:rotate(-10deg);opacity:.85');
      capa(bg, ICO.regla(560, '#f2d6a2'), 'left:-60px;top:1010px;transform:rotate(3deg);opacity:.7');
      AMB.push((t) => { d1(t); d2(t); l1.style.transform = `rotate(${-18 + Math.sin(t * .5) * 2}deg)`; l2.style.transform = `rotate(${12 + Math.sin(t * .6 + 1) * 2}deg) translateX(${Math.sin(t * .4) * 12}px)`; });
    } else if (DIR === 2) { // escritorio de nogal con paleta, pinceles y manchas de pintura
      bg.style.background = `repeating-linear-gradient(91deg,rgba(0,0,0,0) 0 22px,rgba(0,0,0,.16) 22px 24px,rgba(0,0,0,0) 24px 58px),radial-gradient(1300px 900px at 70% 45%,${rgba(p.a, .16)},transparent 62%),${p.bg}`;
      [[140, 120, p.b, 90], [1700, 940, '#3a86ff', 70], [300, 960, p.c, 60], [1820, 120, '#e85d75', 50]].forEach(([x, y, cc, r]) => capa(bg, '', `left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 1.7}px;border-radius:46% 54% 60% 40%/50% 42% 58% 50%;background:${rgba(cc, .22)};filter:blur(1px)`));
      const pb = capa(bg, ICO.pincel(520, p.a), 'left:60px;top:880px;transform:rotate(-8deg);opacity:.6');
      capa(bg, ICO.paleta(260, p.bg, [p.a, p.c, '#3a86ff', '#e85d75', '#9bd06a']), 'left:40px;top:60px;transform:rotate(-14deg);opacity:.55');
      AMB.push((t) => { pb.style.transform = `rotate(${-8 + Math.sin(t * .7) * 3}deg)`; });
    } else if (DIR === 3) { // lienzo de una app de dibujo: cuadros de transparencia, barra de herramientas y un trazo que se pinta
      bg.style.background = `conic-gradient(#25262c 25%,#2c2d34 0 50%,#25262c 0 75%,#2c2d34 0) 0 0/64px 64px`;
      capa(bg, '', `inset:0;background:radial-gradient(1200px 800px at 50% 50%,transparent,${rgba(p.bg, .85)})`);
      capa(bg, ['lapiz', 'pincel', 'goma', 'regla', 'sacapuntas'].map((k, j) => `<div style="width:64px;height:64px;margin:14px 0;border-radius:14px;background:${j === 1 ? rgba(p.a, .25) : '#2f3037'};display:flex;align-items:center;justify-content:center;overflow:hidden">${k === 'goma' ? ICO.goma(44, p.a) : k === 'sacapuntas' ? ICO.sacapuntas(52, p.c) : `<div style="transform:rotate(-45deg)">${ICO[k](60, k === 'regla' ? '#f2d6a2' : p.c)}</div>`}</div>`).join(''), 'left:18px;top:120px;opacity:.55');
      const cp = capa(bg, `<svg width="180" height="180"><circle cx="90" cy="90" r="80" fill="none" stroke-width="22" stroke="url(#mug)"/><defs><linearGradient id="mug"><stop offset="0" stop-color="#e4572e"/><stop offset=".5" stop-color="#f2c94c"/><stop offset="1" stop-color="#3a86ff"/></linearGradient></defs></svg>`, 'right:30px;bottom:40px;opacity:.45');
      const tr = linea(bg, 'M220 980C520 900 760 1010 1060 930S1560 880 1760 960', rgba(p.a, .35), 26, 10);
      AMB.push((t) => { tr(t); cp.style.transform = `rotate(${t * 20}deg)`; });
    } else if (DIR === 4) { // hoja de cuaderno con renglones y margen (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // galería: muro cálido con marcos y una luz que se mueve
      bg.style.background = `radial-gradient(1400px 900px at 50% 0%,#2a221d,${p.bg} 70%)`;
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      // marcos colgados en el muro con bocetos a carboncillo que se van trazando
      [[40, 120, 230, 300], [1650, 640, 240, 300], [1700, 90, 180, 220], [60, 700, 190, 240]].forEach(([x, y, w, h]) => capa(bg, '', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:10px solid ${rgba(p.a, .22)};box-shadow:inset 0 0 0 14px ${rgba('#f3ead8', .04)},0 20px 40px rgba(0,0,0,.35)`));
      const s1 = linea(bg, 'M155 330c-50-6-70-60-52-104c16-40 74-52 100-18c26 34 6 100-48 122M120 345c10 40 60 50 80 20', rgba('#f3ead8', .2), 2.5, 10);
      const s2 = linea(bg, 'M1700 880c30-120 120-180 190-150M1720 900l150-40M1760 760c20-30 70-30 90 0s-10 60-45 60-60-30-45-60', rgba('#f3ead8', .18), 2.5, 12, 3);
      const s3 = linea(bg, 'M1730 270l60-110l60 110zM1745 270h90', rgba('#f3ead8', .16), 2.5, 9, 5);
      const s4 = linea(bg, 'M95 900c40-60 100-80 130-40c20 30-10 70-50 70s-60-40-40-80M100 920h110', rgba('#f3ead8', .16), 2.5, 11, 7);
      AMB.push((t) => { s1(t); s2(t); s3(t); s4(t); });
      AMB.push((t) => { f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: trazos de lápiz que cruzan detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H;
    for (let i = 0; i < 4; i++) {
      const y = 160 + i * 230, d = `M-60 ${y}C400 ${y - 70} 800 ${y + 80} 1200 ${y - 10}S1800 ${y - 60} 1990 ${y + 20}`;
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${i % 2 ? rgba(pal.b, .22) : rgba(pal.a, .18)}" stroke-width="${14 - i * 2}" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e.firstChild, {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut'}, .05 + i * .18);
    }
  },
  // director 3: un trazo de pincel en lugar de la onda de audio
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, h = o.h, w = o.w;
    const d = `M10 ${h / 2}C${w * .2} ${h * .15} ${w * .35} ${h * .85} ${w * .5} ${h / 2}S${w * .8} ${h * .1} ${w - 10} ${h / 2}`;
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="${d}" fill="none" stroke="${col}" stroke-width="${h * .32}" stroke-linecap="round" opacity=".85" pathLength="1" stroke-dasharray="1 1"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${h * .06}" stroke-linecap="round" opacity=".35" transform="translate(0 ${-h * .07})"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut'}, .3);
    return e;
  },
  chip: {bg: '#24211f', ink: '#f8f4eb', font: 'DMSans', tt: 'none'},
};

// ======================= MECÁNICA =======================
const MECANICA = {
  nombres: ['Pista', 'Velocímetro', 'Escáner', 'Orden de servicio', 'Taller'],
  pal: [
    P('#101114', '#f4f2ee', '#a9adb3', '#ff6a13', '#ffae2b', '#ffd659', '#111111', 'rgba(255,255,255,.05)', 'rgba(255,106,19,.45)', 'rgba(255,106,19,.3)', 'BarlowC', 800, 'Archivo', 'Rajdhani', 'uppercase', '.005em', '10px'),
    P('#07090c', '#eef2f6', '#98a2ad', '#e3262e', '#ff5a4e', '#ffd659', '#ffffff', 'rgba(255,255,255,.05)', 'rgba(227,38,46,.45)', 'rgba(0,0,0,.6)', 'Oswald', 600, 'Archivo', 'Rajdhani', 'uppercase', '.01em', '999px'),
    P('#0a0f15', '#e9f1f8', '#8aa0b4', '#2f8cff', '#ff8a1f', '#7cc4ff', '#ffffff', '#111a23', '#1d2b3a', 'rgba(47,140,255,.25)', 'BarlowC', 700, 'Archivo', 'Rajdhani', 'none', '.005em', '10px'),
    P('#ffd400', '#111111', '#222222', '#e2531e', '#111111', '#ffffff', '#ffffff', '#111', '#111', 'rgba(0,0,0,.35)', 'BigShoulders', 800, 'Archivo', 'Rajdhani', 'uppercase', '.01em', '0px'),
    P('#0b0b0d', '#f1f1f3', '#b5b6bb', '#ff8a1f', '#c8361f', '#ffc24a', '#111111', 'rgba(255,255,255,.06)', 'rgba(255,138,31,.45)', 'rgba(0,0,0,.6)', 'BarlowC', 700, 'Archivo', 'Rajdhani', 'uppercase', '.01em', '6px'),
  ],
  musica: ['ko', 'sports-rock', 'caught-on-tape', 'rock-the-game', 'im-all-heart'],
  txt: {deck: (i) => 'SENSOR ' + 'ABCD'[i % 4], bpm: 'OBD2 · CONECTADO', error: (j) => 'FALLA ' + (j + 1), registro: 'DIAGNÓSTICO', biblioteca: 'MANUALES', nuevas: 'NUEVAS HABILIDADES', desbloq: 'LISTAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  cartel: [['#ffd400', '#111111', '#e2531e'], ['#111111', '#ffd400', '#ffd400'], ['#e2531e', '#ffffff', '#111111'], ['#f2efe8', '#111111', '#e2531e']],
  barras: ['#111', '#e2531e', '#ffd400'],
  css: `
body.mu-mecanica .trama{background-image:repeating-linear-gradient(45deg,rgba(0,0,0,.08) 0 6px,transparent 6px 26px),repeating-linear-gradient(-45deg,rgba(0,0,0,.08) 0 6px,transparent 6px 26px);background-size:auto;opacity:.8}
body.mu-mecanica .disco{background:radial-gradient(circle,#2a2c30 0 34%,#151618 35% 47%,#0d0e10 48% 100%);box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 0 0 26px #111214,inset 0 0 0 34px #2a2c30}
body.mu-mecanica .disco::before{background:repeating-conic-gradient(from 0deg,rgba(200,204,209,.75) 0 7deg,transparent 7deg 36deg);-webkit-mask:radial-gradient(circle,transparent 0 12%,#000 13% 46%,transparent 47%);mask:radial-gradient(circle,transparent 0 12%,#000 13% 46%,transparent 47%)}
body.mu-mecanica .disco .lab{background:var(--a);color:#fff;font-family:BarlowC;left:41%;top:41%;width:18%;height:18%;font-size:0}
body.mu-mecanica .disco .lab::after{background:#111214}
body.mu-mecanica .ui{background:#0f1720;border:2px solid #1d2b3a}
body.mu-mecanica .ui .bar{background:#132030;border-bottom:2px solid #1d2b3a;color:#7f9ab3;font-family:Rajdhani}
body.mu-mecanica.d3 .fila{background:#111a23;border:2px solid #1d2b3a}
body.mu-mecanica .fuga{background:radial-gradient(closest-side,rgba(255,138,31,.3),transparent 70%)}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    const engranes = (lista) => { const gs = lista.map(([x, y, s, n, col, vel]) => ({e: capa(bg, ICO.engrane(s, col, n), `left:${x - s / 2}px;top:${y - s / 2}px`), vel}));
      return (t) => gs.forEach((g) => { g.e.querySelector('.gira').style.transform = `rotate(${t * g.vel}deg)`; }); };
    const carro = (y, col, cada, des) => { const k = capa(bg, ICO.carro(420, col), `left:0;top:${y}px;opacity:.75`);
      return (t) => { const f = ((t + des) % cada) / cada; k.style.transform = `translateX(${-520 + f * 3000}px)`; k.querySelectorAll('.rueda').forEach((r) => { r.style.transform = `rotate(${t * 600}deg)`; }); }; };
    if (DIR === 1) { // muro del taller con lámparas, llantas, engranes y un carro que pasa
      bg.style.background = `repeating-linear-gradient(0deg,transparent 0 47px,rgba(255,255,255,.03) 47px 49px),linear-gradient(180deg,#1a1c20 0%,${p.bg} 58%,#08090a 100%)`;
      const lamps = [360, 960, 1560].map((x) => capa(bg, `<div style="position:absolute;left:-22px;top:0;width:44px;height:28px;border-radius:0 0 22px 22px;background:#2b2f35;box-shadow:0 6px 30px ${rgba(p.c, .6)}"></div><div style="position:absolute;left:-380px;top:24px;width:760px;height:900px;background:linear-gradient(180deg,${rgba(p.c, .18)},transparent 75%);clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);filter:blur(6px)"></div>`, `left:${x}px;top:-6px`));
      [[40, 830], [40, 720], [160, 830]].forEach(([x, y]) => capa(bg, ICO.llanta(150, '#3a3f47'), `left:${x}px;top:${y}px;opacity:.5`));
      const g = engranes([[1760, 210, 300, 14, rgba(p.a, .16), 9], [1580, 330, 190, 10, rgba(p.ink, .08), -14]]), k = carro(930, p.a, 14, 6);
      AMB.push((t) => { g(t); k(t); lamps.forEach((l, j) => { l.style.opacity = .82 + .18 * Math.sin(t * 2.3 + j * 2) * Math.sin(t * .7 + j); }); });
    } else if (DIR === 2) { // tablero de instrumentos con velocímetro y tacómetro de fondo
      bg.style.background = `radial-gradient(1400px 800px at 50% 110%,#1a1d22,${p.bg} 70%)`;
      const dial = (cx, cy, rr, lbl) => { const tk = Array.from({length: 41}, (_, j) => { const a = (-225 + j * 6.75) * Math.PI / 180, l = j % 5 ? 22 : 46; return `<path d="M${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}L${cx + Math.cos(a) * (rr - l)} ${cy + Math.sin(a) * (rr - l)}" stroke="${j > 32 ? p.a : rgba(p.ink, .5)}" stroke-width="${j % 5 ? 4 : 8}"/>`; }).join('');
        const e = capa(bg, `<svg width="1920" height="1080"><circle cx="${cx}" cy="${cy}" r="${rr + 26}" fill="none" stroke="${rgba(p.a, .35)}" stroke-width="6"/>${tk}<text x="${cx}" y="${cy + rr * .45}" text-anchor="middle" font-family="Rajdhani" font-weight="700" font-size="40" letter-spacing="8" fill="${rgba(p.ink, .4)}">${lbl}</text><g class="ag"><path d="M${cx - 8} ${cy}L${cx} ${cy - rr + 40}L${cx + 8} ${cy}Z" fill="${p.a}"/><circle cx="${cx}" cy="${cy}" r="30" fill="#22262c" stroke="${p.a}" stroke-width="5"/></g></svg>`, 'inset:0;opacity:.28');
        return e.querySelector('.ag'); };
      const a1 = dial(300, 700, 380, 'KM/H'), a2 = dial(1620, 700, 380, 'RPM ×1000');
      AMB.push((t) => { a1.setAttribute('transform', `rotate(${15 + Math.sin(t * .6) * 60} 300 700)`); a2.setAttribute('transform', `rotate(${-15 + Math.sin(t * .9 + 1) * 80} 1620 700)`); });
    } else if (DIR === 3) { // escáner: cuadrícula, silueta del auto que se dibuja y línea de escaneo
      bg.style.background = `linear-gradient(${rgba(p.a, .06)} 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,${rgba(p.a, .06)} 1px,transparent 1px) 0 0/48px 48px,radial-gradient(1200px 700px at 50% 55%,#13202d,${p.bg} 72%)`;
      const auto = linea(bg, 'M180 760C200 700 260 680 360 670L560 560C640 520 760 500 920 500C1080 500 1200 520 1300 580L1440 660C1560 670 1660 690 1720 730L1740 780L1700 820H1560A120 120 0 0 0 1320 820H660A120 120 0 0 0 420 820H220Z', rgba(p.a, .35), 4, 9);
      const sc = capa(bg, '', `left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,${p.c},transparent);box-shadow:0 0 30px ${p.c}`);
      AMB.push((t) => { auto(t); sc.style.transform = `translateY(${(t * 160) % 1080}px)`; });
    } else if (DIR === 4) {
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else {
      bg.style.background = `radial-gradient(1200px 800px at 50% 0%,#1b1b1f,${p.bg} 70%)`;
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: haces de luz de faros (en DJ eran láseres) y chispas
  rayos(c, H, inverso) {
    const {pal} = H;
    for (let i = 0; i < 4; i++) {
      const l = H.$(`<div class="abs" style="left:${260 + i * 440}px;top:-200px;width:240px;height:1700px;background:linear-gradient(${rgba(pal.c, .22)},transparent 70%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(4px)"></div>`);
      c.cam.insertBefore(l, c.cam.firstChild);
      c.tl.fromTo(l, {rotation: (inverso ? 1 : -1) * (24 - i * 10)}, {rotation: (inverso ? -1 : 1) * (18 - i * 8), duration: c.D, ease: 'sine.inOut'}, 0);
    }
  },
  // director 3: la señal del sensor (gráfica de diagnóstico) en lugar de la onda de audio
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, w = o.w, h = o.h; let d = `M0 ${h / 2}`;
    for (let x = 0; x <= w; x += 24) d += `L${x} ${(h / 2 + Math.sin(x * .021 + (o.b ? 1 : 0)) * h * .32 + (x % 240 < 24 ? -h * .25 : 0)).toFixed(1)}`;
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}"><path d="M0 ${h / 2}H${w}" stroke="${rgba(col, .25)}" stroke-width="2" stroke-dasharray="6 8"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelectorAll('path')[1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  chip: {bg: '#111', ink: '#fff', font: 'BarlowC', tt: 'uppercase'},
};

// ======================= CANTO (23 nov 2026) =======================
// Mundo hecho desde cero para el nicho de canto (regla V8: nada de DJ). Escenario con telón y focos, estudio de grabación con
// paneles acústicos y luz ON AIR, afinador de voz con aguja y línea de tono, cancionero con pentagramas y concierto con público.
// El objeto que gira del director 2 es la rejilla de un micrófono visto de frente (en DJ era el disco).
const CANTO = {
  nombres: ['Escenario', 'Estudio de grabación', 'Afinador', 'Cancionero', 'Concierto'],
  pal: [
    P('#0d0608', '#fff4ea', '#c9b3a6', '#e0263a', '#f5b83d', '#ffd97a', '#ffffff', 'rgba(255,255,255,.05)', 'rgba(224,38,58,.45)', 'rgba(224,38,58,.3)', 'Outfit', 800, 'Manrope', 'Manrope', 'none', '-.015em', '999px'),
    P('#120d0a', '#f7efe6', '#c7b8a8', '#ff3b3b', '#d9a24a', '#ffcf6b', '#120d0a', 'rgba(247,239,230,.06)', 'rgba(217,162,74,.42)', 'rgba(0,0,0,.6)', 'DMSerif', 400, 'DMSans', 'DMSans', 'none', '-.01em', '14px'),
    P('#0f1016', '#f2f3f8', '#9da1b3', '#ff4f8b', '#3ee0c2', '#ffd166', '#ffffff', '#1a1c26', '#2a2d3b', 'rgba(255,79,139,.25)', 'Unbounded', 700, 'Manrope', 'SpaceG', 'none', '-.02em', '12px'),
    P('#f7efe3', '#1c1412', '#3a2e2a', '#c8102e', '#1c1412', '#f2b632', '#ffffff', '#1c1412', '#1c1412', 'rgba(60,30,20,.3)', 'Fraunces', 800, 'DMSans', 'DMSans', 'none', '-.02em', '6px'),
    P('#0b0710', '#f7f0fb', '#c9bcd6', '#f5b83d', '#b0387a', '#ffe08a', '#0b0710', 'rgba(255,255,255,.06)', 'rgba(245,184,61,.45)', 'rgba(0,0,0,.6)', 'Instrument', 400, 'DMSans', 'DMSans', 'none', '-.01em', '6px'),
  ],
  musica: ['it-s-love', 'tears-of-joy', 'talent-in-the-air', 'expressive-courage', 'possible-dreams'],
  txt: {deck: (i) => 'PISTA ' + (i + 1), bpm: 'TONO · LA 440 HZ', error: (j) => 'NOTA ' + (j + 1), registro: 'ENSAYOS', biblioteca: 'MIS CANCIONES', nuevas: 'NUEVAS TÉCNICAS', desbloq: 'DOMINADAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja del cancionero
  cartel: [['#f7efe3', '#1c1412', '#c8102e'], ['#c8102e', '#ffffff', '#f2b632'], ['#f2b632', '#1c1412', '#c8102e'], ['#1c1412', '#f7efe3', '#f2b632']],
  barras: ['#f7efe3', '#f2b632', '#c8102e'],
  css: `
body.mu-canto .trama{background-image:repeating-linear-gradient(180deg,transparent 0 60px,rgba(28,20,18,.17) 60px 62px,transparent 62px 80px,rgba(28,20,18,.17) 80px 82px,transparent 82px 100px,rgba(28,20,18,.17) 100px 102px,transparent 102px 120px,rgba(28,20,18,.17) 120px 122px,transparent 122px 140px,rgba(28,20,18,.17) 140px 142px,transparent 142px 220px);opacity:.95}
body.mu-canto .franja{height:96px;background:rgba(200,16,46,.88);background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 14px,transparent 14px 34px);opacity:.95}
body.mu-canto .ui{background:#151722;border:2px solid #2a2d3b;border-radius:16px;box-shadow:0 30px 60px rgba(0,0,0,.4)}
body.mu-canto .ui .bar{background:#1b1e2b;border-bottom:2px solid #2a2d3b;color:#9da1b3;font-family:SpaceG}
body.mu-canto.d3 .fila{background:#1a1c26;border:2px solid #2a2d3b}
body.mu-canto .disco{background:radial-gradient(circle,rgba(255,255,255,.22) 0 1.6px,transparent 2.2px) 0 0/22px 22px,radial-gradient(circle,#3a3a40 0 60%,#1d1d21 100%);box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 0 0 22px #2a2a2e,inset 0 0 0 30px var(--b)}
body.mu-canto .disco::before{background:radial-gradient(closest-side at 35% 30%,rgba(255,255,255,.35),transparent 60%);mix-blend-mode:normal}
body.mu-canto .disco .lab{left:44%;top:44%;width:12%;height:12%;background:var(--a);font-size:0;box-shadow:0 0 30px var(--a)}
body.mu-canto .disco .lab::after{display:none}
body.mu-canto .fuga{background:radial-gradient(closest-side,rgba(224,38,58,.32),transparent 70%)}
body.mu-canto .cita b{font-family:Caveat;font-size:40px;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    // notas que suben despacio y se desvanecen (las usan varios directores)
    const notas = (lista, col) => { const ns = lista.map(([x, y, s, v, d]) => ({e: capa(bg, ICO.nota(s, col), `left:${x}px;top:${y}px`), x, y, v, d}));
      return (t) => ns.forEach((n) => { const f = ((t * n.v + n.d) % 1); n.e.style.transform = `translate(${Math.sin(t + n.d * 6) * 18}px,${-f * 260}px) rotate(${Math.sin(t * .8 + n.d) * 10}deg)`; n.e.style.opacity = String(Math.sin(f * Math.PI) * .5); }); };
    if (DIR === 1) { // escenario: telón rojo a los lados, focos que barren desde arriba y un círculo de luz en el piso
      bg.style.background = `radial-gradient(900px 260px at 50% 100%,${rgba(p.c, .22)},transparent 70%),linear-gradient(180deg,#14080b 0%,${p.bg} 60%,#050203 100%)`;
      const tel = (lado) => capa(bg, '', `${lado}:-30px;top:-20px;width:300px;height:1120px;background:repeating-linear-gradient(90deg,#6e0d1a 0 26px,#3c0710 26px 52px),linear-gradient(90deg,rgba(0,0,0,.4),transparent);box-shadow:inset ${lado === 'left' ? '-' : ''}60px 0 80px rgba(0,0,0,.6);transform-origin:50% 0`);
      const t1 = tel('left'), t2 = tel('right');
      capa(bg, '', `left:0;right:0;top:-10px;height:120px;background:repeating-linear-gradient(90deg,#7a0f1e 0 40px,#4a0812 40px 80px);clip-path:polygon(0 0,100% 0,100% 70%,95% 100%,90% 70%,85% 100%,80% 70%,75% 100%,70% 70%,65% 100%,60% 70%,55% 100%,50% 70%,45% 100%,40% 70%,35% 100%,30% 70%,25% 100%,20% 70%,15% 100%,10% 70%,5% 100%,0 70%)`);
      const focos = [520, 960, 1400].map((x, j) => capa(bg, '', `left:${x - 260}px;top:-60px;width:520px;height:1200px;background:linear-gradient(180deg,${rgba(j === 1 ? p.c : p.a, .2)},transparent 75%);clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(3px)`));
      const n = notas([[300, 760, 70, .09, .1], [1560, 700, 60, .07, .5], [880, 820, 50, .08, .8]], rgba(p.c, .9));
      AMB.push((t) => { focos.forEach((f, j) => { f.style.transform = `rotate(${Math.sin(t * .5 + j * 2) * 16}deg)`; }); t1.style.transform = `skewX(${Math.sin(t * .6) * 1.2}deg)`; t2.style.transform = `skewX(${-Math.sin(t * .6 + 1) * 1.2}deg)`; n(t); });
    } else if (DIR === 2) { // estudio de grabación: pared de madera, paneles acústicos, luz ON AIR, micrófono y audífonos
      bg.style.background = `repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 64px,rgba(0,0,0,.22) 64px 68px),linear-gradient(180deg,#2a1b12,${p.bg} 70%)`;
      [[0, 140], [1690, 140], [0, 600], [1690, 600]].forEach(([x, y]) => capa(bg, '', `left:${x}px;top:${y}px;width:230px;height:380px;background:conic-gradient(from 45deg,#1b1b1f 25%,#26262b 0 50%,#1b1b1f 0 75%,#26262b 0) 0 0/46px 46px;box-shadow:inset 0 0 0 6px #111;opacity:.9`));
      const air = capa(bg, `<div style="padding:12px 26px;border-radius:10px;border:3px solid ${p.a};color:${p.a};font-family:SpaceG;font-weight:700;font-size:34px;letter-spacing:6px">● ON AIR</div>`, 'right:300px;top:60px');
      const mic = capa(bg, ICO.micro(380, p.b), 'left:330px;top:640px;transform-origin:50% 100%;filter:drop-shadow(0 20px 30px rgba(0,0,0,.6))');
      capa(bg, ICO.audifonos(220, p.a), 'left:1430px;top:860px;transform:rotate(-12deg);opacity:.85');
      AMB.push((t) => { const on = Math.sin(t * 2.2) > -.2; air.style.opacity = on ? '1' : '.45'; air.firstChild.style.boxShadow = on ? `0 0 40px ${rgba(p.a, .7)}` : 'none'; mic.style.transform = `rotate(${Math.sin(t * .7) * 2}deg)`; });
    } else if (DIR === 3) { // afinador de voz: cuadrícula, aguja que oscila sobre el arco y la línea de tono que se dibuja
      bg.style.background = `linear-gradient(${rgba(p.b, .05)} 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,${rgba(p.b, .05)} 1px,transparent 1px) 0 0/48px 48px,radial-gradient(1200px 700px at 50% 55%,#191b27,${p.bg} 72%)`;
      const cx = 1700, cy = 980, rr = 300;
      const tk = Array.from({length: 21}, (_, j) => { const a = (-160 + j * 7) * Math.PI / 180, l = j % 5 ? 20 : 40; return `<path d="M${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}L${cx + Math.cos(a) * (rr - l)} ${cy + Math.sin(a) * (rr - l)}" stroke="${j === 10 ? p.b : rgba(p.ink, .4)}" stroke-width="${j % 5 ? 3 : 6}"/>`; }).join('');
      const af = capa(bg, `<svg width="1920" height="1080">${tk}<text x="${cx - 120}" y="${cy - 120}" text-anchor="middle" font-family="SpaceG" font-weight="700" font-size="44" fill="${rgba(p.ink, .35)}">LA 440</text><g class="ag"><path d="M${cx - 6} ${cy}L${cx} ${cy - rr + 30}L${cx + 6} ${cy}Z" fill="${p.a}"/></g></svg>`, 'inset:0;opacity:.8');
      const ag = af.querySelector('.ag');
      let d = 'M-20 860'; [[160, 860], [160, 800], [420, 800], [420, 740], [700, 740], [700, 820], [980, 820], [980, 700], [1260, 700], [1260, 780]].forEach(([x, y]) => { d += `L${x} ${y}`; });
      const tono = linea(bg, d, rgba(p.a, .45), 10, 9);
      const n = notas([[220, 300, 60, .08, .2], [1500, 260, 54, .06, .6]], rgba(p.b, .9));
      AMB.push((t) => { ag.setAttribute('transform', `rotate(${-70 + Math.sin(t * 1.3) * 30 + Math.sin(t * 3.1) * 6} ${cx} ${cy})`); tono(t); n(t); });
    } else if (DIR === 4) { // hoja del cancionero con pentagramas (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // concierto: escenario morado, haces de luz que barren, público y luces de celulares
      bg.style.background = `radial-gradient(1400px 800px at 50% 0%,#2a1236,${p.bg} 70%)`;
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      const haz = [300, 760, 1160, 1620].map((x, j) => capa(bg, '', `left:${x - 200}px;top:-80px;width:400px;height:1200px;background:linear-gradient(180deg,${rgba(j % 2 ? p.b : p.a, .2)},transparent 72%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(4px)`));
      let pub = ''; for (let x = -40; x < 1960; x += 70) { const h = 90 + ((x * 37) % 60); pub += `<ellipse cx="${x}" cy="${1080 - h + 30}" rx="30" ry="34" fill="#07040a"/><rect x="${x - 40}" y="${1080 - h + 52}" width="80" height="${h}" rx="30" fill="#07040a"/>`; }
      capa(bg, `<svg width="1920" height="1080">${pub}</svg>`, 'inset:0');
      const cel = Array.from({length: 26}, (_, j) => capa(bg, '', `left:${(j * 151) % 1880 + 20}px;top:${900 + (j * 53) % 120}px;width:8px;height:12px;border-radius:2px;background:#fff7d6;box-shadow:0 0 18px #fff3b0`));
      AMB.push((t) => { haz.forEach((h, j) => { h.style.transform = `rotate(${Math.sin(t * .45 + j * 1.7) * 22}deg)`; }); cel.forEach((c, j) => { c.style.opacity = String(.35 + .65 * Math.abs(Math.sin(t * 1.4 + j))); }); f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: focos del escenario que cruzan desde las esquinas (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H;
    [[-120, 1], [2040, -1], [600, 1], [1320, -1]].forEach(([x, s], i) => {
      const l = H.$(`<div class="abs" style="left:${x - 160}px;top:-160px;width:320px;height:1600px;background:linear-gradient(${rgba(i % 2 ? pal.c : pal.a, .24)},transparent 72%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(5px)"></div>`);
      c.cam.insertBefore(l, c.cam.firstChild);
      c.tl.fromTo(l, {rotation: s * (inverso ? -1 : 1) * (32 - i * 6)}, {rotation: s * (inverso ? 1 : -1) * (14 - i * 3), duration: c.D, ease: 'sine.inOut'}, 0);
    });
  },
  // director 3: la línea de tono sobre un pentagrama (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, w = o.w, h = o.h; let d = `M0 ${h * .7}`, x = 0, k = 0;
    while (x < w) { const y = h * (.2 + .6 * ((Math.sin(k * 1.7 + (o.b ? 2 : 0)) + 1) / 2)); d += `L${x} ${y.toFixed(1)}L${Math.min(w, x + 70)} ${y.toFixed(1)}`; x += 70; k++; }
    const pent = [0, 1, 2, 3, 4].map((j) => `<path d="M0 ${h * (.2 + j * .15)}H${w}" stroke="${rgba(col, .22)}" stroke-width="2"/>`).join('');
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${pent}<path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelectorAll('path')[5], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  chip: {bg: '#1c1412', ink: '#f7efe3', font: 'DMSans', tt: 'none'},
};

// ======================= AJEDREZ (24 nov 2026) =======================
// Mundo hecho desde cero para el nicho de ajedrez (regla V8: nada de DJ ni de otros nichos). Christian, 24 nov: «prepara los 5 videos».
// 1 Torneo: sala de torneo con tablero en perspectiva, focos y flechas de jugada. 2 Tablero de madera: mesa de nogal, piezas
// talladas y reloj de torneo; lo que gira es un tablero redondo (en DJ era el disco). 3 Análisis: programa de análisis con tablero
// verde, barra de evaluación y lista de jugadas. 4 Planilla: cada escena es otra planilla de anotación. 5 Gran maestro: fotos del
// curso con luz dorada y un rey gigante que se recorta.
const AJEDREZ = {
  nombres: ['Torneo', 'Tablero de madera', 'Análisis', 'Planilla', 'Gran maestro'],
  pal: [
    P('#0c1712', '#f4efe3', '#bdb6a5', '#d6b25e', '#e9e4d8', '#f3dc9c', '#0c1712', 'rgba(255,255,255,.05)', 'rgba(214,178,94,.45)', 'rgba(214,178,94,.28)', 'Montserrat', 800, 'Manrope', 'Manrope', 'none', '-.025em', '12px'),
    P('#1b120b', '#f6ead4', '#d4bd9b', '#e3a857', '#a5532a', '#f5d49a', '#1b120b', 'rgba(246,234,212,.06)', 'rgba(227,168,87,.45)', 'rgba(0,0,0,.6)', 'Playfair', 700, 'DMSans', 'DMSans', 'none', '-.01em', '999px'),
    P('#262421', '#f3f0ea', '#aaa59c', '#81b64c', '#e05252', '#f7c631', '#1b1a17', '#302e2b', '#45423d', 'rgba(0,0,0,.45)', 'Sora', 800, 'Manrope', 'Manrope', 'none', '-.03em', '8px'),
    P('#efede6', '#17140f', '#2e2a23', '#7d1d2c', '#17140f', '#b8902e', '#ffffff', '#17140f', '#17140f', 'rgba(40,30,20,.3)', 'Epilogue', 900, 'DMSans', 'DMSans', 'uppercase', '-.02em', '2px'),
    P('#070605', '#f7f1e6', '#d6ccbb', '#c9a227', '#8c1c2b', '#f1dd9a', '#0e0b06', 'rgba(255,255,255,.06)', 'rgba(201,162,39,.45)', 'rgba(0,0,0,.6)', 'Fraunces', 500, 'Manrope', 'Manrope', 'none', '-.02em', '6px'),
  ],
  musica: ['close-up', 'special-days', 'digital-clouds', 'pop-track-03', 'romantic-getaway'],
  txt: {deck: (i) => 'PARTIDA ' + (i + 1), bpm: 'EVALUACIÓN +1.4', error: (j) => 'ERROR ?? ' + (j + 1), registro: 'MIS PARTIDAS', biblioteca: 'MI REPERTORIO', nuevas: 'TU NUEVO NIVEL', desbloq: 'LOGRADAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra planilla (papel, tinta, granate, oro)
  cartel: [['#efede6', '#17140f', '#7d1d2c'], ['#17140f', '#efede6', '#d9b44a'], ['#7d1d2c', '#ffffff', '#f1d27a'], ['#d9b44a', '#17140f', '#17140f']],
  barras: ['#17140f', '#efede6', '#7d1d2c'],
  css: `
body.mu-ajedrez .trama{background-image:repeating-linear-gradient(180deg,transparent 0 70px,rgba(23,20,15,.16) 70px 72px),linear-gradient(90deg,transparent 0 150px,rgba(125,29,44,.38) 150px 153px,transparent 153px 1010px,rgba(23,20,15,.16) 1010px 1012px,transparent 1012px);opacity:.9}
body.mu-ajedrez .franja{height:96px;background:conic-gradient(#17140f 25%,#efede6 0 50%,#17140f 0 75%,#efede6 0) 0 0/96px 96px;opacity:.95}
body.mu-ajedrez .ui{background:#302e2b;border:2px solid #45423d;border-radius:12px;box-shadow:0 30px 70px rgba(0,0,0,.45)}
body.mu-ajedrez .ui .bar{background:#3a3835;border-bottom:2px solid #45423d;color:#bdb8ae;font-family:Manrope;font-weight:800}
body.mu-ajedrez .ui .bar b{color:#81b64c}
body.mu-ajedrez.d3 .fila{background:#2b2926;border:2px solid #45423d}
body.mu-ajedrez .disco{background:radial-gradient(circle,transparent 0 69%,#5a3418 70% 76%,#2a170a 77% 100%),conic-gradient(#ead2a6 25%,#7b4a25 0 50%,#ead2a6 0 75%,#7b4a25 0) 50% 50%/25% 25%;box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 0 0 10px #1c0f06}
body.mu-ajedrez .disco::before{background:radial-gradient(closest-side at 35% 30%,rgba(255,240,210,.28),transparent 60%);mix-blend-mode:normal}
body.mu-ajedrez .disco .lab{left:36%;top:36%;width:28%;height:28%;background:#1c0f06;color:#f5d49a;font-family:Playfair;font-weight:700;box-shadow:0 0 0 8px #e3a857,0 20px 40px rgba(0,0,0,.5)}
body.mu-ajedrez .disco .lab::after{display:none}
body.mu-ajedrez .fuga{background:radial-gradient(closest-side,rgba(201,162,39,.32),transparent 70%)}
body.mu-ajedrez .cita b{font-family:Manrope;letter-spacing:.04em}
body.mu-ajedrez.d5 .T .k .wi{font-family:Playfair;padding-right:.16em;margin-right:-.12em}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    // piezas que flotan despacio (las usan varios directores)
    const piezas = (lista) => { const ps = lista.map(([t, x, y, s, col, op, des]) => ({e: capa(bg, ICO.pieza(t, s, col), `left:${x}px;top:${y}px;opacity:${op};transform-origin:50% 100%`), des}));
      return (tt) => ps.forEach((q) => { q.e.style.transform = `translateY(${Math.sin(tt * .5 + q.des) * 12}px) rotate(${Math.sin(tt * .35 + q.des) * 1.5}deg)`; }); };
    if (DIR === 1) { // sala de torneo: tablero en perspectiva que avanza, focos dorados, rey y dama a los lados
      bg.style.background = `radial-gradient(1100px 600px at 50% 0%,${rgba(p.a, .18)},transparent 70%),linear-gradient(180deg,#09120e 0%,${p.bg} 55%,#050b08 100%)`;
      const piso = capa(bg, '', `left:-1200px;right:-1200px;top:560px;height:1400px;background:conic-gradient(${rgba(p.b, .2)} 25%,rgba(0,0,0,.25) 0 50%,${rgba(p.b, .2)} 0 75%,rgba(0,0,0,.25) 0) 0 0/240px 240px;transform:perspective(900px) rotateX(64deg);transform-origin:50% 0;-webkit-mask:linear-gradient(180deg,transparent,#000 35%);mask:linear-gradient(180deg,transparent,#000 35%)`);
      const focos = [420, 960, 1500].map((x, j) => capa(bg, '', `left:${x - 230}px;top:-60px;width:460px;height:1200px;background:linear-gradient(180deg,${rgba(j === 1 ? p.c : p.a, .16)},transparent 72%);clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(4px)`));
      const pz = piezas([['rey', -30, 420, 560, rgba(p.a, .13), 1, 0], ['dama', 1660, 470, 500, rgba(p.b, .1), 1, 2], ['caballo', 230, 700, 300, rgba(p.b, .08), 1, 4], ['torre', 1520, 780, 260, rgba(p.a, .1), 1, 1]]);
      AMB.push((t) => { piso.style.backgroundPosition = `0 ${(t * 60) % 240}px`; focos.forEach((f, j) => { f.style.transform = `rotate(${Math.sin(t * .4 + j * 2) * 12}deg)`; f.style.opacity = String(.75 + .25 * Math.sin(t * 1.3 + j)); }); pz(t); });
    } else if (DIR === 2) { // mesa de nogal: esquina de un tablero de madera, piezas talladas, reloj de torneo y luz cálida
      bg.style.background = `repeating-linear-gradient(176deg,rgba(0,0,0,0) 0 36px,rgba(0,0,0,.18) 36px 39px,rgba(0,0,0,0) 39px 90px),radial-gradient(1300px 900px at 30% 40%,${rgba(p.a, .2)},transparent 65%),${p.bg}`;
      capa(bg, ICO.tablero(900, '#d9bb8b', '#6e4021'), 'left:-260px;top:520px;transform:rotate(-14deg);opacity:.32;filter:blur(1.5px);box-shadow:0 0 0 22px #3a210f');
      const pz = piezas([['caballo', 140, 300, 260, '#e9d3a8', .35, 0], ['peon', 420, 420, 170, '#2a170a', .5, 1.5], ['alfil', 1700, 120, 240, '#e9d3a8', .22, 3]]);
      const rl = capa(bg, ICO.reloj(360, '#2a170a', '#f3e6cc'), 'left:1500px;top:780px;opacity:.75;filter:drop-shadow(0 20px 30px rgba(0,0,0,.5))');
      const a1 = rl.querySelector('.ag1'), a2 = rl.querySelector('.ag2');
      AMB.push((t) => { pz(t); a1.style.transform = `rotate(${t * 36}deg)`; a2.style.transform = `rotate(${(t * 6) % 360}deg)`; });
    } else if (DIR === 3) { // programa de análisis: tablero verde con coordenadas, barra de evaluación y la lista de jugadas
      bg.style.background = `radial-gradient(1200px 800px at 50% 50%,#2c2a27,${p.bg} 75%)`;
      capa(bg, ICO.tablero(760, '#eeeed2', '#769656', true), 'left:-120px;top:160px;opacity:.16;transform:rotate(-6deg)');
      const ev = capa(bg, `<div class="bl" style="position:absolute;left:0;right:0;bottom:0;height:50%;background:#f3f0ea"></div><div style="position:absolute;left:0;right:0;top:50%;height:3px;background:${p.c}"></div>`, 'left:18px;top:60px;width:34px;height:960px;border-radius:6px;overflow:hidden;background:#3c3a37;opacity:.6');
      const bl = ev.querySelector('.bl');
      const J = ['1. e4 e5', '2. Cf3 Cc6', '3. Ab5 a6', '4. Aa4 Cf6', '5. O-O Ae7', '6. Te1 b5', '7. Ab3 d6', '8. c3 O-O', '9. h3 Ca5', '10. Ac2 c5', '11. d4 Dc7', '12. Cbd2 Ad7', '13. Cf1 Tac8', '14. Ce3 cxd4'];
      const lista = capa(bg, J.concat(J).map((x, j) => `<div style="height:58px;font-family:Manrope;font-weight:700;font-size:30px;color:${j % 7 === 3 ? p.a : 'rgba(243,240,234,.5)'}">${x}</div>`).join(''), 'right:40px;top:0;width:300px;opacity:.35');
      const fl = linea(bg, 'M240 860L380 720L520 580', rgba(p.a, .55), 18, 7);
      const f2 = linea(bg, 'M520 900V760H600', rgba(p.c, .5), 18, 9, 3);
      AMB.push((t) => { bl.style.height = (50 + Math.sin(t * .6) * 14 + Math.sin(t * 1.7) * 4) + '%'; lista.style.transform = `translateY(${-((t * 30) % (J.length * 58))}px)`; fl(t); f2(t); });
    } else if (DIR === 4) { // planilla de anotación (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // gran maestro: penumbra dorada, un rey gigante que se recorta y luz que barre
      bg.style.background = `radial-gradient(1400px 900px at 70% 30%,#1c160c,${p.bg} 70%)`;
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      const rey = capa(bg, ICO.pieza('rey', 1150, rgba(p.a, .07), rgba(p.a, .22)), 'left:1260px;top:40px');
      const pz = piezas([['dama', 40, 640, 380, rgba(p.c, .06), 1, 1], ['peon', 330, 860, 200, rgba(p.c, .05), 1, 3]]);
      AMB.push((t) => { f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); rey.style.transform = `translateY(${Math.sin(t * .3) * 18}px)`; pz(t); });
    }
  },
  // director 1: flechas de jugada que se trazan detrás del texto (diagonal de alfil, salto de caballo, columna de torre)
  rayos(c, H, inverso) {
    const {pal} = H, R = [['M120 1000L620 500L1000 120', pal.a], ['M1780 980V560H1560', pal.b], ['M1500 120L1860 480', pal.c], ['M380 120V560H160', pal.b]];
    R.forEach(([d, col], i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><defs><marker id="pu${i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${rgba(col, .4)}"/></marker></defs><path d="${d}" fill="none" stroke="${rgba(col, .26)}" stroke-width="${26 - i * 3}" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#pu${i})" pathLength="1" stroke-dasharray="1 1"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e.querySelector('path:last-child'), {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut'}, .05 + i * .2);
    });
  },
  // director 3: la gráfica de evaluación de la partida (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h, m = h / 2; let d = `M0 ${m}`;
    for (let x = 0; x <= w; x += 20) d += `L${x} ${(m - (Math.sin(x * .006 + (o.b ? 2 : 0)) * .55 + Math.sin(x * .021) * .2 + x / w * .35) * h * .42).toFixed(1)}`;
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="M0 ${m}H${w}" stroke="${rgba(pal.ink, .3)}" stroke-width="2"/><path d="${d}L${w} ${m}Z" fill="${rgba('#f3f0ea', .14)}"/><path d="${d}" fill="none" stroke="${o.b ? pal.c : pal.a}" stroke-width="5" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelectorAll('path')[2], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    c.tl.from(e.querySelectorAll('path')[1], {autoAlpha: 0, duration: .8}, 1.1);
    return e;
  },
  chip: {bg: '#17140f', ink: '#efede6', font: 'Manrope', tt: 'none'},
};

// ======================= LEGAL (24 nov 2026) =======================
// Christian (23 nov, Abogados): «no están bien los diseños de los videos ya que tienen diseño de DJ… tienes que crear el video por
// completo respecto al nicho, no te bases en ningún video anterior». Mundo hecho desde cero para Derecho: vino/burdeos, dorado y
// crema; letras serif clásicas con Montserrat para leer; tribunal con columnas y mazo que golpea, biblioteca jurídica con lomos de
// libros, expediente en papel con sello que se estampa y firma que se traza, contrato con sellos y despacho con la balanza.
// Nada de láseres, vinilos, ondas de audio ni ecualizadores. Música seria: metales y cuerdas, nada electrónico.
const LEGAL = {
  nombres: ['Tribunal', 'Biblioteca jurídica', 'Expediente', 'Contrato', 'Despacho'],
  pal: [
    P('#150a0c', '#f6efe3', '#cdbfae', '#c9a24a', '#8e1b2c', '#f0d58c', '#150a0c', 'rgba(246,239,227,.06)', 'rgba(201,162,74,.45)', 'rgba(0,0,0,.6)', 'Playfair', 800, 'Montserrat', 'Montserrat', 'none', '-.01em', '8px'),
    P('#0e1611', '#f3ecdd', '#c3baa6', '#d4af5a', '#7a1a2a', '#ecd28e', '#0e1611', 'rgba(243,236,221,.06)', 'rgba(212,175,90,.42)', 'rgba(0,0,0,.6)', 'DMSerif', 400, 'Montserrat', 'Montserrat', 'none', '0', '999px'),
    P('#f2ebdd', '#1e1a17', '#4a423a', '#7a1428', '#1f3b5c', '#b8892e', '#ffffff', '#fffaf0', 'rgba(122,20,40,.32)', 'rgba(60,40,20,.25)', 'Fraunces', 700, 'Montserrat', 'Montserrat', 'none', '-.015em', '6px'),
    P('#5a0f1e', '#f7f0e3', '#ead9c0', '#d9b45a', '#f7f0e3', '#ffffff', '#ffffff', '#2a070e', '#d9b45a', 'rgba(0,0,0,.45)', 'Playfair', 800, 'Montserrat', 'Montserrat', 'uppercase', '.005em', '2px'),
    P('#0b0c12', '#f5efe4', '#c9c0b2', '#e0bd6e', '#8a2433', '#f3dc9c', '#0b0c12', 'rgba(255,255,255,.06)', 'rgba(224,189,110,.45)', 'rgba(0,0,0,.6)', 'Instrument', 400, 'Montserrat', 'Montserrat', 'none', '-.01em', '6px'),
  ],
  musica: ['welcome-to-the-games', 'a-new-life', 'golden-storm', 'epical-drums-05', 'motivating-mornings'],
  txt: {deck: (i) => 'TOMO ' + ['I', 'II', 'III', 'IV', 'V', 'VI'][i % 6], bpm: 'AUDIENCIA · 10:00 H', error: (j) => 'PENDIENTE ' + (j + 1), registro: 'EXPEDIENTE', biblioteca: 'MI BIBLIOTECA JURÍDICA', nuevas: 'NUEVAS COMPETENCIAS', desbloq: 'DOMINADAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja del contrato (papel, vino, oro y tinta)
  cartel: [['#f4ecdc', '#3a0a14', '#7a1428'], ['#5a0f1e', '#f7f0e3', '#d9b45a'], ['#d9b45a', '#2a070e', '#5a0f1e'], ['#1b1a22', '#f4ecdc', '#d9b45a']],
  barras: ['#f4ecdc', '#d9b45a', '#5a0f1e'],
  css: `
body.mu-legal .trama{background-image:linear-gradient(90deg,transparent 0 140px,rgba(122,20,40,.55) 140px 143px,transparent 143px 150px,rgba(122,20,40,.55) 150px 153px,transparent 153px),repeating-linear-gradient(180deg,transparent 0 58px,rgba(58,10,20,.12) 58px 60px);opacity:.9}
body.mu-legal .franja{height:96px;background:linear-gradient(180deg,#d9b45a 0 6px,#5a0f1e 6px calc(100% - 6px),#d9b45a calc(100% - 6px));opacity:.95}
body.mu-legal .ui{background:#fffaf0;border:2px solid rgba(122,20,40,.28);border-radius:6px;box-shadow:0 30px 60px rgba(60,40,20,.25)}
body.mu-legal .ui .bar{background:#7a1428;border-bottom:3px solid #b8892e;color:#f4ecdc;font-family:Montserrat;letter-spacing:.12em}
body.mu-legal .ui .bar b{color:#f0d58c}
body.mu-legal.d3 .fila{background:#ffffff;border:2px solid rgba(122,20,40,.18);color:#1e1a17}
body.mu-legal .disco{background:radial-gradient(circle at 38% 32%,#f6e3a6 0,#d4af5a 34%,#9b7a32 70%,#6d5420 100%);box-shadow:0 40px 120px rgba(0,0,0,.65),inset 0 0 0 16px rgba(110,84,32,.85),inset 0 0 0 22px #e8c877,inset 0 0 0 30px rgba(110,84,32,.6)}
body.mu-legal .disco::before{background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.16) 0 2deg,transparent 2deg 6deg);-webkit-mask:radial-gradient(circle,transparent 0 62%,#000 63% 72%,transparent 73%);mask:radial-gradient(circle,transparent 0 62%,#000 63% 72%,transparent 73%)}
body.mu-legal .disco .lab{left:30%;top:30%;width:40%;height:40%;background:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><g fill='none' stroke='%23f0d58c' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'><path d='M50 22v54M30 30h40M30 30l-9 20h18zM70 30l-9 20h18zM38 78h24'/></g><circle cx='50' cy='20' r='4' fill='%23f0d58c'/></svg>\") center/62% no-repeat,#7a1a2a;color:transparent;font-size:0;box-shadow:inset 0 0 0 6px #d4af5a,0 0 0 4px rgba(0,0,0,.25)}
body.mu-legal .disco .lab::after{display:none}
body.mu-legal .fuga{background:radial-gradient(closest-side,rgba(224,189,110,.3),transparent 70%)}
body.mu-legal .cita b{font-family:Playfair;font-style:italic;font-size:40px;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    if (DIR === 1) { // tribunal: madera oscura, columnas, ventanales con luz, estrado con el mazo que golpea
      bg.style.background = `repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 118px,rgba(0,0,0,.28) 118px 122px),linear-gradient(180deg,#2a1510 0%,${p.bg} 62%,#070304 100%)`;
      const ven = [430, 960, 1490].map((x) => capa(bg, `<div style="position:absolute;left:-110px;top:0;width:220px;height:330px;border-radius:110px 110px 0 0;background:linear-gradient(180deg,${rgba(p.c, .28)},${rgba(p.c, .06)});box-shadow:inset 0 0 0 10px rgba(0,0,0,.35)"></div><div style="position:absolute;left:-4px;top:0;width:8px;height:330px;background:rgba(0,0,0,.35)"></div><div style="position:absolute;left:-110px;top:150px;width:220px;height:8px;background:rgba(0,0,0,.35)"></div><div style="position:absolute;left:-260px;top:300px;width:520px;height:900px;background:linear-gradient(180deg,${rgba(p.c, .16)},transparent 75%);clip-path:polygon(28% 0,72% 0,100% 100%,0 100%);filter:blur(8px)"></div>`, `left:${x}px;top:40px`));
      capa(bg, ICO.columna(760, '#3a2418', 'rgba(0,0,0,.35)'), 'left:-20px;top:330px;opacity:.9');
      capa(bg, ICO.columna(760, '#3a2418', 'rgba(0,0,0,.35)'), 'left:1712px;top:330px;opacity:.9');
      capa(bg, '', `left:0;right:0;top:930px;height:150px;background:linear-gradient(180deg,#3a1f14,#1a0c08);border-top:6px solid ${rgba(p.a, .6)}`);
      capa(bg, ICO.bloque(200, '#4a2a1a', p.a), 'left:1700px;top:922px');  // en la esquina: no tapa textos (24 nov)
      const mz = capa(bg, ICO.mazo(130, '#5b3420', p.a), 'left:1790px;top:782px;transform-origin:65px 162px');
      const pol = Array.from({length: 18}, (_, j) => capa(bg, '', `left:${(j * 113) % 1880 + 20}px;top:${(j * 271) % 900 + 60}px;width:4px;height:4px;border-radius:50%;background:${rgba(p.c, .7)};filter:blur(.5px)`));
      AMB.push((t) => { const f = (t % 4) / 4, g = f < .08 ? -32 * (f / .08) : f < .14 ? -32 + 32 * ((f - .08) / .06) : 0; mz.style.transform = `rotate(${-58 + g}deg)`;
        ven.forEach((v, j) => { v.style.opacity = String(.85 + .15 * Math.sin(t * .6 + j)); });
        pol.forEach((d, j) => { d.style.transform = `translate(${Math.sin(t * .3 + j) * 30}px,${((t * 14 + j * 40) % 200) - 100}px)`; d.style.opacity = String(.25 + .35 * Math.sin(t + j)); }); });
    } else if (DIR === 2) { // biblioteca jurídica: estantes con lomos de libros de derecho y una lámpara cálida
      bg.style.background = `radial-gradient(1100px 700px at 50% 45%,${rgba(p.c, .14)},transparent 70%),linear-gradient(180deg,#14100c,${p.bg} 55%,#060806)`;
      const cols = ['#5a0f1e', '#1f3b2a', '#1f2e4a', '#4a2a16', '#6b1424', '#2a2a2a'];
      const estante = (y, sem) => { let x = 0, s = ''; let k = sem; while (x < 1920) { const w = 34 + (k * 17) % 30, h = 150 + (k * 29) % 60, c = cols[k % cols.length];
          s += `<rect x="${x}" y="${190 - h}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x + 4}" y="${190 - h + 18}" width="${w - 8}" height="6" fill="${rgba(p.a, .75)}"/><rect x="${x + 4}" y="${190 - h + 34}" width="${w - 8}" height="3" fill="${rgba(p.a, .55)}"/><rect x="${x + 4}" y="${170}" width="${w - 8}" height="4" fill="${rgba(p.a, .5)}"/>`; x += w + 3; k++; }
        return capa(bg, `<svg width="1920" height="210">${s}<rect x="0" y="190" width="1920" height="20" fill="#2b1a10"/></svg>`, `left:0;top:${y}px;opacity:.55`); };
      const e1 = estante(-30, 1), e2 = estante(890, 4);
      const lam = capa(bg, '', `left:660px;top:120px;width:600px;height:600px;border-radius:50%;background:radial-gradient(closest-side,${rgba(p.c, .28)},transparent 70%)`);
      AMB.push((t) => { e1.style.transform = `translateX(${Math.sin(t * .12) * 30 - 30}px)`; e2.style.transform = `translateX(${-Math.sin(t * .12) * 30 - 30}px)`; lam.style.opacity = String(.8 + .2 * Math.sin(t * 1.1)); });
    } else if (DIR === 3) { // expediente: escritorio de papel, carpetas, pluma que firma y sello que se estampa
      bg.style.background = `linear-gradient(${rgba(p.a, .05)} 1px,transparent 1px) 0 0/100% 56px,radial-gradient(1300px 800px at 50% 50%,#fbf6ea,${p.bg} 75%)`;
      capa(bg, ICO.carpeta(300, '#c9a86a', '#fffaf0'), 'left:-60px;top:40px;transform:rotate(-9deg);opacity:.75');
      capa(bg, ICO.carpeta(220, '#1f3b5c', '#fffaf0'), 'left:1720px;top:40px;transform:rotate(-6deg);opacity:.6');
      const pl = capa(bg, ICO.pluma(380, '#1e1a17', p.c), 'left:1500px;top:960px;transform:rotate(-14deg);opacity:.8');
      const firma = linea(bg, 'M1240 1030c30-70 60-90 70-60s-30 70-10 60 40-70 70-50-10 50 20 40 50-40 80-30', rgba('#1e1a17', .4), 4, 8, 2);
      const se = capa(bg, ICO.sello(150, '#8e1b2c', '#f0d58c'), 'left:50px;top:880px;filter:drop-shadow(0 10px 14px rgba(60,20,10,.35))');
      AMB.push((t) => { firma(t); pl.style.transform = `rotate(${-14 + Math.sin(t * .8) * 3}deg) translateX(${Math.sin(t * .5) * 14}px)`;
        const f = (t % 5) / 5; se.style.transform = f < .06 ? `scale(${1.6 - f / .06 * .6})` : 'scale(1)'; se.style.opacity = f < .02 ? '0' : '1'; });
    } else if (DIR === 4) { // hoja del contrato (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // despacho de noche: ventanal, la balanza grande que se equilibra y una luz dorada que recorre
      bg.style.background = `radial-gradient(1400px 900px at 50% 0%,#1b1c26,${p.bg} 70%)`;
      capa(bg, '', `left:160px;top:60px;width:560px;height:700px;background:linear-gradient(90deg,transparent 0 268px,rgba(0,0,0,.5) 268px 292px,transparent 292px),linear-gradient(180deg,transparent 0 338px,rgba(0,0,0,.5) 338px 362px,transparent 362px),linear-gradient(180deg,#1c2a44,#10131c);box-shadow:inset 0 0 0 16px #2a1a14;opacity:.55`);
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      const bz = capa(bg, ICO.balanza(760, rgba(p.a, .28), rgba(p.a, .22)), 'left:1100px;top:250px');
      const br = bz.querySelector('.brazo'), pi = bz.querySelector('.pi'), pd = bz.querySelector('.pd');
      AMB.push((t) => { const a = Math.sin(t * .6) * 8; br.style.transform = `rotate(${a}deg)`; pi.style.transform = `rotate(${-a}deg)`; pi.style.transformOrigin = '14px 40px'; pd.style.transform = `rotate(${-a}deg)`; pd.style.transformOrigin = '186px 40px';
        f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: haces de luz de los ventanales del tribunal (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H;
    [[300, 1], [960, -1], [1620, 1]].forEach(([x, s], i) => {
      const l = H.$(`<div class="abs" style="left:${x - 230}px;top:-120px;width:460px;height:1500px;background:linear-gradient(${rgba(i === 1 ? pal.c : pal.a, .2)},transparent 70%);clip-path:polygon(36% 0,64% 0,100% 100%,0 100%);transform-origin:50% 0;filter:blur(6px)"></div>`);
      c.cam.insertBefore(l, c.cam.firstChild);
      c.tl.fromTo(l, {rotation: s * (inverso ? -1 : 1) * (14 - i * 3), opacity: 0}, {rotation: s * (inverso ? 1 : -1) * 6, opacity: 1, duration: c.D, ease: 'sine.inOut'}, 0);
    });
  },
  // director 3: una firma que se traza sobre la línea del documento (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, w = o.w, h = o.h; let d = `M10 ${h * .62}`, x = 10, k = 0;
    while (x < w * .62) { const dx = 46 + (k * 13) % 30; d += `c${dx * .3} ${-h * (.42 + (k % 3) * .08)} ${dx * .7} ${-h * .1} ${dx * .45} ${h * .18}s${dx * .2} ${h * .22} ${dx * .55} ${-h * .12}`; x += dx; k++; }
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="M0 ${h * .82}H${w}" stroke="${rgba(col, .35)}" stroke-width="2" stroke-dasharray="4 8"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelectorAll('path')[1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  chip: {bg: '#5a0f1e', ink: '#f4ecdc', font: 'Montserrat', tt: 'uppercase'},
};

// ======================= BEBÉS · RECETAS PARA BEBÉS (25 nov 2026) =======================
// Mundo hecho desde cero para el nicho de alimentación y recetas para bebés (regla V8: nada de DJ ni de otros nichos).
// Christian (22 nov): «cálido, tierno, familiar; biberones, platos de silicona, peluches, comida de bebé; colores suaves;
// sobre todo recetas, preparación y nutrición infantil». 1 Cocina de papillas: pared de azulejos pastel, vapor que sube de un
// tazón, cuchara y biberón. 2 Hora de comer: cuarto del bebé con lunares y nubes; lo que gira es un plato de silicona con
// compartimentos (en DJ era el disco). 3 Mi menú: noche en el cuarto, estrellas, ventanas de un planificador de comidas y la
// curva de crecimiento (en DJ era la onda de audio). 4 Recetario: cada escena es otra tarjeta de receta sobre un mantel de
// cuadritos. 5 Álbum familiar: fotos del curso con bordes de álbum, luz cálida y corazones que flotan.
ICO.biberon = (s, col, tapa) => svg(s * .46, s, `<path d="M40 8h20l4 16H36z" fill="${tapa}"/><rect x="28" y="22" width="44" height="18" rx="6" fill="${col}"/><rect x="22" y="38" width="56" height="110" rx="20" fill="rgba(255,255,255,.92)" stroke="${col}" stroke-width="4"/><rect x="26" y="88" width="48" height="56" rx="14" fill="#fff6dc"/>${[60, 76, 92, 108, 124].map((y) => `<path d="M24 ${y}h12" stroke="${col}" stroke-width="3"/>`).join('')}`, '', '0 0 100 156');
ICO.cuchara = (s, col) => svg(s, s * .22, `<ellipse cx="34" cy="22" rx="32" ry="20" fill="${col}"/><ellipse cx="30" cy="18" rx="16" ry="8" fill="rgba(255,255,255,.4)"/><path d="M64 20L208 14Q218 14 218 22T208 30L64 24Z" fill="${col}"/>`, '', '0 0 220 44');
ICO.plato = (s, a, b, c, borde) => svg(s, s, `<circle cx="100" cy="100" r="96" fill="${borde}"/><circle cx="100" cy="100" r="80" fill="#fffaf3"/><path d="M100 100V22A78 78 0 0 1 167.5 139Z" fill="${a}" opacity=".85"/><path d="M100 100L167.5 139A78 78 0 0 1 32.5 139Z" fill="${b}" opacity=".85"/><path d="M100 100L32.5 139A78 78 0 0 1 100 22Z" fill="${c}" opacity=".85"/><path d="M100 100V20M100 100L170 140M100 100L30 140" stroke="${borde}" stroke-width="7"/>`, '', '0 0 200 200');
ICO.osito = (s, col, claro) => svg(s, s, `<circle cx="42" cy="38" r="22" fill="${col}"/><circle cx="158" cy="38" r="22" fill="${col}"/><circle cx="42" cy="38" r="11" fill="${claro}"/><circle cx="158" cy="38" r="11" fill="${claro}"/><circle cx="100" cy="92" r="66" fill="${col}"/><ellipse cx="100" cy="118" rx="30" ry="24" fill="${claro}"/><circle cx="76" cy="84" r="7" fill="#3a2a22"/><circle cx="124" cy="84" r="7" fill="#3a2a22"/><ellipse cx="100" cy="108" rx="10" ry="7" fill="#3a2a22"/><path d="M92 124q8 7 16 0" fill="none" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/><circle cx="64" cy="108" r="8" fill="#f7a8bd" opacity=".6"/><circle cx="136" cy="108" r="8" fill="#f7a8bd" opacity=".6"/><ellipse cx="100" cy="186" rx="54" ry="30" fill="${col}"/>`, '', '0 0 200 216');
ICO.corazon = (s, col) => svg(s, s * .9, `<path d="M50 88C20 66 4 50 4 30A22 22 0 0 1 50 18A22 22 0 0 1 96 30C96 50 80 66 50 88Z" fill="${col}"/>`, '', '0 0 100 90');
ICO.estrella = (s, col) => svg(s, s, `<path d="M50 6l12 30 32 2-25 20 9 32-28-18-28 18 9-32L6 38l32-2z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round"/>`, '', '0 0 100 100');
ICO.nube = (s, col) => svg(s, s * .55, `<path d="M40 100a36 36 0 0 1 4-72a46 46 0 0 1 86-8a36 36 0 0 1 50 34a30 30 0 0 1-6 46z" fill="${col}"/>`, '', '0 0 200 110');
ICO.sonaja = (s, col, b) => svg(s * .5, s, `<circle cx="50" cy="40" r="34" fill="${col}"/><circle cx="50" cy="40" r="20" fill="rgba(255,255,255,.5)"/><rect x="44" y="72" width="12" height="80" rx="6" fill="${b}"/><circle cx="50" cy="168" r="18" fill="${b}"/>`, '', '0 0 100 190');
const BEBES = {
  nombres: ['Cocina de papillas', 'Hora de comer', 'Mi menú', 'Recetario', 'Álbum familiar'],
  pal: [
    P('#fff6ec', '#4a3428', '#8c7466', '#ee7f56', '#6faee6', '#f6b93b', '#ffffff', 'rgba(238,127,86,.08)', 'rgba(238,127,86,.42)', 'rgba(140,100,70,.22)', 'Fraunces', 700, 'Manrope', 'Manrope', 'none', '-.015em', '22px'),
    P('#eef5fc', '#2f3b52', '#5d6b83', '#ef7fa0', '#5b9fe0', '#f6b93b', '#ffffff', 'rgba(47,59,82,.06)', 'rgba(239,127,160,.5)', 'rgba(60,80,120,.2)', 'Outfit', 800, 'Manrope', 'Manrope', 'none', '-.02em', '999px'),
    P('#2f2a3d', '#fffaf4', '#d0c9de', '#f8a68e', '#9cc8f2', '#ffd37a', '#2f2a3d', '#3c364d', '#56506e', 'rgba(248,166,142,.25)', 'Sora', 700, 'Manrope', 'Manrope', 'none', '-.02em', '18px'),
    P('#fdf1e4', '#4b3326', '#6e5646', '#e07a48', '#4b3326', '#f6c453', '#ffffff', '#4b3326', '#4b3326', 'rgba(140,100,70,.25)', 'Fraunces', 800, 'DMSans', 'DMSans', 'none', '-.02em', '14px'),
    P('#3f2630', '#fff4f6', '#e9cdd5', '#f7a8bd', '#9cc8ec', '#ffd37a', '#3f2630', 'rgba(255,255,255,.07)', 'rgba(247,168,189,.45)', 'rgba(0,0,0,.5)', 'Fraunces', 600, 'Manrope', 'Manrope', 'none', '-.01em', '20px'),
  ],
  musica: ['little-bells', 'smile', 'positive-energy', 'feeling-happy', 'a-baby-story'],
  txt: {deck: (i) => ['DESAYUNO', 'COMIDA', 'MERIENDA', 'CENA'][i % 4], bpm: 'ETAPA · 6 A 12 MESES', error: (j) => 'DUDA ' + (j + 1), registro: 'MI MENÚ', biblioteca: 'MIS RECETAS', nuevas: 'LO QUE VAS A LOGRAR', desbloq: 'LISTAS', cert: 'CERTIFICADO.PDF', modulo: 'RECETARIO'},
  // director 4: cada escena es otra tarjeta de receta
  cartel: [['#fdf1e4', '#4b3326', '#e07a48'], ['#f7c3d0', '#3f2630', '#b23a5e'], ['#cfe3f7', '#26324a', '#2f6fb3'], ['#ffe3a3', '#40301f', '#c0602e']],
  barras: ['#f7c3d0', '#ffe3a3', '#cfe3f7'],
  css: `
body.mu-bebes .trama{background-image:linear-gradient(90deg,rgba(224,122,72,.13) 50%,transparent 50%),linear-gradient(rgba(224,122,72,.13) 50%,transparent 50%);background-size:72px 72px;opacity:.9}
body.mu-bebes .franja{height:96px;background:rgba(247,168,189,.9);background-image:radial-gradient(circle,rgba(255,255,255,.55) 0 9px,transparent 10px);background-size:46px 46px;opacity:.95}
body.mu-bebes .ui{background:#3c364d;border:2px solid #56506e;border-radius:22px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
body.mu-bebes .ui .bar{background:#463f5a;border-bottom:2px solid #56506e;color:#d0c9de;font-family:Manrope;letter-spacing:.12em}
body.mu-bebes .ui .bar b{color:#ffd37a}
body.mu-bebes.d3 .fila{background:#3c364d;border:2px solid #56506e}
body.mu-bebes .disco{background:conic-gradient(from -30deg,#ffe2a6 0 120deg,#fbcbd8 0 240deg,#cde2f7 0);box-shadow:0 40px 110px rgba(60,80,120,.35),inset 0 0 0 30px #f7c3d0,inset 0 0 0 36px #fff}
body.mu-bebes .disco::before{background:conic-gradient(from -30deg,#f7c3d0 0 2deg,transparent 0 118deg,#f7c3d0 0 122deg,transparent 0 238deg,#f7c3d0 0 242deg,transparent 0 358deg,#f7c3d0 0)}
body.mu-bebes .disco .lab{left:30%;top:30%;width:40%;height:40%;background:#fffaf3;color:#2f3b52;font-family:Outfit;font-weight:800;font-size:28px;padding:20px;box-shadow:inset 0 0 0 6px #f7c3d0}
body.mu-bebes .disco .lab::after{display:none}
body.mu-bebes .fuga{background:radial-gradient(closest-side,rgba(255,200,150,.32),transparent 70%)}
body.mu-bebes .franjas::before,body.mu-bebes .franjas::after{background:#fff4f6;height:56px;box-shadow:0 0 0 2px rgba(247,168,189,.5)}
body.mu-bebes .cita b{font-family:Caveat;font-size:40px;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    // burbujas suaves que suben y corazones que flotan (las usan varios directores)
    const burbujas = (n, cols, op) => { const bs = Array.from({length: n}, (_, j) => { const r = 14 + (j * 37) % 34, x = (j * 271) % 1880 + 20; return {e: capa(bg, '', `left:${x}px;top:1100px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.9),${rgba(cols[j % cols.length], .35)} 60%);border:2px solid ${rgba(cols[j % cols.length], .45)}`), v: .05 + (j % 5) * .012, d: j * .137}; });
      return (t) => bs.forEach((b) => { const f = (t * b.v + b.d) % 1; b.e.style.transform = `translate(${Math.sin(t * .9 + b.d * 9) * 30}px,${-f * 1300}px)`; b.e.style.opacity = String(Math.sin(f * Math.PI) * op); }); };
    const corazones = (lista, col) => { const cs = lista.map(([x, y, s, v, d]) => ({e: capa(bg, ICO.corazon(s, col), `left:${x}px;top:${y}px`), v, d}));
      return (t) => cs.forEach((c) => { const f = (t * c.v + c.d) % 1; c.e.style.transform = `translate(${Math.sin(t + c.d * 6) * 16}px,${-f * 240}px) rotate(${Math.sin(t * .8 + c.d) * 12}deg)`; c.e.style.opacity = String(Math.sin(f * Math.PI) * .6); }); };
    if (DIR === 1) { // cocina de papillas: azulejos pastel, tazón con vapor, cuchara y biberón
      bg.style.background = `linear-gradient(${rgba('#ffffff', .7)} 3px,transparent 3px) 0 0/120px 60px,linear-gradient(90deg,${rgba('#ffffff', .7)} 3px,transparent 3px) 0 0/120px 60px,linear-gradient(180deg,#fff3e4,${p.bg} 70%)`;
      capa(bg, '', `left:0;right:0;bottom:0;height:170px;background:linear-gradient(180deg,#f2d9bf,#e9c9a8);box-shadow:0 -10px 30px rgba(140,100,70,.18)`);
      capa(bg, `<svg width="300" height="150"><path d="M10 20h280c0 70-60 120-140 120S10 90 10 20z" fill="${p.a}"/><ellipse cx="150" cy="20" rx="140" ry="18" fill="#ffc98a"/><ellipse cx="150" cy="20" rx="140" ry="18" fill="none" stroke="${rgba('#000', .1)}" stroke-width="3"/></svg>`, 'left:1590px;top:885px');
      const v1 = linea(bg, 'M1660 830c-30-60 30-90 0-150s30-90 0-150', rgba('#ffffff', .95), 10, 6), v2 = linea(bg, 'M1730 830c-30-60 30-90 0-150s30-90 0-140', rgba('#ffffff', .85), 8, 6, 2), v3 = linea(bg, 'M1800 830c-30-60 30-90 0-150', rgba('#ffffff', .8), 7, 6, 4);
      const cu = capa(bg, ICO.cuchara(340, p.b), 'left:-40px;top:880px;transform:rotate(-12deg);filter:drop-shadow(6px 10px 8px rgba(140,100,70,.25))');
      capa(bg, ICO.biberon(210, p.b, p.c), 'left:230px;top:875px;transform:rotate(-6deg);filter:drop-shadow(8px 12px 10px rgba(140,100,70,.22))');
      const b = burbujas(10, [p.a, p.b, p.c], .55);
      AMB.push((t) => { v1(t); v2(t); v3(t); cu.style.transform = `rotate(${-12 + Math.sin(t * .8) * 4}deg)`; b(t); });
    } else if (DIR === 2) { // cuarto del bebé: lunares, nubes que pasan, móvil de estrellas y osito
      bg.style.background = `radial-gradient(circle,${rgba(p.a, .16)} 0 9px,transparent 10px) 0 0/90px 90px,radial-gradient(circle,${rgba(p.b, .14)} 0 7px,transparent 8px) 45px 45px/90px 90px,linear-gradient(180deg,#f6fbff,${p.bg})`;
      const nubes = [[120, 110, 300], [1450, 70, 360], [700, 960, 260]].map(([x, y, s]) => ({e: capa(bg, ICO.nube(s, '#ffffff'), `left:${x}px;top:${y}px;filter:drop-shadow(0 10px 20px rgba(60,80,120,.12))`), x}));
      const movil = capa(bg, `<svg width="420" height="320" style="overflow:visible"><path d="M20 20H400" stroke="${rgba(p.ink, .35)}" stroke-width="5" stroke-linecap="round"/>${[60, 160, 260, 360].map((x, j) => `<path d="M${x} 20V${110 + (j % 2) * 60}" stroke="${rgba(p.ink, .3)}" stroke-width="2"/>`).join('')}</svg>`, 'left:1460px;top:-70px;transform-origin:210px 20px');
      [p.c, p.a, p.b, p.c].forEach((col, j) => capa(movil, j % 2 ? ICO.corazon(60, col) : ICO.estrella(64, col), `left:${28 + j * 100}px;top:${100 + (j % 2) * 60}px`));
      capa(bg, ICO.osito(210, '#d9a77c', '#f3d6bb'), 'left:1690px;top:850px;filter:drop-shadow(0 16px 20px rgba(60,80,120,.2))');
      capa(bg, ICO.sonaja(150, p.a, p.c), 'left:30px;top:920px;transform:rotate(-24deg);opacity:.85');
      AMB.push((t) => { nubes.forEach((n, j) => { n.e.style.transform = `translateX(${Math.sin(t * .18 + j * 2) * 120}px)`; }); movil.style.transform = `rotate(${Math.sin(t * .9) * 5}deg)`; });
    } else if (DIR === 3) { // noche en el cuarto: estrellas que titilan, luna y la curva de crecimiento de fondo
      bg.style.background = `radial-gradient(1200px 700px at 50% 60%,#3a3350,${p.bg} 72%)`;
      const es = Array.from({length: 34}, (_, j) => capa(bg, ICO.estrella(14 + (j % 4) * 6, j % 3 ? '#fff3c4' : p.a), `left:${(j * 173) % 1880 + 20}px;top:${(j * 97) % 1000 + 20}px`));
      capa(bg, `<svg width="220" height="220"><circle cx="110" cy="110" r="90" fill="#fff3c4"/><circle cx="150" cy="86" r="80" fill="#3a3350"/></svg>`, 'right:50px;top:20px;opacity:.3;transform:scale(.7);transform-origin:100% 0;filter:drop-shadow(0 0 40px rgba(255,243,196,.5))');
      const cur = linea(bg, 'M-20 1000C300 990 520 930 800 840S1300 640 1560 560 1880 470 1960 450', rgba(p.b, .35), 8, 12);
      AMB.push((t) => { es.forEach((e, j) => { e.style.opacity = String(.25 + .75 * Math.abs(Math.sin(t * 1.1 + j * 1.7))); }); cur(t); });
    } else if (DIR === 4) { // mantel de cuadritos (se ve detrás de las tarjetas de receta)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // álbum familiar: luz cálida que se mueve, burbujas de luz y corazones
      bg.style.background = `radial-gradient(1400px 900px at 50% 0%,#5a3442,${p.bg} 70%)`;
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      const b = burbujas(14, [p.a, p.c, '#ffffff'], .35);
      const co = corazones([[160, 820, 70, .07, .1], [1700, 760, 60, .06, .5], [940, 900, 46, .08, .8], [420, 300, 40, .05, .3]], rgba(p.a, .95));
      AMB.push((t) => { b(t); co(t); f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: burbujas que suben detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H, cols = [pal.a, pal.b, pal.c];
    for (let i = 0; i < 14; i++) {
      const r = 18 + (i * 29) % 40, x = (i * 139 + (inverso ? 70 : 0)) % 1860 + 30;
      const e = H.$(`<div class="abs" style="left:${x}px;top:1120px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.95),${rgba(cols[i % 3], .4)} 62%);border:2px solid ${rgba(cols[i % 3], .55)}"></div>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e, {y: 0, x: 0}, {y: -1300 - (i % 3) * 120, x: (i % 2 ? 1 : -1) * 60, duration: c.D * (.8 + (i % 4) * .1), ease: 'sine.inOut'}, (i % 5) * .12);
    }
  },
  // director 3: la curva de crecimiento con puntos de control (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, w = o.w, h = o.h;
    const pts = Array.from({length: 9}, (_, j) => [j * w / 8, h * (.85 - .7 * Math.pow(j / 8, .7)) + (o.b ? h * .05 : 0)]);
    let d = `M${pts[0][0]} ${pts[0][1]}`; for (let j = 1; j < pts.length; j++) { const [x0, y0] = pts[j - 1], [x1, y1] = pts[j]; d += `C${x0 + (x1 - x0) / 2} ${y0} ${x0 + (x1 - x0) / 2} ${y1} ${x1} ${y1}`; }
    const pun = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${col}"/>`).join('');
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="M0 ${h}H${w}" stroke="${rgba(col, .25)}" stroke-width="2" stroke-dasharray="6 10"/><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><g opacity="0">${pun}</g></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelectorAll('path')[1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    c.tl.to(e.querySelector('g'), {opacity: 1, duration: .4}, 1.3);
    return e;
  },
  chip: {bg: '#4b3326', ink: '#fff6ec', font: 'DMSans', tt: 'none'},
};

// ================= MATEMÁTICAS (25 nov 2026) =================
// Christian (25 nov): «le estoy dando en generar 5 videos y me está diciendo que el nicho no tiene estilo propio». Mundo hecho desde
// cero para Matemáticas con lo aprobado del kit del nicho (pro/nichos.json): pizarrón GRIS (nunca verde) con fórmulas de gis que se
// escriben solas, azul marino, grafito y amarillo gis; títulos en Rubik y Unbounded, textos en Outfit y Manrope, y Kalam como letra
// de gis. Objetos propios: escuadra, compás que traza su círculo, transportador, calculadora, cuaderno cuadriculado y plano cartesiano
// con funciones que se trazan. Cortes propios: el borrador que limpia el pizarrón (director 1) y la cuadrícula que se llena (director 4).
// Nada de láseres, vinilos, ondas de audio, mazos, piezas de ajedrez ni lápices de dibujo. Música: pistas del kit de Matemáticas.
const MATE_ICO = {
  escuadra: (s, col, borde) => svg(s, s * .58, `<path d="M6 226L6 8L392 226Z" fill="${col}" stroke="${borde}" stroke-width="4" stroke-linejoin="round"/><path d="M52 190L52 112L190 190Z" fill="rgba(0,0,0,.28)" stroke="${borde}" stroke-width="3" stroke-linejoin="round"/>${Array.from({length: 19}, (_, j) => `<path d="M${24 + j * 19} 226v${j % 5 ? -12 : -22}" stroke="${borde}" stroke-width="2.5"/>`).join('')}`, '', '0 0 400 232'),
  compas: (s, col, met) => svg(s * .62, s, `<rect x="54" y="0" width="16" height="30" rx="6" fill="${met}"/><circle cx="62" cy="42" r="16" fill="${col}"/><circle cx="62" cy="42" r="6" fill="${met}"/><path d="M56 52L20 186" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M68 52L104 186" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M20 186L16 200" stroke="${met}" stroke-width="4" stroke-linecap="round"/><path d="M98 184l6 16 6-16z" fill="#f2d27a"/><path d="M36 128H88" stroke="${met}" stroke-width="5"/>`, '', '0 0 124 200'),
  transp: (s, col, ink) => svg(s, s * .55, `<path d="M10 210A190 190 0 0 1 390 210Z" fill="${col}" stroke="${ink}" stroke-width="3"/><path d="M80 210A120 120 0 0 1 320 210" fill="none" stroke="${ink}" stroke-width="2" opacity=".6"/>${Array.from({length: 37}, (_, j) => { const a = Math.PI * j / 36, r2 = j % 9 ? 176 : 158; return `<path d="M${(200 - Math.cos(a) * 190).toFixed(1)} ${(210 - Math.sin(a) * 190).toFixed(1)}L${(200 - Math.cos(a) * r2).toFixed(1)} ${(210 - Math.sin(a) * r2).toFixed(1)}" stroke="${ink}" stroke-width="2"/>`; }).join('')}${[0, 30, 60, 90, 120, 150, 180].map((g) => { const a = Math.PI * g / 180; return `<text x="${(200 - Math.cos(a) * 140).toFixed(1)}" y="${(216 - Math.sin(a) * 140).toFixed(1)}" font-family="Rubik" font-weight="700" font-size="18" fill="${ink}" text-anchor="middle">${g}</text>`; }).join('')}<circle cx="200" cy="206" r="5" fill="${ink}"/>`, '', '0 0 400 220'),
  calc: (s, cuerpo, pant, tecla, acento) => { const T = [['sin', 'cos', '√', 'π'], ['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '−'], ['0', '.', '=', '+']];
    return svg(s * .62, s, `<rect x="0" y="0" width="248" height="400" rx="26" fill="${cuerpo}"/><rect x="22" y="24" width="204" height="90" rx="10" fill="${pant}"/><text class="lcd" x="212" y="88" font-family="Unbounded" font-weight="600" font-size="38" fill="#1f2a33" text-anchor="end">3.1416</text>${T.map((f, r) => f.map((k, j) => `<rect x="${22 + j * 52}" y="${140 + r * 50}" width="44" height="36" rx="8" fill="${j === 3 || (r === 4 && j === 2) ? acento : tecla}"/><text x="${44 + j * 52}" y="${164 + r * 50}" font-family="Rubik" font-weight="700" font-size="${k.length > 1 ? 15 : 19}" fill="${j === 3 || (r === 4 && j === 2) ? '#1f2a33' : '#eef2f6'}" text-anchor="middle">${k}</text>`).join('')).join('')}`, '', '0 0 248 400'); },
  cubo: (s, col) => svg(s, s, `<g fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"><path d="M30 60L100 30L170 60L100 90Z"/><path d="M30 60V150L100 180V90M170 60V150L100 180"/><path d="M30 150L100 120L170 150M100 120V30" stroke-dasharray="8 8" opacity=".6"/></g>`, '', '0 0 200 200'),
  piramide: (s, col) => svg(s, s, `<g fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"><path d="M100 20L30 150L110 180L100 20L170 140L110 180"/><path d="M30 150L170 140" stroke-dasharray="8 8" opacity=".6"/></g>`, '', '0 0 200 200'),
};
// texto de gis que se escribe solo (de izquierda a derecha), se queda y se borra
const gis = (H, L, txt, x, y, fs, col, rot, per, des) => {
  const e = H.capa(L, `<div style="font-family:Kalam;font-weight:700;font-size:${fs}px;line-height:1.1;white-space:nowrap;color:${col};text-shadow:0 0 2px ${col},0 0 10px rgba(255,255,255,.08)">${txt}</div>`, `left:${x}px;top:${y}px;transform:rotate(${rot}deg)`);
  return (t) => { const f = ((t + des) % per) / per; e.style.clipPath = `inset(-20% ${f < .3 ? (1 - f / .3) * 100 : 0}% -20% 0)`; e.style.opacity = f < .86 ? '1' : String(Math.max(0, 1 - (f - .86) / .1)); };
};
const MATEMATICAS = {
  nombres: ['Pizarrón', 'Geometría', 'Calculadora', 'Cuaderno cuadriculado', 'Plano cartesiano'],
  pal: [
    P('#2b2f33', '#f4f1e8', '#cfcbc0', '#ffd84a', '#ff8a65', '#8fd3ff', '#1d2024', 'rgba(244,241,232,.06)', 'rgba(255,216,74,.45)', 'rgba(0,0,0,.55)', 'Rubik', 800, 'Outfit', 'Kalam', 'none', '-.02em', '10px'),
    P('#0d1f4a', '#f5f7ff', '#c2cdf0', '#ffc93c', '#ff6b6b', '#7fb2ff', '#0a1636', 'rgba(255,255,255,.06)', 'rgba(255,201,60,.45)', 'rgba(0,0,0,.6)', 'Unbounded', 700, 'Outfit', 'Rubik', 'none', '-.03em', '999px'),
    P('#15181c', '#eef2f6', '#9aa6b2', '#ffd23f', '#ff5d73', '#3dd6ff', '#121416', '#20252b', '#2f3842', 'rgba(0,0,0,.5)', 'Rubik', 900, 'Manrope', 'Unbounded', 'none', '-.025em', '12px'),
    P('#fbfaf4', '#16285a', '#3d4a70', '#2563eb', '#e8483b', '#f59e0b', '#ffffff', '#ffffff', 'rgba(37,99,235,.35)', 'rgba(30,50,110,.18)', 'Rubik', 800, 'Outfit', 'Kalam', 'none', '-.02em', '6px'),
    P('#0a1330', '#f3f6ff', '#b9c4e6', '#ffcf33', '#ff5d73', '#38bdf8', '#0a1330', 'rgba(255,255,255,.06)', 'rgba(255,207,51,.45)', 'rgba(0,0,0,.6)', 'Unbounded', 600, 'Outfit', 'Rubik', 'none', '-.02em', '8px'),
  ],
  musica: ['driving-ambition', 'just-keep-walking', 'new-bass-01', 'upbeat-jazz', 'epical-drums-02'],
  txt: {deck: (i) => 'EJERCICIO ' + (i + 1), bpm: 'MODO · DEG', error: (j) => 'DUDA ' + (j + 1), registro: 'MIS DUDAS', biblioteca: 'MIS TEMAS', nuevas: 'NUEVAS HABILIDADES', desbloq: 'RESUELTAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja del cuaderno (papel, tinta azul, roja y amarillo)
  cartel: [['#fbfaf4', '#16285a', '#2563eb'], ['#16285a', '#fbfaf4', '#ffd23f'], ['#fff6d6', '#16285a', '#e8483b'], ['#eaf1ff', '#16285a', '#2563eb']],
  barras: ['#16285a', '#2563eb', '#ffd23f'],
  css: `
body.mu-matematicas .trama{background-image:linear-gradient(rgba(96,130,214,.2) 2px,transparent 2px),linear-gradient(90deg,rgba(96,130,214,.2) 2px,transparent 2px),linear-gradient(90deg,transparent 0 76px,rgba(232,72,59,.6) 76px 79px,transparent 79px);background-size:48px 48px,48px 48px,100% 100%;opacity:1}
body.mu-matematicas .trama::before{content:"";position:absolute;left:12px;top:0;bottom:0;width:34px;background:radial-gradient(circle at 17px 24px,#c9ced8 0 9px,rgba(0,0,0,.35) 9px 12px,transparent 12px) 0 0/34px 56px}
body.mu-matematicas .franja{height:100px;background:#16285a url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='520' height='100'><g font-family='Rubik' font-weight='800' font-size='54' fill='%23ffd23f'><text x='20' y='70'>+</text><text x='95' y='70'>−</text><text x='170' y='70'>×</text><text x='245' y='70'>÷</text><text x='320' y='70'>=</text><text x='395' y='70'>π</text><text x='465' y='70'>√</text></g></svg>") 0 0/520px 100px repeat-x;opacity:.97}
body.mu-matematicas .ui{background:#1c2026;border:2px solid #2f3842;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.45)}
body.mu-matematicas .ui .bar{background:#262c33;border-bottom:2px solid #2f3842;color:#9aa6b2;font-family:Unbounded;font-weight:600;font-size:22px;letter-spacing:.06em}
body.mu-matematicas .ui .bar b{color:#ffd23f}
body.mu-matematicas.d3 .fila{background:#20252b !important;border:2px solid #2f3842 !important;font-family:Manrope !important}
body.mu-matematicas .disco{background:radial-gradient(circle,transparent 0 58%,rgba(255,201,60,.8) 58.3% 58.9%,transparent 59.2%),radial-gradient(circle,transparent 0 30%,rgba(255,255,255,.35) 30.3% 30.8%,transparent 31.1%),radial-gradient(circle at 36% 30%,rgba(214,230,255,.34),rgba(127,178,255,.16) 60%,rgba(127,178,255,.24) 100%);box-shadow:0 40px 120px rgba(0,0,0,.45),inset 0 0 0 5px rgba(255,201,60,.85),inset 0 0 40px rgba(255,255,255,.12)}
body.mu-matematicas .disco::before{background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.85) 0 .5deg,transparent .5deg 5deg),repeating-conic-gradient(from 0deg,#ffc93c 0 .9deg,transparent .9deg 30deg);-webkit-mask:radial-gradient(circle,transparent 0 80%,#000 81% 97%,transparent 97.5%);mask:radial-gradient(circle,transparent 0 80%,#000 81% 97%,transparent 97.5%)}
body.mu-matematicas .disco .lab{left:38%;top:38%;width:24%;height:24%;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50 4V96M4 50H96' stroke='%23ffc93c' stroke-width='3'/><circle cx='50' cy='50' r='30' fill='none' stroke='%23ffc93c' stroke-width='3'/><text x='50' y='64' font-family='Rubik' font-weight='800' font-size='40' fill='%23ffffff' text-anchor='middle'>π</text></svg>") center/90% no-repeat,#0d1f4a;color:transparent;font-size:0;box-shadow:0 0 0 6px rgba(13,31,74,.35)}
body.mu-matematicas .disco .lab::after{display:none}
body.mu-matematicas .fuga{background:radial-gradient(closest-side,rgba(255,207,51,.22),transparent 70%)}
body.mu-matematicas .velo{background:linear-gradient(90deg,rgba(10,19,48,.95) 0%,rgba(10,19,48,.86) 48%,rgba(10,19,48,.5) 100%)}
body.mu-matematicas .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(10,19,48,.74),rgba(10,19,48,.95))}
body.mu-matematicas .franjas{display:none}
body.mu-matematicas.d5 .T .k .wi{font-style:normal}
body.mu-matematicas.d1 .fila{font-family:Outfit}
body.mu-matematicas .cita b{font-family:Outfit;letter-spacing:.04em}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    if (DIR === 1) { // pizarrón gris con marco de aluminio, repisa con gises y borrador, fórmulas de gis que se escriben y se borran
      bg.style.background = `radial-gradient(900px 420px at 22% 28%,rgba(255,255,255,.07),transparent 70%),radial-gradient(800px 460px at 78% 72%,rgba(255,255,255,.05),transparent 70%),radial-gradient(1500px 950px at 50% 45%,#3b4045,${p.bg} 82%)`;
      [[-80, 210, 820, 240, -5], [1180, 330, 760, 220, 4], [420, 640, 900, 260, -2]].forEach(([x, y, w, h, r]) => capa(bg, '', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.05),transparent);transform:rotate(${r}deg)`));
      const F = [['a² + b² = c²', 90, 46, 62, .34, -3, 9, 0], ['y = mx + b', 1440, 56, 58, .32, 2, 10, 3], ['x = (−b ± √(b² − 4ac)) ÷ 2a', 640, 150, 42, .24, -1, 11, 6], ['π ≈ 3.1416', 110, 860, 56, .3, 2, 9, 4.5], ['f(x) = 2x + 3', 1420, 850, 54, .3, -2, 10, 1.5], ['3x − 7 = 11  →  x = 6', 600, 900, 46, .26, 1, 12, 8]];
      const fs = F.map(([s, x, y, z, op, r, per, des], j) => gis(H, bg, s, x, y, z, j % 3 === 1 ? rgba(p.a, op + .12) : rgba(p.ink, op), r, per, des));
      const tri = linea(bg, 'M1650 640V400L1860 640Z', rgba(p.ink, .28), 5, 8, 1), tri2 = linea(bg, 'M1650 610H1680V640', rgba(p.ink, .28), 4, 8, 1);
      const circ = linea(bg, 'M170 520m-110 0a110 110 0 1 0 220 0a110 110 0 1 0 -220 0M170 520H280', rgba(p.c, .3), 5, 9, 5);
      capa(bg, `<div style="position:absolute;left:1600px;top:500px;font-family:Kalam;font-weight:700;font-size:34px;color:${rgba(p.ink, .3)}">a</div><div style="position:absolute;left:1740px;top:650px;font-family:Kalam;font-weight:700;font-size:34px;color:${rgba(p.ink, .3)}">b</div><div style="position:absolute;left:1770px;top:470px;font-family:Kalam;font-weight:700;font-size:34px;color:${rgba(p.ink, .3)}">c</div><div style="position:absolute;left:200px;top:478px;font-family:Kalam;font-weight:700;font-size:30px;color:${rgba(p.c, .35)}">r</div>`, 'inset:0');
      capa(bg, '', 'left:0;right:0;top:0;height:18px;background:linear-gradient(#a7adb3,#6f767d);box-shadow:0 4px 10px rgba(0,0,0,.4)');
      capa(bg, '', 'left:0;top:0;bottom:0;width:18px;background:linear-gradient(90deg,#a7adb3,#6f767d)');
      capa(bg, '', 'right:0;top:0;bottom:0;width:18px;background:linear-gradient(270deg,#a7adb3,#6f767d)');
      capa(bg, `<div style="position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(#b5bbc1,#7b8288)"></div><div style="position:absolute;left:0;right:0;top:16px;bottom:0;background:linear-gradient(#5d646a,#3e4449)"></div><div style="position:absolute;left:300px;top:-12px;width:110px;height:22px;border-radius:11px;background:#f4f1e8"></div><div style="position:absolute;left:430px;top:-10px;width:80px;height:20px;border-radius:10px;background:#ffd84a"></div><div style="position:absolute;left:1420px;top:-46px;width:220px;height:56px;border-radius:10px;background:linear-gradient(#b48a54 0 60%,#6b7076 60%)"></div>`, 'left:0;right:0;top:1040px;height:40px');
      const polvo = Array.from({length: 16}, (_, j) => capa(bg, '', `left:${(j * 131) % 1860 + 30}px;top:${(j * 211) % 900 + 60}px;width:5px;height:5px;border-radius:50%;background:rgba(244,241,232,.55);filter:blur(1px)`));
      AMB.push((t) => { fs.forEach((f) => f(t)); tri(t); tri2(t); circ(t);
        polvo.forEach((d, j) => { d.style.transform = `translate(${Math.sin(t * .4 + j) * 20}px,${(t * 18 + j * 50) % 160}px)`; d.style.opacity = String(.2 + .3 * Math.sin(t * .8 + j)); }); });
    } else if (DIR === 2) { // geometría: construcción con regla y compás, escuadra translúcida, compás que traza su círculo, cuerpos geométricos
      bg.style.background = `radial-gradient(1200px 800px at 30% 40%,${rgba(p.c, .16)},transparent 65%),linear-gradient(180deg,#10265a,${p.bg} 60%,#081430)`;
      const cons = capa(bg, svg(1100, 1100, `<g fill="none" stroke="${rgba(p.c, .16)}" stroke-width="2"><circle cx="550" cy="550" r="300"/><circle cx="850" cy="550" r="300"/><circle cx="250" cy="550" r="300"/><circle cx="700" cy="290" r="300"/><circle cx="400" cy="290" r="300"/><circle cx="700" cy="810" r="300"/><circle cx="400" cy="810" r="300"/><path d="M850 550L700 810L400 810L250 550L400 290L700 290Z" stroke="${rgba(p.a, .22)}" stroke-width="3"/><path d="M250 550H850M400 290L700 810M700 290L400 810"/></g>`), 'left:1060px;top:-80px;opacity:.9');
      capa(bg, MATE_ICO.escuadra(620, rgba(p.a, .14), rgba(p.a, .4)), 'left:-60px;top:760px;transform:rotate(-8deg)');
      capa(bg, MATE_ICO.transp(520, rgba(p.c, .1), rgba(p.c, .35)), 'left:40px;top:-40px;transform:rotate(180deg)');
      const cu = capa(bg, MATE_ICO.cubo(220, rgba(p.ink, .2)), 'left:1640px;top:820px'), pi = capa(bg, MATE_ICO.piramide(200, rgba(p.a, .22)), 'left:820px;top:880px');
      const cx = 1500, cy = 760, R = 150;
      const arco = capa(bg, `<svg width="1920" height="1080" style="overflow:visible"><path d="M${cx + R} ${cy}a${R} ${R} 0 1 1 -.1 0" fill="none" stroke="${rgba(p.a, .55)}" stroke-width="4" pathLength="1" stroke-dasharray="1 1"/><circle cx="${cx}" cy="${cy}" r="5" fill="${rgba(p.a, .7)}"/></svg>`, 'inset:0'), ap = arco.querySelector('path');
      const cp = capa(bg, MATE_ICO.compas(250, rgba(p.ink, .55), rgba(p.c, .7)), `left:${cx - 250 * .62 * 16 / 124}px;top:${cy - 250}px;transform-origin:${16 / 124 * 100}% 100%`);
      AMB.push((t) => { const f = (t % 6) / 6, q = f < .7 ? f / .7 : 1; ap.style.strokeDashoffset = String(1 - q); ap.style.opacity = f < .9 ? '1' : String(1 - (f - .9) / .1);
        cp.style.transform = `rotate(${q * 360 + 18}deg)`; cons.style.transform = `rotate(${t * 2}deg)`;
        cu.style.transform = `translateY(${Math.sin(t * .5) * 14}px) rotate(${Math.sin(t * .3) * 6}deg)`; pi.style.transform = `translateY(${Math.sin(t * .45 + 2) * 12}px)`; });
    } else if (DIR === 3) { // calculadora: grafito, una calculadora científica grande, teclas que flotan y una gráfica que se traza
      bg.style.background = `radial-gradient(rgba(255,255,255,.05) 1.5px,transparent 2px) 0 0/36px 36px,radial-gradient(1300px 800px at 50% 50%,#22272e,${p.bg} 75%)`;
      const ca = capa(bg, MATE_ICO.calc(980, '#262c33', '#c9d1c7', '#3a424b', p.a), 'left:1500px;top:110px;opacity:.28;transform:rotate(8deg)'), lcd = ca.querySelector('.lcd');
      const V = ['3.1416', '1.4142', '2.7183', '144', '0.5', '12.25', '√2', '42'];
      const ks = [['+', 90, 120], ['×', 260, 880], ['√', 60, 560], ['π', 1380, 940], ['÷', 700, 960], ['=', 1160, 60], ['%', 520, 70]].map(([k, x, y], j) => ({e: capa(bg, `<div style="width:96px;height:80px;border-radius:16px;background:${j % 3 === 0 ? rgba(p.a, .22) : 'rgba(255,255,255,.06)'};border:2px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-family:Rubik;font-weight:800;font-size:44px;color:${j % 3 === 0 ? rgba(p.a, .6) : 'rgba(238,242,246,.35)'}">${k}</div>`, `left:${x}px;top:${y}px`), j}));
      const gr = linea(bg, 'M120 1000C260 700 340 700 420 860S600 1020 700 760', rgba(p.c, .35), 6, 7, 2);
      capa(bg, '', 'left:110px;top:740px;width:620px;height:2px;background:rgba(255,255,255,.12)'); capa(bg, '', 'left:130px;top:640px;width:2px;height:400px;background:rgba(255,255,255,.12)');
      AMB.push((t) => { lcd.textContent = V[Math.floor(t / 1.6) % V.length]; gr(t);
        ks.forEach(({e, j}) => { const f = ((t + j * .9) % 5) / 5; e.style.transform = `translateY(${Math.sin(t * .5 + j) * 14}px) scale(${f < .05 ? .9 : 1})`; }); });
    } else if (DIR === 4) { // hoja del cuaderno cuadriculado (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // plano cartesiano de noche: cuadrícula, ejes, parábola y seno que se trazan, puntos con coordenadas
      bg.style.background = `radial-gradient(1400px 900px at 60% 30%,#16245a,${p.bg} 70%)`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba('#8ca8ff', .1)} 1px,transparent 1px),linear-gradient(90deg,${rgba('#8ca8ff', .1)} 1px,transparent 1px),linear-gradient(${rgba('#8ca8ff', .16)} 2px,transparent 2px),linear-gradient(90deg,${rgba('#8ca8ff', .16)} 2px,transparent 2px);background-size:60px 60px,60px 60px,240px 240px,240px 240px`);
      capa(bg, '', `left:0;right:0;top:779px;height:3px;background:${rgba(p.a, .45)}`); capa(bg, '', `left:1439px;top:0;bottom:0;width:3px;background:${rgba(p.a, .45)}`);
      capa(bg, `<div style="position:absolute;left:1890px;top:790px;font-family:Rubik;font-weight:700;font-size:30px;color:${rgba(p.a, .6)}">x</div><div style="position:absolute;left:1456px;top:10px;font-family:Rubik;font-weight:700;font-size:30px;color:${rgba(p.a, .6)}">y</div>`, 'inset:0');
      let d = 'M960 40'; for (let x = 960; x <= 1920; x += 20) { const u = (x - 1440) / 240; d += `L${x} ${(780 - u * u * 240 * .75).toFixed(1)}`; }
      const par = linea(bg, d, rgba(p.c, .5), 5, 8, 0);
      let s = 'M0 780'; for (let x = 0; x <= 1920; x += 16) s += `L${x} ${(780 - Math.sin((x - 1440) / 120) * 160).toFixed(1)}`;
      const sen = linea(bg, s, rgba(p.b, .32), 4, 11, 4);
      const pts = [[1680, 540, '(1, 0.75)'], [1200, 540, '(−1, 0.75)'], [1440, 780, '(0, 0)']].map(([x, y, l], j) => capa(bg, `<div style="position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:${p.a};box-shadow:0 0 0 8px ${rgba(p.a, .2)}"></div><div style="position:absolute;left:18px;top:-48px;font-family:Rubik;font-weight:700;font-size:28px;white-space:nowrap;color:${rgba(p.ink, .45)}">${l}</div>`, `left:${x}px;top:${y}px;opacity:.85`));
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { par(t); sen(t); pts.forEach((e, j) => { e.style.transform = `scale(${1 + .15 * Math.sin(t * 2 + j)})`; });
        f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: trazos de gis que se dibujan detrás del texto (triángulo, círculo con su radio, flecha y subrayado)
  rayos(c, H, inverso) {
    const {pal} = H, R = [['M70 960V600L330 960Z', pal.ink], ['M1770 300m-120 0a120 120 0 1 0 240 0a120 120 0 1 0 -240 0M1770 300H1890', pal.c], ['M640 80H1240M1196 50L1240 80L1196 110', pal.a], ['M460 1000C800 960 1160 1040 1480 990', pal.a]];
    R.forEach(([d, col], i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${rgba(col, .42)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut'}, .05 + i * .22);
    });
  },
  // director 3: la gráfica de una función en su plano (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h, m = h / 2; let d = `M0 ${m}`;
    for (let x = 0; x <= w; x += 12) d += `L${x} ${(m - Math.sin(x / w * Math.PI * (o.b ? 3 : 4) + (o.b ? 1 : 0)) * h * .38).toFixed(1)}`;
    const tic = Array.from({length: Math.floor(w / 60)}, (_, j) => `<path d="M${j * 60} ${m - 6}v12" stroke="${rgba(pal.ink, .3)}" stroke-width="2"/>`).join('');
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="M0 ${m}H${w}" stroke="${rgba(pal.ink, .3)}" stroke-width="2"/>${tic}<path d="${d}" fill="none" stroke="${o.b ? pal.c : pal.a}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    const ps = e.querySelectorAll('path'); c.tl.fromTo(ps[ps.length - 1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  // cortes propios: el borrador limpia el pizarrón (1), la cuadrícula se llena (4) y un fundido con luz de gis (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:430px;height:1080px;opacity:0"><div class="abs" style="left:0;top:0;width:310px;height:1080px;background:linear-gradient(90deg,transparent,rgba(214,218,222,.22) 60%,rgba(214,218,222,.5))"></div><div class="abs" style="left:296px;top:400px;width:130px;height:280px;border-radius:16px;background:linear-gradient(90deg,#6b7076 0 26%,#c39558 26%);box-shadow:0 20px 40px rgba(0,0,0,.45)"></div></div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .36); M.fromTo(b, {x: -430}, {x: 1920, duration: .52, ease: 'power2.inOut'}, t - .36); M.set(b, {opacity: 0}, t + .17);
      M.fromTo(el, {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0% 0 0)', duration: .52, ease: 'power2.inOut'}, t - .36); M.set(el, {clipPath: 'none'}, t + .17);
      M.fromTo(pv, {clipPath: 'inset(0 0 0 0%)'}, {clipPath: 'inset(0 0 0 100%)', duration: .52, ease: 'power2.inOut'}, t - .36); M.set(pv, {clipPath: 'none'}, t + .2);  // lo borrado ya no se ve
      return {on: t - .36, off: t + .17, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      const cel = []; for (let r = 0; r < 5; r++) for (let q = 0; q < 8; q++) { const e = $(`<div class="abs" style="left:${q * 240}px;top:${r * 216}px;width:241px;height:217px;background:${(q + r) % 5 === 2 ? '#ffd23f' : (q + r) % 2 ? '#2563eb' : '#16285a'};transform:scale(0)"></div>`); FX.appendChild(e); cel.push([e, q + r]); }
      cel.forEach(([e, n]) => { M.fromTo(e, {scale: 0}, {scale: 1, duration: .14, ease: 'power2.out'}, t - .3 + n * .016); M.to(e, {scale: 0, duration: .16, ease: 'power2.in'}, t + .05 + n * .016); });
      return {on: t + .02, off: t + .04, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:#9cc0ff"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .14, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 ? String(j + 1).padStart(2, '0') : DIR === 5 ? '' : String(j + 1),
  chip: {bg: '#16285a', ink: '#ffffff', font: 'Rubik', tt: 'none'},
};

// ======================= RUSO · IDIOMA RUSO (9 dic 2026) =======================
// Mundo hecho desde cero para el nicho de idioma ruso (regla V8: nada de DJ ni de otros nichos). Rusia, el cirílico y el invierno:
// 1 Plaza Roja: noche nevada, siluetas de cúpulas de cebolla y aurora boreal (en DJ eran láseres). 2 Matrioska: taller de madera
// con matrioskas; lo que gira es un plato pintado de Jojloma (en DJ era el disco). 3 Lección de cirílico: app de idiomas con
// ventanas «LECCIÓN 1», «NIVEL · A1 → B1», «PALABRA 1» y la palabra «Привет» escrita a mano (en DJ era la onda de audio).
// 4 Tarjetas de vocabulario: cada escena es otra tarjeta (blanco, azul y rojo). 5 Invierno ruso: abedules, nieve y luz dorada.
// Letras con cirílico: Playfair, Unbounded, Rubik, Oswald, Montserrat y Manrope (Outfit, Fraunces y DMSans no lo tienen).
ICO.cupula = (s, col, cruz) => svg(s * .5, s, `<path d="M50 6v14" stroke="${cruz}" stroke-width="4"/><path d="M43 12h14" stroke="${cruz}" stroke-width="4"/><path d="M50 22C30 40 18 56 18 74c0 14 14 22 32 22s32-8 32-22C82 56 70 40 50 22Z" fill="${col}"/><path d="M50 22C42 44 38 58 38 74s5 22 12 22M50 22c8 22 12 36 12 52s-5 22-12 22" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="3"/><rect x="24" y="96" width="52" height="10" fill="${col}"/><rect x="28" y="106" width="44" height="94" fill="${col}" opacity=".85"/>${[120, 150, 176].map((y) => `<path d="M40 ${y + 16}v-8a10 10 0 0 1 20 0v8z" fill="rgba(0,0,0,.35)"/>`).join('')}`, '', '0 0 100 200');
ICO.matrioska = (s, cuerpo, cara, adorno) => svg(s * .62, s, `<ellipse cx="62" cy="58" rx="40" ry="44" fill="${cuerpo}"/><path d="M22 90C10 120 8 150 14 178c4 16 22 22 48 22s44-6 48-22c6-28 4-58-8-88z" fill="${cuerpo}"/><ellipse cx="62" cy="62" rx="26" ry="27" fill="${cara}"/><path d="M36 50c6-16 46-16 52 0c-8-6-44-6-52 0z" fill="#3a2418"/><circle cx="52" cy="62" r="3.5" fill="#2a1a10"/><circle cx="72" cy="62" r="3.5" fill="#2a1a10"/><circle cx="46" cy="72" r="5" fill="#ff8fa3" opacity=".7"/><circle cx="78" cy="72" r="5" fill="#ff8fa3" opacity=".7"/><path d="M56 78q6 5 12 0" fill="none" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/><ellipse cx="62" cy="150" rx="34" ry="38" fill="${cara}"/><circle cx="62" cy="146" r="16" fill="${adorno}"/><circle cx="62" cy="146" r="7" fill="${cuerpo}"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${62 + Math.cos(a * Math.PI / 180) * 24}" cy="${146 + Math.sin(a * Math.PI / 180) * 24}" rx="7" ry="11" transform="rotate(${a + 90} ${62 + Math.cos(a * Math.PI / 180) * 24} ${146 + Math.sin(a * Math.PI / 180) * 24})" fill="${adorno}"/>`).join('')}`, '', '0 0 124 200');
ICO.copo = (s, col) => svg(s, s, `<g stroke="${col}" stroke-width="5" stroke-linecap="round" fill="none">${[0, 60, 120].map((a) => `<g transform="rotate(${a} 50 50)"><path d="M50 6v88"/><path d="M50 20l-10-10M50 20l10-10M50 80l-10 10M50 80l10 10"/></g>`).join('')}</g>`, '', '0 0 100 100');
ICO.abedul = (s, alto) => svg(s, alto, `<defs><linearGradient id="abd" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd4"/><stop offset=".45" stop-color="#f4f6f7"/><stop offset="1" stop-color="#aab2b9"/></linearGradient></defs><rect x="0" y="0" width="${s}" height="${alto}" rx="${s * .45}" fill="url(#abd)"/>${Array.from({length: Math.floor(alto / 90)}, (_, j) => `<path d="M${j % 2 ? s : 0} ${j * 90 + 30 + (j * 37) % 40}q${j % 2 ? -s * .35 : s * .35} ${4 + (j % 3) * 3} ${j % 2 ? -s * (.3 + (j % 3) * .12) : s * (.3 + (j % 3) * .12)} ${-2 - (j % 2) * 3}" stroke="#33363c" stroke-width="${3 + (j % 3) * 2}" stroke-linecap="round" fill="none"/>`).join('')}`, '', `0 0 ${s} ${alto}`);
const CIRILICO = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const RUSO = {
  nombres: ['Plaza Roja', 'Matrioska', 'Lección de cirílico', 'Tarjetas de vocabulario', 'Invierno ruso'],
  pal: [
    P('#0b1026', '#f4f1ea', '#c4c8da', '#e8b84a', '#e0344b', '#5fb0ff', '#0b1026', 'rgba(255,255,255,.06)', 'rgba(232,184,74,.45)', 'rgba(0,0,0,.6)', 'Playfair', 800, 'Montserrat', 'Montserrat', 'none', '-.01em', '10px'),
    P('#3a0b10', '#fff3e2', '#f0cfb5', '#f2c14e', '#5aa0ff', '#ff8a5b', '#3a0b10', 'rgba(255,243,226,.07)', 'rgba(242,193,78,.45)', 'rgba(0,0,0,.55)', 'Unbounded', 700, 'Manrope', 'Rubik', 'none', '-.03em', '999px'),
    P('#f6f3ec', '#1b2340', '#4a5272', '#d7263d', '#1f4fb4', '#e8a317', '#ffffff', '#ffffff', 'rgba(31,79,180,.3)', 'rgba(20,30,70,.18)', 'Rubik', 800, 'Manrope', 'Rubik', 'none', '-.02em', '14px'),
    P('#12245c', '#ffffff', '#cfd8f2', '#ffcf3f', '#e63946', '#ffffff', '#ffffff', '#0d1a44', '#ffcf3f', 'rgba(0,0,0,.45)', 'Oswald', 700, 'Montserrat', 'Montserrat', 'uppercase', '.01em', '4px'),
    P('#0a1420', '#f2f6fb', '#b9c6d6', '#9fd3ff', '#e0344b', '#e8c36a', '#0a1420', 'rgba(255,255,255,.06)', 'rgba(159,211,255,.45)', 'rgba(0,0,0,.6)', 'Playfair', 700, 'Montserrat', 'Montserrat', 'none', '-.01em', '8px'),
  ],
  musica: ['epical-drums-01', 'love-serenade', 'one-more-time', 'a-game', 'holiday-seasonal-3'],
  txt: {deck: (i) => 'LECCIÓN ' + (i + 1), bpm: 'NIVEL · A1 → B1', error: (j) => 'PALABRA ' + (j + 1), registro: 'MI VOCABULARIO', biblioteca: 'MIS LECCIONES', nuevas: 'LO QUE VAS A LOGRAR', desbloq: 'APRENDIDAS', cert: 'CERTIFICADO.PDF', modulo: 'NIVEL'},
  // director 4: cada escena es otra tarjeta de vocabulario (blanco, azul y rojo, con amarillo de acento)
  cartel: [['#fffaf0', '#12245c', '#e63946'], ['#e63946', '#fffaf0', '#ffcf3f'], ['#12245c', '#fffaf0', '#ffcf3f'], ['#ffcf3f', '#12245c', '#e63946']],
  barras: ['#fffaf0', '#1f4fb4', '#e63946'],
  css: `
body.mu-ruso .trama{background-image:repeating-linear-gradient(180deg,transparent 0 62px,rgba(255,255,255,.08) 62px 64px),radial-gradient(rgba(255,255,255,.07) 2px,transparent 2.5px);background-size:auto,38px 38px;opacity:.9}
body.mu-ruso .franja{height:96px;background:linear-gradient(180deg,#fffaf0 0 32px,#1f4fb4 32px 64px,#e63946 64px);opacity:.95}
body.mu-ruso .franja::after{content:"А Б В Г Д Е Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ы Э Ю Я";position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);font-family:Rubik;font-weight:800;font-size:34px;letter-spacing:.35em;white-space:nowrap;color:rgba(18,36,92,.5);mix-blend-mode:multiply}
body.mu-ruso .ui{background:#ffffff;border:2px solid rgba(31,79,180,.18);border-radius:18px;box-shadow:0 30px 60px rgba(20,30,70,.18)}
body.mu-ruso .ui .bar{background:#1f4fb4;border-bottom:4px solid #e63946;color:#ffffff;font-family:Rubik;font-weight:700;letter-spacing:.08em}
body.mu-ruso .ui .bar b{color:#ffcf3f}
body.mu-ruso.d3 .fila{background:#f6f3ec !important;border:2px solid rgba(31,79,180,.16) !important;color:#1b2340 !important;font-family:Manrope !important}
body.mu-ruso.d3 .fila span:not(.n),body.mu-ruso.d3 .fila .tx{color:#1b2340 !important;opacity:1 !important}
body.mu-ruso .disco{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><circle cx='100' cy='100' r='100' fill='%231a1210'/><g fill='none' stroke='%23f2c14e' stroke-width='3' stroke-linecap='round'><path transform='rotate(0 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(0 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(45 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(45 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(90 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(90 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(135 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(135 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(180 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(180 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(225 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(225 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(270 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(270 100 100)' d='M100 30c-12 10-10 24 2 30'/><path transform='rotate(315 100 100)' d='M100 30c14 6 18 20 8 28c-8 6-18 0-14-8'/><path transform='rotate(315 100 100)' d='M100 30c-12 10-10 24 2 30'/></g><g fill='%23f2c14e'><ellipse transform='rotate(22 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(67 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(112 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(157 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(202 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(247 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(292 100 100)' cx='100' cy='46' rx='4' ry='9'/><ellipse transform='rotate(337 100 100)' cx='100' cy='46' rx='4' ry='9'/></g><g fill='%23d7263d'><circle transform='rotate(0 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(0 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(0 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(45 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(45 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(45 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(90 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(90 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(90 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(135 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(135 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(135 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(180 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(180 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(180 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(225 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(225 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(225 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(270 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(270 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(270 100 100)' cx='100' cy='15' r='4.5'/><circle transform='rotate(315 100 100)' cx='95' cy='22' r='4.5'/><circle transform='rotate(315 100 100)' cx='105' cy='22' r='4.5'/><circle transform='rotate(315 100 100)' cx='100' cy='15' r='4.5'/></g><circle cx='100' cy='100' r='96' fill='none' stroke='%23d7263d' stroke-width='5'/></svg>") center/100% no-repeat,#1a1210;box-shadow:0 40px 120px rgba(0,0,0,.6),inset 0 0 0 12px #f2c14e,inset 0 0 0 16px #1a1210}
body.mu-ruso .disco::before{background:none}
body.mu-ruso .disco .lab{left:30%;top:30%;width:40%;height:40%;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><g fill='%23d7263d'><ellipse cx='50' cy='28' rx='9' ry='16'/><ellipse cx='50' cy='72' rx='9' ry='16'/><ellipse cx='28' cy='50' rx='16' ry='9'/><ellipse cx='72' cy='50' rx='16' ry='9'/></g><circle cx='50' cy='50' r='11' fill='%23f2c14e'/><circle cx='50' cy='50' r='5' fill='%231a1210'/></svg>") center/70% no-repeat,#1a1210;color:transparent;font-size:0;box-shadow:inset 0 0 0 5px #f2c14e}
body.mu-ruso .disco .lab::after{display:none}
body.mu-ruso .fuga{background:radial-gradient(closest-side,rgba(232,195,106,.28),transparent 70%)}
body.mu-ruso .velo{background:linear-gradient(90deg,rgba(10,20,32,.95) 0%,rgba(10,20,32,.85) 48%,rgba(10,20,32,.45) 100%)}
body.mu-ruso .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(10,20,32,.72),rgba(10,20,32,.95))}
body.mu-ruso .franjas{display:none}
body.mu-ruso .cita b{font-family:Playfair;font-style:italic;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    const nieve = (n, op) => Array.from({length: n}, (_, j) => capa(bg, ICO.copo(10 + (j % 4) * 6, rgba('#ffffff', op)), `left:${(j * 97) % 1900}px;top:${(j * 53) % 1080}px`));
    const cae = (cs, t, vel) => cs.forEach((c, j) => { c.style.transform = `translate(${Math.sin(t * .5 + j) * 40}px,${((t * vel * (1 + (j % 3) * .3) + j * 70) % 1180) - 100 - (j * 53) % 1080}px) rotate(${t * 20 + j * 30}deg)`; });
    if (DIR === 1) { // Plaza Roja de noche: cielo azul profundo, estrellas, siluetas de cúpulas de cebolla y nieve que cae
      bg.style.background = `radial-gradient(1400px 600px at 50% 110%,${rgba(p.a, .22)},transparent 70%),linear-gradient(180deg,#05081a 0%,${p.bg} 55%,#1a1030 100%)`;
      const est = Array.from({length: 40}, (_, j) => capa(bg, '', `left:${(j * 149) % 1900}px;top:${(j * 37) % 520}px;width:3px;height:3px;border-radius:50%;background:#fff`));
      [[40, 430, '#e0344b'], [210, 330, '#1f4fb4'], [1560, 300, '#e8b84a'], [1720, 420, '#e0344b']].forEach(([x, s, c]) => capa(bg, ICO.cupula(s, c, '#e8b84a'), `left:${x}px;top:${1080 - s}px;opacity:.55;filter:drop-shadow(0 0 20px rgba(0,0,0,.6))`));
      capa(bg, '', `left:0;right:0;bottom:0;height:120px;background:linear-gradient(180deg,#3a1a22,#1a0a10);border-top:4px solid ${rgba(p.b, .6)}`);
      const cs = nieve(26, .55);
      AMB.push((t) => { est.forEach((e, j) => { e.style.opacity = String(.3 + .7 * Math.abs(Math.sin(t * .8 + j))); }); cae(cs, t, 60); });
    } else if (DIR === 2) { // taller de matrioskas: madera cálida, repisas con matrioskas de tamaños distintos que se mecen
      bg.style.background = `repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 160px,rgba(0,0,0,.18) 160px 164px),radial-gradient(1100px 700px at 50% 45%,${rgba(p.c, .18)},transparent 70%),linear-gradient(180deg,#4a140f,${p.bg} 60%,#1e0507)`;
      const cols = [['#d7263d', '#ffe9d2', '#f2c14e'], ['#1f4fb4', '#ffe9d2', '#e63946'], ['#f2c14e', '#ffe9d2', '#d7263d'], ['#e85d2a', '#ffe9d2', '#1f4fb4']];
      const repisa = (y) => capa(bg, '', `left:0;right:0;top:${y}px;height:18px;background:linear-gradient(#7a3b1c,#4a2010);box-shadow:0 8px 16px rgba(0,0,0,.4)`);
      repisa(1000);  // 9 dic: solo la repisa de abajo (la de arriba quedaba detrás de los títulos)
      const ms = [];
      [[20, 150], [150, 118], [260, 92], [1580, 92], [1670, 118], [1780, 150]].forEach(([x, s], j) => { ms.push(capa(bg, ICO.matrioska(s * 1.3, ...cols[j % 4]), `left:${x}px;top:${1000 - s * 1.3}px;transform-origin:50% 100%;opacity:.85`)); });
      AMB.push((t) => { ms.forEach((m, j) => { m.style.transform = `rotate(${Math.sin(t * 1.4 + j) * 4}deg)`; }); });
    } else if (DIR === 3) { // lección de cirílico: papel claro de app, letras cirílicas grandes que flotan y la palabra escrita a mano
      bg.style.background = `linear-gradient(${rgba(p.b, .06)} 2px,transparent 2px) 0 0/100% 64px,radial-gradient(1300px 800px at 50% 50%,#ffffff,${p.bg} 75%)`;
      const ls = Array.from({length: 12}, (_, j) => capa(bg, `<div style="font-family:Rubik;font-weight:800;font-size:${90 + (j % 4) * 30}px;color:${rgba([p.a, p.b, p.c][j % 3], .14)}">${CIRILICO[(j * 7) % CIRILICO.length]}</div>`, `left:${j % 2 ? 1560 + (j * 37) % 280 : 20 + (j * 53) % 260}px;top:${(j * 173) % 960}px`));
      capa(bg, `<div style="font-family:Playfair;font-style:italic;font-weight:700;font-size:44px;color:${rgba(p.b, .16)}">Привет · Спасибо · Россия</div>`, 'left:700px;top:1020px');
      AMB.push((t) => { ls.forEach((l, j) => { l.style.transform = `translateY(${Math.sin(t * .7 + j) * 18}px) rotate(${Math.sin(t * .4 + j) * 6}deg)`; }); });
    } else if (DIR === 4) { // tarjeta de vocabulario (se ve detrás de las tarjetas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // invierno ruso: bosque de abedules, nieve que cae, luz dorada de farol que recorre
      bg.style.background = `radial-gradient(1400px 900px at 50% 0%,#16263a,${p.bg} 70%)`;
      const abeto = (w) => svg(w, w * 1.5, `<rect x="${w * .46}" y="${w * 1.3}" width="${w * .08}" height="${w * .2}" fill="#1a2433"/>${[0, 1, 2, 3].map((k) => { const y = k * w * .3, a = w * (.22 + k * .1); return `<path d="M${w / 2} ${y}L${w / 2 + a} ${y + w * .42}H${w / 2 - a}Z" fill="#14263a"/><path d="M${w / 2} ${y}L${w / 2 + a * .45} ${y + w * .14}Q${w / 2} ${y + w * .2} ${w / 2 - a * .45} ${y + w * .14}Z" fill="#e9f1f8"/>`; }).join('')}`, '', `0 0 ${w} ${w * 1.5}`);
      [[-40, 260, .9], [170, 180, .7], [1620, 200, .75], [1760, 280, .9]].forEach(([x, w, o]) => capa(bg, abeto(w), `left:${x}px;top:${1080 - w * 1.5 + 30}px;opacity:${o}`));
      capa(bg, '', 'left:-100px;right:-100px;bottom:-60px;height:180px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#dfe7ef,#9fb0c2);opacity:.22');
      capa(bg, '', 'left:0;right:0;bottom:0;height:140px;background:linear-gradient(180deg,rgba(242,246,251,.0),rgba(242,246,251,.22))');
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      const cs = nieve(34, .7);
      AMB.push((t) => { cae(cs, t, 80); f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: cintas de aurora boreal que ondean detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H;
    [[260, pal.c], [960, pal.a], [1660, pal.b]].forEach(([x, col], i) => {
      const l = H.$(`<div class="abs" style="left:${x - 320}px;top:-200px;width:640px;height:900px;background:linear-gradient(180deg,${rgba(col, .0)},${rgba(col, .22)} 40%,transparent 80%);border-radius:50%;filter:blur(30px);transform-origin:50% 0"></div>`);
      c.cam.insertBefore(l, c.cam.firstChild);
      c.tl.fromTo(l, {rotation: (inverso ? -1 : 1) * (12 - i * 4), scaleX: .7, opacity: 0}, {rotation: (inverso ? 1 : -1) * 8, scaleX: 1.15, opacity: 1, duration: c.D, ease: 'sine.inOut'}, 0);
    });
  },
  // director 3: la palabra «Привет» se escribe a mano sobre la línea del cuaderno (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, col = o.b ? pal.b : pal.a, w = o.w, h = o.h, pal2 = ['Привет', 'Спасибо', 'Пожалуйста', 'Россия'];
    const s = pal2[(o.x + o.y) % pal2.length];
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="M0 ${h * .84}H${w}" stroke="${rgba(col, .35)}" stroke-width="2" stroke-dasharray="4 8"/></svg><div class="tx" style="position:absolute;left:8px;bottom:${h * .14}px;font-family:Playfair;font-style:italic;font-weight:700;font-size:${Math.min(h * .62, w / s.length * 1.7)}px;line-height:1;color:${col};white-space:nowrap;clip-path:inset(-20% 100% -20% 0)">${s}</div></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelector('.tx'), {clipPath: 'inset(-20% 100% -20% 0)'}, {clipPath: 'inset(-20% 0% -20% 0)', duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  // cortes propios: ventisca de nieve (1), la tarjeta se voltea (4) y un fundido blanco de nieve (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:700px;height:1080px;opacity:0;background:linear-gradient(90deg,transparent,rgba(244,248,255,.55) 40%,rgba(244,248,255,.85) 70%,transparent)">${Array.from({length: 14}, (_, j) => `<div style="position:absolute;left:${(j * 47) % 600}px;top:${(j * 83) % 1040}px">${ICO.copo(30 + (j % 3) * 14, 'rgba(255,255,255,.95)')}</div>`).join('')}</div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .36); M.fromTo(b, {x: -700}, {x: 1920, duration: .6, ease: 'power2.inOut'}, t - .36); M.set(b, {opacity: 0}, t + .25);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .3}, t - .1);
      return {on: t - .36, off: t + .25, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      M.fromTo(el, {rotationY: -90, transformPerspective: 1600}, {rotationY: 0, duration: .45, ease: 'back.out(1.4)'}, t - .05);
      M.fromTo(pv, {rotationY: 0, transformPerspective: 1600}, {rotationY: 90, duration: .3, ease: 'power2.in'}, t - .35);
      return {on: t - .35, off: t + .4, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:#f2f6fb"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .22, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 2 ? CIRILICO[j % CIRILICO.length] : DIR === 3 ? String(j + 1).padStart(2, '0') : DIR === 5 ? '' : String(j + 1),
  chip: {bg: '#e0344b', ink: '#fffaf0', font: 'Montserrat', tt: 'uppercase'},
};

// ======================= FÍSICA (9 dic 2026) =======================
// Christian (9 dic, Física): «ningún video me llama la atención, no tiene elementos, ni colores, ni tipografía relacionada con el
// nicho… esmérate en que se parezcan al nicho de física». Mundo hecho desde cero con el kit del nicho (pro/nichos.json → fisica:
// paletas azul/violeta/cian, Space Grotesk, Sora y Unbounded; emblema átomo). Nada de DJ ni de Matemáticas.
// 1 Laboratorio: péndulo que oscila, plano inclinado con su diagrama de fuerzas y fórmulas de luz (en DJ eran láseres).
// 2 Átomo: lo que gira es un átomo con sus 3 órbitas y electrones (en DJ era el disco); nebulosa violeta con órbitas.
// 3 Simulador: osciloscopio con retícula, ventanas «EXPERIMENTO 1», «g = 9.8 m/s²» y la onda en pantalla; tiro parabólico.
// 4 Cuaderno de ejercicios: cada escena es otra hoja milimétrica (blanco, azul, naranja y amarillo) con vectores.
// 5 Planetario: cielo estrellado, sistema solar en movimiento, anillos y una estrella fugaz.
const FIS_ICO = {
  atomo: (s, orb, nuc, ele) => svg(s, s, `<g fill="none" stroke="${orb}" stroke-width="3">${[0, 60, 120].map((a) => `<ellipse cx="100" cy="100" rx="88" ry="30" transform="rotate(${a} 100 100)"/>`).join('')}</g>${[0, 60, 120].map((a, j) => `<g class="el${j}" style="transform-origin:100px 100px;transform:rotate(${a}deg)"><circle cx="188" cy="100" r="7" fill="${ele}"/></g>`).join('')}<circle cx="100" cy="100" r="16" fill="${nuc}"/><circle cx="94" cy="95" r="6" fill="rgba(255,255,255,.55)"/>`, '', '0 0 200 200'),
  pendulo: (largo, col, bob) => svg(80, largo + 60, `<path d="M40 0V${largo}" stroke="${col}" stroke-width="3"/><circle cx="40" cy="${largo + 28}" r="28" fill="${bob}"/><circle cx="32" cy="${largo + 20}" r="9" fill="rgba(255,255,255,.45)"/>`, '', `0 0 80 ${largo + 60}`),
  iman: (s, a, b) => svg(s, s, `<path d="M20 20h40v90a40 40 0 0 0 80 0V20h40v90a80 80 0 0 1-160 0Z" fill="${a}"/><rect x="20" y="20" width="40" height="34" fill="${b}"/><rect x="140" y="20" width="40" height="34" fill="${b}"/><text x="40" y="46" font-family="SpaceG" font-weight="700" font-size="22" fill="#fff" text-anchor="middle">N</text><text x="160" y="46" font-family="SpaceG" font-weight="700" font-size="22" fill="#fff" text-anchor="middle">S</text>`, '', '0 0 200 200'),
  prisma: (s, col) => svg(s, s * .8, `<path d="M100 10L190 160H10Z" fill="${col}" stroke="rgba(255,255,255,.6)" stroke-width="2"/><path d="M-120 110L70 95" stroke="rgba(255,255,255,.85)" stroke-width="6"/>${['#ff4d4d', '#ff9f1c', '#ffe14d', '#3ddc84', '#38bdf8', '#8a5cff'].map((c, j) => `<path d="M135 100L330 ${70 + j * 14}" stroke="${c}" stroke-width="7" opacity=".85"/>`).join('')}`, '', '-120 0 450 170'),
  planeta: (s, col, anillo) => svg(s, s, `${anillo ? `<ellipse cx="100" cy="100" rx="96" ry="22" fill="none" stroke="${anillo}" stroke-width="6" transform="rotate(-18 100 100)"/>` : ''}<circle cx="100" cy="100" r="56" fill="${col}"/><circle cx="100" cy="100" r="56" fill="url(#plsh)"/><defs><radialGradient id="plsh" cx=".35" cy=".35"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>${anillo ? `<path d="M6 120A96 22 -18 0 0 194 80" fill="none" stroke="${anillo}" stroke-width="6" transform="rotate(-18 100 100)" opacity=".9"/>` : ''}`, '', '0 0 200 200'),
};
// fórmula de luz que aparece, brilla y se apaga (no es gis: es luz de laboratorio)
const luzF = (H, L, txt, x, y, fs, col, rot, per, des, font) => {
  const e = H.capa(L, `<div style="font-family:${font || 'SpaceG'};font-weight:700;font-size:${fs}px;white-space:nowrap;color:${col};text-shadow:0 0 18px ${col},0 0 40px ${col}">${txt}</div>`, `left:${x}px;top:${y}px;transform:rotate(${rot}deg)`);
  return (t) => { const f = ((t + des) % per) / per; e.style.opacity = String(f < .15 ? f / .15 : f < .75 ? 1 : Math.max(0, 1 - (f - .75) / .2)); e.style.filter = `blur(${f < .15 ? (1 - f / .15) * 6 : 0}px)`; };
};
const FISICA = {
  nombres: ['Laboratorio', 'Átomo', 'Simulador', 'Cuaderno de ejercicios', 'Planetario'],
  pal: [
    P('#0b0e1a', '#f2f5fb', '#aab3c8', '#38d6ff', '#8a5cff', '#ffd23f', '#0b0e1a', 'rgba(255,255,255,.06)', 'rgba(56,214,255,.45)', 'rgba(2,4,14,.6)', 'SpaceG', 700, 'Manrope', 'JetBrains', 'none', '-.02em', '12px'),
    P('#1a1035', '#f6f2ff', '#c3b8e0', '#b48cff', '#4fe0c8', '#ffd23f', '#1a1035', 'rgba(255,255,255,.06)', 'rgba(180,140,255,.45)', 'rgba(8,4,20,.6)', 'Unbounded', 700, 'Manrope', 'SpaceG', 'none', '-.03em', '999px'),
    P('#08232a', '#effcfc', '#a9cfd2', '#3fe0d0', '#ff5d73', '#ffb547', '#062026', '#0f323b', '#1d4b55', 'rgba(2,12,14,.6)', 'SpaceG', 700, 'Manrope', 'JetBrains', 'none', '-.02em', '10px'),
    P('#eef3fb', '#13203d', '#55627f', '#2f6bff', '#ff7a3d', '#ffc83d', '#ffffff', '#ffffff', 'rgba(47,107,255,.35)', 'rgba(20,40,90,.16)', 'Sora', 800, 'DMSans', 'Kalam', 'none', '-.02em', '8px'),
    P('#16113f', '#f7f5ff', '#c6c0ee', '#5ee0ff', '#ff5fa2', '#ffd23f', '#16113f', 'rgba(255,255,255,.06)', 'rgba(94,224,255,.45)', 'rgba(6,4,22,.6)', 'Sora', 700, 'Manrope', 'SpaceG', 'none', '-.02em', '8px'),
  ],
  musica: ['golem-dance', 'autofahren', 'stylz', 'young-trizzy', 'feedback-dreams'],
  txt: {deck: (i) => 'EXPERIMENTO ' + (i + 1), bpm: 'g = 9.8 m/s²', error: (j) => 'DUDA ' + (j + 1), registro: 'BITÁCORA', biblioteca: 'MIS PRÁCTICAS', nuevas: 'NUEVAS HABILIDADES', desbloq: 'DOMINADAS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja milimétrica (blanco, azul marino, azul y amarillo)
  cartel: [['#ffffff', '#13203d', '#2f6bff'], ['#13203d', '#ffffff', '#ffc83d'], ['#eaf1ff', '#13203d', '#ff7a3d'], ['#2f6bff', '#ffffff', '#ffc83d']],
  barras: ['#13203d', '#2f6bff', '#ffc83d'],
  css: `
body.mu-fisica .trama{background-image:linear-gradient(rgba(47,107,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(47,107,255,.13) 1px,transparent 1px),linear-gradient(rgba(47,107,255,.24) 2px,transparent 2px),linear-gradient(90deg,rgba(47,107,255,.24) 2px,transparent 2px);background-size:24px 24px,24px 24px,120px 120px,120px 120px;opacity:1}
body.mu-fisica .franja{height:100px;background:#13203d url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='760' height='100'><g font-family='Arial,Helvetica,sans-serif' font-weight='700' font-size='44' fill='%23ffc83d'><text x='20' y='66'>F = m·a</text><text x='230' y='66'>E = mc²</text><text x='430' y='66'>λ</text><text x='490' y='66'>Ω</text><text x='560' y='66'>Δv</text><text x='660' y='66'>→</text></g></svg>") 0 0/760px 100px repeat-x;opacity:.97}
body.mu-fisica .ui{background:#0b2a31;border:2px solid #1d4b55;border-radius:14px;box-shadow:0 30px 70px rgba(0,0,0,.5),0 0 0 1px rgba(63,224,208,.15)}
body.mu-fisica .ui .bar{background:#0f363f;border-bottom:2px solid #1d4b55;color:#a9cfd2;font-family:JetBrains;font-weight:700;font-size:22px;letter-spacing:.06em}
body.mu-fisica .ui .bar b{color:#3fe0d0}
body.mu-fisica.d3 .fila{background:#0f323b !important;border:2px solid #1d4b55 !important;font-family:Manrope !important}
body.mu-fisica .disco{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><g fill='none' stroke='%23b48cff' stroke-width='2.4'><ellipse cx='100' cy='100' rx='94' ry='32'/><ellipse cx='100' cy='100' rx='94' ry='32' transform='rotate(60 100 100)'/><ellipse cx='100' cy='100' rx='94' ry='32' transform='rotate(120 100 100)'/></g><g fill='%234fe0c8'><circle cx='194' cy='100' r='6'/><circle cx='53' cy='19' r='6'/><circle cx='53' cy='181' r='6'/></g></svg>") center/100% no-repeat,radial-gradient(circle,rgba(180,140,255,.2),rgba(180,140,255,.04) 45%,transparent 70%);box-shadow:none;filter:drop-shadow(0 0 18px rgba(180,140,255,.55))}
body.mu-fisica .disco::before{background:radial-gradient(circle,transparent 0 70%,rgba(79,224,200,.25) 70.5% 71.2%,transparent 71.6%)}
body.mu-fisica .disco .lab{left:39%;top:39%;width:22%;height:22%;background:radial-gradient(circle at 30% 28%,#fff3b0,#ffd23f 35%,#ff7a3d 100%);color:transparent;font-size:0;box-shadow:0 0 40px rgba(255,210,63,.7),0 0 0 8px rgba(255,210,63,.15)}
body.mu-fisica .disco .lab::after{display:none}
body.mu-fisica .fuga{background:radial-gradient(closest-side,rgba(94,224,255,.22),transparent 70%)}
body.mu-fisica .velo{background:linear-gradient(90deg,rgba(22,17,63,.95) 0%,rgba(22,17,63,.86) 48%,rgba(22,17,63,.5) 100%)}
body.mu-fisica .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(22,17,63,.74),rgba(22,17,63,.95))}
body.mu-fisica .franjas{display:none}
body.mu-fisica.d5 .T .k .wi{font-style:normal}
body.mu-fisica .cita b{font-family:Sora;letter-spacing:.04em}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    const estrellas = (n, op) => Array.from({length: n}, (_, j) => capa(bg, '', `left:${(j * 137) % 1900 + 10}px;top:${(j * 241) % 1060 + 10}px;width:${2 + j % 3}px;height:${2 + j % 3}px;border-radius:50%;background:#fff;opacity:${op}`));
    if (DIR === 1) { // laboratorio de noche: retícula de plano técnico, péndulo, plano inclinado con fuerzas y fórmulas de luz
      bg.style.background = `radial-gradient(900px 600px at 78% 30%,${rgba(p.b, .22)},transparent 70%),radial-gradient(800px 500px at 15% 80%,${rgba(p.a, .14)},transparent 70%),linear-gradient(180deg,#0e1326,${p.bg})`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba(p.a, .06)} 1px,transparent 1px),linear-gradient(90deg,${rgba(p.a, .06)} 1px,transparent 1px);background-size:60px 60px`);
      capa(bg, '', `left:1460px;top:0;width:360px;height:14px;border-radius:0 0 8px 8px;background:linear-gradient(#5a6478,#2b3242)`);
      const pe = capa(bg, FIS_ICO.pendulo(560, rgba(p.ink, .5), p.c), 'left:1600px;top:10px;transform-origin:40px 0px');
      const sombra = capa(bg, '', `left:1560px;top:1010px;width:160px;height:20px;border-radius:50%;background:rgba(0,0,0,.45);filter:blur(6px)`);
      const arco = linea(bg, 'M1460 520A560 560 0 0 0 1820 520', rgba(p.c, .25), 3, 4, 0);
      // plano inclinado con su bloque y el diagrama de cuerpo libre
      capa(bg, svg(700, 360, `<path d="M0 340H680L0 60Z" fill="${rgba(p.ink, .05)}" stroke="${rgba(p.ink, .3)}" stroke-width="3"/><g transform="translate(250 200) rotate(-22.4)"><rect x="-55" y="-90" width="110" height="90" rx="8" fill="${rgba(p.b, .45)}" stroke="${rgba(p.b, .9)}" stroke-width="3"/></g><path d="M120 340A120 120 0 0 0 108 296" fill="none" stroke="${rgba(p.c, .6)}" stroke-width="3"/><text x="140" y="322" font-family="SpaceG" font-weight="700" font-size="28" fill="${rgba(p.c, .7)}">θ</text>`), 'left:40px;top:700px');
      const fN = linea(bg, 'M280 860L230 740M230 740L222 768M230 740L254 756', rgba(p.a, .7), 5, 6, 0), fP = linea(bg, 'M280 860V990M280 990L266 964M280 990L294 964', rgba(p.c, .7), 5, 6, 1), fF = linea(bg, 'M280 860L420 802M420 802L392 800M420 802L402 822', rgba('#ff5d73', .7), 5, 6, 2);
      capa(bg, `<div style="position:absolute;left:190px;top:700px;font-family:SpaceG;font-weight:700;font-size:30px;color:${rgba(p.a, .8)}">N</div><div style="position:absolute;left:300px;top:980px;font-family:SpaceG;font-weight:700;font-size:30px;color:${rgba(p.c, .8)}">mg</div><div style="position:absolute;left:430px;top:770px;font-family:SpaceG;font-weight:700;font-size:30px;color:${rgba('#ff5d73', .85)}">F</div>`, 'inset:0');
      const F = [['F = m · a', 720, 985, 54, p.a, -2, 8, 0], ['E = mc²', 1120, 960, 58, p.c, 1, 9, 3], ['v = d / t', 1530, 1000, 44, p.ink, 0, 10, 5], ['p = m · v', 1180, 30, 36, p.b, -1, 11, 7], ['W = F · d', 1400, 640, 36, p.a, 0, 10, 6]];
      const fs = F.map(([s, x, y, z, col, r, per, des]) => luzF(H, bg, s, x, y, z, rgba(col, .42), r, per, des));
      const pol = Array.from({length: 18}, (_, j) => capa(bg, '', `left:${(j * 113) % 1880 + 20}px;top:${(j * 197) % 1040 + 20}px;width:4px;height:4px;border-radius:50%;background:${rgba(j % 2 ? p.a : p.b, .7)};box-shadow:0 0 10px ${rgba(j % 2 ? p.a : p.b, .9)}`));
      AMB.push((t) => { const ang = Math.sin(t * 2.2) * 22; pe.style.transform = `rotate(${ang}deg)`; sombra.style.transform = `translateX(${-Math.sin(ang * Math.PI / 180) * 560}px)`;
        arco(t); fN(t); fP(t); fF(t); fs.forEach((f) => f(t));
        pol.forEach((d, j) => { d.style.transform = `translate(${Math.sin(t * .5 + j) * 30}px,${Math.cos(t * .4 + j * 2) * 24}px)`; d.style.opacity = String(.35 + .35 * Math.sin(t * 1.3 + j)); }); });
    } else if (DIR === 2) { // nebulosa violeta: átomos y órbitas que giran, partículas que cruzan
      bg.style.background = `radial-gradient(1100px 700px at 75% 35%,${rgba(p.a, .3)},transparent 65%),radial-gradient(900px 600px at 15% 85%,${rgba(p.b, .18)},transparent 70%),linear-gradient(160deg,#241650,${p.bg} 70%)`;
      estrellas(60, .35);
      const grande = capa(bg, FIS_ICO.atomo(980, rgba(p.a, .2), rgba(p.c, .25), rgba(p.b, .45)), 'left:-260px;top:300px');
      const chico = capa(bg, FIS_ICO.atomo(320, rgba(p.b, .35), rgba(p.c, .45), rgba(p.a, .7)), 'left:1560px;top:40px');
      const els = [...grande.querySelectorAll('[class^=el]'), ...chico.querySelectorAll('[class^=el]')];
      const orb = capa(bg, svg(1920, 1080, `<g fill="none" stroke="${rgba(p.ink, .08)}" stroke-width="2"><ellipse cx="1200" cy="760" rx="700" ry="160"/><ellipse cx="1200" cy="760" rx="520" ry="110"/></g>`), 'inset:0');
      const par = Array.from({length: 7}, (_, j) => capa(bg, `<div style="width:${180 + j * 30}px;height:3px;border-radius:2px;background:linear-gradient(90deg,transparent,${rgba(j % 2 ? p.a : p.b, .7)})"></div>`, `left:0;top:${120 + j * 140}px`));
      AMB.push((t) => { grande.style.transform = `rotate(${t * 6}deg)`; chico.style.transform = `rotate(${-t * 14}deg)`;
        els.forEach((e, j) => { e.style.transform = `rotate(${(j % 3) * 60 + t * (90 + j * 25)}deg)`; });
        orb.style.transform = `rotate(${Math.sin(t * .2) * 3}deg)`;
        par.forEach((e, j) => { e.style.transform = `translateX(${((t * (260 + j * 40) + j * 400) % 2400) - 300}px)`; }); });
    } else if (DIR === 3) { // osciloscopio: retícula de laboratorio, onda que corre, tiro parabólico con su trayectoria punteada
      bg.style.background = `radial-gradient(1300px 800px at 50% 50%,#0c3a43,${p.bg} 78%)`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba(p.a, .08)} 1px,transparent 1px),linear-gradient(90deg,${rgba(p.a, .08)} 1px,transparent 1px),linear-gradient(${rgba(p.a, .16)} 2px,transparent 2px),linear-gradient(90deg,${rgba(p.a, .16)} 2px,transparent 2px);background-size:48px 48px,48px 48px,240px 240px,240px 240px`);
      let w = 'M0 540'; for (let x = 0; x <= 3840; x += 12) w += `L${x} ${(540 - Math.sin(x / 150) * 120 * (0.6 + 0.4 * Math.cos(x / 700))).toFixed(1)}`;
      const onda = capa(bg, `<svg width="3840" height="1080" style="overflow:visible"><path d="${w}" fill="none" stroke="${rgba(p.a, .35)}" stroke-width="4" style="filter:drop-shadow(0 0 8px ${rgba(p.a, .8)})"/></svg>`, 'left:0;top:0');
      let pa = ''; for (let k = 0; k <= 24; k++) { const x = 120 + k * 60, y = 1000 - (k * 60) * 1.1 + (k * 60) ** 2 * .00078; pa += `<circle cx="${x}" cy="${y.toFixed(1)}" r="5" fill="${rgba(p.c, .5)}"/>`; }
      capa(bg, svg(1920, 1080, pa), 'inset:0');
      const bola = capa(bg, `<div style="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,${p.c} 45%,#b36b00);box-shadow:0 0 20px ${rgba(p.c, .8)}"></div>`, 'left:0;top:0');
      const per = capa(bg, `<div style="font-family:JetBrains;font-weight:700;font-size:26px;color:${rgba(p.a, .6)}">t = 0.00 s</div>`, 'left:1620px;top:40px'), pt = per.firstChild;
      AMB.push((t) => { onda.style.transform = `translateX(${-((t * 160) % 1920)}px)`; const f = (t % 4) / 4, k = f * 24, x = 120 + k * 60, y = 1000 - (k * 60) * 1.1 + (k * 60) ** 2 * .00078;
        bola.style.transform = `translate(${x - 17}px,${y - 17}px)`; pt.textContent = 't = ' + (f * 2.4).toFixed(2) + ' s'; });
    } else if (DIR === 4) { // hoja milimétrica (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // planetario: cielo estrellado, sistema solar en movimiento, estrella fugaz
      bg.style.background = `radial-gradient(1400px 900px at 70% 30%,#2a2170,${p.bg} 70%)`;
      const st = estrellas(110, .6);
      const sol = capa(bg, `<div style="width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff6c9,#ffd23f 40%,#ff7a3d 80%);box-shadow:0 0 120px ${rgba(p.c, .65)}"></div>`, 'left:1530px;top:330px');
      capa(bg, svg(1920, 1080, `<g fill="none" stroke="${rgba(p.ink, .12)}" stroke-width="2"><ellipse cx="1640" cy="440" rx="230" ry="80"/><ellipse cx="1640" cy="440" rx="360" ry="130"/><ellipse cx="1640" cy="440" rx="480" ry="180"/></g>`), 'inset:0');
      const P1 = capa(bg, FIS_ICO.planeta(70, '#38bdf8'), 'left:0;top:0'), P2 = capa(bg, FIS_ICO.planeta(110, '#ff5fa2', rgba('#ffd9a8', .8)), 'left:0;top:0'), P3 = capa(bg, FIS_ICO.planeta(90, '#8a5cff'), 'left:0;top:0');
      const fug = capa(bg, `<div style="width:260px;height:3px;border-radius:2px;background:linear-gradient(90deg,transparent,#fff)"></div>`, 'left:0;top:0;transform:rotate(18deg)');
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { [[P1, 230, 80, .9, 70], [P2, 360, 130, .55, 110], [P3, 480, 180, .35, 90]].forEach(([e, rx, ry, w, s], j) => { const a = t * w + j * 2; e.style.transform = `translate(${1640 + Math.cos(a) * rx - s / 2}px,${440 + Math.sin(a) * ry - s / 2}px)`; e.style.zIndex = Math.sin(a) > 0 ? 2 : 0; });
        sol.style.transform = `scale(${1 + .03 * Math.sin(t * 2)})`; st.forEach((e, j) => { if (j % 4 === 0) e.style.opacity = String(.3 + .5 * Math.abs(Math.sin(t * 1.5 + j))); });
        const q = (t % 7) / 7; fug.style.opacity = q < .15 ? String(1 - Math.abs(q - .075) / .075) : '0'; fug.style.transform = `translate(${200 + q * 7000}px,${80 + q * 2200}px) rotate(18deg)`;
        f.style.transform = `translate(${Math.sin(t * .2) * 600 + 700}px,${Math.cos(t * .15) * 200}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: vectores de fuerza que se trazan detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H, R = [['M120 980L120 640M120 640L100 680M120 640L140 680', pal.a], ['M1800 160L1500 160M1500 160L1540 140M1500 160L1540 180', pal.c], ['M640 90C900 -10 1120 -10 1360 90', pal.b], ['M420 1010C760 950 1140 1060 1500 1000M1500 1000L1462 984M1500 1000L1468 1024', pal.a]];
    R.forEach(([d, col], i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${rgba(col, .5)}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" style="filter:drop-shadow(0 0 10px ${rgba(col, .7)})"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut'}, .05 + i * .22);
    });
  },
  // director 3: la señal del osciloscopio en su retícula (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h, m = h / 2; let d = `M0 ${m}`;
    for (let x = 0; x <= w; x += 10) d += `L${x} ${(m - Math.sin(x / w * Math.PI * (o.b ? 6 : 8)) * h * .36 * (o.b ? Math.exp(-x / w * 1.6) : 1)).toFixed(1)}`;
    const grid = Array.from({length: Math.floor(w / 80)}, (_, j) => `<path d="M${j * 80} 0V${h}" stroke="${rgba(pal.a, .12)}" stroke-width="1"/>`).join('') + `<path d="M0 ${m}H${w}" stroke="${rgba(pal.a, .25)}" stroke-width="2"/>`;
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${grid}<path d="${d}" fill="none" stroke="${o.b ? pal.c : pal.a}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" style="filter:drop-shadow(0 0 8px ${rgba(o.b ? pal.c : pal.a, .8)})"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    const ps = e.querySelectorAll('path'); c.tl.fromTo(ps[ps.length - 1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  // cortes propios: un pulso de luz que barre (1), la hoja que gira (4) y un destello de estrella (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:260px;height:1080px;opacity:0;background:linear-gradient(90deg,transparent,rgba(56,214,255,.35) 45%,rgba(255,255,255,.9) 50%,rgba(56,214,255,.35) 55%,transparent);filter:blur(2px)"></div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .34); M.fromTo(b, {x: -260}, {x: 1920, duration: .5, ease: 'power2.inOut'}, t - .34); M.set(b, {opacity: 0}, t + .17);
      M.fromTo(el, {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0% 0 0)', duration: .5, ease: 'power2.inOut'}, t - .34); M.set(el, {clipPath: 'none'}, t + .17);
      return {on: t - .34, off: t + .17, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      M.fromTo(el, {rotationY: -90, transformPerspective: 1600}, {rotationY: 0, duration: .45, ease: 'back.out(1.4)'}, t - .05);
      M.fromTo(pv, {rotationY: 0, transformPerspective: 1600}, {rotationY: 90, duration: .3, ease: 'power2.in'}, t - .35);
      return {on: t - .35, off: t + .4, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:radial-gradient(circle at 50% 50%,#ffffff,#5ee0ff 30%,transparent 70%)"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .22, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 ? String(j + 1).padStart(2, '0') : String(j + 1),
  chip: {bg: '#13203d', ink: '#ffffff', font: 'Sora', tt: 'none'},
};

// ======================= AIRBNB (9 dic 2026) =======================
// Air b&b («Bienes Raíces: Método Airbnb»). Mundo hecho desde cero con el kit aprobado del nicho (pro/nichos.json → airbnb:
// paletas arena/terracota, oliva, verde azulado y atardecer; Fraunces, DM Serif y Outfit; emblema casa; música de viaje).
// Nada de DJ ni de otro nicho.
// 1 Departamento listo: edificio de noche con ventanas que se encienden, llavero con su casita que se balancea, rutas con pines.
// 2 Llegada del huésped: guirnalda de focos, maletas que ruedan y un sello de bienvenida con la casa que gira (en DJ era el disco).
// 3 Panel del anfitrión: tablero claro, calendario que se va llenando de reservas y la curva de ganancias (en DJ eran los decks).
// 4 Calendario lleno: cada escena es otra hoja de calendario (arena, oliva, verde azulado y terracota).
// 5 Terraza al atardecer: cielo naranja, sol que baja al mar, palmeras que se mecen y focos encendidos.
const AIR_ICO = {
  casa: (s, pared, techo, puerta) => svg(s, s * .9, `<rect x="136" y="30" width="20" height="44" rx="3" fill="${techo}"/><path d="M8 94L100 14L192 94Z" fill="${techo}"/><rect x="30" y="88" width="140" height="88" rx="6" fill="${pared}"/><rect x="86" y="116" width="32" height="60" rx="5" fill="${puerta}"/><circle cx="111" cy="148" r="3" fill="${pared}"/><rect x="42" y="106" width="32" height="28" rx="4" fill="#ffe08a"/><rect x="130" y="106" width="28" height="28" rx="4" fill="#ffe08a"/>`, '', '0 0 200 180'),
  maleta: (s, col, cinta) => svg(s * .8, s, `<path d="M40 30V14a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v16" fill="none" stroke="#2f2a22" stroke-width="7"/><rect x="6" y="28" width="108" height="104" rx="16" fill="${col}"/><rect x="6" y="28" width="108" height="104" rx="16" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3"/><path d="M38 30v100M82 30v100" stroke="${cinta}" stroke-width="8"/><circle cx="26" cy="140" r="8" fill="#2f2a22"/><circle cx="94" cy="140" r="8" fill="#2f2a22"/>`, '', '0 0 120 150'),
  llavero: (s, col, tag) => svg(s * .5, s, `<circle cx="50" cy="16" r="13" fill="none" stroke="${col}" stroke-width="5"/><path d="M50 29V44" stroke="${col}" stroke-width="5"/><rect x="18" y="44" width="64" height="70" rx="14" fill="${tag}"/><path d="M30 82L50 64L70 82V100H30Z" fill="${col}"/><rect x="45" y="88" width="10" height="12" fill="${tag}"/><circle cx="50" cy="124" r="7" fill="none" stroke="${col}" stroke-width="4"/><path d="M50 131V186M50 160h12M50 172h9" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`, '', '0 0 100 200'),
  pin: (s, col) => svg(s * .8, s, `<path d="M40 2C19 2 4 17 4 38c0 26 36 58 36 58s36-32 36-58C76 17 61 2 40 2Z" fill="${col}"/><path d="M24 40L40 26L56 40V54H24Z" fill="#fff"/>`, '', '0 0 80 100'),
  estrella: (s, col) => svg(s, s, `<path d="M50 4L62 37H97L69 58L79 92L50 72L21 92L31 58L3 37H38Z" fill="${col}"/>`, '', '0 0 100 100'),
  palmera: (s, col) => svg(s * .7, s, `<path d="M70 300C74 220 66 150 78 92" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round"/><g class="hojas" style="transform-origin:78px 92px" fill="${col}"><path d="M78 92C40 60 10 70 0 96C30 78 54 82 78 92Z"/><path d="M78 92C60 44 26 30 8 40C40 46 62 64 78 92Z"/><path d="M78 92C90 40 124 22 150 34C118 42 94 60 78 92Z"/><path d="M78 92C120 66 160 76 172 104C140 86 108 84 78 92Z"/><path d="M78 92C82 52 76 22 64 4C88 22 92 58 78 92Z"/></g>`, '', '0 0 180 300'),
};
// guirnalda de focos (catenaria) que se enciende por partes
const AIR_FOCOS = (H, L, x0, x1, y, caida, n, col, des = 0) => {
  const pts = Array.from({length: n}, (_, j) => { const f = j / (n - 1); return [x0 + (x1 - x0) * f, y + Math.sin(f * Math.PI) * caida]; });
  H.capa(L, svg(1920, 1080, `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + caida * 2} ${x1} ${y}" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="3"/>`), 'inset:0');
  const fs = pts.map(([x, yy]) => H.capa(L, `<div style="width:22px;height:30px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 40% 35%,#fffbe6,${col} 60%);box-shadow:0 0 26px ${col},0 0 60px ${col}"></div>`, `left:${x - 11}px;top:${yy + 4}px`));
  return (t) => fs.forEach((e, j) => { e.style.opacity = String(.55 + .45 * Math.abs(Math.sin(t * 1.4 + j * .9 + des))); });
};
const airSello = () => { const est = Array.from({length: 10}, (_, j) => { const a = j / 10 * Math.PI * 2 - Math.PI / 2, x = 100 + Math.cos(a) * 75, y = 100 + Math.sin(a) * 75;
  return `<path transform="translate(${(x - 8).toFixed(1)} ${(y - 8).toFixed(1)}) scale(.16)" d="M50 4L62 37H97L69 58L79 92L50 72L21 92L31 58L3 37H38Z" fill="#e6b866"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="#4c3a2c"/><circle cx="100" cy="100" r="92" fill="none" stroke="#e6b866" stroke-width="2" stroke-dasharray="3 6"/><circle cx="100" cy="100" r="60" fill="none" stroke="#e6b866" stroke-width="3"/>${est}</svg>`; };
const airCasaSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180"><path d="M8 94L100 14L192 94Z" fill="#3d2e22"/><rect x="30" y="88" width="140" height="88" rx="6" fill="#3d2e22"/><rect x="86" y="116" width="32" height="60" rx="5" fill="#e6b866"/></svg>';
const airFranja = '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="100"><g font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#e6b866"><text x="30" y="64">BIENVENIDO</text><text x="360" y="64">★ ★ ★ ★ ★</text><text x="640" y="64">CHECK-IN</text></g></svg>';
const airURI = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const AIRBNB = {
  nombres: ['Departamento listo', 'Llegada del huésped', 'Panel del anfitrión', 'Calendario lleno', 'Terraza al atardecer'],
  pal: [
    P('#123a3d', '#f5fbf9', '#b6d1cc', '#f3c63f', '#ff8a65', '#7fc4b4', '#123a3d', 'rgba(255,255,255,.06)', 'rgba(243,198,63,.45)', 'rgba(4,16,18,.6)', 'Fraunces', 600, 'Manrope', 'Outfit', 'none', '-.015em', '14px'),
    P('#3d2e22', '#fff6ea', '#dcc8b0', '#e6b866', '#7fc4b4', '#ff9a5a', '#3d2e22', 'rgba(255,255,255,.06)', 'rgba(230,184,102,.45)', 'rgba(18,12,6,.6)', 'DMSerif', 400, 'Manrope', 'Outfit', 'none', '-.01em', '18px'),
    P('#f3f7f6', '#1f2d2c', '#5c6b69', '#127968', '#e2564b', '#f3c63f', '#ffffff', '#ffffff', 'rgba(18,121,104,.35)', 'rgba(20,50,45,.14)', 'Outfit', 700, 'DMSans', 'Outfit', 'none', '-.02em', '12px'),
    P('#f6efe5', '#2f2a22', '#6f6556', '#c2643c', '#2f7d6d', '#e6b866', '#ffffff', '#ffffff', 'rgba(194,100,60,.35)', 'rgba(80,60,30,.16)', 'Fraunces', 700, 'Manrope', 'Caveat', 'none', '-.02em', '10px'),
    P('#40261f', '#fff4ec', '#e4c7b8', '#ff9a5a', '#7fc4b4', '#ffd36b', '#40261f', 'rgba(255,255,255,.06)', 'rgba(255,154,90,.45)', 'rgba(20,8,4,.6)', 'Fraunces', 600, 'Manrope', 'Outfit', 'none', '-.01em', '16px'),
  ],
  musica: ['the-clique', 'spanish-heart', 'dance-zero', 'forbidden', 'a-night-to-remember'],
  txt: {deck: (i) => 'RESERVA ' + (i + 1), bpm: 'CHECK-IN 15:00', error: (j) => 'ERROR ' + (j + 1), registro: 'TU ALOJAMIENTO', biblioteca: 'MIS PLANTILLAS', nuevas: 'LO QUE VAS A LOGRAR', desbloq: 'LISTO', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja de calendario
  cartel: [['#fffaf3', '#2f2a22', '#c2643c'], ['#2f3322', '#fbf7ee', '#d8be63'], ['#123a3d', '#f5fbf9', '#f3c63f'], ['#fbf1ea', '#3a2a22', '#d9573e']],
  barras: ['#c2643c', '#f3c63f', '#2f7d6d'],
  css: `
body.mu-airbnb .trama{background-image:linear-gradient(rgba(47,42,34,.11) 2px,transparent 2px),linear-gradient(90deg,rgba(47,42,34,.11) 2px,transparent 2px);background-size:160px 130px;opacity:1}
body.mu-airbnb .franja{height:100px;background:#2f2a22 ${airURI(airFranja)} 0 0/900px 100px repeat-x;opacity:.97}
body.mu-airbnb .ui{background:#ffffff;border:2px solid #d8e5e2;border-radius:16px;box-shadow:0 30px 60px rgba(20,50,45,.18)}
body.mu-airbnb .ui .bar{background:#eef5f3;border-bottom:2px solid #d8e5e2;color:#5c6b69;font-family:Outfit;font-weight:700;letter-spacing:.06em}
body.mu-airbnb .ui .bar b{color:#e2564b}
body.mu-airbnb.d3 .fila{background:#ffffff !important;border:2px solid #d8e5e2 !important;font-family:DMSans !important}
body.mu-airbnb .disco{background:${airURI(airSello())} center/100% no-repeat;box-shadow:0 40px 110px rgba(0,0,0,.45)}
body.mu-airbnb .disco::before{background:radial-gradient(circle,transparent 0 66%,rgba(230,184,102,.18) 66.5% 67.5%,transparent 68%)}
body.mu-airbnb .disco .lab{left:36%;top:36%;width:28%;height:28%;background:#e6b866 ${airURI(airCasaSvg)} center 56%/62% no-repeat;color:transparent;font-size:0;box-shadow:0 0 0 8px rgba(230,184,102,.18)}
body.mu-airbnb .disco .lab::after{display:none}
body.mu-airbnb .fuga{background:radial-gradient(closest-side,rgba(255,170,90,.3),transparent 70%)}
body.mu-airbnb .velo{background:linear-gradient(90deg,rgba(64,38,31,.95) 0%,rgba(64,38,31,.86) 48%,rgba(64,38,31,.48) 100%)}
body.mu-airbnb .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(64,38,31,.72),rgba(64,38,31,.95))}
body.mu-airbnb .franjas{display:none}
body.mu-airbnb .cita b{font-family:Caveat;font-size:40px;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    if (DIR === 1) { // noche: edificio con ventanas que se encienden, llavero que se balancea y rutas con pines
      bg.style.background = `radial-gradient(900px 600px at 82% 18%,${rgba(p.a, .14)},transparent 70%),radial-gradient(800px 500px at 10% 90%,${rgba(p.c, .14)},transparent 70%),linear-gradient(180deg,#0c2b2e,${p.bg})`;
      const st = Array.from({length: 40}, (_, j) => capa(bg, '', `left:${(j * 137) % 1900 + 10}px;top:${(j * 89) % 380 + 10}px;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.4`));
      capa(bg, '', `left:1260px;top:400px;width:600px;height:700px;border-radius:8px 8px 0 0;background:linear-gradient(180deg,#0a2326,#081c1f);box-shadow:0 0 0 2px ${rgba(p.c, .12)}`);
      capa(bg, '', `left:1180px;top:640px;width:120px;height:460px;background:#08191b`);
      const ven = [];
      for (let r = 0; r < 8; r++) for (let k = 0; k < 6; k++) ven.push(capa(bg, '', `left:${1300 + k * 92}px;top:${440 + r * 80}px;width:56px;height:46px;border-radius:4px;background:${(r + k) % 3 ? '#ffd88a' : '#ffb867'};box-shadow:0 0 22px rgba(255,200,110,.55)`));
      const lv = capa(bg, AIR_ICO.llavero(220, p.a, '#f5fbf9'), 'left:1830px;top:-70px;opacity:.55;transform-origin:55px 10px');
      const r1 = linea(bg, 'M150 1040C420 980 620 1060 900 1000S1160 1010 1240 990', rgba(p.c, .5), 5, 9, 0), r2 = linea(bg, 'M520 1075C700 1030 820 1060 980 1040', rgba(p.a, .4), 4, 10, 4);
      const pines = [[1210, 930, p.b, 0], [110, 980, p.c, 3]].map(([x, y, col, d]) => ({e: capa(bg, AIR_ICO.pin(80, col), `left:${x}px;top:${y}px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))`), d}));
      AMB.push((t) => { ven.forEach((e, j) => { const s = Math.sin(t * .6 + j * 2.3) + Math.sin(t * .23 + j * .7); e.style.opacity = String(s > .35 ? .5 : s > -.2 ? .26 : .07); });
        lv.style.transform = `rotate(${Math.sin(t * 1.8) * 10}deg)`; r1(t); r2(t);
        pines.forEach((q) => { q.e.style.transform = `translateY(${-Math.abs(Math.sin(t * 2 + q.d)) * 16}px)`; });
        st.forEach((e, j) => { if (j % 3 === 0) e.style.opacity = String(.2 + .5 * Math.abs(Math.sin(t + j))); }); });
    } else if (DIR === 2) { // tarde: guirnalda de focos, sello de bienvenida que gira y maletas que ruedan
      bg.style.background = `radial-gradient(1000px 700px at 78% 30%,${rgba(p.c, .22)},transparent 65%),radial-gradient(900px 600px at 10% 90%,${rgba(p.a, .16)},transparent 70%),linear-gradient(170deg,#4c3a2c,${p.bg} 70%)`;
      const g1 = AIR_FOCOS(H, bg, -40, 1960, 40, 70, 14, '#ffc56b'), g2 = AIR_FOCOS(H, bg, 300, 1700, 170, 50, 10, '#ffdb8a', 2);
      const sello = capa(bg, `<div style="width:900px;height:900px;border-radius:50%;opacity:.28;background:${airURI(airSello())} center/100% no-repeat"></div>`, 'left:-280px;top:360px');
      capa(bg, '', `left:0;right:0;bottom:0;height:90px;background:linear-gradient(180deg,#2e2219,#241a12);box-shadow:0 -6px 24px rgba(0,0,0,.3)`);
      const mal = [[p.c, p.a, 0, 100], [p.b, '#fff6ea', 900, 84], ['#c2643c', p.a, 1500, 94]].map(([col, cin, d, s]) => ({e: capa(bg, AIR_ICO.maleta(s, col, cin), `left:0;top:${1080 - 90 - s + 12}px;opacity:.8;filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))`), d}));
      const ca = capa(bg, AIR_ICO.casa(170, rgba(p.ink, .16), rgba(p.a, .35), rgba(p.ink, .2)), 'left:1640px;top:300px');
      AMB.push((t) => { g1(t); g2(t); sello.style.transform = `rotate(${t * 8}deg)`;
        mal.forEach((m) => { m.e.style.transform = `translateX(${((t * 140 + m.d) % 2400) - 240}px)`; });
        ca.style.transform = `translateY(${Math.sin(t * 1.2) * 10}px)`; });
    } else if (DIR === 3) { // tablero del anfitrión: calendario que se llena, curva de ganancias y avisos de reserva
      bg.style.background = `radial-gradient(1200px 700px at 80% 10%,${rgba(p.a, .08)},transparent 70%),linear-gradient(180deg,#f7faf9,${p.bg})`;
      capa(bg, '', `inset:0;background-image:radial-gradient(${rgba(p.a, .16)} 2px,transparent 2.5px);background-size:40px 40px`);
      const cal = capa(bg, '', `left:1360px;top:300px;width:470px;height:420px;border-radius:20px;background:#fff;box-shadow:0 24px 60px rgba(20,50,45,.12);border:2px solid #d8e5e2;opacity:.32;transform-origin:100% 100%;transform:translate(70px,330px) scale(.6)`);
      capa(cal, '', `left:0;top:0;right:0;height:64px;border-radius:18px 18px 0 0;background:${p.a}`);
      const dias = Array.from({length: 35}, (_, j) => capa(cal, '', `left:${22 + (j % 7) * 62}px;top:${86 + Math.floor(j / 7) * 64}px;width:52px;height:52px;border-radius:12px;background:#eef5f3`));
      const cols = [p.a, p.b, p.c, '#2f7d6d'];
      const gan = linea(bg, 'M60 1050C300 1040 420 1010 620 1000S900 960 1080 950S1300 920 1400 900', rgba(p.a, .4), 6, 8, 0);
      AMB.push((t) => { const n = Math.floor((t * 4) % 44); dias.forEach((d, j) => { d.style.background = j < n ? cols[(j * 7 + 3) % 4] : '#eef5f3'; d.style.opacity = j < n ? '.85' : '1'; });
        gan(t); });
    } else if (DIR === 4) { // hoja de calendario (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // terraza al atardecer: cielo naranja, sol que baja al mar, palmeras y focos
      bg.style.background = `linear-gradient(180deg,#ff9a5a 0%,#e86d4c 30%,#8a3c35 55%,${p.bg} 75%)`;
      const sol = capa(bg, `<div style="width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 45% 40%,#fff3c4,#ffd36b 45%,#ff9a5a 80%);box-shadow:0 0 140px rgba(255,211,107,.7)"></div>`, 'left:1180px;top:430px');
      capa(bg, '', `left:0;right:0;top:700px;bottom:0;background:linear-gradient(180deg,#5a2f2a,#2e1914)`);
      const brillo = Array.from({length: 9}, (_, j) => capa(bg, '', `left:${1170 + (j % 3) * 40 - j * 6}px;top:${720 + j * 26}px;width:${220 - j * 16}px;height:6px;border-radius:3px;background:rgba(255,211,107,.55)`));
      const pal1 = capa(bg, AIR_ICO.palmera(520, '#1f100c'), 'left:-30px;top:420px'), pal2 = capa(bg, AIR_ICO.palmera(420, '#1f100c'), 'left:1690px;top:520px;transform:scaleX(-1)');
      const h1 = pal1.querySelector('.hojas'), h2 = pal2.querySelector('.hojas');
      const aves = Array.from({length: 4}, (_, j) => capa(bg, svg(60, 24, `<path d="M2 18Q16 2 30 14Q44 2 58 18" fill="none" stroke="#3a1d17" stroke-width="4" stroke-linecap="round"/>`, '', '0 0 60 24'), `left:0;top:${150 + j * 70}px`));
      const g = AIR_FOCOS(H, bg, -40, 1960, 30, 60, 13, '#ffd36b');
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { const y = Math.sin(t * .25) * 40; sol.style.transform = `translateY(${y}px) scale(${1 + .03 * Math.sin(t * 2)})`;
        brillo.forEach((e, j) => { e.style.opacity = String(.25 + .45 * Math.abs(Math.sin(t * 2 + j))); e.style.transform = `translateX(${Math.sin(t * 1.5 + j) * 14}px)`; });
        h1.style.transform = `rotate(${Math.sin(t * 1.1) * 4}deg)`; h2.style.transform = `rotate(${Math.sin(t * 1.1 + 1) * 4}deg)`;
        aves.forEach((a, j) => { a.style.transform = `translate(${((t * (90 + j * 20) + j * 500) % 2300) - 200}px,${Math.sin(t * 2 + j) * 20}px)`; });
        g(t); f.style.transform = `translate(${Math.sin(t * .2) * 500 + 700}px,${Math.cos(t * .15) * 160}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: rutas del viaje que se trazan detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H, R = [['M110 1000C260 860 420 960 600 820', pal.a], ['M1810 150C1640 250 1520 110 1320 210', pal.c], ['M640 80C900 -20 1120 -20 1360 80', pal.b], ['M420 1020C760 950 1140 1060 1500 990', pal.a]];
    R.forEach(([d, col], i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${rgba(col, .55)}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" style="filter:drop-shadow(0 0 8px ${rgba(col, .6)})"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut'}, .05 + i * .22);
    });
  },
  // director 3: la curva de ganancias (o las noches reservadas en barras) dentro de la ventana (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h;
    const grid = Array.from({length: 4}, (_, j) => `<path d="M0 ${(h / 4 * j).toFixed(1)}H${w}" stroke="${rgba(pal.ink, .08)}" stroke-width="2"/>`).join('');
    if (o.b) {
      const n = Math.max(8, Math.floor(w / 70)), bw = w / n * .62;
      const bars = Array.from({length: n}, (_, j) => { const v = .35 + .6 * (j / (n - 1)) * (.75 + .25 * Math.abs(Math.sin(j * 1.7))); return `<rect x="${(j * w / n + (w / n - bw) / 2).toFixed(1)}" y="${(h - v * h).toFixed(1)}" width="${bw.toFixed(1)}" height="${(v * h).toFixed(1)}" rx="6" fill="${j % 3 === 2 ? pal.c : pal.a}"/>`; }).join('');
      const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${grid}${bars}</svg></div>`);
      (o.en || c.cam).appendChild(e);
      c.tl.from(e.querySelectorAll('rect'), {scaleY: 0, transformOrigin: '50% 100%', duration: .6, stagger: .04, ease: 'back.out(1.6)'}, .3);
      return e;
    }
    let d = `M0 ${h * .9}`;
    for (let x = 0; x <= w; x += 10) { const f = x / w; d += `L${x} ${(h * .9 - f * f * h * .75 - Math.sin(x / 70) * h * .06).toFixed(1)}`; }
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${grid}<path d="${d}" fill="none" stroke="${pal.a}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    const ps = e.querySelectorAll('path'); c.tl.fromTo(ps[ps.length - 1], {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut'}, .3);
    return e;
  },
  // cortes propios: luz cálida que barre (1), la hoja del calendario que cae (4) y un destello de atardecer (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:260px;height:1080px;opacity:0;background:linear-gradient(90deg,transparent,rgba(243,198,63,.35) 45%,rgba(255,250,230,.9) 50%,rgba(243,198,63,.35) 55%,transparent);filter:blur(2px)"></div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .34); M.fromTo(b, {x: -260}, {x: 1920, duration: .5, ease: 'power2.inOut'}, t - .34); M.set(b, {opacity: 0}, t + .17);
      M.fromTo(el, {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0% 0 0)', duration: .5, ease: 'power2.inOut'}, t - .34); M.set(el, {clipPath: 'none'}, t + .17);
      return {on: t - .34, off: t + .17, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      M.fromTo(el, {rotationX: -90, transformOrigin: '50% 0%', transformPerspective: 1800}, {rotationX: 0, duration: .5, ease: 'back.out(1.3)'}, t - .05);
      M.fromTo(pv, {rotationX: 0, transformOrigin: '50% 100%', transformPerspective: 1800}, {rotationX: 90, duration: .3, ease: 'power2.in'}, t - .35);
      return {on: t - .35, off: t + .45, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:radial-gradient(circle at 50% 60%,#fff3c4,#ff9a5a 35%,transparent 72%)"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .24, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 || DIR === 4 ? String(j + 1).padStart(2, '0') : String(j + 1),
  chip: {bg: '#2f2a22', ink: '#fffaf3', font: 'Outfit', tt: 'none'},
};

// ======================= CANVA (20 dic 2026) =======================
// Megapack de Canva. Mundo hecho desde cero para el nicho del diseño en Canva (lienzo, kit de marca, editor, plantillas,
// publicaciones en redes), con los colores de sus portadas (violeta, turquesa, rosa y amarillo). Nada de DJ ni de otro nicho.
// 1 Lienzo en blanco: mesa de trabajo oscura con una mesa de dibujo blanca, formas que entran, cuadro de selección con sus
//   puntos y guías de alineación rosas que se trazan detrás del texto (en DJ eran láseres).
// 2 Kit de marca: violeta profundo con muestras de color, la tipografía «Aa» y un sello de muestras que gira (en DJ era el disco).
// 3 Editor de diseño: editor claro con barra de herramientas, capas y un trazo de pluma con sus nodos (en DJ eran los decks).
// 4 Plantillas: cada escena es otra plantilla (crema, violeta, turquesa y rosa) con marcas de corte.
// 5 Feed publicado: celular con la cuadrícula de publicaciones que se llena y corazones que suben.
const CV_ICO = {
  forma: (tipo, s, col) => svg(s, s, {
    circulo: `<circle cx="50" cy="50" r="46" fill="${col}"/>`,
    cuadro: `<rect x="6" y="6" width="88" height="88" rx="18" fill="${col}"/>`,
    triangulo: `<path d="M50 6L94 90H6Z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round"/>`,
    estrella: `<path d="M50 4L62 37H97L69 58L79 92L50 72L21 92L31 58L3 37H38Z" fill="${col}"/>`,
    blob: `<path d="M50 6C74 6 94 22 92 48C90 74 72 94 48 92C24 90 6 72 8 48C10 24 26 6 50 6Z" fill="${col}"/>`,
  }[tipo] || '', '', '0 0 100 100'),
  aa: (s, col, font = 'Fraunces') => `<div style="font-family:${font};font-weight:800;font-size:${s}px;line-height:1;color:${col};letter-spacing:-.04em">Aa</div>`,
  // publicación cuadrada: imagen, dos renglones y un corazón
  post: (s, a, b, c) => svg(s, s * 1.18, `<rect x="0" y="0" width="200" height="236" rx="18" fill="#ffffff"/><rect x="10" y="10" width="180" height="150" rx="12" fill="${a}"/><circle cx="62" cy="64" r="26" fill="${c}"/><path d="M10 160L70 104L112 140L146 112L190 152V160Z" fill="${b}"/><rect x="16" y="176" width="110" height="12" rx="6" fill="#d9d3ee"/><rect x="16" y="198" width="74" height="12" rx="6" fill="#ebe7f7"/><path d="M168 210c-10-8-18-13-18-21a8 8 0 0 1 18-3a8 8 0 0 1 18 3c0 8-8 13-18 21z" fill="#ff4fa3"/>`, '', '0 0 200 236'),
  cursor: (s, col, nombre) => `<div style="display:flex;align-items:flex-start;gap:4px">${svg(s, s * 1.2, `<path d="M4 4L4 92L28 70L44 108L60 100L44 64L78 64Z" fill="${col}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`, '', '0 0 84 112')}<span style="margin-top:${s * .9}px;padding:6px 14px;border-radius:10px;background:${col};color:#fff;font-family:Outfit;font-weight:700;font-size:${Math.round(s * .36)}px;white-space:nowrap">${nombre}</span></div>`,
  corazon: (s, col) => svg(s, s, `<path d="M50 90C24 70 6 56 6 34a22 22 0 0 1 44-6a22 22 0 0 1 44 6c0 22-18 36-44 56z" fill="${col}"/>`, '', '0 0 100 100'),
  telefono: (w, marco, cols) => svg(w, w * 2.05, `<rect x="0" y="0" width="300" height="616" rx="46" fill="${marco}"/><rect x="14" y="14" width="272" height="588" rx="36" fill="#ffffff"/><rect x="112" y="24" width="76" height="20" rx="10" fill="${marco}"/><circle cx="58" cy="92" r="26" fill="url(#cvg)"/><rect x="96" y="76" width="120" height="14" rx="7" fill="#d9d3ee"/><rect x="96" y="98" width="80" height="12" rx="6" fill="#ebe7f7"/>${Array.from({length: 12}, (_, j) => `<rect class="pp" x="${22 + (j % 3) * 88}" y="${140 + Math.floor(j / 3) * 112}" width="82" height="106" rx="8" fill="${cols[(j * 5 + 1) % cols.length]}"/>`).join('')}<defs><linearGradient id="cvg" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>`, '', '0 0 300 616'),
};
// cuadro de selección del editor (borde y 8 puntos); devuelve el elemento para moverlo
const CV_SEL = (H, L, x, y, w, h, col) => H.capa(L, `<div style="position:relative;width:${w}px;height:${h}px;border:3px solid ${col}">${[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([px, py]) => `<i style="position:absolute;left:calc(${px}% - 9px);top:calc(${py}% - 9px);width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid ${col}"></i>`).join('')}<i style="position:absolute;left:calc(50% - 14px);top:-56px;width:28px;height:28px;border-radius:50%;background:#fff;border:3px solid ${col}"></i><i style="position:absolute;left:calc(50% - 1.5px);top:-30px;width:3px;height:30px;background:${col}"></i></div>`, `left:${x}px;top:${y}px`);
const cvSello = () => { const cols = ['#8b5cf6', '#22d3ee', '#ff4fa3', '#ffc83d', '#34d399', '#ff7a59', '#6366f1', '#f472b6', '#2dd4bf', '#fbbf24', '#a78bfa', '#fb7185'];
  const sq = cols.map((c, j) => { const a = j / cols.length * Math.PI * 2, x = 100 + Math.cos(a) * 74, y = 100 + Math.sin(a) * 74;
    return `<rect x="${(x - 11).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="22" height="22" rx="6" fill="${c}" transform="rotate(${(a * 180 / Math.PI + 45).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#1d0b4a"/><circle cx="100" cy="100" r="92" fill="none" stroke="#ffc83d" stroke-width="1.5" stroke-dasharray="2 6"/>${sq}<circle cx="100" cy="100" r="56" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/></svg>`; };
const cvAa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="66" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="52" fill="#1d0b4a">Aa</text></svg>';
const cvFranja = '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="100"><g font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="38" fill="#fff7ec"><text x="30" y="64">POST</text><text x="170" y="64">✦</text><text x="230" y="64">HISTORIA</text><text x="450" y="64">✦</text><text x="510" y="64">FLYER</text><text x="660" y="64">✦</text><text x="720" y="64">LOGO</text><text x="850" y="64">✦</text><text x="910" y="64">PORTADA</text></g></svg>';
const cvURI = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const CANVA = {
  nombres: ['Lienzo en blanco', 'Kit de marca', 'Editor de diseño', 'Plantillas', 'Feed publicado'],
  pal: [
    P('#16112b', '#ffffff', '#c9c0ec', '#8b5cf6', '#ff4fa3', '#22d3ee', '#16112b', 'rgba(255,255,255,.06)', 'rgba(139,92,246,.5)', 'rgba(4,2,12,.6)', 'Bricolage', 800, 'Outfit', 'SpaceG', 'none', '-.02em', '16px'),
    P('#2a1160', '#fff8ee', '#dccdff', '#ffc83d', '#ff4fa3', '#22d3ee', '#2a1160', 'rgba(255,255,255,.07)', 'rgba(255,200,61,.45)', 'rgba(10,2,30,.6)', 'Fraunces', 700, 'Outfit', 'Outfit', 'none', '-.015em', '999px'),
    P('#f5f3ff', '#1d1535', '#5b5378', '#7b3ff2', '#ff4fa3', '#00b8c7', '#ffffff', '#ffffff', 'rgba(123,63,242,.35)', 'rgba(40,20,90,.14)', 'Bricolage', 800, 'DMSans', 'SpaceG', 'none', '-.025em', '12px'),
    P('#fff7ec', '#1d1535', '#3c3354', '#7b3ff2', '#1d1535', '#ff4fa3', '#ffffff', '#1d1535', '#1d1535', 'rgba(40,20,90,.25)', 'Syne', 800, 'Outfit', 'Outfit', 'none', '-.02em', '8px'),
    P('#1a0f2e', '#fff4fb', '#e6d3ef', '#ff4fa3', '#8b5cf6', '#ffc83d', '#1a0f2e', 'rgba(255,255,255,.06)', 'rgba(255,79,163,.45)', 'rgba(8,2,16,.6)', 'Fraunces', 600, 'Outfit', 'Outfit', 'none', '-.01em', '20px'),
  ],
  musica: ['cat-walk', 'let-s-move', 'you-re-somewhere-in-between', 'funkee-monkeee', 'forbidden-apple'],
  txt: {deck: (i) => 'DISEÑO ' + (i + 1), bpm: '1080 × 1080 PX', error: (j) => 'ERROR ' + (j + 1), registro: 'MIS PENDIENTES', biblioteca: 'MIS DISEÑOS', nuevas: 'LO QUE VAS A LOGRAR', desbloq: 'LISTOS', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra plantilla
  cartel: [['#fff7ec', '#1d1535', '#7b3ff2'], ['#7b3ff2', '#ffffff', '#ffc83d'], ['#c9f3f6', '#10203a', '#e0357f'], ['#1d1535', '#fff7ec', '#22d3ee'], ['#ffd8ea', '#2a1160', '#7b3ff2']],
  barras: ['#7b3ff2', '#22d3ee', '#ff4fa3'],
  css: `
body.mu-canva .trama{background-image:radial-gradient(rgba(29,21,53,.22) 2.2px,transparent 2.6px),linear-gradient(90deg,transparent 0 40px,rgba(29,21,53,.35) 40px 42px,transparent 42px),linear-gradient(transparent 0 40px,rgba(29,21,53,.35) 40px 42px,transparent 42px);background-size:34px 34px,100% 100%,100% 100%;background-repeat:repeat,no-repeat,no-repeat;opacity:.55}
body.mu-canva .franja{height:100px;background:#1d1535 ${cvURI(cvFranja)} 0 0/1100px 100px repeat-x;opacity:.97}
body.mu-canva .ui{background:#ffffff;border:2px solid #e3defa;border-radius:18px;box-shadow:0 30px 60px rgba(40,20,90,.16)}
body.mu-canva .ui .bar{background:#f3f0ff;border-bottom:2px solid #e3defa;color:#5b5378;font-family:SpaceG;font-weight:700;letter-spacing:.06em}
body.mu-canva .ui .bar b{color:#7b3ff2}
body.mu-canva.d3 .fila{background:#ffffff !important;border:2px solid #e3defa !important;font-family:DMSans !important}
body.mu-canva .disco{background:${cvURI(cvSello())} center/100% no-repeat;box-shadow:0 40px 110px rgba(8,0,30,.55)}
body.mu-canva .disco::before{background:radial-gradient(circle,transparent 0 55%,rgba(255,200,61,.16) 55.5% 56.5%,transparent 57%)}
body.mu-canva .disco .lab{left:32%;top:32%;width:36%;height:36%;background:#fff8ee ${cvURI(cvAa)} center/70% no-repeat;color:transparent;font-size:0;box-shadow:0 0 0 10px rgba(255,200,61,.22)}
body.mu-canva .disco .lab::after{display:none}
body.mu-canva .fuga{background:radial-gradient(closest-side,rgba(255,79,163,.28),transparent 70%)}
body.mu-canva .velo{background:linear-gradient(90deg,rgba(26,15,46,.95) 0%,rgba(26,15,46,.86) 48%,rgba(26,15,46,.5) 100%)}
body.mu-canva .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(26,15,46,.74),rgba(26,15,46,.95))}
body.mu-canva .franjas{display:none}
body.mu-canva.d5 .foto{filter:saturate(1.05) brightness(.92) !important}
body.mu-canva .cita b{font-family:Caveat;font-size:40px;letter-spacing:0}
body.mu-canva.d4 .btn{font-family:Outfit;font-weight:800;font-size:50px;letter-spacing:.01em}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal, cols = ['#8b5cf6', '#22d3ee', '#ff4fa3', '#ffc83d', '#34d399', '#ff7a59'];
    if (DIR === 1) { // mesa de trabajo: puntos del lienzo, mesa de dibujo blanca, formas que entran y el cuadro de selección
      bg.style.background = `radial-gradient(1000px 700px at 85% 20%,${rgba(p.a, .18)},transparent 65%),radial-gradient(800px 600px at 5% 95%,${rgba(p.c, .12)},transparent 70%),${p.bg}`;
      capa(bg, '', `inset:0;background-image:radial-gradient(${rgba('#ffffff', .07)} 2px,transparent 2.5px);background-size:44px 44px`);
      const hoja = capa(bg, '', `left:1380px;top:640px;width:620px;height:560px;border-radius:14px;background:#fbfaff;opacity:.13;box-shadow:0 30px 80px rgba(0,0,0,.5);transform:rotate(-6deg)`);
      const fs = [['circulo', 150, cols[0], 80, 90], ['cuadro', 120, cols[1], 1700, 130], ['estrella', 130, cols[3], 120, 860], ['triangulo', 110, cols[2], 1560, 520], ['blob', 170, cols[4], 760, 960]]
        .map(([t, s, col, x, y], j) => ({e: capa(bg, CV_ICO.forma(t, s, col), `left:${x}px;top:${y}px;opacity:.5`), j}));
      const sel = CV_SEL(H, bg, 1690, 120, 140, 140, p.c); sel.style.opacity = '.55';
      const cur = capa(bg, CV_ICO.cursor(44, p.b, 'Tú'), 'left:0;top:0;opacity:.75');
      AMB.push((t) => { fs.forEach((f) => { f.e.style.transform = `translate(${Math.sin(t * .5 + f.j) * 18}px,${Math.cos(t * .4 + f.j * 2) * 16}px) rotate(${Math.sin(t * .3 + f.j) * 8}deg)`; });
        const k = (Math.sin(t * .9) + 1) / 2; sel.style.transform = `scale(${1 + k * .12})`; hoja.style.transform = `rotate(${-6 + Math.sin(t * .4) * 1.5}deg)`;
        cur.style.transform = `translate(${1580 + Math.sin(t * .7) * 90}px,${300 + Math.cos(t * .55) * 60}px)`; });
    } else if (DIR === 2) { // kit de marca: muestras de color, tipografía y el sello de muestras que gira
      bg.style.background = `radial-gradient(1100px 800px at 80% 20%,${rgba('#ff4fa3', .22)},transparent 62%),radial-gradient(900px 700px at 10% 90%,${rgba('#22d3ee', .16)},transparent 66%),linear-gradient(160deg,#3a1785,${p.bg} 70%)`;
      const sello = capa(bg, `<div style="width:880px;height:880px;border-radius:50%;opacity:.25;background:${cvURI(cvSello())} center/100% no-repeat"></div>`, 'left:-300px;top:380px');
      const mu = cols.map((c, j) => capa(bg, `<div style="width:76px;height:98px;border-radius:12px;background:#fff8ee;box-shadow:0 14px 30px rgba(10,2,30,.45);padding:7px"><div style="height:60px;border-radius:8px;background:${c}"></div><div style="margin-top:8px;height:8px;width:46px;border-radius:4px;background:#d9d3ee"></div></div>`, `left:${1400 + j * 84}px;top:${950 + (j % 2) * 14}px;opacity:.55`));
      const aa = capa(bg, CV_ICO.aa(300, rgba('#fff8ee', .07), 'Fraunces'), 'left:60px;top:20px');
      AMB.push((t) => { sello.style.transform = `rotate(${t * 9}deg)`; mu.forEach((e, j) => { e.style.transform = `translateY(${Math.sin(t * 1.1 + j * .8) * 12}px) rotate(${Math.sin(t * .6 + j) * 3}deg)`; });
        aa.style.transform = `translateX(${Math.sin(t * .3) * 20}px)`; });
    } else if (DIR === 3) { // editor claro: barra de herramientas, capas, cuadrícula y formas que se acomodan
      bg.style.background = `radial-gradient(1200px 700px at 80% 0%,${rgba(p.a, .08)},transparent 70%),${p.bg}`;
      capa(bg, '', `inset:0;background-image:radial-gradient(${rgba(p.a, .14)} 2px,transparent 2.5px);background-size:40px 40px`);
      capa(bg, ['cuadro', 'circulo', 'estrella', 'triangulo', 'blob'].map((k, j) => `<div style="width:70px;height:70px;margin:16px 0;border-radius:16px;background:${j === 0 ? rgba(p.a, .14) : '#ffffff'};border:2px solid #e3defa;display:flex;align-items:center;justify-content:center">${CV_ICO.forma(k, 38, cols[j])}</div>`).join(''), 'left:16px;top:150px;opacity:.6');
      const cap = Array.from({length: 4}, (_, j) => capa(bg, `<div style="width:220px;height:54px;border-radius:12px;background:#fff;border:2px solid #e3defa;display:flex;align-items:center;gap:12px;padding:0 14px"><i style="width:26px;height:26px;border-radius:7px;background:${cols[j]}"></i><b style="width:110px;height:10px;border-radius:5px;background:#e3defa"></b></div>`, `right:24px;top:${210 + j * 70}px;opacity:.6`));
      const pluma = linea(bg, 'M200 1020C420 900 640 1060 900 960S1360 900 1700 1000', rgba(p.a, .35), 6, 9);
      AMB.push((t) => { pluma(t); const n = Math.floor(t * 1.2) % 4; cap.forEach((e, j) => { e.style.transform = `translateX(${j === n ? -16 : 0}px)`; e.style.opacity = j === n ? '.9' : '.55'; }); });
    } else if (DIR === 4) { // plantilla (se ve detrás de las plantillas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // feed publicado: celular con la cuadrícula que se llena y corazones que suben
      bg.style.background = `radial-gradient(1100px 800px at 75% 40%,${rgba(p.b, .3)},transparent 65%),radial-gradient(900px 700px at 0% 100%,${rgba(p.a, .2)},transparent 70%),${p.bg}`;
      const tel = capa(bg, CV_ICO.telefono(380, '#0e0820', cols), 'left:1500px;top:190px;opacity:.32;transform:rotate(8deg);filter:drop-shadow(0 40px 60px rgba(0,0,0,.5))');
      const pp = tel.querySelectorAll('.pp');
      const cz = Array.from({length: 9}, (_, j) => ({e: capa(bg, CV_ICO.corazon(40 + (j % 3) * 18, j % 2 ? p.a : '#ffc83d'), `left:${200 + j * 190}px;top:0;opacity:0`), j}));
      const ps = [[60, 140, 0], [300, 760, 2], [1200, 40, 4]].map(([x, y, k]) => capa(bg, CV_ICO.post(170, cols[k], cols[(k + 1) % 6], cols[(k + 3) % 6]), `left:${x}px;top:${y}px;opacity:.3;transform:rotate(${k - 2}deg)`));
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { const n = Math.floor(t * 2) % 15; pp.forEach((r, j) => { r.style.opacity = j < n ? '1' : '.15'; });
        cz.forEach((c) => { const ff = ((t * .35 + c.j * .11) % 1); c.e.style.transform = `translate(${Math.sin(t * 2 + c.j) * 30}px,${1100 - ff * 1250}px) scale(${.7 + ff * .5})`; c.e.style.opacity = String(Math.sin(ff * Math.PI) * .55); });
        ps.forEach((e, j) => { e.style.transform = `translateY(${Math.sin(t * .8 + j * 2) * 14}px) rotate(${j * 2 - 2 + Math.sin(t * .5 + j) * 2}deg)`; });
        f.style.transform = `translate(${Math.sin(t * .2) * 500 + 700}px,${Math.cos(t * .15) * 160}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: guías de alineación rosas (rectas y punteadas) que se trazan detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H, G = [['M-20 210H1940', pal.b], ['M-20 880H1940', pal.b], ['M330 -20V1100', pal.c], ['M1590 -20V1100', pal.c]];
    G.forEach(([d, col], i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${rgba(col, .6)}" stroke-width="3" stroke-dasharray="14 10"/><path d="${d}" fill="none" stroke="${rgba(col, .9)}" stroke-width="3" pathLength="1" stroke-dasharray="1 1"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      const ps = e.querySelectorAll('path');
      c.tl.fromTo(ps[1], {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: .9, ease: 'power2.inOut'}, .05 + i * .16);
      c.tl.fromTo(ps[0], {opacity: 0}, {opacity: 1, duration: .4}, .5 + i * .16);
    });
  },
  // director 3: el trazo de la pluma con sus nodos (o las interacciones en barras) dentro de la ventana (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h;
    if (o.b) {
      const n = Math.max(8, Math.floor(w / 80)), bw = w / n * .56;
      const bars = Array.from({length: n}, (_, j) => { const v = .3 + .65 * (j / (n - 1)) * (.7 + .3 * Math.abs(Math.sin(j * 1.9))); return `<rect x="${(j * w / n + (w / n - bw) / 2).toFixed(1)}" y="${(h - v * h).toFixed(1)}" width="${bw.toFixed(1)}" height="${(v * h).toFixed(1)}" rx="10" fill="${j % 3 === 2 ? pal.b : j % 3 === 1 ? pal.c : pal.a}"/>`; }).join('');
      const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${bars}</svg></div>`);
      (o.en || c.cam).appendChild(e);
      c.tl.from(e.querySelectorAll('rect'), {scaleY: 0, transformOrigin: '50% 100%', duration: .6, stagger: .04, ease: 'back.out(1.6)'}, .3);
      return e;
    }
    const pts = [[.02, .6], [.22, .15], [.42, .8], [.62, .25], [.82, .7], [.98, .35]].map(([x, y]) => [x * w, y * h]);
    let d = `M${pts[0][0]} ${pts[0][1]}`; for (let j = 1; j < pts.length; j++) { const [x0, y0] = pts[j - 1], [x1, y1] = pts[j], mx = (x0 + x1) / 2; d += `C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`; }
    const nod = pts.map(([x, y]) => `<rect class="nd" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="3" fill="#fff" stroke="${pal.a}" stroke-width="3"/>`).join('');
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="${d}" fill="none" stroke="${pal.a}" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>${nod}</svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.3, ease: 'power1.inOut'}, .3);
    c.tl.from(e.querySelectorAll('.nd'), {scale: 0, transformOrigin: '50% 50%', duration: .3, stagger: .2, ease: 'back.out(2)'}, .3);
    return e;
  },
  // cortes propios: cuadro de selección que barre (1), la plantilla que gira como tarjeta (4) y un brillo rosa (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;opacity:0;border:6px dashed #22d3ee;box-sizing:border-box;background:rgba(139,92,246,.14)"></div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .32); M.fromTo(b, {clipPath: 'inset(50% 50% 50% 50%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .3, ease: 'power2.out'}, t - .32); M.to(b, {opacity: 0, duration: .2}, t - .02);
      M.fromTo(el, {scale: .94, opacity: 0}, {scale: 1, opacity: 1, duration: .35, ease: 'power2.out'}, t - .1);
      return {on: t - .1, off: t + .25, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      M.fromTo(pv, {rotationY: 0, transformOrigin: '50% 50%', transformPerspective: 2000}, {rotationY: -90, duration: .25, ease: 'power2.in'}, t - .3);
      M.fromTo(el, {rotationY: 90, transformOrigin: '50% 50%', transformPerspective: 2000}, {rotationY: 0, duration: .4, ease: 'back.out(1.2)'}, t - .05);
      return {on: t - .05, off: t - .05, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:radial-gradient(circle at 50% 50%,#ffd1ea,#ff4fa3 35%,transparent 72%)"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .22, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 || DIR === 4 ? String(j + 1).padStart(2, '0') : String(j + 1),
  chip: {bg: '#1d1535', ink: '#fff7ec', font: 'Outfit', tt: 'none'},
};

// ======================= PLOMERÍA (20 dic 2026) =======================
// Curso de Plomería Completo. Mundo hecho desde cero para el oficio del plomero (tuberías de cobre, agua, llave de paso,
// plano hidráulico, orden de trabajo, baño terminado), con los colores de sus portadas (azul agua, cobre y amarillo latón).
// Nada de DJ ni de otro nicho.
// 1 Tubería maestra: muro oscuro con tuberías de cobre que recorren la pantalla; el agua corre por dentro y caen gotas.
//   Detrás del texto se tienden tramos de tubo con sus codos (en DJ eran láseres).
// 2 Llave de paso: rojo profundo con un volante de llave de paso que gira (en DJ era el disco) y manómetros.
// 3 Plano hidráulico: hoja de plano clara con cuadrícula, cotas y una ruta de tubería isométrica que se traza con sus conexiones.
// 4 Orden de trabajo: cada escena es una hoja de orden de servicio (crema, azul, cobre y verde agua) con sus perforaciones.
// 5 Baño terminado: azulejos verde agua, regadera que cae y vapor que sube.
const PL_ICO = {
  // codo de cobre de 90° con sus dos coples
  codo: (s, col) => svg(s, s, `<path d="M10 70H40A30 30 0 0 0 70 40V10" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="butt"/><path d="M10 70H40A30 30 0 0 0 70 40V10" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="5" transform="translate(-4 -4)"/><rect x="2" y="56" width="16" height="28" rx="3" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><rect x="56" y="2" width="28" height="16" rx="3" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`, '', '0 0 90 90'),
  // llave Stillson (llave de tubo)
  stillson: (s, col, mango) => svg(s, s * .32, `<rect x="40" y="26" width="200" height="22" rx="11" fill="${mango}"/><rect x="40" y="26" width="200" height="7" rx="3" fill="rgba(255,255,255,.2)"/><path d="M4 10h44v22H26v18h22v22H4z" fill="${col}"/><rect x="48" y="14" width="18" height="46" rx="4" fill="${col}"/><path d="M8 32h14M8 40h14" stroke="rgba(0,0,0,.35)" stroke-width="3"/>`, '', '0 0 250 80'),
  gota: (s, col) => svg(s * .7, s, `<path d="M35 4C35 4 4 46 4 66a31 31 0 0 0 62 0C66 46 35 4 35 4z" fill="${col}"/><path d="M20 62a15 15 0 0 0 10 16" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round"/>`, '', '0 0 70 100'),
  // manómetro: carátula, marcas y aguja (.ag se gira desde fondo())
  mano: (s, aro, cara) => svg(s, s, `<circle cx="50" cy="50" r="48" fill="${aro}"/><circle cx="50" cy="50" r="40" fill="${cara}"/>${Array.from({length: 11}, (_, k) => { const a = (-225 + k * 27) * Math.PI / 180; return `<path d="M${50 + Math.cos(a) * 30} ${50 + Math.sin(a) * 30}L${50 + Math.cos(a) * 37} ${50 + Math.sin(a) * 37}" stroke="#1b2430" stroke-width="${k % 5 ? 1.5 : 3}"/>`; }).join('')}<path d="M66.2 21.3A33 33 0 0 1 73.3 73.3" fill="none" stroke="#e63b2e" stroke-width="5"/><text x="50" y="76" text-anchor="middle" font-family="Arial" font-weight="700" font-size="9" fill="#1b2430">PSI</text><g class="ag" style="transform-origin:50px 50px"><path d="M48 50L50 18L52 50Z" fill="#e63b2e"/></g><circle cx="50" cy="50" r="5" fill="#1b2430"/><rect x="44" y="96" width="12" height="18" fill="${aro}"/>`, '', '0 0 100 114'),
  // grifo de cocina visto de lado
  grifo: (s, col) => svg(s, s * .8, `<rect x="0" y="116" width="120" height="14" rx="4" fill="${col}"/><rect x="44" y="60" width="26" height="58" rx="6" fill="${col}"/><path d="M57 64V40a22 22 0 0 1 22-22h40v20H82a6 6 0 0 0-6 6v20z" fill="${col}"/><rect x="104" y="36" width="20" height="12" rx="3" fill="${col}"/><rect x="40" y="46" width="34" height="10" rx="5" fill="${col}"/><path d="M57 46V20" stroke="${col}" stroke-width="8" stroke-linecap="round"/><path d="M40 14h34" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`, '', '0 0 130 132'),
  // regadera (cabezal) con sus orificios
  regadera: (s, col) => svg(s, s * .7, `<path d="M90 0v28" stroke="${col}" stroke-width="12"/><path d="M20 70Q90 10 160 70Z" fill="${col}"/><rect x="14" y="66" width="152" height="12" rx="6" fill="${col}"/>${Array.from({length: 9}, (_, k) => `<circle cx="${30 + k * 15}" cy="72" r="2.6" fill="rgba(0,0,0,.45)"/>`).join('')}`, '', '0 0 180 84'),
  // volante de llave de paso (rojo) visto de frente
  volante: (s, col) => svg(s, s, `<circle cx="100" cy="100" r="86" fill="none" stroke="${col}" stroke-width="22"/>${[0, 72, 144, 216, 288].map((a) => `<rect x="92" y="20" width="16" height="80" rx="6" fill="${col}" transform="rotate(${a} 100 100)"/>`).join('')}<circle cx="100" cy="100" r="26" fill="${col}"/><circle cx="100" cy="100" r="11" fill="rgba(0,0,0,.35)"/>${Array.from({length: 20}, (_, k) => { const a = k / 20 * Math.PI * 2; return `<circle cx="${(100 + Math.cos(a) * 86).toFixed(1)}" cy="${(100 + Math.sin(a) * 86).toFixed(1)}" r="3" fill="rgba(0,0,0,.25)"/>`; }).join('')}`, '', '0 0 200 200'),
};
const plVolante = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#5a1414"/><circle cx="100" cy="100" r="80" fill="none" stroke="#e63b2e" stroke-width="20"/>${[0, 72, 144, 216, 288].map((a) => `<rect x="92" y="24" width="16" height="76" rx="6" fill="#e63b2e" transform="rotate(${a} 100 100)"/>`).join('')}${Array.from({length: 20}, (_, k) => { const a = k / 20 * Math.PI * 2; return `<circle cx="${(100 + Math.cos(a) * 80).toFixed(1)}" cy="${(100 + Math.sin(a) * 80).toFixed(1)}" r="3" fill="rgba(0,0,0,.28)"/>`; }).join('')}<circle cx="100" cy="100" r="94" fill="none" stroke="#c9d3db" stroke-width="2" stroke-dasharray="3 7"/></svg>`;
const plTapon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 4l40 23v46L50 96 10 73V27z" fill="#c9d3db"/><path d="M50 18l28 16v32L50 82 22 66V34z" fill="#9aa8b4"/><circle cx="50" cy="50" r="14" fill="#5a1414"/></svg>';
const plFranja = '<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="100"><g font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="38" fill="#f6f1e7"><text x="30" y="64">FUGAS</text><text x="175" y="64">●</text><text x="230" y="64">GRIFOS</text><text x="400" y="64">●</text><text x="455" y="64">DESAGÜES</text><text x="680" y="64">●</text><text x="735" y="64">TUBERÍAS</text><text x="955" y="64">●</text><text x="1010" y="64">BAÑOS</text></g></svg>';
const plURI = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const PLOMERIA = {
  nombres: ['Tubería maestra', 'Llave de paso', 'Plano hidráulico', 'Orden de trabajo', 'Baño terminado'],
  pal: [
    P('#0b1a24', '#f4f8fb', '#a9c3d3', '#e07b39', '#2fb7e8', '#f2c14e', '#0b1a24', 'rgba(255,255,255,.06)', 'rgba(224,123,57,.5)', 'rgba(0,6,12,.6)', 'BigShoulders', 800, 'Manrope', 'JetBrains', 'uppercase', '.01em', '10px'),
    P('#2a0f12', '#fff6ef', '#e9c8c0', '#e63b2e', '#c9d3db', '#f2c14e', '#2a0f12', 'rgba(255,255,255,.07)', 'rgba(230,59,46,.45)', 'rgba(12,2,4,.6)', 'Oswald', 700, 'Manrope', 'Manrope', 'uppercase', '.02em', '999px'),
    P('#e9f3f9', '#0d2a44', '#3e5d78', '#0b6fb8', '#e07b39', '#13a3a3', '#ffffff', '#ffffff', 'rgba(11,111,184,.35)', 'rgba(10,40,70,.14)', 'Rajdhani', 700, 'Manrope', 'JetBrains', 'uppercase', '.02em', '8px'),
    P('#f6f1e7', '#1b2430', '#3b4654', '#e07b39', '#1b2430', '#0b6fb8', '#ffffff', '#1b2430', '#1b2430', 'rgba(20,30,40,.25)', 'Anton', 400, 'Manrope', 'Manrope', 'uppercase', '.01em', '6px'),
    P('#0d2b2e', '#f3fbfb', '#bfe3e2', '#35c6c0', '#ffffff', '#f2c14e', '#0d2b2e', 'rgba(255,255,255,.06)', 'rgba(53,198,192,.45)', 'rgba(0,10,12,.6)', 'Sora', 700, 'Manrope', 'Manrope', 'none', '-.01em', '18px'),
  ],
  musica: ['bopper-from-memphis', 'on-parole', 'what-about-action', 'shoot-the-devil-tonight', 'mi-gente'],
  txt: {deck: (i) => 'TRABAJO ' + (i + 1), bpm: '½ PULGADA', error: (j) => 'FUGA ' + (j + 1), registro: 'LO QUE SE ROMPE', biblioteca: 'MIS HERRAMIENTAS', nuevas: 'LO QUE VAS A RESOLVER', desbloq: 'RESUELTO', cert: 'CERTIFICADO.PDF', modulo: 'MÓDULO'},
  // director 4: cada escena es otra hoja de orden de trabajo (fondo, tinta, acento)
  cartel: [['#f6f1e7', '#1b2430', '#e07b39'], ['#0b6fb8', '#ffffff', '#f2c14e'], ['#d9f1ef', '#0d2b2e', '#e63b2e'], ['#1b2430', '#f6f1e7', '#2fb7e8'], ['#f3d9c4', '#2a1a10', '#0b6fb8']],
  barras: ['#0b6fb8', '#e07b39', '#35c6c0'],
  css: `
body.mu-plomeria .trama{background-image:linear-gradient(rgba(27,36,48,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(27,36,48,.10) 2px,transparent 2px),radial-gradient(circle at 60px 50%,rgba(27,36,48,.35) 12px,transparent 13px);background-size:60px 60px,60px 60px,100% 120px;background-repeat:repeat,repeat,repeat-y;opacity:.6}
body.mu-plomeria .franja{height:100px;background:#1b2430 ${plURI(plFranja)} 0 0/1240px 100px repeat-x;opacity:.97}
body.mu-plomeria .ui{background:#ffffff;border:2px solid #cfe0ec;border-radius:10px;box-shadow:0 30px 60px rgba(10,40,70,.16)}
body.mu-plomeria .ui .bar{background:#e3eff7;border-bottom:2px solid #cfe0ec;color:#3e5d78;font-family:JetBrains;font-weight:700;letter-spacing:.06em}
body.mu-plomeria .ui .bar b{color:#e07b39}
body.mu-plomeria.d3 .fila{background:#ffffff !important;border:2px solid #cfe0ec !important;font-family:Manrope !important}
body.mu-plomeria .disco{background:${plURI(plVolante())} center/100% no-repeat;box-shadow:0 40px 110px rgba(10,0,2,.6)}
body.mu-plomeria .disco::before{background:radial-gradient(circle,transparent 0 55%,rgba(242,193,78,.14) 55.5% 56.5%,transparent 57%)}
body.mu-plomeria .disco .lab{left:36%;top:36%;width:28%;height:28%;background:${plURI(plTapon)} center/100% no-repeat;color:transparent;font-size:0;box-shadow:none}
body.mu-plomeria .disco .lab::after{display:none}
body.mu-plomeria .fuga{background:radial-gradient(closest-side,rgba(47,183,232,.26),transparent 70%)}
body.mu-plomeria .velo{background:linear-gradient(90deg,rgba(13,43,46,.95) 0%,rgba(13,43,46,.86) 48%,rgba(13,43,46,.5) 100%)}
body.mu-plomeria .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(13,43,46,.74),rgba(13,43,46,.95))}
body.mu-plomeria .franjas{display:none}
body.mu-plomeria.d1 .T .w{padding-top:.24em;margin-top:-.2em}
body.mu-plomeria.d1 .T .k .wi{padding-top:.24em;margin-top:-.24em}
body.mu-plomeria.d5 .T .w,body.mu-plomeria.d5 .P .w{padding-right:.16em;margin-right:-.08em}
body.mu-plomeria.d5 .T .k .wi,body.mu-plomeria.d5 .P .wi{padding-right:.14em;margin-right:-.14em}
body.mu-plomeria.d5 .foto{filter:saturate(1.05) brightness(.92) !important}
body.mu-plomeria .cita b{font-family:Kalam;font-size:40px;letter-spacing:0}
body.mu-plomeria.d4 .btn{font-family:Oswald;font-weight:700;font-size:50px;letter-spacing:.02em}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal} = H, p = pal;
    if (DIR === 1) { // muro oscuro con tuberías de cobre: el agua corre por dentro y caen gotas
      bg.style.background = `radial-gradient(1000px 700px at 85% 15%,${rgba(p.b, .16)},transparent 65%),radial-gradient(800px 600px at 5% 95%,${rgba(p.a, .14)},transparent 70%),${p.bg}`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba('#ffffff', .035)} 2px,transparent 2px),linear-gradient(90deg,${rgba('#ffffff', .035)} 2px,transparent 2px);background-size:120px 60px,240px 60px`);
      const R = ['M-20 150H520A60 60 0 0 1 580 210V520', 'M1940 960H1420A60 60 0 0 0 1360 1020V1100', 'M1700 -20V300A60 60 0 0 0 1760 360H1940', 'M-20 860H260A60 60 0 0 0 320 800V620'];
      R.forEach((d) => capa(bg, `<svg width="1920" height="1080" style="overflow:visible"><path d="${d}" fill="none" stroke="${rgba(p.a, .55)}" stroke-width="34" stroke-linecap="square"/><path d="${d}" fill="none" stroke="${rgba('#ffffff', .12)}" stroke-width="8" transform="translate(-6 -6)"/></svg>`, 'inset:0'));
      const agua = R.map((d) => linea(bg, d, rgba(p.b, .55), 10, 3));
      const codos = [[540, 170, 0], [1320, 980, 1], [1720, 320, 2], [280, 780, 3]].map(([x, y, j]) => capa(bg, PL_ICO.codo(90, p.a), `left:${x - 45}px;top:${y - 45}px;opacity:.75;transform:rotate(${j * 90}deg)`));
      const go = Array.from({length: 8}, (_, j) => ({e: capa(bg, PL_ICO.gota(26 + (j % 3) * 10, p.b), `left:${[580, 1360, 320, 900, 1180, 160, 1600, 760][j]}px;top:0;opacity:0`), j}));
      const ll = capa(bg, PL_ICO.stillson(460, '#9aa8b4', p.a), 'left:1360px;top:560px;opacity:.16;transform:rotate(-18deg)');
      AMB.push((t) => { agua.forEach((f) => f(t)); go.forEach((g) => { const ff = ((t * .45 + g.j * .13) % 1); g.e.style.transform = `translateY(${520 + ff * 560}px)`; g.e.style.opacity = String(Math.sin(ff * Math.PI) * .7); });
        codos.forEach((e, j) => { e.style.opacity = String(.65 + .15 * Math.sin(t * 1.2 + j)); }); ll.style.transform = `rotate(${-18 + Math.sin(t * .5) * 3}deg)`; });
    } else if (DIR === 2) { // rojo profundo: volante de llave de paso y manómetros cuyas agujas suben
      bg.style.background = `radial-gradient(1100px 800px at 80% 20%,${rgba('#e63b2e', .22)},transparent 62%),radial-gradient(900px 700px at 10% 90%,${rgba('#f2c14e', .1)},transparent 66%),linear-gradient(160deg,#4a1318,${p.bg} 70%)`;
      const vol = capa(bg, `<div style="width:900px;height:900px;opacity:.22;background:${plURI(plVolante())} center/100% no-repeat"></div>`, 'left:-320px;top:360px');
      const ms = [[1790, 905, 100], [36, 915, 90]].map(([x, y, s]) => capa(bg, PL_ICO.mano(s, '#c9d3db', '#fff6ef'), `left:${x}px;top:${y}px;opacity:.32`));
      const ags = ms.map((e) => e.querySelector('.ag'));
      capa(bg, `<svg width="1920" height="1080"><path d="M0 1010H1920" stroke="${rgba('#c9d3db', .18)}" stroke-width="26"/></svg>`, 'inset:0');
      AMB.push((t) => { vol.style.transform = `rotate(${t * 14}deg)`; ags.forEach((a, j) => { if (a) a.style.transform = `rotate(${-120 + 150 * (.5 + .5 * Math.sin(t * .8 + j * 1.7))}deg)`; });
        ms.forEach((e, j) => { e.style.transform = `translateY(${Math.sin(t * .7 + j) * 8}px)`; }); });
    } else if (DIR === 3) { // hoja de plano: cuadrícula, cotas, lista de materiales y una ruta isométrica que se traza
      bg.style.background = `radial-gradient(1200px 700px at 80% 0%,${rgba(p.a, .08)},transparent 70%),${p.bg}`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba(p.a, .10)} 1.5px,transparent 1.5px),linear-gradient(90deg,${rgba(p.a, .10)} 1.5px,transparent 1.5px),linear-gradient(${rgba(p.a, .2)} 2px,transparent 2px),linear-gradient(90deg,${rgba(p.a, .2)} 2px,transparent 2px);background-size:30px 30px,30px 30px,150px 150px,150px 150px`);
      capa(bg, `<svg width="1920" height="1080"><g stroke="${rgba(p.ink, .35)}" stroke-width="2" fill="none"><path d="M120 1000H560M120 990V1010M560 990V1010"/><path d="M1840 140V520M1830 140H1850M1830 520H1850"/></g><g font-family="JetBrains" font-size="22" fill="${rgba(p.ink, .45)}"><text x="300" y="985">3.20 m</text><text x="1790" y="340" transform="rotate(-90 1790 340)">1.80 m</text></g><rect x="1500" y="900" width="380" height="140" fill="none" stroke="${rgba(p.ink, .35)}" stroke-width="2"/><g font-family="JetBrains" font-size="20" fill="${rgba(p.ink, .5)}"><text x="1520" y="940">PLANO HIDRÁULICO · BAÑO</text><text x="1520" y="975">ESC 1:50</text><text x="1520" y="1010">AGUA FRÍA / CALIENTE</text></g></svg>`, 'inset:0;opacity:.8');
      const ruta = linea(bg, 'M140 760L420 600L700 760L980 600L980 420L1260 260', rgba(p.a, .28), 10, 7);
      const ruta2 = linea(bg, 'M140 800L420 640L700 800L980 640L980 460L1260 300', rgba('#e63b2e', .2), 8, 7, .4);
      AMB.push((t) => { ruta(t); ruta2(t); });
    } else if (DIR === 4) { // hoja de orden de trabajo (se ve detrás de las hojas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // baño terminado: azulejos, regadera que cae y vapor que sube
      bg.style.background = `radial-gradient(1100px 800px at 75% 30%,${rgba(p.a, .26)},transparent 65%),radial-gradient(900px 700px at 0% 100%,${rgba(p.c, .1)},transparent 70%),${p.bg}`;
      capa(bg, '', `inset:0;background-image:linear-gradient(${rgba('#ffffff', .07)} 3px,transparent 3px),linear-gradient(90deg,${rgba('#ffffff', .07)} 3px,transparent 3px);background-size:120px 120px`);
      const reg = capa(bg, PL_ICO.regadera(300, '#c9d3db'), 'left:1480px;top:60px;opacity:.45;transform:rotate(-8deg)');
      const ch = Array.from({length: 26}, (_, j) => ({e: capa(bg, `<i style="display:block;width:4px;height:${30 + (j % 4) * 10}px;border-radius:2px;background:${rgba('#ffffff', .55)}"></i>`, `left:${1510 + (j % 13) * 20}px;top:0;opacity:0`), j}));
      const vap = Array.from({length: 6}, (_, j) => ({e: capa(bg, `<div style="width:${260 + j * 40}px;height:${260 + j * 40}px;border-radius:50%;background:radial-gradient(closest-side,${rgba('#ffffff', .12)},transparent 70%)"></div>`, `left:${100 + j * 280}px;top:0;opacity:0`), j}));
      const f = H.$('<div class="fuga" style="left:-300px;top:-400px"></div>'); bg.appendChild(f);
      AMB.push((t) => { ch.forEach((c) => { const ff = ((t * 1.3 + c.j * .07) % 1); c.e.style.transform = `translate(${-ff * 60}px,${150 + ff * 900}px)`; c.e.style.opacity = String((1 - ff) * .7); });
        vap.forEach((v) => { const ff = ((t * .08 + v.j * .17) % 1); v.e.style.transform = `translate(${Math.sin(t * .4 + v.j) * 60}px,${1080 - ff * 1300}px)`; v.e.style.opacity = String(Math.sin(ff * Math.PI) * .8); });
        reg.style.transform = `rotate(${-8 + Math.sin(t * .6) * 1.5}deg)`; f.style.transform = `translate(${Math.sin(t * .2) * 500 + 700}px,${Math.cos(t * .15) * 160}px)`; f.style.opacity = .5 + .4 * Math.sin(t * .7); });
    }
  },
  // director 1: tramos de tubería de cobre que se tienden detrás del texto y el agua que corre por dentro (en DJ eran láseres)
  rayos(c, H, inverso) {
    const {pal} = H, G = ['M-20 200H700A50 50 0 0 1 750 250V-20', 'M1940 880H1250A50 50 0 0 0 1200 930V1100', 'M300 1100V720A50 50 0 0 1 350 670H-20', 'M1620 -20V320A50 50 0 0 0 1670 370H1940'];
    G.forEach((d, i) => {
      const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible"><path d="${d}" fill="none" stroke="${rgba(pal.a, .85)}" stroke-width="26" pathLength="1" stroke-dasharray="1 1"/><path d="${d}" fill="none" stroke="${rgba(pal.b, .95)}" stroke-width="7" pathLength="1" stroke-dasharray=".06 .08"/></svg>`);
      c.cam.insertBefore(e, c.cam.firstChild);
      const ps = e.querySelectorAll('path');
      c.tl.fromTo(ps[0], {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: .9, ease: 'power2.inOut'}, .05 + i * .16);
      c.tl.fromTo(ps[1], {opacity: 0, strokeDashoffset: 0}, {opacity: 1, strokeDashoffset: -1, duration: 3.5, ease: 'none'}, .6 + i * .16);
    });
  },
  // director 3: la ruta isométrica de tubería con sus conexiones (o columnas de presión en barras) dentro de la ventana (en DJ era la onda de audio)
  onda(c, o, H) {
    const {pal} = H, w = o.w, h = o.h;
    if (o.b) {
      const n = Math.max(8, Math.floor(w / 80)), bw = w / n * .5;
      const bars = Array.from({length: n}, (_, j) => { const v = .3 + .65 * (j / (n - 1)) * (.7 + .3 * Math.abs(Math.sin(j * 1.9))); const x = (j * w / n + (w / n - bw) / 2).toFixed(1);
        return `<rect x="${x}" y="0" width="${bw.toFixed(1)}" height="${h}" rx="${(bw / 2).toFixed(1)}" fill="${rgba(pal.a, .1)}" stroke="${rgba(pal.a, .3)}" stroke-width="2"/><rect class="ag" x="${x}" y="${(h - v * h).toFixed(1)}" width="${bw.toFixed(1)}" height="${(v * h).toFixed(1)}" rx="${(bw / 2).toFixed(1)}" fill="${j % 3 === 2 ? pal.c : pal.a}"/>`; }).join('');
      const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${bars}</svg></div>`);
      (o.en || c.cam).appendChild(e);
      c.tl.from(e.querySelectorAll('.ag'), {scaleY: 0, transformOrigin: '50% 100%', duration: .7, stagger: .05, ease: 'power2.out'}, .3);
      return e;
    }
    const pts = [[.02, .78], [.2, .42], [.38, .78], [.56, .42], [.56, .14], [.78, .14], [.98, .5]].map(([x, y]) => [x * w, y * h]);
    const d = 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
    const nod = pts.slice(1, -1).map(([x, y]) => `<circle class="nd" cx="${x}" cy="${y}" r="11" fill="${pal.b}" stroke="#fff" stroke-width="3"/>`).join('');
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible"><path d="${d}" fill="none" stroke="${pal.a}" stroke-width="10" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/>${nod}<rect class="nd" x="${pts[pts.length - 1][0] - 14}" y="${pts[pts.length - 1][1] - 14}" width="28" height="28" rx="4" fill="#e63b2e"/></svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.fromTo(e.querySelector('path'), {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 1.3, ease: 'power1.inOut'}, .3);
    c.tl.from(e.querySelectorAll('.nd'), {scale: 0, transformOrigin: '50% 50%', duration: .3, stagger: .18, ease: 'back.out(2)'}, .4);
    return e;
  },
  // cortes propios: el agua que sube y llena la pantalla (1), la hoja que se arranca del block de órdenes (4) y vapor blanco (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px;opacity:0;background:linear-gradient(180deg,rgba(47,183,232,.0),rgba(47,183,232,.55) 30%,rgba(11,111,184,.85))"></div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .34); M.fromTo(b, {clipPath: 'inset(100% 0% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .3, ease: 'power2.in'}, t - .34); M.to(b, {opacity: 0, duration: .25}, t - .02);
      M.fromTo(el, {y: 40, opacity: 0}, {y: 0, opacity: 1, duration: .35, ease: 'power2.out'}, t - .1);
      return {on: t - .1, off: t + .25, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) {
      M.to(pv, {y: -1200, rotation: -6, transformOrigin: '20% 0%', duration: .32, ease: 'power2.in'}, t - .3);
      M.fromTo(el, {y: 60, opacity: 0}, {y: 0, opacity: 1, duration: .35, ease: 'power3.out'}, t - .05);
      return {on: t - .05, off: t - .05, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:radial-gradient(circle at 50% 60%,#ffffff,#d7f3f1 40%,transparent 75%)"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .3, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 || DIR === 4 ? String(j + 1).padStart(2, '0') : String(j + 1),
  chip: {bg: '#1b2430', ink: '#f6f1e7', font: 'Oswald', tt: 'uppercase'},
};

// ======================= GUITARRA (21 dic 2026) =======================
// Guitarra Profesional desde Cero. Mundo hecho desde cero para quien aprende guitarra (cuerdas que vibran, guitarra acústica
// sunburst, tablatura, cancionero, fogata), con los colores de su página (azul noche, naranja sunburst, dorado y crema).
// Nada de DJ ni de otro nicho; el director 2 trae su propia pieza (MU.disco): una guitarra que se mece, no un disco que gira.
// 1 Escenario íntimo: duela de madera, luz cálida de foco y las 6 cuerdas que se tensan y vibran detrás del texto (en DJ, láseres).
// 2 Guitarra acústica: taller de madera clara con la guitarra completa que se mece y sus cuerdas vibrando.
// 3 Tablatura: hoja clara de tablatura con números que avanzan, diagramas de acordes y un metrónomo (en DJ eran los decks).
// 4 Cancionero: cada escena es otra página del cancionero, con franja DO · RE · MI · FA · SOL · LA · SI.
// 5 Noche de fogata: cielo con estrellas, fogata que sube chispas y silueta de guitarra.
const GT_N = '<path d="M34 78V18L74 8V66" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/><ellipse cx="22" cy="80" rx="15" ry="11" fill="currentColor" transform="rotate(-18 22 80)"/><ellipse cx="62" cy="69" rx="15" ry="11" fill="currentColor" transform="rotate(-18 62 69)"/>';
const GT_ICO = {
  // guitarra acústica completa vista de frente (.cu = las 6 cuerdas)
  acustica: (h, id = 'g') => svg(h * .42, h, `<defs><radialGradient id="${id}b" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#ffb84a"/><stop offset=".45" stop-color="#e0761b"/><stop offset=".8" stop-color="#7a2f0c"/><stop offset="1" stop-color="#34120a"/></radialGradient><linearGradient id="${id}n" x1="0" x2="1"><stop offset="0" stop-color="#2a1610"/><stop offset=".5" stop-color="#4a2a1c"/><stop offset="1" stop-color="#22110b"/></linearGradient></defs>
<path d="M200 470C272 452 334 482 334 552C334 602 306 626 306 666C306 708 376 732 376 828C376 924 302 978 200 978C98 978 24 924 24 828C24 732 94 708 94 666C94 626 66 602 66 552C66 482 128 452 200 470Z" fill="url(#${id}b)" stroke="#f3d9a4" stroke-width="7"/>
<path d="M268 640C318 650 330 720 306 770C286 800 262 760 262 716Z" fill="#2b0f0a" opacity=".85"/>
<circle cx="200" cy="640" r="66" fill="none" stroke="#f3d9a4" stroke-width="5"/><circle cx="200" cy="640" r="58" fill="none" stroke="#1a0c08" stroke-width="7" stroke-dasharray="7 5"/><circle cx="200" cy="640" r="50" fill="#140906"/>
<path d="M174 120H226L230 588H170Z" fill="url(#${id}n)"/>${Array.from({length: 14}, (_, k) => { const y = 590 - 460 * (1 - Math.pow(.94387, 14 - k)) / (1 - Math.pow(.94387, 14)); return `<path d="M172 ${y.toFixed(1)}H228" stroke="#d8c7a3" stroke-width="3"/>`; }).join('')}
${[3, 5, 7, 9].map((k) => `<circle cx="200" cy="${(130 + k * 46)}" r="5" fill="#f6ecd6"/>`).join('')}
<path d="M168 120L158 22Q200 2 242 22L232 120Z" fill="#3a1d12" stroke="#f3d9a4" stroke-width="3"/>${[36, 64, 92].map((y) => `<circle cx="146" cy="${y}" r="9" fill="#d9b45c"/><circle cx="254" cy="${y}" r="9" fill="#d9b45c"/>`).join('')}<rect x="172" y="116" width="56" height="7" fill="#f6ecd6"/>
<path d="M118 812H282L272 846H128Z" fill="#2a1209"/><rect x="146" y="818" width="108" height="6" fill="#f6ecd6"/>
${Array.from({length: 6}, (_, k) => `<path class="cu" d="M${180 + k * 8} 122L${164 + k * 14.4} 822" stroke="${k < 3 ? '#e2c58a' : '#f4f0e6'}" stroke-width="${(3 - k * .35).toFixed(1)}"/>`).join('')}`, '', '0 0 400 990'),
  nota: (s, col) => `<div style="color:${col}">${svg(s, s, GT_N, '', '0 0 84 96')}</div>`,
  pua: (s, col, l = '') => svg(s, s * 1.1, `<path d="M50 106C30 92 4 50 4 28C4 10 24 4 50 4S96 10 96 28C96 50 70 92 50 106Z" fill="${col}"/><path d="M14 24C20 12 36 10 50 10" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="5" stroke-linecap="round"/><text x="50" y="56" text-anchor="middle" font-family="Arial" font-weight="800" font-size="30" fill="rgba(255,255,255,.85)">${l}</text>`, '', '0 0 100 110'),
  // diagrama de acorde: nombre, 6 cuerdas, 4 trastes y los dedos [cuerda 0-5, traste 1-4, dedo]
  acorde: (s, nom, dedos, tinta, col, fondo) => svg(s, s * 1.3, `<rect x="0" y="0" width="200" height="260" rx="18" fill="${fondo}"/><text x="100" y="46" text-anchor="middle" font-family="Arial" font-weight="800" font-size="36" fill="${tinta}">${nom}</text><rect x="30" y="66" width="140" height="8" fill="${tinta}"/>${Array.from({length: 6}, (_, k) => `<path d="M${30 + k * 28} 70V240" stroke="${tinta}" stroke-width="3"/>`).join('')}${Array.from({length: 4}, (_, k) => `<path d="M30 ${112 + k * 42}H170" stroke="${tinta}" stroke-width="3"/>`).join('')}${dedos.map(([c, t, d]) => `<g class="de"><circle cx="${30 + c * 28}" cy="${49 + t * 42}" r="14" fill="${col}"/><text x="${30 + c * 28}" y="${56 + t * 42}" text-anchor="middle" font-family="Arial" font-weight="800" font-size="19" fill="#fff">${d}</text></g>`).join('')}`, '', '0 0 200 260'),
  // metrónomo de madera (.pe = péndulo)
  metronomo: (s) => svg(s * .72, s, `<path d="M52 6H92L136 190H8Z" fill="#7a3b16" stroke="#4a210b" stroke-width="4"/><path d="M58 22H86L112 140H32Z" fill="#fff3d9"/>${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M64 ${38 + k * 16}H80" stroke="#7a3b16" stroke-width="2.5"/>`).join('')}<g class="pe" style="transform-origin:72px 146px"><path d="M72 146V20" stroke="#1d2a44" stroke-width="4"/><path d="M62 52H82L78 70H66Z" fill="#e8791c"/></g><rect x="4" y="186" width="136" height="16" rx="5" fill="#4a210b"/>`, '', '0 0 144 204'),
};
const GT_AC = [['Do', [[1, 3, 3], [2, 2, 2], [4, 1, 1]]], ['Sol', [[0, 3, 2], [1, 2, 1], [5, 3, 3]]], ['Lam', [[2, 2, 2], [3, 2, 3], [4, 1, 1]]], ['Mim', [[1, 2, 2], [2, 2, 3]]], ['Re', [[3, 2, 1], [4, 3, 3], [5, 2, 2]]]];
const gtURI = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const gtFranja = `<svg xmlns="http://www.w3.org/2000/svg" width="1190" height="100"><g font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="42" fill="#fff4dc">${['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'].map((n, k) => `<text x="${30 + k * 170}" y="65">${n}</text><circle cx="${148 + k * 170}" cy="50" r="7" fill="#ffc44d"/>`).join('')}</g></svg>`;
// cuerdas horizontales que se tensan y vibran; devuelve fn(t)
const gtCuerdas = (L, H, o) => { const e = H.capa(L, `<svg width="1920" height="1080" style="overflow:visible">${Array.from({length: 6}, (_, k) => `<path d="" fill="none" stroke="${o.col[k % o.col.length]}" stroke-width="${(o.g - k * o.g * .1).toFixed(1)}" stroke-linecap="round" opacity="${o.op}"/>`).join('')}</svg>`, 'inset:0'), ps = [...e.querySelectorAll('path')];
  return (t) => ps.forEach((p, k) => { const y = o.y + k * o.sep, f = (t * .55 + k * .16) % 1, a = o.amp * Math.pow(1 - f, 2.2) * Math.sin(t * (26 + k * 3)); p.setAttribute('d', `M-20 ${y}Q480 ${(y + a * 2).toFixed(1)} 960 ${y}T1940 ${y}`); }); };
const GUITARRA = {
  nombres: ['Escenario íntimo', 'Guitarra acústica', 'Tablatura', 'Cancionero', 'Noche de fogata'],
  cta4: 74,  // título del cierre en el director 4: Rubik 900 es ancha y en 3 renglones tapaba la lista
  sinRecortes: true, // los recortes de esta página son una alumna contenta («tú vas a poder»), no personas con un problema
  pal: [
    P('#160b07', '#fff6e6', '#e7cfae', '#ff9d2e', '#e2571e', '#ffd166', '#1b0c04', 'rgba(255,246,230,.07)', 'rgba(255,157,46,.5)', 'rgba(0,0,0,.6)', 'Bricolage', 800, 'Outfit', 'Outfit', 'none', '-.02em', '16px'),
    P('#f3e2c3', '#2a150c', '#5d4030', '#c4530d', '#8f2d12', '#e09a2b', '#fff6e6', '#fffaf0', 'rgba(143,69,20,.4)', 'rgba(90,45,15,.28)', 'Fraunces', 800, 'DMSans', 'DMSans', 'none', '-.015em', '999px'),
    P('#f5f8fc', '#13233f', '#4b5d7c', '#e8691c', '#c8371f', '#1e5fbf', '#ffffff', '#ffffff', 'rgba(30,95,191,.3)', 'rgba(20,45,90,.16)', 'Sora', 800, 'Manrope', 'Sora', 'none', '-.03em', '12px'),
    P('#fff4dc', '#13233f', '#33435f', '#d9540f', '#13233f', '#ffc44d', '#ffffff', '#13233f', '#13233f', 'rgba(19,35,63,.28)', 'Rubik', 900, 'Outfit', 'Rubik', 'none', '-.02em', '10px'),
    P('#0b1428', '#fff3df', '#d5cbbd', '#ffb347', '#ff7a2f', '#ffd98a', '#1a0d04', 'rgba(255,243,223,.07)', 'rgba(255,179,71,.45)', 'rgba(2,6,16,.65)', 'Playfair', 700, 'Outfit', 'Outfit', 'none', '-.01em', '18px'),
  ],
  musica: ['carry-on', 'wind-leaves', 'super-strong', 'summer-fun', 'our-ups-and-downs'],
  txt: {deck: (i) => 'COMPÁS ' + (i + 1), bpm: '4/4 · 90 BPM', error: (j) => 'NOTA FALSA ' + (j + 1), registro: 'LO QUE NO SUENA', biblioteca: 'MIS NIVELES', nuevas: 'MI REPERTORIO', desbloq: 'LISTAS', cert: 'CERTIFICADO', modulo: 'NIVEL'},
  // director 4: cada escena es otra página del cancionero
  cartel: [['#fff4dc', '#13233f', '#d9540f'], ['#13233f', '#fff4dc', '#ffc44d'], ['#ffc44d', '#13233f', '#b23a0c'], ['#d9540f', '#fff8ea', '#ffe08a'], ['#cfe3f7', '#13233f', '#c8460b']],
  barras: ['#13233f', '#d9540f', '#ffc44d'],
  css: `
body.mu-guitarra .trama{background-image:repeating-linear-gradient(transparent 0 26px,rgba(19,35,63,.13) 26px 28px);background-size:100% 100%;-webkit-mask-image:repeating-linear-gradient(#000 0 168px,transparent 168px 270px);mask-image:repeating-linear-gradient(#000 0 168px,transparent 168px 270px);opacity:1}
body.mu-guitarra .franja{height:100px;background:#13233f ${gtURI(gtFranja)} 0 0/1190px 100px repeat-x;opacity:1}
body.mu-guitarra .ui{background:#ffffff;border:2px solid #d4e0ef;border-radius:14px;box-shadow:0 30px 60px rgba(20,45,90,.14)}
body.mu-guitarra .ui .bar{background:#eaf1fa;border-bottom:2px solid #d4e0ef;color:#4b5d7c;font-family:Sora;font-weight:700;letter-spacing:.04em}
body.mu-guitarra .ui .bar b{color:#e8691c}
body.mu-guitarra.d3 .fila{background:#ffffff !important;border:2px solid #d4e0ef !important;font-family:Manrope !important}
body.mu-guitarra .fuga{background:radial-gradient(closest-side,rgba(255,122,47,.3),transparent 70%)}
body.mu-guitarra .velo{background:linear-gradient(90deg,rgba(11,20,40,.82) 0%,rgba(11,20,40,.6) 48%,rgba(11,20,40,.12) 100%)}
body.mu-guitarra .velo.c{background:radial-gradient(1200px 700px at 50% 50%,rgba(11,20,40,.5),rgba(11,20,40,.3))}
body.mu-guitarra .foto[style*="blur"]{opacity:.16}
body.mu-guitarra .ui{opacity:1 !important;visibility:inherit !important}
body.mu-guitarra.d1 .fila,body.mu-guitarra.d3 .fila,body.mu-guitarra.d4 .fila{padding-top:10px !important;padding-bottom:10px !important}
body.mu-guitarra.d1 .fila .n,body.mu-guitarra.d3 .fila .n,body.mu-guitarra.d4 .fila .n{height:48px;min-width:48px;font-size:24px;border-radius:10px}
body.mu-guitarra.d4 .fila .n{background:#ffc44d;color:#13233f}
body.mu-guitarra .abs.ctr[style*="top:430px;width:190px"]>div:first-child{color:inherit !important;opacity:.8}
body.mu-guitarra.d5 .T .w,body.mu-guitarra.d2 .T .w{padding-bottom:.26em;margin-bottom:-.26em}
body.mu-guitarra.d5 .T .k .wi,body.mu-guitarra.d2 .T .k .wi{padding-bottom:.22em;margin-bottom:-.22em}
body.mu-guitarra .franjas{display:none}
body.mu-guitarra.d2 .fila .n{border-radius:50%}
body.mu-guitarra.d5 .T .w,body.mu-guitarra.d5 .P .w{padding-right:.16em;margin-right:-.08em}
body.mu-guitarra.d5 .T .k .wi,body.mu-guitarra.d5 .P .wi{padding-right:.14em;margin-right:-.14em}
body.mu-guitarra .cita b{font-family:Kalam;font-size:40px;letter-spacing:0}
body.mu-guitarra .btn{text-transform:none;font-weight:800}
body.mu-guitarra.d4 .btn{font-family:Rubik;font-weight:900;font-size:50px;letter-spacing:0}`,
  fondo(DIR, bg, AMB, H) {
    const {capa, linea, pal: p} = H;
    if (DIR === 1) { // duela de madera, foco cálido, cuerdas de lado a lado y notas que suben
      bg.style.background = `radial-gradient(900px 760px at 50% 8%,${rgba('#ff9d2e', .34)},transparent 68%),radial-gradient(900px 500px at 12% 100%,${rgba(p.b, .22)},transparent 70%),linear-gradient(#1c0d07,#0d0604)`;
      capa(bg, '', `left:-200px;right:-200px;bottom:-60px;height:330px;transform:perspective(900px) rotateX(58deg);transform-origin:50% 100%;background:repeating-linear-gradient(90deg,#6b3414 0 150px,#3c1a09 150px 154px,#7b3d18 154px 300px,#3c1a09 300px 304px,#5e2c10 304px 470px,#3c1a09 470px 474px);opacity:.75`);
      const foco = capa(bg, '', `left:460px;top:-140px;width:1000px;height:1200px;background:linear-gradient(${rgba('#ffd28a', .26)},transparent 82%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);filter:blur(14px);transform-origin:50% 0`);
      const cu = gtCuerdas(bg, H, {y: 1002, sep: 13, g: 4.5, amp: 7, op: .55, col: ['#d9a75a', '#ffd9a0', '#f0c480']});
      const ns = Array.from({length: 8}, (_, j) => ({e: capa(bg, GT_ICO.nota(46 + (j % 3) * 16, j % 2 ? '#ffd166' : '#ff9d2e'), `left:${90 + j * 245}px;top:0;opacity:0`), j}));
      AMB.push((t) => { cu(t); foco.style.transform = `rotate(${Math.sin(t * .35) * 5}deg)`;
        ns.forEach((n) => { const f = (t * .12 + n.j * .137) % 1; n.e.style.transform = `translate(${Math.sin(t * 1.1 + n.j) * 26}px,${980 - f * 1060}px) rotate(${Math.sin(t + n.j) * 12}deg)`; n.e.style.opacity = String(Math.sin(f * Math.PI) * .2); }); });
    } else if (DIR === 2) { // taller claro: veta de madera, púas que flotan y cuerdas en vertical
      bg.style.background = `radial-gradient(1200px 900px at 78% 30%,#fff3d8,transparent 65%),linear-gradient(120deg,#f6e7ca,#e6c795)`;
      capa(bg, `<svg width="1920" height="1080">${Array.from({length: 15}, (_, k) => `<path d="M-20 ${k * 78 + 20}C500 ${k * 78 - 26} 900 ${k * 78 + 66} 1300 ${k * 78 + 16}S1700 ${k * 78 - 14} 1940 ${k * 78 + 34}" fill="none" stroke="rgba(150,88,34,.16)" stroke-width="${2 + (k % 3) * 2}"/>`).join('')}</svg>`, 'inset:0');
      const pu = [['#c4530d', 'E', 14, 968], ['#1e5fbf', 'A', 1806, 16], ['#8f2d12', 'D', 1800, 960], ['#e09a2b', 'G', 8, 10]].map(([c, l, x, y], j) => ({e: capa(bg, GT_ICO.pua(84, c, l), `left:${x}px;top:${y}px;opacity:.6;filter:drop-shadow(0 14px 18px rgba(90,45,15,.3))`), j}));
      AMB.push((t) => pu.forEach((q) => { q.e.style.transform = `translate(${Math.sin(t * .6 + q.j * 2) * 16}px,${Math.cos(t * .5 + q.j) * 16}px) rotate(${Math.sin(t * .4 + q.j) * 16}deg)`; }));
    } else if (DIR === 3) { // hoja de tablatura: 2 pentagramas de 6 líneas con números que avanzan, acordes y metrónomo
      bg.style.background = `radial-gradient(1200px 700px at 85% 0%,${rgba(p.c, .1)},transparent 70%),${p.bg}`;
      const tab = (top, sem, op) => { const nums = Array.from({length: 40}, (_, k) => `<text x="${k * 96 + 30}" y="${(Math.floor(Math.abs(Math.sin(k * 2.7 + sem)) * 6) * 30 + 9)}" font-family="Arial" font-weight="800" font-size="27" fill="${k % 4 ? '#1e5fbf' : '#e8691c'}">${[0, 2, 3, 2, 0, 1, 3, 5][(k + sem) % 8]}</text>`).join('');
        const l = capa(bg, `<svg width="1920" height="170" style="overflow:visible">${Array.from({length: 6}, (_, k) => `<path d="M0 ${k * 30}H1920" stroke="#9fb4cf" stroke-width="2"/>`).join('')}<g class="nu">${nums}</g></svg>`, `left:0;top:${top}px;opacity:${op}`); return l.querySelector('.nu'); };
      const a = tab(16, 1, .4), b = tab(905, 4, .5);
      const me = capa(bg, GT_ICO.metronomo(136), 'right:8px;top:470px;opacity:.7'), pe = me.querySelector('.pe');
      AMB.push((t) => { a.style.transform = `translateX(${-((t * 70) % 768)}px)`; b.style.transform = `translateX(${-((t * 90) % 768)}px)`; pe.style.transform = `rotate(${Math.sin(t * Math.PI * 1.5) * 22}deg)`; });
    } else if (DIR === 4) { // cancionero (detrás de las páginas de cada escena)
      bg.style.background = p.bg; bg.appendChild(H.$('<div class="trama"></div>'));
    } else { // noche de fogata: estrellas, fogata con chispas y la guitarra apoyada
      bg.style.background = `radial-gradient(900px 620px at 84% 104%,${rgba('#ff7a2f', .5)},transparent 70%),linear-gradient(#0a1226,#101b38 55%,#1d1a2c)`;
      const es = capa(bg, `<svg width="1920" height="700">${Array.from({length: 90}, (_, k) => `<circle class="s" cx="${(k * 397) % 1920}" cy="${(k * 211) % 640}" r="${1 + (k % 4) * .7}" fill="#fff3df"/>`).join('')}</svg>`, 'left:0;top:0'), ss = es.querySelectorAll('.s');
      const gu = capa(bg, GT_ICO.acustica(760, 'fo'), 'left:1500px;top:250px;opacity:.42;transform:rotate(14deg);filter:brightness(.8)');
      const fu = capa(bg, svg(300, 300, '<path class="l1" d="M150 270C80 270 60 210 90 160C104 136 108 110 104 80C140 100 150 130 152 150C168 130 172 100 164 60C214 96 250 160 232 212C222 250 190 270 150 270Z" fill="#ff7a2f"/><path class="l2" d="M150 270C112 270 104 232 122 204C134 186 140 170 138 150C166 172 196 206 190 236C186 258 172 270 150 270Z" fill="#ffd166"/><rect x="60" y="262" width="180" height="20" rx="10" fill="#4a2412" transform="rotate(6 150 272)"/><rect x="60" y="262" width="180" height="20" rx="10" fill="#6b3414" transform="rotate(-7 150 272)"/>', '', '0 0 300 300'), 'left:1330px;top:800px;opacity:.75');
      const [l1, l2] = [fu.querySelector('.l1'), fu.querySelector('.l2')]; [l1, l2].forEach((e) => { e.style.transformOrigin = '150px 270px'; });
      const ch = Array.from({length: 22}, (_, j) => ({e: capa(bg, '', `left:${1430 + (j * 37) % 110}px;top:0;width:${5 + j % 4}px;height:${5 + j % 4}px;border-radius:50%;background:${j % 2 ? '#ffd166' : '#ff9d2e'};box-shadow:0 0 12px #ff9d2e`), j}));
      AMB.push((t) => { ss.forEach((s, j) => { s.style.opacity = String(.25 + .5 * Math.abs(Math.sin(t * .8 + j))); }); gu.style.transform = `rotate(${14 + Math.sin(t * .5) * 1}deg)`;
        l1.style.transform = `scale(${1 + Math.sin(t * 9) * .04},${1 + Math.sin(t * 7) * .09})`; l2.style.transform = `scale(${1 + Math.sin(t * 11 + 1) * .06},${1 + Math.cos(t * 8) * .1})`;
        ch.forEach((c) => { const f = (t * .28 + c.j * .061) % 1; c.e.style.transform = `translate(${Math.sin(t * 1.6 + c.j * 2) * 60 * f - 260 * f}px,${900 - f * 860}px)`; c.e.style.opacity = String(Math.sin(f * Math.PI) * .85); }); });
    }
  },
  // director 1: las 6 cuerdas se tensan de lado a lado y quedan vibrando detrás del texto (en DJ eran láseres)
  rayos(c, H, inverso) {
    const e = H.$(`<svg class="abs" width="1920" height="1080" style="left:0;top:0;overflow:visible;opacity:.5">${Array.from({length: 6}, (_, k) => `<path d="M-20 ${20 + k * 14}H1940" fill="none" stroke="${k % 2 ? '#ffd9a0' : '#d9a75a'}" stroke-width="${(5 - k * .5).toFixed(1)}" pathLength="1" stroke-dasharray="1 1"/>`).join('')}</svg>`);
    c.cam.insertBefore(e, c.cam.firstChild);
    [...e.children].forEach((p, k) => { c.tl.fromTo(p, {strokeDashoffset: inverso ? -1 : 1}, {strokeDashoffset: 0, duration: .55, ease: 'power3.inOut'}, .05 + k * .07);
      const y = 20 + k * 14, o = {a: 20 - k * 2, f: 0}; c.tl.to(o, {a: 0, f: 40, duration: 2.6, ease: 'power2.out', onUpdate: () => p.setAttribute('d', `M-20 ${y}Q960 ${(y + o.a * Math.sin(o.f)).toFixed(1)} 1940 ${y}`)}, .6 + k * .07); });
  },
  // director 2: la guitarra acústica completa, inclinada, que se mece; sus cuerdas vibran (en lugar de un disco que gira)
  disco(c, o, H) {
    const h = o.s * 1.24, d = H.$(`<div class="abs" style="left:${o.x + o.s / 2 - h * .21}px;top:${o.y + o.s / 2 - h / 2}px;width:${h * .42}px;height:${h}px;filter:drop-shadow(0 40px 50px rgba(90,45,15,.4))">${GT_ICO.acustica(h, 'd' + Math.round(c.i * 7 + o.x + 999))}</div>`);
    if (!o.lab) d.style.opacity = '.3'; // detrás de portadas o listas: tenue para no competir
    c.cam.appendChild(d);
    const r = o.x > 700 ? 16 : -16;
    c.tl.fromTo(d, {x: o.desde || 600, rotation: r * 2.2, autoAlpha: 0}, {x: 0, rotation: r, autoAlpha: o.lab ? 1 : .3, duration: 1.2, ease: 'expo.out'}, o.at || 0);
    c.tl.to(d, {rotation: r + 4, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: Math.ceil(c.D / 2.4) + 1}, 1.3);
    d.querySelectorAll('.cu').forEach((q, k) => c.tl.fromTo(q, {x: 0}, {x: k % 2 ? 2.4 : -2.4, duration: .06, yoyo: true, repeat: Math.ceil(c.D / .06), ease: 'none'}, .9 + k * .05));
    return d;
  },
  // director 3: dentro de la ventana, un compás de tablatura que se escribe (o los acordes de la canción)
  onda(c, o, H) {
    const w = o.w, h = o.h;
    if (o.b) { // progresión de acordes: cuadros que se encienden al compás
      const n = Math.max(4, Math.floor(w / 210)), nm = ['Sol', 'Re', 'Mim', 'Do', 'Lam', 'Re7'];
      const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px;display:flex;gap:16px">${Array.from({length: n}, (_, k) => `<div class="ac" style="flex:1;border-radius:14px;border:3px solid #c9d8ea;background:#f4f8fd;color:#13233f;font-family:Sora;font-weight:800;font-size:${Math.min(46, h * .42)}px;display:flex;align-items:center;justify-content:center">${nm[k % 6]}</div>`).join('')}</div>`);
      (o.en || c.cam).appendChild(e);
      e.querySelectorAll('.ac').forEach((q, k) => { c.tl.from(q, {autoAlpha: 0, y: 24, duration: .35}, .2 + k * .06); c.tl.to(q, {backgroundColor: '#e8691c', color: '#ffffff', borderColor: '#e8691c', duration: .15}, .8 + k * .45); c.tl.to(q, {backgroundColor: '#ffe3cc', color: '#13233f', borderColor: '#f0b184', duration: .3}, 1.25 + k * .45); });
      return e;
    }
    const s = h / 5.4, N = Math.floor(w / 84), dig = [0, 2, 2, 1, 0, 3, 2, 0, 1, 3], lin = [5, 3, 2, 1, 2, 4, 3, 1, 0, 2];
    const e = H.$(`<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="overflow:visible">${Array.from({length: 6}, (_, k) => `<path class="li" d="M0 ${(k * s + 6).toFixed(1)}H${w}" stroke="#9fb4cf" stroke-width="2.5"/>`).join('')}${Array.from({length: N}, (_, k) => { const x = 40 + k * 84, y = lin[k % 10] * s + 6; return `<g class="nm"><circle cx="${x}" cy="${y.toFixed(1)}" r="${(s * .72).toFixed(1)}" fill="#fff"/><text x="${x}" y="${(y + s * .38).toFixed(1)}" text-anchor="middle" font-family="Arial" font-weight="800" font-size="${(s * 1.15).toFixed(1)}" fill="${k % 4 ? '#1e5fbf' : '#e8691c'}">${dig[k % 10]}</text></g>`; }).join('')}</svg></div>`);
    (o.en || c.cam).appendChild(e);
    c.tl.from(e.querySelectorAll('.li'), {scaleX: 0, transformOrigin: '0 50%', duration: .6, stagger: .05, ease: 'power2.out'}, .15);
    c.tl.from(e.querySelectorAll('.nm'), {scale: 0, transformOrigin: '50% 50%', duration: .25, stagger: .07, ease: 'back.out(2)'}, .5);
    return e;
  },
  // cortes propios: rasgueo de luz por las cuerdas (1), se abre desde la boca de la guitarra (2), se pasa la página (4) y resplandor de fogata (5)
  corte(DIR, k) {
    const {M, el, pv, t, FX, $, i} = k;
    if (DIR === 1) {
      const b = $(`<div class="abs" style="inset:0;opacity:0">${Array.from({length: 6}, (_, j) => `<i style="position:absolute;left:0;top:${90 + j * 170}px;width:1920px;height:${26 - j * 3}px;background:linear-gradient(90deg,transparent,#ffb347,#fff3d6,#ffb347,transparent)"></i>`).join('')}</div>`); FX.appendChild(b);
      M.set(b, {opacity: 1}, t - .34); [...b.children].forEach((q, j) => M.fromTo(q, {x: j % 2 ? 1920 : -1920}, {x: j % 2 ? -1920 : 1920, duration: .5, ease: 'power1.inOut'}, t - .34 + j * .02)); M.set(b, {opacity: 0}, t + .3);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .28}, t - .12);
      return {on: t - .12, off: t + .16, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 2) {
      M.fromTo(el, {clipPath: 'circle(0% at 50% 50%)'}, {clipPath: 'circle(80% at 50% 50%)', duration: .6, ease: 'power2.inOut'}, t - .3); M.set(el, {clipPath: 'none'}, t + .32);
      const a = $('<div class="abs" style="left:960px;top:540px;width:0;height:0"><i style="position:absolute;left:-100px;top:-100px;width:200px;height:200px;border-radius:50%;border:14px solid #8f2d12;outline:5px dashed #e09a2b;outline-offset:8px"></i></div>'); FX.appendChild(a);
      M.set(a, {opacity: 0}, 0); M.set(a, {opacity: 1}, t - .3); M.fromTo(a, {scale: 0}, {scale: 11.5, duration: .6, ease: 'power2.inOut'}, t - .3); M.set(a, {opacity: 0}, t + .32);
      return {on: t - .3, off: t + .32, sfx: i % 2 ? '' : 'whoosh'};
    }
    if (DIR === 4) { // la página se pasa hacia la izquierda
      M.set(pv, {zIndex: 5}, t - .4); M.fromTo(pv, {rotationY: 0, transformOrigin: '0% 50%', transformPerspective: 2200}, {rotationY: -96, duration: .55, ease: 'power2.in'}, t - .4); M.set(pv, {zIndex: 0}, t + .16);
      M.fromTo(el, {filter: 'brightness(.7)'}, {filter: 'brightness(1)', duration: .5}, t - .4);
      return {on: t - .4, off: t + .16, sfx: 'whoosh'};
    }
    if (DIR === 5) {
      const f = $('<div class="abs" style="inset:0;opacity:0;background:radial-gradient(circle at 78% 90%,#fff0c9,#ff7a2f 38%,transparent 75%)"></div>'); FX.appendChild(f);
      M.fromTo(el, {opacity: 0}, {opacity: 1, duration: .8, ease: 'sine.inOut'}, t - .4);
      M.fromTo(f, {opacity: 0}, {opacity: .26, duration: .4, yoyo: true, repeat: 1}, t - .4);
      return {on: t - .4, off: t + .4, sfx: i % 3 ? '' : 'whoosh'};
    }
    return null;
  },
  num: (DIR, j) => DIR === 3 || DIR === 4 ? String(j + 1).padStart(2, '0') : String(j + 1),
  chip: {bg: '#13233f', ink: '#fff4dc', font: 'Outfit', tt: 'none'},
};

window.MKT_MUNDOS = {dibujo: DIBUJO, mecanica: MECANICA, canto: CANTO, ajedrez: AJEDREZ, legal: LEGAL, bebes: BEBES, matematicas: MATEMATICAS, ruso: RUSO, fisica: FISICA, airbnb: AIRBNB, canva: CANVA, plomeria: PLOMERIA, guitarra: GUITARRA};
// el nicho del curso por su nombre (igual que temas.kit_de en Python)
window.MKT_NICHO_DE = (txt) => { const t = String(txt || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  return /\bdj\b|disc ?jockey/.test(t) ? 'dj' : /mecanic|automotr|motocicl|\bmotos?\b/.test(t) ? 'mecanica' : /dibuj|ilustrac|boceto|acuarel/.test(t) ? 'dibujo' : /\bcanto\b|aprende a cantar|\bcantar\b|tecnica vocal|afinando voces/.test(t) ? 'canto' : /ajedrez|\bchess\b/.test(t) ? 'ajedrez' : /abogad|\bderecho\b|juridic|\bleyes\b|litigac|notari/.test(t) ? 'legal' : /recetas?( para| de)? beb|papillas?|alimentacion (infantil|complementaria)|comida para beb/.test(t) ? 'bebes' : /matematic|algebra|geometri|aritmetic|trigonometr|calculo diferencial/.test(t) ? 'matematicas' : /\bruso\b|\brusa\b|idioma ruso|cirilic/.test(t) ? 'ruso' : /\bfisica\b|mega ?pack de fisica/.test(t) ? 'fisica' : /air ?b ?(&|n)? ?b|airbnb|rentas? vacacional|anfitrion/.test(t) ? 'airbnb' : /\bcanva\b/.test(t) ? 'canva' : /plomer|fontaner/.test(t) ? 'plomeria' : /guitarr/.test(t) ? 'guitarra' : ''; };
window.MKT_RGBA = rgba;
})();
