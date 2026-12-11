# Uso: python3 checar_emendas.py filme_120fps.mp4 8.8 13.2 ...  (diferença entre quadros em volta de cada junção de trechos renderizados separadamente; a 3ª diferença é a da junção e deve ficar no nível das vizinhas)
# frame-to-frame mean abs diff around each join of the 120 fps file (join frame vs its neighbours)
import subprocess, sys, numpy as np
f = sys.argv[1]; fps = 120; W, H = 270, 480
for j in [float(x) for x in sys.argv[2:]]:
    n0 = round(j * fps) - 3
    cmd = ['ffmpeg', '-v', 'error', '-ss', '%.4f' % ((n0 - .5) / fps), '-i', f, '-frames:v', '7', '-vf', 'scale=%d:%d' % (W, H), '-pix_fmt', 'gray', '-f', 'rawvideo', '-']
    raw = subprocess.run(cmd, capture_output=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
    d = [float(np.abs(fr[i + 1] - fr[i]).mean()) for i in range(len(fr) - 1)]
    print('join %.1f s: diffs %s (join step is the 3rd)' % (j, ' '.join('%.2f' % x for x in d)))
