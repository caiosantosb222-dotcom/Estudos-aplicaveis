'use strict';
/* =====================================================================
   G  12.97-18.27  the list as an interface. Reference: each item lands lit (accent glow, focus-in 3 f, a touch
   bigger) and cools to white; the block rises and shrinks .88 per item (softLand 10 f) and rolls a few degrees;
   then a glass panel slides in from the right behind it and the checks tick top to bottom 2 f apart.
   Item times follow the voice (each lands as its first word is heard).
   ===================================================================== */
const G_T = [12.94, 14.20, 15.33, 16.68, 17.45];
const G_S = [1.24, 1.12, 1.0, .92, .92];
const G_Y = [844, 794, 748, 710, 672];
const G_LH = 115, G_CARD = 17.58;
let dustG, dustH, dustI, dustK;
const chks = [];
function build2G() {
  const box = $('#chkG');
  for (let i = 0; i < 5; i++) {
    const e = document.createElement('div'); e.className = 'chk';
    e.innerHTML = '<svg viewBox="-30 -30 60 60"><path d="M-14 1 L-4 11 L15 -10" pathLength="100" style="fill:none;stroke:#0b1650;stroke-width:7px;stroke-linecap:round;stroke-linejoin:round"/></svg>';
    box.appendChild(e); chks.push({ e, p: e.querySelector('path') });
  }
  dustG = new Dust($('#ptG'), 90, 51, { col: '150,200,255', col2: '80,140,255', size: 3.2, focus: .5, bokeh: 5 });
}
function frameG(t) {
  const camBlur = arriveBlur(t, 12.97) * .55 + mono([[18.06, 0], [18.27, 14]], { s0: 0 })(t);
  set($('#camG'), 'filter', blurF(camBlur));
  tf($('#camG'), `scale(${n3(mono([[18.06, 1], [18.27, 1.07]], { s0: 0 })(t))})`);
  dustG.draw(t, { s: 1, y: -(t - 13) * 6, a: .75 });
  op($('#lightG'), .8 + .2 * Math.sin((t - 13) * 1.7));
  // block state: one softLand step per arriving item
  let S = G_S[0], Y = G_Y[0];
  for (let k = 1; k < 5; k++) { const u = xOut(4.6)(seg(t, G_T[k], G_T[k] + .36)); S += (G_S[k] - G_S[k - 1]) * u; Y += (G_Y[k] - G_Y[k - 1]) * u; }
  const R = mono([[12.97, .4], [13.9, -3.0], [14.9, -1.4], [15.6, -2.3], [16.6, -.7], [17.3, .4], [17.58, .5]])(t);
  // the panel: slides in from the right (8 frames, softLand), tilted, then settles
  const uc = xOut(4.4)(seg(t, G_CARD, G_CARD + .30)), ucs = sm(seg(t, G_CARD, G_CARD + .42));
  // panel state: text stays >= 0.04 H (85 px x .91 = 77 px)
  const LHt = lerp(G_LH, 118, ucs);
  const S2 = lerp(S, .91, ucs), X = lerp(150, 128, ucs), Y2 = lerp(Y, 616, ucs), R2 = lerp(R, 0, ucs);
  const drift = mono([[17.9, 1], [18.27, .965]], { s0: 0 })(t);
  tf($('#listG'), `translate(${n2(540 + (X - 540) * drift)}px,${n2(880 + (Y2 - 880) * drift)}px) rotate(${n2(R2)}deg) scale(${n3(S2 * drift)})`);
  for (let i = 0; i < 5; i++) {
    const el = $('#g' + i), t0 = G_T[i];
    const w = landW(el, t, t0, { b0: 14, tb: .12, s0: 1.08, ts: .3, dy: 26 });
    if (!w) continue;
    // lands lit in the accent (glowing), cools to white 4-9 frames later (measured on the reference)
    const lit = 1 - sm(seg(t, t0 + .16, t0 + .38));
    const col = mixc([255, 255, 255], PAL.acc, lit);
    set(el, 'top', `${n2(i * LHt)}px`);
    wordFx(el, w.a, w.blur, w.sc, `translateY(${n2(w.dy)}px)`);
    set(el, 'transformOrigin', '0 60%');
    set(el, 'color', rgb(col));
    set(el, 'textShadow', lit > .02 ? glow(PAL.aA, PAL.aB, lerp(.55, 1.1, lit) + w.h * .6) : halo(.55));
  }
  // panel
  const onC = t >= G_CARD; show($('#cardG'), onC);
  if (onC) {
    const ry = lerp(-34, 0, uc) + mono([[17.9, 0], [18.27, 1.5]])(t), x = lerp(820, 0, uc);
    tf($('#cardG'), `translate(${n2(540 + x * drift)}px,${n2(880)}px) rotateY(${n2(ry)}deg) rotateX(${n2(lerp(6, 2, uc))}deg) scale(${n3(drift)})`);
    set($('#cardG'), 'left', '0px'); set($('#cardG'), 'top', '0px');
    op($('#cardG'), seg(t, G_CARD, G_CARD + .06));
    set($('#cardG'), 'height', '720px'); set($('#cardG'), 'marginTop', '-364px');
  }
  // checks: top to bottom, 2 frames apart; each pops (4 f) and its tick draws (2 f)
  chks.forEach((c, i) => {
    const t0 = 17.80 + i * .075, on = t >= t0; show(c.e, on);
    if (!on) return;
    const sc = mono([[t0, .2], [t0 + .07, 1.14], [t0 + .14, 1]])(t);
    const cy = 616 + i * 118 * .91 + 39;
    tf(c.e, `translate(${n2(540 + (918 - 540) * drift - 32)}px,${n2(880 + (cy - 880) * drift - 32)}px) scale(${n3(sc * drift)})`);
    op(c.e, seg(t, t0, t0 + .03));
    c.p.style.strokeDasharray = '100'; c.p.style.strokeDashoffset = String(n2(100 * (1 - pOut(2)(seg(t, t0 + .03, t0 + .1)))));
  });
}

/* =====================================================================
   H  18.27-19.30  "Sozinho": syllables rise 2 frames apart, the capsule draws (3 f), slow push in
   ===================================================================== */
function layoutH() {
  const ws = [0, 1, 2].map(i => box($('#h' + i)).w), W = ws.reduce((a, b) => a + b, 0);
  let x = -W / 2; L.hx = []; for (let i = 0; i < 3; i++) { L.hx.push(x); x += ws[i]; }
  L.hh = box($('#h0')).h;
}
function frameH(t) {
  const camBlur = mono([[18.27, 12], [18.34, 4], [18.42, 0]])(t) + mono([[19.08, 0], [19.31, 12]], { s0: 0 })(t);
  set($('#camH'), 'filter', blurF(camBlur));
  dustH.draw(t, { s: 1, a: .7 });
  tf($('#grpH'), `translate(540px,${n2(930)}px) scale(${n3(mono([[18.27, .93], [19.30, 1.02]], { s0: 'lin', s1: 'lin' })(t))})`);
  [18.33, 18.41, 18.49].forEach((t0, i) => {
    const el = $('#h' + i), w = landW(el, t, t0, { b0: 14, tb: .12, s0: 1.0, ts: .24, dy: 70 });
    if (!w) return;
    set(el, 'left', `${n2(L.hx[i])}px`); set(el, 'top', `${n2(-L.hh / 2 - 6)}px`);
    wordFx(el, w.a, w.blur, 1, `translateY(${n2(w.dy)}px)`);
    set(el, 'textShadow', halo(.9 + .8 * w.h));
  });
  const ud = pOut(2.2)(seg(t, 18.56, 18.70));
  const r = $('#capR'); r.style.strokeDasharray = '1000'; r.style.strokeDashoffset = String(n2(1000 * (1 - ud)));
  op($('#capF'), sm(seg(t, 18.6, 18.8)));
  set($('#capH'), 'filter', `drop-shadow(0 0 ${n2(10 + 10 * ud)}px rgba(110,205,255,${n2(.4 + .4 * ud)})) drop-shadow(0 14px 30px rgba(40,120,255,${n2(.5 * ud)}))`);
  op($('#capH'), seg(t, 18.54, 18.58));
}

/* =====================================================================
   I  19.31-20.98  the clock: measured roll theta = -17.27 + 24.50 d - 5.096 d^2 (d = t - 19.467) on the text and the
   dial, measured camera breath; the hands keep turning (the reference's were too faint to read; ours move on purpose)
   ===================================================================== */
const ROLL = t => { const d = t - 19.467; return -17.27 + 24.50 * d - 5.096 * d * d; };
const BREATH = mono([[19.27, 1.16], [19.425, 1.057], [19.467, 1.089], [19.717, .923], [19.967, 1.0], [20.30, .97], [20.927, .897], [20.98, .893]]);
function build2I() {
  const g = $('#ticksI'); let h = '';
  for (let k = 0; k < 60; k++) {
    const big = k % 5 === 0, a = k * 6;
    h += `<rect x="${big ? -3 : -2}" y="${-560}" width="${big ? 6 : 4}" height="${big ? 44 : 22}" rx="2" transform="rotate(${a})" style="fill:rgba(225,238,255,${big ? .85 : .5})"/>`;
  }
  g.innerHTML = h;
  dustI = new Dust($('#ptI'), 200, 61, { col: '150,205,255', col2: '70,130,255', size: 3.8, focus: .45, bokeh: 6, mix: .4 });
}
function layoutI() {
  const b1 = box($('#i1')), b2 = box($('#i2'));
  $('#i1').style.left = (-b1.w / 2 + 25) + 'px'; $('#i1').style.top = (-b1.h / 2 - 88) + 'px';
  $('#i2').style.left = (-b2.w / 2 + 12) + 'px'; $('#i2').style.top = (b1.h / 2 - 175) + 'px';
}
function frameI(t) {
  const camBlur = arriveBlur(t, 19.31);
  set($('#camI'), 'filter', blurF(camBlur));
  const B = BREATH(t), th = ROLL(t);
  dustI.draw(t, { s: B, y: -(t - 19.3) * 10, a: .95 });
  tf($('#dialI'), `translate(540px,930px) scale(${n3(B)}) rotate(${n2(th * .6)}deg)`);
  tf($('#grpI'), `translate(540px,930px) scale(${n3(B)}) rotate(${n2(th)}deg)`);
  // hands: the minute hand sweeps (time passing fast), the hour hand follows at 1/12
  const m = 25 + (t - 19.27) * 420, hr = -70 + (t - 19.27) * 35;
  $('#mnI').setAttribute('transform', `rotate(${n2(m)})`);
  $('#hrI').setAttribute('transform', `rotate(${n2(hr)})`);
  set($('#rimI'), 'filter', `drop-shadow(0 0 ${n2(8 + 30 * (1 - seg(t, 19.3, 19.7)))}px rgba(110,190,255,.9))`);
  const i1 = $('#i1'), w = landW(i1, t, 19.28, { b0: 10, tb: .2, s0: 1.08, ts: .4, hot: .5 });
  if (w) {
    wordFx(i1, w.a, w.blur, w.sc);
    set(i1, 'color', rgb(mixc(PAL.acc, [255, 255, 255], w.h * .9)));
    set(i1, 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w.h * .8), PAL.aB, lerp(1.05, 2.0, w.h)));
  }
  const i2 = $('#i2'), w2 = landW(i2, t, 19.36, { b0: 10, tb: .2, s0: 1.06, ts: .4 });
  if (w2) { wordFx(i2, w2.a, w2.blur, w2.sc); set(i2, 'textShadow', halo(1)); }
}

/* =====================================================================
   J  20.98-22.52  hard cut to light. "Sem" then "trocar" (4-5 f apart in the reference, here on the voice);
   the check circle pops (scale .3 -> 1, snapSettle 6 f) and the tick draws (4 f); the words step down under it
   ===================================================================== */
function layoutJ() {
  const w1 = box($('#j1')).w, w2 = box($('#j2')).w, gap = 22, W = w1 + gap + w2;
  L.jx1 = -W / 2; L.jx2 = -W / 2 + w1 + gap; L.jh = box($('#j1')).h;
}
function frameJ(t) {
  const down = xOut(4.4)(seg(t, 21.64, 21.95)), grow = lerp(1, 1.2, down);
  // the light keeps moving while the voice says "sem trocar": it drifts in and settles by 21.9 (no dead frame)
  const k = 1 - sm(seg(t, 20.98, 21.9));
  tf($('#lgtJ'), `translate(${n2(-70 * k)}px,${n2(55 * k)}px) scale(${n3(1 + .16 * k)})`);
  tf($('#grpJ'), `translate(540px,${n2(940)}px) scale(${n3(mono([[20.98, 1], [22.52, 1.04]], { s0: 'lin', s1: 'lin' })(t))})`);
  [['#j1', 21.0, L.jx1], ['#j2', 21.36, L.jx2]].forEach(([s, t0, x]) => {
    const el = $(s), w = landW(el, t, t0, { b0: 10, tb: .1, s0: 1.06, ts: .24, dy: 18 });
    if (!w) return;
    set(el, 'left', '0px'); set(el, 'top', '0px');
    const ox = x * grow, oy = -L.jh / 2 + 150 * down;
    wordFx(el, w.a, w.blur, w.sc * grow, `translate(${n2(ox)}px,${n2(oy + w.dy)}px)`);
    set(el, 'transformOrigin', '0 0');
    // "Sem" arrives grey and darkens to the ink (as in the reference)
    set(el, 'color', rgb(mixc(PAL.ink, [150, 160, 200], 1 - sm(seg(t, t0 + .1, t0 + .4)))));
  });
  const on = t >= 21.62; show($('#ringJ'), on);
  if (on) {
    const sc = mono([[21.62, .3], [21.74, 1.07], [21.84, .985], [21.92, 1]])(t);
    tf($('#ringJ'), `translate(0px,${n2(-210 + 30 * down)}px) scale(${n3(sc)})`);
    op($('#ringJ'), seg(t, 21.62, 21.66));
    $('#ringJc').style.stroke = rgb(mixc([180, 196, 255], [47, 91, 255], sm(seg(t, 21.66, 21.8))));
    const tk = $('#tickJ'); tk.style.strokeDasharray = '1000'; tk.style.strokeDashoffset = String(n2(1000 * (1 - pOut(1.8)(seg(t, 21.74, 21.88)))));
  }
}

/* =====================================================================
   K  22.52-23.23  mosaic to dark; the ring returns big; "de número." settles (white-hot -> accent, 1.15 -> 1)
   ===================================================================== */
function layoutK() {
  const b1 = box($('#k1')), b2 = box($('#k2'));
  fitFont($('#k2'), 760, 230); const b2b = box($('#k2'));
  $('#k1').style.left = (-b1.w / 2) + 'px'; $('#k1').style.top = (-b2b.h / 2 - b1.h - 6) + 'px';
  $('#k2').style.left = (-b2b.w / 2) + 'px'; $('#k2').style.top = (-b2b.h / 2 + 10) + 'px';
}
function frameK(t) {
  set($('#camK'), 'filter', blurF(arriveBlur(t, 22.52)));
  dustK.draw(t, { s: 1, a: .8 });
  const R = mono([[22.52, .86], [22.6, .97], [22.8, 1.0], [23.23, 1.03]], { s1: 'lin' })(t);
  tf($('#grpK'), `translate(540px,${n2(930)}px) scale(${n3(R)})`);
  set($('#ringKc'), 'filter', `drop-shadow(0 0 ${n2(18 + 30 * (1 - seg(t, 22.52, 22.9)))}px rgba(90,170,255,.9))`);
  const k2 = $('#k2'), w = landW(k2, t, 22.50, { b0: 10, tb: .14, s0: 1.15, ts: .36, hot: .3 });
  if (w) {
    wordFx(k2, w.a, w.blur, w.sc);
    // colour steps 2 frames each: white-hot -> pale -> accent
    const st = t < 22.62 ? [255, 255, 255] : t < 22.70 ? [205, 235, 255] : PAL.acc;
    set(k2, 'color', rgb(st));
    set(k2, 'textShadow', glow(PAL.aA, PAL.aB, lerp(1.05, 2.2, w.h)));
  }
  const k1 = $('#k1'), w1 = landW(k1, t, 22.49, { b0: 8, tb: .1, s0: 1.06, ts: .26 });
  if (w1) { wordFx(k1, w1.a, w1.blur, w1.sc); set(k1, 'textShadow', halo(.8)); }
}

/* register */
window.SCENES2 = [
  ['#sG', 12.97, 18.27, t => frameG(t)],
  ['#sH', 18.27, 19.31, t => frameH(t)],
  ['#sI', 19.31, 20.98, t => frameI(t)],
  ['#sJ', 20.98, 22.52, t => frameJ(t)],
  ['#sK', 22.52, 23.23, t => frameK(t)],
];
window.LEAKS2 = [];
window.WHITES2 = [[18.02, 18.27, 18.36], [19.04, 19.30, 19.31]];
window.build2 = () => {
  build2G(); build2I();
  dustH = new Dust($('#ptH'), 80, 71, { col: '150,200,255', col2: '80,140,255', size: 3.2, focus: .5, bokeh: 5 });
  dustK = new Dust($('#ptK'), 90, 81, { col: '150,200,255', col2: '80,140,255', size: 3.4, focus: .5, bokeh: 5 });
  if (window.build3) window.build3();
};
window.layout2 = () => { layoutH(); layoutI(); layoutJ(); layoutK(); if (window.layout3) window.layout3(); };
