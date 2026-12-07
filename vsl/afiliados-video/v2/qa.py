# python3 qa.py v1 → cuadros sueltos que "saltan" (un cuadro distinto de sus dos vecinos)
import sys, json, subprocess, numpy as np
V = sys.argv[1]; W, H = 192, 108
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'out/{V}_mudo.mp4', '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
f = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2))
# un cuadro "suelto": muy distinto del anterior Y del siguiente, pero el anterior y el siguiente se parecen entre sí
malos = []
for i in range(1, len(f) - 1):
    a, b, c = f[i - 1], f[i], f[i + 1]
    ab, bc, ac = np.abs(a - b).mean(), np.abs(b - c).mean(), np.abs(a - c).mean()
    if ab > 6 and bc > 6 and ac < 0.35 * min(ab, bc): malos.append((round(i / 30, 2), round(ab, 1)))
print(V, 'cuadros', len(f), 'sueltos', len(malos), malos[:20])
