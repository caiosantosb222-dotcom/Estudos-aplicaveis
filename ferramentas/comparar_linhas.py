# python3 -I rows.py OUT.jpg REFDIR FPS OURDIR W t1 t2 ... -> two rows per block: reference above, ours below
import sys
from PIL import Image, ImageDraw
out, refd, fps, ourd, w = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4], int(sys.argv[5])
ts = [float(x) for x in sys.argv[6:]]
def lab(im, s):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 64, 14], fill=(0, 0, 0)); d.text((2, 2), s, fill=(255, 255, 0)); return im
refs, ours = [], []
for t in ts:
    n = int(round(t * fps)) + 1
    r = Image.open(f"{refd}/{n:04d}.png").convert('RGB'); r = r.resize((w, int(r.height * w / r.width)), Image.LANCZOS)
    o = Image.open(f"{ourd}/t{t:.3f}.jpg").convert('RGB'); o = o.resize((w, int(o.height * w / o.width)), Image.LANCZOS)
    refs.append(lab(r, f"R {t:.2f}")); ours.append(lab(o, f"O {t:.2f}"))
per = 9; H = refs[0].height
blocks = (len(ts) + per - 1) // per
S = Image.new('RGB', (per * (w + 4) + 4, blocks * (2 * H + 14) + 4), (25, 25, 25))
for i in range(len(ts)):
    b, c = divmod(i, per); x = 4 + c * (w + 4); y = 4 + b * (2 * H + 14)
    S.paste(refs[i], (x, y)); S.paste(ours[i], (x, y + H + 2))
S.save(out, quality=86); print(out)
