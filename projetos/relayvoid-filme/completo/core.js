'use strict';
/* core: every value on screen is a pure function of time t (seconds). */
const DUR = 35.2;
const $ = s => document.querySelector(s);
const MARKD = 'M331.5 429.5 A68 68 0 0 1 399.5 361.5 H854 A68 68 0 0 1 922 429.5 V784.5 A50 50 0 0 1 872 834.5 H456.61 Q447.5 834.5 441.06 840.94 L363.94 918.06 A19 19 0 0 1 331.5 904.63 Z';
const markSVG = fill => `<svg viewBox="306 336 642 614"><path d="${MARKD}" style="fill:${fill}"/></svg>`;

const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sm = u => u * u * (3 - 2 * u);
const xOut = k => u => (1 - Math.exp(-k * u)) / (1 - Math.exp(-k));
const pIn = p => u => Math.pow(u, p);
const pOut = p => u => 1 - Math.pow(1 - u, p);
const n2 = v => Math.round(v * 100) / 100;
const n3 = v => Math.round(v * 1000) / 1000;
const mixc = (a, b, u) => a.map((x, i) => Math.round(x + (b[i] - x) * u));
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${n2(clamp(a, 0, .99))})`;
// monotone C1 curve through keys [[t, v], ...] (Fritsch-Butland): no overshoot, no kinks
function mono(keys, o = {}) {
  const n = keys.length, T = keys.map(k => k[0]), V = keys.map(k => k[1]), d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((V[i + 1] - V[i]) / (T[i + 1] - T[i]));
  for (let i = 1; i < n - 1; i++) {
    const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i];
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (h0 + h1) / ((2 * h1 + h0) / d[i - 1] + (h1 + 2 * h0) / d[i]);
  }
  const end = (dd, mm) => (dd * mm <= 0 ? 0 : Math.sign(dd) * Math.min(Math.abs(mm), 3 * Math.abs(dd)));
  m[0] = o.s0 === undefined ? 0 : end(d[0], o.s0 === 'lin' ? d[0] : o.s0);
  m[n - 1] = o.s1 === undefined ? 0 : end(d[n - 2], o.s1 === 'lin' ? d[n - 2] : o.s1);
  return t => {
    if (t <= T[0]) return V[0];
    if (t >= T[n - 1]) return V[n - 1] + (o.x1 ? m[n - 1] * (t - T[n - 1]) : 0);
    let i = 0; while (t > T[i + 1]) i++;
    const h = T[i + 1] - T[i], u = (t - T[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * V[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * V[i + 1] + (u3 - u2) * h * m[i + 1];
  };
}
// a pulse: 0 before a, rises to 1 at b, holds to c, falls to 0 at d
const pulse = (t, a, b, c, d) => t <= a || t >= d ? 0 : t < b ? sm(seg(t, a, b)) : t <= c ? 1 : 1 - sm(seg(t, c, d));

/* world colours used by script */
const PAL = { gA: [205, 228, 255], gB: [60, 130, 255], acc: [110, 205, 255], aA: [175, 228, 255], aB: [40, 125, 255],
  loss: [255, 98, 104], lA: [255, 165, 160], lB: [255, 55, 80], ink: [11, 22, 80], white: [255, 255, 255] };
// glow of a lit word: k = 1 settled, k > 1 white-hot
const glow = (A, B, k) => k <= .01 ? 'none' : `0px 0px ${n2(14 * k)}px ${rgba(A, .85 * Math.min(k, 1.15))}, 0px 0px ${n2(46 * k)}px ${rgba(B, .55 * Math.min(k, 1.5))}, 0px 0px ${n2(120 * k)}px ${rgba(B, .26 * Math.min(k, 2))}`;
// soft white glow for white type on navy (the reference's halo)
const halo = k => k <= .01 ? 'none' : `0px 0px ${n2(12 * k)}px rgba(225,238,255,${n2(.7 * Math.min(k, 1.3))}), 0px 0px ${n2(40 * k)}px rgba(120,170,255,${n2(.45 * Math.min(k, 1.5))})`;

/* DOM writes, cached */
function set(el, k, v) { if (el.__s === undefined) el.__s = {}; if (el.__s[k] !== v) { el.__s[k] = v; el.style[k] = v; } }
// 'inherit', not 'visible': a shown child must still disappear with its scene (frames never depend on history)
function show(el, on) { set(el, 'visibility', on ? 'inherit' : 'hidden'); }
const blurF = b => b > .05 ? `blur(${n2(b)}px)` : 'none';
const fx = (...a) => { const s = a.filter(x => x && x !== 'none').join(' '); return s || 'none'; };
function wordFx(el, o, blur, sc, extra = '') { set(el, 'opacity', String(n2(o))); set(el, 'filter', blurF(blur)); set(el, 'transform', `${extra} scale(${n3(sc)})`); }
function op(el, o) { set(el, 'opacity', String(n2(clamp(o)))); }
function tf(el, s) { set(el, 'transform', s); }

/* blur that bridges the gap between two render samples (the long-exposure renderer sets window.__sampleRate) */
const SR = () => window.__sampleRate || 0;
const gapBlur = v => { const r = SR(); return r ? clamp(.55 * Math.abs(v) / r, 0, 18) : 0; };
const vel = (f, t) => (f(t + 1 / 960) - f(t - 1 / 960)) * 480;
// the arrival frames after a mosaic cut come up heavily defocused and sharpen over 4 reference frames (measured)
const RF = 1 / 23.976;
const arriveBlur = (t, c) => (t < c || t > c + 4 * RF) ? 0 : mono([[c, 20], [c + RF, 17], [c + 2 * RF, 11], [c + 3 * RF, 5], [c + 4 * RF, 0]])(t);

/* a word that lands: focus-in from blur and oversize, white-hot glow that cools to its colour.
   o: { b0 blur, tb blur time, s0 start scale, ts scale time, dx dy start offset, col final colour, hot cool time, g settled glow, gk glow kind } */
function landW(el, t, t0, o = {}) {
  const on = t >= t0; show(el, on);
  if (!on) return 0;
  const b0 = o.b0 ?? 14, tb = o.tb ?? .14, s0 = o.s0 ?? 1.1, ts = o.ts ?? .32, hot = o.hot ?? .45;
  const ub = seg(t, t0, t0 + tb), us = seg(t, t0, t0 + ts);
  const blur = b0 * (1 - xOut(3.2)(ub));
  const sc = lerp(s0, 1, xOut(4.6)(us));
  const k = xOut(4.6)(us), dx = (o.dx || 0) * (1 - k), dy = (o.dy || 0) * (1 - k);
  const a = clamp((t - t0) / (o.fade ?? .03));
  return { blur, sc, dx, dy, a, h: 1 - sm(seg(t, t0 + .04, t0 + hot)) };
}

/* particles: seeded, drawn per frame; sprites are soft discs */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const SPR = {};
function sprite(key, col, soft) {
  if (SPR[key]) return SPR[key];
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${col},1)`); gr.addColorStop(soft ? .25 : .55, `rgba(${col},${soft ? .55 : .9})`); gr.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); SPR[key] = c; return c;
}
class Dust {
  // n particles in a slab; z in [0,1] (0 near, 1 far). opt: { col, col2, size, drift:[vx,vy] px/s, focus, bokeh }
  constructor(canvas, n, seed, opt = {}) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.o = opt; const r = rng(seed); this.p = [];
    for (let i = 0; i < n; i++) {
      const z = r();
      const bd = opt.band || [-.15, 1.15];
      this.p.push({ x: r() * 1.3 - .15, y: bd[0] + r() * (bd[1] - bd[0]), z, s: .5 + r() * r() * 2.2, ph: r() * 6.283, tw: .6 + r() * 1.8,
        vx: (r() - .5) * 18, vy: -(6 + r() * 22), c2: r() < (opt.mix ?? .3) });
    }
  }
  draw(t, cam = {}) {
    const g = this.g, o = this.o, W = 1080, H = 1920, s = cam.s ?? 1, cx = cam.x ?? 0, cy = cam.y ?? 0, a0 = cam.a ?? 1;
    g.clearRect(0, 0, W, H);
    if (a0 <= .01) return;
    g.globalCompositeOperation = 'lighter';
    const sp1 = sprite('a' + o.col, o.col, false), sp2 = sprite('b' + (o.col2 || o.col), o.col2 || o.col, true);
    const fz = o.focus ?? .45, base = o.size ?? 5, dr = o.drift || [0, 0];
    for (const q of this.p) {
      const par = 1.6 - q.z * 1.1;                                     // near particles move more
      let x = (q.x * W + (q.vx + dr[0]) * t * par);
      let y = (q.y * H + (q.vy + dr[1]) * t * par);
      x = ((x % (W * 1.3)) + W * 1.3) % (W * 1.3) - W * .15;
      const b0 = (o.band ? o.band[0] : -.15) * H, bh = (o.band ? o.band[1] - o.band[0] : 1.3) * H;
      y = (((y - b0) % bh) + bh) % bh + b0;
      const ps = s * (1.25 - q.z * .55);                              // camera push: near layer scales more
      const X = 540 + (x - 540) * ps + cx * par, Y = 960 + (y - 960) * ps + cy * par;
      const de = Math.abs(q.z - fz);                                   // defocus
      const r = base * q.s * (1.4 - q.z * .8) * (1 + de * (o.bokeh ?? 5)) * Math.sqrt(s);
      const tw = .55 + .45 * Math.sin(q.ph + t * q.tw * 2.2);
      const al = a0 * tw * clamp(.95 - de * 1.4, .12, .95) * (q.c2 ? .7 : 1) / (1 + de * 2.2);
      if (al < .01 || X < -r * 2 || X > W + r * 2 || Y < -r * 2 || Y > H + r * 2) continue;
      g.globalAlpha = al;
      g.drawImage(de > .25 ? sp2 : sp1, X - r * 2, Y - r * 2, r * 4, r * 4);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
}

/* fit a font so an element is w px wide */
function fitFont(el, target, base) { el.style.fontSize = base + 'px'; const w = el.getBoundingClientRect().width; const f = base * target / w; el.style.fontSize = f + 'px'; return f; }
function box(el) { const r = el.getBoundingClientRect(); return { w: r.width, h: r.height }; }
