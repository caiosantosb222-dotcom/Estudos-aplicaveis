# python3 -I sheet.py OUT.jpg COLS W img1 img2 ... (labels from the file name)
import sys, os
from PIL import Image, ImageDraw
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = []
for f in fs:
    im = Image.open(f).convert('RGB'); h = int(im.height * w / im.width); im = im.resize((w, h), Image.LANCZOS)
    d = ImageDraw.Draw(im); lab = os.path.basename(f).rsplit('.', 1)[0]; d.rectangle([0, 0, 8 + 7 * len(lab), 18], fill=(0, 0, 0)); d.text((4, 4), lab, fill=(255, 255, 0)); ims.append(im)
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w + (cols + 1) * 4, rows * ims[0].height + (rows + 1) * 4), (20, 20, 20))
for i, im in enumerate(ims):
    r, c = divmod(i, cols); S.paste(im, (4 + c * (w + 4), 4 + r * (im.height + 4)))
S.save(out, quality=86)
