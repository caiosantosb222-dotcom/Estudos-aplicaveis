#!/usr/bin/env node
// Long-exposure motion-blur renderer for a seek-safe page (window.__seek / window.__duration / window.__ready).
// The page is sampled R times a second; every output frame is the average of the samples inside one exposure
// window centred on the frame time. The exposure may be longer than the frame interval (windows overlap),
// so a 1/48 s film shutter can be kept at 120, 60 and 30 fps from one pass of samples.
//
//   node render_exposure.mjs page.html --rate 480 --exposure 10 --out 120:a_120.mp4 --out 60:a_60.mp4 [--scale 1] [--format png] [--crf 14]
//
//   --rate R       samples per second (each output fps must divide it)
//   --exposure N   samples averaged per output frame (exposure = N / R seconds; 10 at 480 = 1/48 s, a 180-degree shutter at 24 fps)
//   --out F:file   an output at F fps (repeatable)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launchChrome, die } from '/root/.claude/skills/motionmaxxing/scripts/_cdp.mjs';

const argv = process.argv.slice(2);
const opt = { out: [] }; const pos = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith('--')) { const k = a.slice(2), v = argv[++i]; if (k === 'out') opt.out.push(v); else opt[k] = v; } else pos.push(a);
}
if (!pos[0] || !opt.out.length) die('usage: render_exposure.mjs page.html --rate 480 --exposure 10 --out 120:file.mp4 [--out 60:file.mp4]');
const R = Number(opt.rate || 480), N = Number(opt.exposure || 10), scale = Number(opt.scale || 1), crf = String(opt.crf || 14);
const format = opt.format || 'png', preset = opt.preset || 'slow';
const outs = opt.out.map(s => { const [f, file] = s.split(':'); return { f: Number(f), file: path.resolve(file) }; });
for (const o of outs) if (!(R % o.f === 0)) die(`rate ${R} is not a multiple of ${o.f}`);
const url = pathToFileURL(path.resolve(pos[0])).href;

(async () => {
  const browser = await launchChrome({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ width: 1080, height: 1920, scale });
  const errs = [];
  page.on('Runtime.exceptionThrown', p => errs.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').split('\n')[0]));
  await page.goto(url, { timeout: 45000 });
  await page.eval(`(async () => { await document.fonts.ready; if (window.__ready && window.__ready.then) await window.__ready; return true; })()`, { timeout: 60000 });
  await page.setViewport(1080, 1920, scale);
  const DUR0 = await page.eval('window.__duration');
  await page.eval(`window.__sampleRate = ${R}; true`);
  const T0 = Number(opt.from || 0), DUR = Math.min(Number(opt.to || DUR0), DUR0) - T0;
  const raf2 = `new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`;
  // samples j = 0..J-1 at t_j = j/R - N/(2R) + 1/(2R): the N samples of output frame k (fps f, m = R/f) are j = k*m .. k*m+N-1, centred on k/f
  const J = Math.max(...outs.map(o => (Math.round(DUR * o.f) - 1) * (R / o.f) + N));
  const tj = j => T0 + j / R - N / (2 * R) + 1 / (2 * R);
  // one ffmpeg: average N consecutive samples (16-bit), then one select per output
  const parts = [`[0:v]format=gbrp16le,tmix=frames=${N},split=${outs.length}${outs.map((_, i) => `[s${i}]`).join('')}`];
  const maps = [];
  outs.forEach((o, i) => {
    const m = R / o.f, n = Math.round(DUR * o.f);
    parts.push(`[s${i}]select='gte(n\\,${N - 1})*not(mod(n-${N - 1}\\,${m}))',setpts=N/(${o.f}*TB),trim=end_frame=${n},scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p[o${i}]`);
    maps.push('-map', `[o${i}]`, '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-r', String(o.f), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', '-y', o.file);
  });
  const args = ['-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(R), '-c:v', format === 'png' ? 'png' : 'mjpeg', '-i', '-', '-filter_complex', parts.join(';'), ...maps];
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'pipe'] });
  let ffErr = ''; ff.stderr.on('data', d => { ffErr += d; });
  const ffExit = new Promise(r => ff.on('close', r));
  ff.stdin.on('error', () => {});
  console.error(`samples: ${J} at ${R}/s, exposure ${N} samples = ${(N / R * 1000).toFixed(1)} ms -> ${outs.map(o => o.f + ' fps').join(', ')}`);
  const start = Date.now();
  for (let j = 0; j < J; j++) {
    const t = Math.min(Math.max(tj(j), 0), DUR0);
    await page.eval(`(async () => { await window.__seek(${t}); await ${raf2}; return 1; })()`, { timeout: 30000 });
    const buf = await page.shot({ format, quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((j + 1) % 240 === 0) console.error(`  ${j + 1}/${J} samples  ${((j + 1) / ((Date.now() - start) / 1000)).toFixed(1)}/s`);
  }
  ff.stdin.end();
  const code = await ffExit;
  if (code !== 0) throw new Error('ffmpeg failed: ' + ffErr.slice(-1200));
  if (errs.length) console.error('page errors:', [...new Set(errs)].slice(0, 5).join(' | '));
  outs.forEach(o => console.log(o.file));
  await browser.close();
})().catch(e => { console.error('error: ' + e.message); process.exit(1); });
