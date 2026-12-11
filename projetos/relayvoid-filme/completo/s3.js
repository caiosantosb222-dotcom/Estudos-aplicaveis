'use strict';
let dustL, dustN, dustQ;
/* =====================================================================
   L/M  23.23-26.78  The price lands once, already right (no count-up). The glass card forms behind it and tilts
   back; then the measured flip: the old face tips away top-first (0 -> 90 deg, pIn 1.6, pivot at its bottom,
   24.88-25.10) while the new face drops in from -0.16 H (88 -> 0 deg, powerOut 1.7, 25.025-25.234).
   ===================================================================== */
const FL0 = 24.88, FL1 = 25.10, FM0 = 25.025, FM1 = 25.234;
function layoutLM() {
  const l1 = $('#l1'); fitFont(l1, 720, 300); const b1 = box(l1);
  l1.style.left = (-b1.w / 2) + 'px'; l1.style.top = (-b1.h / 2 - 60) + 'px'; L.l1 = b1;
  const w2 = box($('#l2')).w;
  $('#l2').style.left = (-b1.w / 2 + 14) + 'px'; $('#l3').style.left = (-b1.w / 2 + 14 + w2 + 22) + 'px';
  $('#l2').style.top = $('#l3').style.top = (b1.h / 2 - 66) + 'px';
  const m1 = box($('#m1')).w, m2 = box($('#m2')).w, gap = 24, W = m1 + gap + m2;
  $('#m1').style.left = (-W / 2) + 'px'; $('#m2').style.left = (-W / 2 + m1 + gap) + 'px';
  $('#m1').style.top = $('#m2').style.top = '-190px';
  const m3 = $('#m3'); fitFont(m3, 700, 250); const b3 = box(m3);
  m3.style.left = (-b3.w / 2) + 'px'; m3.style.top = '-70px';
}
function frameL(t) {
  set($('#camL'), 'filter', blurF(arriveBlur(t, 23.23)));
  dustL.draw(t, { s: 1, y: -(t - 23.3) * 8, a: .85 });
  // old face: price + card
  const onL = t < FL1 + .02; show($('#faceL'), onL);
  if (onL) {
    const tilt = mono([[24.3, 0], [24.88, 11]], { s0: 0, s1: 'lin' })(t), flip = 90 * pIn(1.6)(seg(t, FL0, FL1));
    const rz = mono([[23.3, -1.5], [24.88, -3.2]])(t), sc = mono([[23.23, 1.04], [23.55, 1.0], [24.88, .97]], { s1: 'lin' })(t);
    tf($('#faceL'), `translate(540px,${n2(970 + 300 + 70 * pIn(2)(seg(t, FL0, FL1)))}px) rotateX(${n2(tilt + flip)}deg) rotateZ(${n2(rz)}deg) scale(${n3(sc)}) translate(0px,-300px)`);
    const l1 = $('#l1'), w = landW(l1, t, 23.20, { b0: 12, tb: .1, s0: 1.12, ts: .3, hot: .28 });
    if (w) {
      wordFx(l1, w.a, w.blur, w.sc);
      set(l1, 'color', rgb(mixc(PAL.acc, [255, 255, 255], w.h)));
      set(l1, 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w.h * .8), PAL.aB, lerp(1.05, 2.3, w.h)));
    }
    [['#l2', 24.36], ['#l3', 24.56]].forEach(([s, t0]) => {
      const el = $(s), v = landW(el, t, t0, { b0: 10, tb: .1, s0: 1.05, ts: .24, dy: 16 });
      if (v) { wordFx(el, v.a, v.blur, v.sc, `translateY(${n2(v.dy)}px)`); set(el, 'textShadow', halo(.7)); }
    });
    const uc = seg(t, 24.02, 24.3);
    op($('#cardL'), sm(uc)); tf($('#cardL'), `scale(${n3(lerp(.94, 1, xOut(4)(uc)))})`);
  }
  // new face
  const onM = t >= FM0; show($('#faceM'), onM);
  if (onM) {
    const u = pOut(1.7)(seg(t, FM0, FM1)), a = 88 * (1 - u), y0 = -307 * (1 - u);
    const rz = mono([[25.25, 0], [26.78, -1.6]])(t), sc = mono([[25.25, 1], [26.78, .965]], { s1: 'lin' })(t);
    tf($('#faceM'), `translate(540px,${n2(970 - 300 + y0)}px) rotateX(${n2(-a)}deg) rotateZ(${n2(rz)}deg) scale(${n3(sc)}) translate(0px,300px)`);
    set($('#faceM'), 'filter', blurF(gapBlur(vel(t2 => 307 * pOut(1.7)(seg(t2, FM0, FM1)), t)) * .5));
    // the small line is printed on the new face as it lands (as in the reference); "quiser." lands on the voice
    [['#m1', 25.17], ['#m2', 25.23]].forEach(([s, t0]) => {
      const el = $(s), v = landW(el, t, t0, { b0: 10, tb: .1, s0: 1.05, ts: .24, dy: 16 });
      if (v) { wordFx(el, v.a, v.blur, v.sc, `translateY(${n2(v.dy)}px)`); set(el, 'textShadow', halo(.7)); }
    });
    const m3 = $('#m3'), w = landW(m3, t, 25.98, { b0: 14, tb: .12, s0: 1.12, ts: .32, dy: 30 });
    if (w) {
      wordFx(m3, w.a, w.blur, w.sc, `translateY(${n2(w.dy)}px)`);
      set(m3, 'color', rgb(mixc(PAL.acc, [255, 255, 255], w.h)));
      set(m3, 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w.h * .8), PAL.aB, lerp(1.05, 2.2, w.h)));
    }
  }
}

/* =====================================================================
   N/O  26.78-29.57  measured: baseline swing -45 -> -5.5 (xOut 2.5) -> .35 (pOut 2.2); tile .26 -> 1 aspect;
   pan S-curve (peak speed 28.50, .46 W), camera rises .66 -> .88 H and pushes x1.33; bar .115 -> .68 -> .91 -> .99
   ===================================================================== */
const ROT_N = mono([[26.79, -45], [26.83, -21.1], [26.875, -11], [26.959, -4.9], [27.0, -3.1], [27.04, -1.7], [27.08, -1.35], [27.12, -.65], [27.17, -.26], [27.21, .02], [27.25, .22], [27.29, .33]]);
const PAN = t => t < 28.05 ? 0 : t < 28.5 ? .5 * pIn(4.25)(seg(t, 28.05, 28.5)) : .5 + .5 * xOut(3.8)(seg(t, 28.5, 28.85));
const WB_Y = mono([[26.9, .2], [26.98, .27], [27.05, .62], [27.12, .9], [27.25, 1]]);
const GB_Y = mono([[28.25, 0], [28.333, .115], [28.5, .68], [28.584, .91], [28.7, .99], [28.85, 1]]);
// after the whip the floor tips: the baseline slopes down to the right (bars stay upright, their feet follow it),
// the words lean ~5 deg (measured on the reference, 28.65-29.55)
const SK_N = mono([[28.6, 0], [28.75, 7.6], [28.85, 10], [28.95, 11.5], [29.05, 12], [29.57, 12.8]], { s1: 'lin' });
const TH_N = mono([[28.56, 0], [28.75, 3.8], [28.85, 4.6], [29.25, 5.2], [29.57, 5.4]], { s1: 'lin' });
function layoutN() {
  const c = (s, x, y) => { const b = box($(s)); $(s).style.left = (x - b.w / 2) + 'px'; $(s).style.top = y + 'px'; return b; };
  // "Menos cliente" / "esperando" above the small tile
  const w1 = box($('#n1')).w, w2 = box($('#n2')).w, gap = 22, W = w1 + gap + w2;
  $('#n1').style.left = (-W / 2) + 'px'; $('#n2').style.left = (-W / 2 + w1 + gap) + 'px';
  $('#n1').style.top = $('#n2').style.top = '-560px'; c('#n3', 0, -466);
  // the tall bar and its words
  const gb = $('#gbN'); gb.style.left = (440 - 191) + 'px'; gb.style.width = '382px'; gb.style.top = '-865px'; gb.style.height = '865px';
  $('#o1').style.fontSize = '78px'; $('#o2').style.fontSize = '78px'; fitFont($('#o3'), 500, 120);
  const v1 = box($('#o1')).w, v2 = box($('#o2')).w, V = v1 + 18 + v2;
  $('#o1').style.left = (440 - V / 2) + 'px'; $('#o2').style.left = (440 - V / 2 + v1 + 18) + 'px';
  $('#o1').style.top = $('#o2').style.top = '-1112px'; c('#o3', 440, -1024);
}
function frameN(t) {
  const p = PAN(t), vp = vel(PAN, t) * 497;
  const Xw = 540 - 497 * p, Yw = 1267 + 423 * p, S = 1 + .33 * p;
  const camBlur = mono([[26.78, 6], [26.84, 0]])(t);
  dustN.draw(t, { s: S, x: -497 * p * 1.2, y: 423 * p * .6, a: .7 });
  tf($('#worldN'), `translate(${n2(Xw)}px,${n2(Yw)}px) scale(${n3(S)})`);
  // the whip: horizontal smear of the world at the pan's peak
  const sx = Math.min(40, Math.abs(vp) * .006);
  $('#hbgW').setAttribute('stdDeviation', `${n2(sx)} 0`);
  set($('#camN'), 'filter', fx(blurF(camBlur), sx > .4 ? 'url(#hbW)' : ''));
  const sk = SK_N(t), th = TH_N(t);
  tf($('#rotN'), `rotate(${n2(ROT_N(t))}deg) translate(440px,0px) skewY(${n2(sk)}deg) translate(-440px,0px)`);
  tf($('#txtO'), `rotate(${n2(th)}deg)`);
  tf($('#txtN'), `translateY(${n2(-440 * Math.tan(sk * Math.PI / 180))}px) rotate(${n2(th)}deg)`);
  tf($('#lineN'), `scaleX(${n3(xOut(4)(seg(t, 26.78, 26.92)))})`); set($('#lineN'), 'transformOrigin', '560px 50%');
  const onW = t >= 26.9; show($('#wbN'), onW);
  if (onW) {
    const sl = xOut(4.4)(seg(t, 26.9, 27.03));
    tf($('#wbN'), `translateX(${n2(-260 * (1 - sl))}px) scaleY(${n3(WB_Y(t))}) scaleX(${n3(lerp(1.25, 1, seg(t, 26.98, 27.2)))})`);
    set($('#wbN'), 'filter', blurF(mono([[26.9, 6], [27.0, 0]])(t)));
  }
  const onG = t >= 28.25; show($('#gbN'), onG);
  if (onG) tf($('#gbN'), `scaleY(${n3(Math.max(.002, GB_Y(t)))})`);
  const word = (s, t0, o = {}) => {
    const el = $(s), w = landW(el, t, t0, Object.assign({ b0: 10, tb: .1, s0: 1.06, ts: .26, dy: 18 }, o));
    if (w) { wordFx(el, w.a, w.blur, w.sc, `translateY(${n2(w.dy)}px)`); set(el, 'textShadow', halo(.8)); }
    return w;
  };
  word('#n1', 26.98); word('#n2', 27.24); word('#n3', 27.52);
  word('#o1', 28.56); word('#o2', 28.82);
  const w3 = word('#o3', 29.1, { b0: 14, s0: 1.12, ts: .32, dy: 28 });
  if (w3) {
    set($('#o3'), 'color', rgb(mixc(PAL.acc, [255, 255, 255], w3.h)));
    set($('#o3'), 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w3.h * .8), PAL.aB, lerp(1.05, 2.2, w3.h)));
  }
}

/* =====================================================================
   P  29.57-30.78  the team slides in from the right (6 f each, 2 f apart), "Sua equipe" then "atende junto."
   lands from blur; then the mosaic
   ===================================================================== */
function buildP() {
  ['#pp0', '#pp1', '#pp2'].forEach(s => { $(s).innerHTML = '<div class="hd"></div><div class="bd"></div>'; });
}
function layoutP() {
  const p2 = $('#p2'); fitFont(p2, 900, 190); const b2 = box(p2);
  p2.style.left = (-b2.w / 2) + 'px'; p2.style.top = '40px';
  $('#p1').style.left = (-b2.w / 2 + 8) + 'px'; $('#p1').style.top = '-70px';
}
function frameP(t) {
  set($('#camP'), 'filter', blurF(mono([[29.57, 10], [29.66, 3], [29.72, 0]])(t)));
  tf($('#grpP'), `translate(540px,${n2(930)}px) scale(${n3(mono([[29.6, 1.03], [30.78, .985]], { s0: 'lin', s1: 'lin' })(t))})`);
  [['#pp0', 29.58, 270, -170, 1.3], ['#pp1', 29.645, 90, -150, 1.0], ['#pp2', 29.71, -45, -132, .74]].forEach(([s, t0, x, y, sc]) => {
    const el = $(s), on = t >= t0; show(el, on); if (!on) return;
    const u = xOut(4.4)(seg(t, t0, t0 + .2)), dx = 560 * (1 - u);
    const v = 560 * 4.4 * Math.exp(-4.4 * seg(t, t0, t0 + .2)) / .2 / (1 - Math.exp(-4.4));
    tf(el, `translate(${n2(x + dx)}px,${n2(y)}px) scale(${n3(sc)})`);
    set(el, 'filter', fx(blurF(mono([[t0, 8], [t0 + .1, 0]])(t) + gapBlur(t < t0 + .2 ? v : 0) * .8), s === '#pp0' ? 'drop-shadow(0 18px 40px rgba(47,91,255,.35))' : ''));
    op(el, seg(t, t0, t0 + .03));
  });
  const p1 = $('#p1'), w1 = landW(p1, t, 29.80, { b0: 10, tb: .1, s0: 1.05, ts: .24, dy: 16 });
  if (w1) wordFx(p1, w1.a, w1.blur, w1.sc, `translateY(${n2(w1.dy)}px)`);
  const p2 = $('#p2'), w2 = landW(p2, t, 30.22, { b0: 16, tb: .14, s0: 1.1, ts: .32, dy: 26 });
  if (w2) wordFx(p2, w2.a, w2.blur, w2.sc, `translateY(${n2(w2.dy)}px)`);
}

/* =====================================================================
   Q  30.78-35.20  the offer, bigger than the reference's: headline focus-in (3 f), the button draws (3 f) and is
   pressed on "Saiba"; RelayVoid above; slow push; resolved stillness from 34.15 s (the voice ends 34.11 s)
   ===================================================================== */
const QEND = 34.15;
function layoutQ() {
  ['#qmP', '#qmS', '#qmH'].forEach(s => $(s).setAttribute('d', MARKD));
  const c = (s, y) => { const b = box($(s)); $(s).style.left = (-b.w / 2) + 'px'; $(s).style.top = y + 'px'; return b; };
  const q2 = $('#q2'); fitFont(q2, 700, 260);
  c('#q1', -520); c('#q2', -400);
  const b0 = box($('#q0')), W = 140 + 26 + b0.w;
  $('#brandQ').querySelector('svg').style.left = (-W / 2) + 'px';
  $('#q0').style.left = (-W / 2 + 166) + 'px'; $('#q0').style.top = (-b0.h / 2 - 4) + 'px';
  const w3 = box($('#q3')).w, w4 = box($('#q4')).w, V = w3 + 26 + w4;
  $('#q3').style.left = (-V / 2) + 'px'; $('#q4').style.left = (-V / 2 + w3 + 26) + 'px';
  $('#q3').style.top = $('#q4').style.top = (-box($('#q3')).h / 2 - 4) + 'px';
}
function frameQ(t) {
  const tc = Math.min(t, QEND);
  set($('#camQ'), 'filter', blurF(arriveBlur(t, 30.78)));
  dustQ.draw(tc, { s: 1, y: -(tc - 30.8) * 7, a: .75 });
  const push = 1 + .035 * sm(seg(tc, 31.2, QEND));
  tf($('#grpQ'), `translate(540px,${n2(960)}px) scale(${n3(push)})`);
  // headline
  // the first line is already there under the arrival mosaic, then smears in sideways (as in the reference)
  const q1 = $('#q1'), w1 = landW(q1, t, 30.76, { b0: 6, tb: .1, s0: 1.06, ts: .3, dx: 70 });
  if (w1) {
    wordFx(q1, w1.a, w1.blur, w1.sc, `translateX(${n2(w1.dx)}px)`); set(q1, 'textShadow', halo(.9));
    const sx = 22 * (1 - sm(seg(t, 30.81, 30.9)));
    $('#hbg').setAttribute('stdDeviation', `${n2(sx)} 0`);
    set(q1, 'filter', fx(blurF(w1.blur), sx > .2 ? 'url(#hb)' : ''));
  }
  const q2 = $('#q2'), w2 = landW(q2, t, 30.87, { b0: 16, tb: .13, s0: 1.12, ts: .34 });
  if (w2) {
    wordFx(q2, w2.a, w2.blur, w2.sc);
    // the word catches the light again when the voice says it (33.4-34.1)
    const pl = pulse(tc, 33.36, 33.6, 33.75, 34.15);
    set(q2, 'color', rgb(mixc(PAL.acc, [255, 255, 255], Math.max(w2.h, .35 * pl))));
    set(q2, 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w2.h * .8), PAL.aB, lerp(1.05, 2.2, w2.h) + .55 * pl));
  }
  // brand
  const ub = seg(t, 31.14, 31.3);
  show($('#brandQ'), ub > 0);
  if (ub > 0) {
    tf($('#brandQ'), `translate(0px,${n2(-700 + 26 * (1 - xOut(4)(ub)))}px)`);
    op($('#brandQ'), sm(ub)); set($('#brandQ'), 'filter', fx(blurF(8 * (1 - xOut(4)(ub))), 'drop-shadow(0 0 24px rgba(110,180,255,.5))'));
  }
  // the button: outline draws, fills, words land; pressed on "Saiba" (squash 2 f, answer a frame later)
  const onP = t >= 30.98; show($('#pillQ'), onP);
  if (onP) {
    const press = t < 31.5 ? 1 : t < 31.56 ? lerp(1, .93, sm(seg(t, 31.5, 31.56))) : lerp(.93, 1, xOut(4)(seg(t, 31.56, 31.76)));
    const ui = xOut(4)(seg(t, 30.98, 31.2));
    tf($('#pillQ'), `translate(0px,${n2(260)}px) scale(${n3(lerp(.92, 1, ui) * press)})`);
    const r = $('#pqR'); r.style.strokeDasharray = '1000'; r.style.strokeDashoffset = String(n2(1000 * (1 - pOut(2)(seg(t, 30.98, 31.1)))));
    const lit = pulse(t, 31.54, 31.58, 31.62, 31.95);
    op($('#pqF'), sm(seg(t, 31.04, 31.2)));
    set($('#pqS'), 'filter', `drop-shadow(0 0 ${n2(26 + 40 * lit)}px rgba(90,160,255,${n2(.55 + .35 * lit)})) drop-shadow(0 24px 50px rgba(10,30,140,.45)) brightness(${n2(1 + .25 * lit)})`);
    [['#q3', 31.08], ['#q4', 31.2]].forEach(([s, t0]) => {
      const el = $(s), v = landW(el, t, t0, { b0: 8, tb: .08, s0: 1.04, ts: .2 });
      if (v) wordFx(el, v.a, v.blur, v.sc);
    });
    const ur = seg(t, 31.56, 32.1);
    op($('#ripQ'), ur > 0 && ur < 1 ? .9 * (1 - pOut(1.6)(ur)) : 0);
    tf($('#ripQ'), `scale(${n3(1 + .32 * xOut(3)(ur))},${n3(1 + .7 * xOut(3)(ur))})`);
  }
}

/* register */
window.SCENES2.push(
  ['#sL', 23.23, 26.78, t => frameL(t)],
  ['#sN', 26.78, 29.57, t => frameN(t)],
  ['#sP', 29.57, 30.78, t => frameP(t)],
  ['#sQ', 30.78, 35.21, t => frameQ(t)],
);
window.LEAKS_LIGHT = [29.57];
window.build3 = () => {
  dustL = new Dust($('#ptL'), 100, 91, { col: '150,200,255', col2: '80,140,255', size: 3.4, focus: .5, bokeh: 5 });
  dustN = new Dust($('#ptN'), 90, 93, { col: '150,200,255', col2: '80,140,255', size: 3.2, focus: .5, bokeh: 5 });
  dustQ = new Dust($('#ptQ'), 120, 97, { col: '150,205,255', col2: '80,140,255', size: 3.4, focus: .5, bokeh: 5 });
  buildP();
};
window.layout3 = () => { layoutLM(); layoutN(); layoutP(); layoutQ(); };
