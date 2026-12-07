// Motor compartido de las 5 versiones. Cada versión define window.OPEN ('gancho' | 'historia') antes de cargar
// este archivo, escribe su HTML con atributos data-* y, si quiere, window.HOOK(t) para efectos propios.
// data-a / data-z: "k.i+off" (frase i de la escena k), "k.a" (inicio), "k.z" (fin de la voz), "@12.5" (segundo exacto)
// data-fx: "entrada|salida"  ·  data-dur: duración de entrada  ·  data-split: palabra por palabra (data-st = escalonado)
// data-loop: "float:amp:periodo" "pulse:amp:periodo" "spin:grados/s" "drift:x/s:y/s"  ·  data-count: "0>200" (data-fmt)
// data-cue: "venta" "venta:.6" "whoosh@-.2:.8" (sonido:volumen, @desfase)
(function () {
  let seed = 7; Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const VOZ = window.__VOZ, VK = Object.fromEntries(VOZ.map((s) => [s.k, s]));
  const OPEN = window.OPEN || 'gancho', GAP = window.GAP || 0.3;
  const ORDER = [OPEN, 'empresa', 'precio', 'embudo', 'seguimiento', 'afiliarme', 'material', 'soporte', 'ranking', 'cierre'];
  const S = {}; let t0 = window.T0 != null ? window.T0 : (OPEN === 'gancho' ? 1.7 : 0.7);
  const AL = window.ALIAS || {};
  ORDER.forEach((k, n) => { const v = VK[AL[k] || k]; S[k] = {a: t0, z: t0 + v.d, d: v.d, p: v.p.map((p) => t0 + p.a), n}; t0 += v.d + GAP; });
  ORDER.forEach((k, n) => { S[k].fin = n < ORDER.length - 1 ? S[ORDER[n + 1]].a - 0.12 : 1e9; S[k].ini = n ? S[k].a - 0.12 : 0; });
  const TOTAL = S.cierre.z + 2.2;
  const CUES = [];
  Object.assign(window, {S, ORDER, TOTAL, CUES, VOICE: ORDER.map((k) => ({k: AL[k] || k, a: S[k].a})), SCENES: S});

  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), P = (t, a, d) => cl((t - a) / d), lerp = (a, b, x) => a + (b - a) * x;
  const eo = (x) => 1 - Math.pow(1 - x, 3), eo5 = (x) => 1 - Math.pow(1 - x, 5), ei = (x) => x * x * x;
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bk = (x) => { const c = 2.1; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const elas = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 9 - 0.75) * 2.0944) + 1);
  const cue = (t, s, v = 1) => CUES.push({t: +(+t).toFixed(3), s, v});
  Object.assign(window, {cl, P, lerp, eo, eo5, ei, eio, bk, elas, cue});

  // momento a partir de un texto
  function tm(spec, def) {
    if (spec == null || spec === '') return def;
    let m = String(spec).trim(), off = 0; const o = m.match(/^(.*?)([+-]\d*\.?\d+)$/);
    if (o && !m.startsWith('@')) { m = o[1]; off = +o[2]; } else if (m.startsWith('@')) return +m.slice(1);
    const [k, i] = m.split('.'), s = S[k]; if (!s) throw new Error('escena ' + k);
    const b = i === 'a' ? s.a : i === 'z' ? s.z : i === 'fin' ? s.fin : i === 'ini' ? s.ini : s.p[+i];
    return b + off;
  }
  window.tm = tm;

  // efectos de entrada: devuelven {o,x,y,s,r,b,cx (recorte desde la izq. 0..1),cy}
  const FX = {
    fade: (p) => ({o: eo(p)}),
    up: (p) => ({o: eo(p), y: 70 * (1 - eo5(p))}),
    up2: (p) => ({o: cl(p * 2), y: 160 * (1 - eo5(p)), b: 8 * (1 - p)}),
    down: (p) => ({o: eo(p), y: -70 * (1 - eo5(p))}),
    left: (p) => ({o: eo(p), x: 140 * (1 - eo5(p))}),
    right: (p) => ({o: eo(p), x: -140 * (1 - eo5(p))}),
    far: (p) => ({o: cl(p * 3), x: 1400 * (1 - eo5(p))}),
    farl: (p) => ({o: cl(p * 3), x: -1400 * (1 - eo5(p))}),
    pop: (p) => ({o: cl(p * 3), s: 0.4 + 0.6 * bk(p)}),
    pop2: (p) => ({o: cl(p * 4), s: elas(p)}),
    zoom: (p) => ({o: eo(p), s: 1 + 0.5 * (1 - eo5(p)), b: 14 * (1 - eo(p))}),
    zoomin: (p) => ({o: eo(p), s: 0.7 + 0.3 * eo5(p), b: 10 * (1 - eo(p))}),
    blur: (p) => ({o: eo(p), b: 24 * (1 - eo(p)), s: 1.04 - 0.04 * eo(p)}),
    stamp: (p) => ({o: cl(p * 5), s: 1 + 1.4 * Math.pow(1 - eo5(p), 2), r: -6 * (1 - eo(p))}),
    drop: (p) => ({o: cl(p * 4), y: -500 * (1 - elas(p))}),
    spin: (p) => ({o: eo(p), r: -90 * (1 - eo5(p)), s: 0.5 + 0.5 * eo5(p)}),
    wipe: (p) => ({o: 1, cx: eio(p)}),
    wipeu: (p) => ({o: 1, cy: eio(p)}),
    slam: (p) => ({o: cl(p * 6), s: 1 + 3 * Math.pow(1 - eo5(p), 3), b: 10 * (1 - p)}),
    tilt: (p) => ({o: eo(p), y: 90 * (1 - eo5(p)), r: 8 * (1 - eo5(p))}),
    none: () => ({o: 1}),
  };
  const FXO = {
    fade: (p) => ({o: 1 - p}),
    up: (p) => ({o: 1 - eo(p), y: -60 * ei(p)}),
    down: (p) => ({o: 1 - eo(p), y: 80 * ei(p)}),
    zoom: (p) => ({o: 1 - eo(p), s: 1 + 0.35 * ei(p), b: 10 * p}),
    shrink: (p) => ({o: 1 - eo(p), s: 1 - 0.3 * ei(p)}),
    left: (p) => ({o: 1 - ei(p), x: -1200 * ei(p)}),
    right: (p) => ({o: 1 - ei(p), x: 1200 * ei(p)}),
    blur: (p) => ({o: 1 - eo(p), b: 16 * p}),
    cut: () => ({o: 1}),
    none: () => ({o: 1}),
  };
  window.FX = FX; window.FXO = FXO;

  const ITEMS = [], SECS = [], COUNTS = [];
  function preparar() {
    document.querySelectorAll('.sc[data-k]').forEach((sc) => {
      const k = sc.dataset.k; SECS.push({el: sc, a: tm(sc.dataset.a, S[k].ini), z: tm(sc.dataset.z, S[k].fin)});
    });
    document.querySelectorAll('[data-split]').forEach((e) => {
      const st = +(e.dataset.st || 0.07), a = tm(e.dataset.a, 0), fx = e.dataset.wfx || 'up';
      const parts = [];
      [...e.childNodes].forEach((n) => {
        if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach((w) => parts.push(/^\s+$/.test(w) ? ' ' : w ? `<span class="w" data-fx="${fx}">${w}</span>` : ''));
        else if (n.tagName === 'BR') parts.push('<br>');
        else parts.push(`<span class="w" data-fx="${fx}">${n.outerHTML}</span>`);
      });
      e.innerHTML = parts.join('');
      [...e.querySelectorAll('.w')].forEach((w, i) => { w.dataset.at = a + i * st; if (e.dataset.z) w.dataset.z = e.dataset.z; if (e.dataset.dur) w.dataset.dur = e.dataset.dur; });
      e.removeAttribute('data-a'); e.dataset.sp = 1;
    });
    document.querySelectorAll('[data-a],[data-at]').forEach((e) => {
      const sc = e.closest('.sc[data-k]'), sec = sc && SECS.find((s) => s.el === sc);
      const a = e.dataset.at != null ? +e.dataset.at : tm(e.dataset.a, sec ? sec.a : 0);
      const z = tm(e.dataset.z, sec ? sec.z : 1e9);
      const [fi, fo] = (e.dataset.fx || 'up|fade').split('|');
      const it = {e, a, z, fi: FX[fi] || FX.up, fo: FXO[fo || 'fade'] || FXO.fade, din: +(e.dataset.dur || 0.55), dout: +(e.dataset.dout || 0.28), loop: e.dataset.loop, ph: Math.random() * 6};
      ITEMS.push(it);
      (e.dataset.cue || '').split(/\s+/).filter(Boolean).forEach((c) => {
        const m = c.match(/^(\w+)(?:@([-+]?\d*\.?\d+))?(?::(\d*\.?\d+))?$/); if (m) cue(a + (+m[2] || 0), m[1], m[3] ? +m[3] : 1);
      });
    });
    document.querySelectorAll('[data-count]').forEach((e) => {
      const [x, y] = e.dataset.count.split('>').map(Number), sc = e.closest('.sc[data-k]'), sec = sc && SECS.find((s) => s.el === sc);
      COUNTS.push({e, x, y, a: tm(e.dataset.ca || e.dataset.a, sec ? sec.a : 0), d: +(e.dataset.cd || 1.2), f: e.dataset.fmt || '{}', dec: +(e.dataset.dec || 0)});
    });
  }
  function aplicar(e, v, loop, t, ph) {
    let {o = 1, x = 0, y = 0, s = 1, r = 0, b = 0, cx, cy} = v;
    if (loop) loop.split(' ').forEach((l) => {
      const [n, p1, p2] = l.split(':'), A = +p1, T = +p2 || 4;
      if (n === 'float') y += A * Math.sin((t / T) * 6.283 + ph);
      if (n === 'sway') r += A * Math.sin((t / T) * 6.283 + ph);
      if (n === 'pulse') s *= 1 + A * (0.5 + 0.5 * Math.sin((t / T) * 6.283));
      if (n === 'spin') r += A * t;
      if (n === 'drift') { x += A * t; y += (+p2 || 0) * t; }
      if (n === 'zoomslow') s *= 1 + A * t;
    });
    e.style.opacity = o;
    e.style.visibility = o <= 0.002 ? 'hidden' : 'visible';
    e.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`;
    e.style.filter = b > 0.1 ? `blur(${b.toFixed(2)}px)` : '';
    e.style.clipPath = cx != null ? `inset(0 ${((1 - cx) * 100).toFixed(2)}% 0 0)` : cy != null ? `inset(${((1 - cy) * 100).toFixed(2)}% 0 0 0)` : '';
  }
  window.aplicar = aplicar;
  window.render = function (t) {
    SECS.forEach((s) => { s.el.style.visibility = t >= s.a && t < s.z ? 'visible' : 'hidden'; });
    for (const it of ITEMS) {
      if (t < it.a || t >= it.z) { if (it.e.style.visibility !== 'hidden') { it.e.style.visibility = 'hidden'; it.e.style.opacity = 0; } continue; }
      const vi = it.fi(P(t, it.a, it.din)), pout = P(t, it.z - it.dout, it.dout);
      let v = vi;
      if (pout > 0) { const vo = it.fo(pout); v = {...vi, o: (vi.o ?? 1) * (vo.o ?? 1), x: (vi.x || 0) + (vo.x || 0), y: (vi.y || 0) + (vo.y || 0), s: (vi.s ?? 1) * (vo.s ?? 1), b: (vi.b || 0) + (vo.b || 0)}; }
      aplicar(it.e, v, it.loop, t, it.ph);
    }
    for (const c of COUNTS) { const v = lerp(c.x, c.y, eo(P(t, c.a, c.d))); c.e.textContent = c.f.replace('{}', v.toFixed(c.dec)); }
    if (window.HOOK) window.HOOK(t);
  };

  // notificaciones de venta
  const FLAMA = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12.6 2.2c.4 2.6-.6 4.3-2 5.9-1.5 1.7-3.3 3.4-3.3 6.4 0 3.2 2.3 5.5 5.2 5.5s5.2-2.3 5.2-5.4c0-2.2-1-3.7-2-4.9-.2 1.3-.9 2.2-1.9 2.6.6-3.6-.3-7.4-1.2-10.1z"/></svg>';
  const VENTAS = [
    ['Curso de DJ Profesional', '14.78'], ['Megapack de Matemáticas', '5.28'], ['Curso de Piano', '14.78'], ['Diseño Gráfico', '6.10'],
    ['Extra · Guía de Mezclas', '3.15'], ['Mecánica Automotriz', '14.78'], ['Súper Pack · Dibujo', '9.40'], ['Curso de Canto', '5.28'],
    ['Programación desde cero', '14.78'], ['Yoga Facial', '5.28'], ['Extra · Plantillas', '4.90'], ['Curso de Fotografía', '14.78'],
    ['Guitarra Profesional', '6.10'], ['Coreano desde cero', '5.28'], ['Súper Pack · Piano', '9.40'], ['Ajedrez', '14.78'],
  ];
  let vn = 0;
  window.venta = (i, cuando = 'ahora', cls = '', prod, monto) => {
    const [p, m] = i == null ? VENTAS[vn++ % VENTAS.length] : VENTAS[i % VENTAS.length];
    return `<div class="nt ${cls}"><div class="ni">${FLAMA}</div><div class="nb"><div class="nh"><b>Venta efectuada</b><em>${cuando}</em></div><div class="nm">Tu comisión: <strong>US$ ${monto || m}</strong></div><div class="np">${prod || p}</div></div></div>`;
  };
  window.FLAMA = FLAMA;
  // portadas reales (la 24 lleva el cursor del navegador: fuera)
  window.COV = Array.from({length: 32}, (_, i) => i).filter((i) => i !== 20).map((i) => `cap/cov/c${String(i).padStart(2, '0')}.jpg`);
  // rellena los marcadores {venta:i:cuando:cls} y {cov:i} del HTML antes de preparar
  window.addEventListener('DOMContentLoaded', () => {
    document.body.innerHTML = document.body.innerHTML
      .replace(/\{venta:(\d+|n)(?::([^:}]*))?(?::([^}]*))?\}/g, (_, i, c, k) => venta(i === 'n' ? null : +i, c || 'ahora', k || ''))
      .replace(/\{cov:(\d+)\}/g, (_, i) => COV[+i % COV.length]);
    if (window.ANTES) window.ANTES();
    preparar();
    window.render(0);
  });
  window.listo = () => Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))).then(() => document.fonts.ready);
})();
