# python3 -I bbox.py REFDIR FPS OURDIR t1 t2 ... -> bright-text bbox (x0,x1,y0,y1 as fractions of W,H) for ref and ours
import sys
from PIL import Image
import numpy as np
refd, fps, ourd = sys.argv[1], float(sys.argv[2]), sys.argv[3]
def bb(im, thr=185):
    a = np.asarray(im.convert('L').resize((360, 640))).astype(float)
    m = a > thr
    ys, xs = np.nonzero(m)
    if len(xs) < 20: return None
    # trim 1% outliers
    x0, x1 = np.percentile(xs, [0.5, 99.5]); y0, y1 = np.percentile(ys, [0.5, 99.5])
    return (x0 / 360, x1 / 360, y0 / 640, y1 / 640)
for t in sys.argv[4:]:
    t = float(t); n = int(round(t * fps)) + 1
    r = bb(Image.open(f"{refd}/{n:04d}.png")); o = bb(Image.open(f"{ourd}/t{t:.3f}.jpg"))
    f = lambda b: 'none' if b is None else f"x {b[0]:.3f}-{b[1]:.3f} (w {b[1]-b[0]:.3f})  y {b[2]:.3f}-{b[3]:.3f} (h {b[3]-b[2]:.3f})"
    print(f"{t:6.2f}  ref {f(r)}\n        our {f(o)}")
