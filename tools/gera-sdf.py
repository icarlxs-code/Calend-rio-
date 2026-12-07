# Gera o CAMPO DE DISTÂNCIA da silhueta oficial do sino (só a forma, sem pixels de cor).
# O Lembra vivo (js/lembra/vivo.js) é desenhado por matemática em WebGL a partir dessa forma.
# Uso: python3 tools/gera-sdf.py  →  assets/mascot/vivo/corpo-sdf.png
import os, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
R = os.path.join(os.path.dirname(__file__), '..')
a = np.array(Image.open(os.path.join(R, 'assets/mascot/rig/corpo-liso.webp')).convert('RGBA'))[:, :, 3] > 127
PAD = 96                                      # margem (px do corpo) em volta
m = np.pad(a, PAD)
d = edt(~m) - edt(m)                          # + fora, - dentro (px do corpo)
d = d[::2, ::2]                               # meia resolução (a distância interpola lisa)
S = 512; out = np.zeros((S, S), np.float64) + 255.0
h, w = d.shape; out[:h, :w] = d
v = np.clip((out + 256.0) / 512.0, 0, 1) * 65535.0
v = np.round(v).astype(np.uint32)
img = np.zeros((S, S, 4), np.uint8); img[:, :, 0] = v >> 8; img[:, :, 1] = v & 255; img[:, :, 3] = 255
Image.fromarray(img, 'RGBA').save(os.path.join(R, 'assets/mascot/vivo/corpo-sdf.png'), optimize=True)
print('ok', (h, w), 'pad', PAD)
