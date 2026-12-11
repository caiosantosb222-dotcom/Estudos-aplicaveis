# python3 -I pairs.py OUT_PREFIX REFDIR FPS OURDIR t1 t2 ... -> sheets of (reference | ours) pairs, 8 pairs per row
import sys, os
from PIL import Image, ImageDraw
pre, refd, fps, ourd = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
ts = [float(x) for x in sys.argv[5:]]
w = 150; cells = []
for t in ts:
    n = int(round(t * fps)) + 1
    r = Image.open(f"{refd}/{n:04d}.png").convert('RGB'); r = r.resize((w, int(r.height * w / r.width)))
    o = Image.open(f"{ourd}/t{t:.3f}.jpg").convert('RGB'); o = o.resize((w, int(o.height * w / o.width)))
    c = Image.new('RGB', (2 * w + 2, r.height), (255, 255, 0)); c.paste(r, (0, 0)); c.paste(o, (w + 2, 0))
    d = ImageDraw.Draw(c); d.rectangle([0, 0, 44, 13], fill=(0, 0, 0)); d.text((2, 2), f"{t:.2f}", fill=(255, 255, 0))
    cells.append(c)
per = 24; cols = 6
for k in range(0, len(cells), per):
    part = cells[k:k + per]; rows = (len(part) + cols - 1) // cols
    W, H = part[0].width, part[0].height
    S = Image.new('RGB', (cols * W + (cols + 1) * 6, rows * H + (rows + 1) * 6), (30, 30, 30))
    for i, c in enumerate(part):
        rr, cc = divmod(i, cols); S.paste(c, (6 + cc * (W + 6), 6 + rr * (H + 6)))
    S.save(f"{pre}_{k // per + 1}.jpg", quality=85); print(f"{pre}_{k // per + 1}.jpg")
