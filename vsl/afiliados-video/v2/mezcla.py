# python3 mezcla.py v1  → out/v1_audio.wav y out/v1.mp4 (video final)
# Voz (Kokoro) + música con compresión lateral (baja cuando habla la voz) + sonidos en cada señal (out/v1.json)
import sys, json, re, subprocess, numpy as np, os
V = sys.argv[1]; D = os.path.dirname(os.path.abspath(__file__)); SR = 48000
info = json.load(open(f'{D}/out/{V}.json'))
m = re.search(r"window\.MUSICA=\{f:'([^']+)',off:([\d.]+),at:([\d.]+),vol:([\d.]+)\}", open(f'{D}/{V}.html').read())
MF, MOFF, MAT, MVOL = m.group(1), float(m.group(2)), float(m.group(3)), float(m.group(4))
if len(sys.argv) > 2: MVOL = float(sys.argv[2])
DUCK = float(sys.argv[3]) if len(sys.argv) > 3 else 0.62
TOT = info['TOTAL']; N = int(TOT * SR)

def leer(f, t=None, ss=0, ch=2):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', f] + (['-t', str(t)] if t else []) + ['-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    a = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32)
    return a.reshape(-1, ch) if ch > 1 else a

def poner(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i:i + len(x)] += x * g

# voz
voz = np.zeros(N, np.float32)
for v in info['VOICE']:
    poner(voz, leer(f'{D}/v_{v["k"]}.wav', ch=1), v['a'])
pk = np.abs(voz).max(); voz *= 0.5 / pk

# envolvente de la voz para bajar la música
w = int(0.03 * SR); e = np.sqrt(np.convolve(voz ** 2, np.ones(w) / w, 'same'))
e = np.clip(e / (e.max() * 0.5), 0, 1)
sm = np.zeros_like(e); a_at, a_rel = 1 - np.exp(-1 / (0.03 * SR)), 1 - np.exp(-1 / (0.35 * SR)); s = 0.0
step = 48
for i in range(0, N, step):
    x = e[i]; s += (a_at if x > s else a_rel) * step * (x - s); sm[i:i + step] = s

# música
mus = np.zeros((N, 2), np.float32)
mx = leer(f'{D}/../../motion/musica/{MF}.mp3', t=TOT - MAT + 0.5, ss=MOFF)
mx = mx / (np.abs(mx).max() + 1e-9)
fi = int(0.12 * SR); mx[:fi] *= np.linspace(0, 1, fi)[:, None]
poner(mus, mx, MAT)
fo = int(2.2 * SR); mus[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
g = MVOL * (1 - DUCK * np.clip(sm, 0, 1)); mus *= g[:, None]

# efectos
SFX = {'venta': (f'{D}/sfx/venta.wav', 0.95), 'golpe': ('golpe', .55), 'whoosh': ('whoosh', .45), 'pop': ('pop', .45), 'tick': ('tick', .4),
       'click': ('click', .5), 'riser': ('riser', .45), 'monedas': ('monedas', .45), 'ding': ('ding', .45)}
cache = {}
fx = np.zeros((N, 2), np.float32)
for c in info['CUES']:
    f, base = SFX[c['s']]
    if f not in cache:
        p = f if f.startswith('/') else f'{D}/../../motion/sfx/elegidos/{f}.wav'
        x = leer(p); cache[f] = x / (np.abs(x).max() + 1e-9)
    poner(fx, cache[f], c['t'], base * c['v'])

mix = mus + fx + voz[:, None]
mix /= max(1.0, np.abs(mix).max() / 0.98)
crudo = f'{D}/out/{V}_crudo.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', crudo], input=mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', crudo, '-af', 'loudnorm=I=-14:TP=-1.2:LRA=9', '-ar', str(SR), f'{D}/out/{V}_audio.wav'])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/out/{V}_mudo.mp4', '-i', f'{D}/out/{V}_audio.wav', '-map', '0:v', '-map', '1:a',
                '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'{D}/out/{V}.mp4'])
print(V, 'listo', os.path.getsize(f'{D}/out/{V}.mp4') // 1024, 'KB')
