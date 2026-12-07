# Video «Cómo funciona · Centro de afiliados» (22 nov 2026)
Pedido de Christian: 1 minuto, cinematográfico, grabación de la plataforma real, lenguaje simple (nada de «order bump», «upsell» ni «downsell»), voz a velocidad 1.1.
En vivo: `public/afiliados/video/como-funciona.mp4` (+ `.jpg`), arriba de la página de afiliados («Cómo funciona · Video de 1 minuto»).

Cómo se rehace:
1. `python3 voz.py` → Kokoro em_alex (modelo en `vsl/kok/`, no va en git) a 1.1×; `voz.json` con el segundo de cada frase.
2. Capturas de la página real en `cap/` (celular 390 px, tomadas del Chrome de Christian). Nombres de afiliados del ranking difuminados; en «anuncios» se taparon las imágenes con Homero Simpson y Marshmello.
3. `ffmpeg -ss 30 -t 7 -i cap/plataforma.mp4 -vf fps=30,scale=960:-1 plat/f%03d.jpg` (clip de la plataforma de alumnos).
4. `node render.js previa 5,20` (capturas sueltas) · `node render.js video 0 75 mudo.mp4` (30 fps, ~7 min).
5. Mezcla (voz + música infinity con compresión lateral + efectos) → `audio.wav`; luego `ffmpeg … -crf 23 -movflags +faststart` a `public/afiliados/video/`.
Revisión: ningún cuadro salta respecto a sus vecinos (la cámara se mueve con una curva continua).

Guion (9 escenas): intro · catálogo ($10 o $24, 70%) · calculadora (curso, 3 extras antes de pagar, Súper Pack después) · seguimiento (correo + plataforma de alumno) · afiliarse a los 5 · material (páginas, anuncios probados, textos, imágenes y videos) · Telegram (persona del equipo + asistente) · ranking (premios muy pronto) · cierre (cursos reales, soporte, todo listo; instálalo; empieza hoy).
