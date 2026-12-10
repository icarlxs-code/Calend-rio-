"""Generate the WebGL rig silhouette from a registered trace of the approved Sininho.
Run from anywhere: python assets/mascot/vivo/gera-premium.py (Pillow, numpy, scipy).
Coordinates are original approved art pixels (1343 × 1171); the target uses the
existing rig ground [384,902], with torso independent of eyes, hands and feet.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt


def cubic(a, b, c, d):
    return [
        tuple(np.round((1-t)**3*np.array(a) + 3*(1-t)**2*t*np.array(b)
                       + 3*(1-t)*t*t*np.array(c) + t**3*np.array(d), 3))
        for t in np.linspace(0, 1, 36)
    ]


def shape(start, segments):
    points = []
    prev = start
    for controls in segments:
        points += cubic(prev, *controls)
        prev = controls[-1]
    return [((384+(x-540)*1.2+96)*4, ((y-271)*1.08+96)*4) for x, y in points]


def make_field():
    field_size = 1024
    im = Image.new('L', (field_size*4, field_size*4))
    pen = ImageDraw.Draw(im)
    outline = shape((420, 399), [
        ((420, 321), (458, 272), (540, 271)),
        ((618, 272), (660, 322), (660, 399)),
        ((765, 448), (782, 521), (797, 605)),
        ((812, 690), (822, 748), (846, 794)),
        ((867, 839), (877, 887), (843, 922)),
        ((803, 963), (655, 976), (540, 976)),
        ((426, 976), (278, 963), (237, 922)),
        ((203, 887), (214, 839), (234, 794)),
        ((258, 748), (268, 690), (283, 605)),
        ((298, 521), (315, 448), (420, 399)),
    ])
    hole = shape((486, 382), [
        ((488, 352), (507, 325), (540, 325)),
        ((572, 325), (591, 352), (594, 382)),
        ((560, 371), (519, 371), (486, 382)),
    ])
    pen.polygon(outline, fill=255)
    pen.polygon(hole, fill=0)
    mask = np.array(im.resize((field_size, field_size), Image.Resampling.BOX)) > 127
    d = (distance_transform_edt(~mask) - distance_transform_edt(mask))[::2, ::2]
    v = np.rint(np.clip((d + 256.) / 512., 0, 1) * 65535).astype(np.uint16)
    rgb = np.stack((v >> 8, v & 255, np.zeros(v.shape), np.full(v.shape, 255)), axis=-1).astype(np.uint8)
    canais = rgb[:, :, :2].copy()
    canais[canais[:, :, 0] == 0, 1] = np.maximum(canais[canais[:, :, 0] == 0, 1], 1)
    Path(__file__).with_name('corpo-refinado-sdf.bin').write_bytes(canais.tobytes())
    Image.fromarray(rgb).save(Path(__file__).with_name('corpo-refinado-sdf.png'), optimize=True)


if __name__ == '__main__':
    make_field()
