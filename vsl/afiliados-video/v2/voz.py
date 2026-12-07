# Voz del video «Cómo funciona · Centro de afiliados» (22 nov 2026). Kokoro em_alex a velocidad 1.1 (pedido de Christian),
# fonemas corregidos («Máster», acento latino). Cada escena se genera completa (suena natural) y cada frase («|») se ubica
# en el silencio más cercano → voz.json trae el segundo exacto de cada frase para sincronizar animaciones y toques.
import json, soundfile as sf, numpy as np, sys
from kokoro_onnx import Kokoro
K = Kokoro("../../kok/kokoro-v1.0.onnx", "../../kok/voices-v1.0.bin")
G = [
 ("gancho", "¿Escuchas ese sonido? | Es una venta. | Y con Máster Educativo, | puedes escucharlo todos los días."),
 ("historia", "Son las seis de la mañana. | Tu celular suena. | Venta efectuada. | Otra. | Y otra más. | Así se siente vender con Máster Educativo."),
 ("empresa", "Tenemos más de doscientos cursos reales, | con páginas que venden, | y un equipo que trabaja todos los días para que tú vendas."),
 ("precio", "Tú eliges: | lo vendes a diez, | o a veinticuatro dólares. | Y el setenta por ciento es para ti."),
 ("embudo", "Pero aquí viene lo mejor. | Tú solo vendes el curso. | Nosotros le ofrecemos al cliente productos extra antes de pagar, | y un Súper Pack después. | Una sola venta | te puede pagar mucho más."),
 ("seguimiento", "¿Y si no compra todo? | Le seguimos escribiendo por correo, | y en su plataforma de alumno se lo volvemos a ofrecer. | Cada compra extra, | te paga a ti."),
 ("embudo2", "Pero aquí viene lo mejor. | Tú solo vendes el curso. | Antes de pagar, le ofrecemos hasta cinco productos extra. | Después, un Súper Pack. | Y si no lo compra, | le ofrecemos una versión más barata. | Una sola venta | te puede pagar mucho más."),
 ("seguimiento2", "¿Y si no compra todo? | No lo soltamos. | Le escribimos por correo, | y en su plataforma de alumno se lo volvemos a ofrecer. | Cada compra extra, | te paga a ti."),
 ("afiliarme", "Por eso, | afíliate a todos los productos de cada curso. | Es un solo toque."),
 ("material", "Te damos todo: | anuncios que ya probamos, | textos listos, | imágenes, | videos, | y páginas profesionales."),
 ("soporte", "Y nunca estás solo. | En Telegram te atiende nuestro equipo, | y un asistente que conoce la empresa."),
 ("ranking", "Los que más venden aparecen en el ranking, | y muy pronto, | tendrán premios."),
 ("cierre", "Somos de las pocas empresas que lo tienen todo. | Elige tu curso, | comparte tu link, | y empieza a escuchar ese sonido."),
]
FIX = [("θ", "s"), ("ʎ", "ʝ")]
VEL = 1.04 * 1.15 * 1.053  # 1.15 (Christian, 22 nov 19:48)
voz = "em_alex"; sr = 24000; out = []
def fon(tx):
    ph = K.tokenizer.phonemize(tx, "es")
    for a, b in FIX: ph = ph.replace(a, b)
    ph = ph.replace("mastˈeɾ", "mˈasteɾ")
    return ph
def sint(tx):
    s, _ = K.create(fon(tx), voice=voz, speed=VEL, lang="es", is_phonemes=True)
    a = np.abs(s); idx = np.where(a > 0.012)[0]; return s[max(0, idx[0] - 600):idx[-1] + 1800]
def huecos(s):
    h = int(sr * .01); n = len(s) // h
    e = np.array([np.sqrt(np.mean(s[k*h:(k+1)*h]**2)) for k in range(n)])
    sil = e < max(.004, e.max() * .03); G2 = []; k = 0
    while k < n:
        if sil[k]:
            j = k
            while j < n and sil[j]: j += 1
            if j - k >= 5: G2.append((k * .01, j * .01))
            k = j
        else: k += 1
    return G2
solo = sys.argv[1:] or None
for k, txt in G:
    if solo and k not in solo: continue
    trozos = [x.strip() for x in txt.replace('||', '|§').split('|')]
    larga = [t.startswith('§') for t in trozos]; trozos = [t.lstrip('§').strip() for t in trozos]
    full = sint(' '.join(trozos)); D = len(full) / sr
    dd = [len(sint(t)) / sr for t in trozos]; tot = sum(dd)
    G2 = huecos(full); ini = [(0, 0)]; ult = 0.0
    for j in range(len(trozos) - 1):
        esp = ult + dd[j] * D / tot
        cand = [g for g in G2 if abs((g[0] + g[1]) / 2 - esp) < .7 and g[0] > ult + .3]
        if cand: g = min(cand, key=lambda g: abs((g[0] + g[1]) / 2 - esp) - 2 * (g[1] - g[0])); ini.append(g); ult = g[1]
        else: print('SIN HUECO', k, trozos[j + 1]); ini.append((esp, esp)); ult = esp
    audio = []; pos = 0; desf = 0.0; starts = [0.0]
    for j in range(1, len(trozos)):
        g = ini[j]; mid = (g[0] + g[1]) / 2
        if larga[j]:
            m = int(mid * sr); audio.append(full[pos:m]); audio.append(np.zeros(int(.8 * sr), dtype=full.dtype)); pos = m; desf += .8
        starts.append(g[1] - .03 + desf)
    audio.append(full[pos:]); s = np.concatenate(audio)
    P = []
    for j, t in enumerate(trozos):
        fin = starts[j + 1] if j + 1 < len(starts) else len(s) / sr
        P.append({'t': t, 'a': round(starts[j], 3), 'd': round(fin - starts[j], 3)})
    sf.write(f"v_{k}.wav", s, sr)
    out.append({'k': k, 't': ' '.join(trozos), 'd': round(len(s) / sr, 3), 'p': P})
    print(k, round(len(s) / sr, 2))
if solo:
    old = [o for o in json.load(open("voz.json")) if o['k'] not in solo]; out = old + out
json.dump(out, open("voz.json", "w"), ensure_ascii=False, indent=1)
print('total', round(sum(o['d'] for o in out), 1))
