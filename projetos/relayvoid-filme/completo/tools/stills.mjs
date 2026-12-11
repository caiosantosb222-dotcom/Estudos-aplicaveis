#!/usr/bin/env node
// stills of a seek-safe page: node stills.mjs page.html outDir t1 t2 ... [--sr R] (R simulates the long-exposure sample rate)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launchChrome } from '/root/.claude/skills/motionmaxxing/scripts/_cdp.mjs';
const a = process.argv.slice(2); let sr = 0; const pos = [];
for (let i = 0; i < a.length; i++) { if (a[i] === '--sr') sr = Number(a[++i]); else pos.push(a[i]); }
const [page0, out, ...ts] = pos; fs.mkdirSync(out, { recursive: true });
const browser = await launchChrome({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ width: 1080, height: 1920, scale: 1 });
const errs = [];
page.on('Runtime.exceptionThrown', p => errs.push((p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || '').split('\n')[0]));
page.on('Runtime.consoleAPICalled', p => { if (p.type === 'error') errs.push(p.args.map(x => x.value).join(' ')); });
await page.goto(pathToFileURL(path.resolve(page0)).href, { timeout: 45000 });
await page.eval(`(async () => { await document.fonts.ready; if (window.__ready) await window.__ready; return 1; })()`);
await page.setViewport(1080, 1920, 1);
if (sr) await page.eval(`window.__sampleRate = ${sr}; 1`);
for (const t of ts) {
  await page.eval(`(async () => { await window.__seek(${t}); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return 1; })()`);
  const buf = await page.shot({ format: 'jpeg', quality: 88 });
  fs.writeFileSync(path.join(out, `t${Number(t).toFixed(3)}.jpg`), buf);
}
if (errs.length) console.error('page errors:', [...new Set(errs)].slice(0, 8).join(' | '));
await browser.close();
console.log('ok', ts.length);
