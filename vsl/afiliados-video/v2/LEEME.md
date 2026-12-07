# Video del centro de afiliados · 5 versiones (22 nov 2026)
Pedido de Christian (19:48): el primero era aburrido. Más energía, más animación y gráficos, no siempre el teléfono, 1 minuto, voz a 1.15, el sonido real de venta de Hotmart y las notificaciones "Venta efectuada" durante el video. 5 formatos distintos.

| # | Archivo | Formato | Música |
|---|---|---|---|
| 1 | v1.html | Tráiler de cine: negro y dorado, franjas de cine, grano, letras gigantes (Anton + Instrument Serif) | b-o-r-n desde 0:36 |
| 2 | v2.html | Motion graphics: colores planos, barridos circulares, órbita de portadas, dona del 70 %, embudo animado (Unbounded) | uplifting-bass desde 0:28 |
| 3 | v3.html | Historia a las 6:00: pantalla bloqueada que se llena de ventas, luego widgets sobre un amanecer (abre con "historia") | house-fest desde 0:31 |
| 4 | v4.html | Panel en vivo: globo con puntos de venta por ciudad, contadores, medidor del 70 %, cinta de ventas abajo | deep-techno desde 0:08 |
| 5 | v5.html | Collage de redes: papel, stickers, trazos a mano, cortes duros, sacudidas (Barlow + Permanent Marker) | rock-the-game desde 0:00 |

Cómo se rehace:
1. `python3 voz.py` → `v_<escena>.wav` + `voz.json` (Kokoro em_alex a 1.15; modelo en `vsl/kok/`).
2. `node render2.js v1 previa 3,10,20` (capturas en `prev/`) · `node render2.js v1 video` → `out/v1_mudo.mp4` + `out/v1.json` (señales de sonido). Rango parcial: `node render2.js v5 video 52 60.14 v5_cola.mp4`.
3. `python3 mezcla.py v1` → voz + música (baja sola cuando habla) + sonidos (venta, golpe, whoosh…) → `out/v1.mp4`.
4. `python3 qa.py v1` → cuadros sueltos (solo deben salir contadores, sacudidas o cortes a propósito).

Motor: `base.js` (línea de tiempo por frase, `data-a/data-z/data-fx/data-split/data-count/data-cue`, notificaciones `{venta:i:cuando:clase}`, portadas `{cov:i}`). `sfx/venta.wav` = sonido real cortado de la grabación de Christian.
Montos mostrados = ejemplo (14.78 por venta de $24, 3.15 extra, 9.40 Súper Pack); en pantalla dice "Montos de ejemplo".
