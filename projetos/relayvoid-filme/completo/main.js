'use strict';
/* scene windows (cuts as in the reference) and the transitions that cover them */
const SCENES = [
  ['#sA', 0, 2.145, t => frameA(t)],
  ['#sA3', 2.145, 3.25, t => frameA3(t)],
  ['#sB', 3.25, 5.38, t => frameB(t)],
  ['#sC', 5.38, 7.49, t => frameC(t)],
  ['#sD', 7.49, 8.51, t => frameD(t)],
  ['#sE', 8.51, 11.39, t => frameE(t)],
  ['#sF', 11.39, 12.97, t => frameF(t)],
].concat(window.SCENES2 || []);
// light leak: 1 frame dark, 3 frames pale flash, then the new shot comes up through it
const LEAKS = [0, 2.15, 5.38, 8.51].concat(window.LEAKS2 || []);
const leakAt = (t, c) => c === 0 ? mono([[0, 0], [.03, .97], [.105, .97], [.165, .5], [.21, 0]])(t)
  : (t < c - .04 || t > c + .2) ? 0 : mono([[c - .03, 0], [c, .97], [c + .065, .97], [c + .12, .48], [c + .17, 0]])(t);
/* short arrivals, measured frame by frame on the reference (24 fps): the cut lands on a mosaic of the NEW shot (1 f),
   the shot comes up blurred and glowing (1 f), a 1-frame flash (inverted from a dark shot; a dark dip when the
   previous shot was light), a half frame, then clean. F1 = one reference frame. */
const F1 = 1 / 23.976;
const ARRIVE = [[7.49, 'none', '#sD'], [12.97, 'inv', '#sG'], [19.31, 'inv', '#sI'], [22.52, 'dip', '#sK'], [23.23, 'inv', '#sL'], [30.78, 'dip', '#sQ']];
const flashAt = (t, c) => (t < c + 1.4 * F1 || t > c + 3.8 * F1) ? 0
  : mono([[c + 1.45 * F1, 0], [c + 1.72 * F1, .97], [c + 2.5 * F1, .97], [c + 3.0 * F1, .5], [c + 3.7 * F1, 0]])(t);
// white-outs: the picture blurs and brightens to a pale blue-white, then cuts
const WHITES = [[3.06, 3.25, 3.34], [7.30, 7.48, 7.49], [11.18, 11.39, 11.48]].concat(window.WHITES2 || []);
const whiteAt = (t, [a, c, e]) => (t < a || t > e) ? 0 : mono([[a, 0], [a + .04, .2], [c - .01, .97], [c, .97], [e, 0]])(t);

function render(t) {
  t = clamp(t, 0, DUR);
  for (const [sel, a, b, fn] of SCENES) {
    const on = t >= a && t < b; show($(sel), on);
    if (on) fn(t);
  }
  let lk = 0; for (const c of LEAKS) lk = Math.max(lk, leakAt(t, c));
  let dp = 0;
  for (const [c, kind, sec] of ARRIVE) {
    set($(sec), 'filter', t >= c && t < c + F1 ? 'url(#pixL)' : 'none');
    if (kind === 'inv') lk = Math.max(lk, flashAt(t, c)); else if (kind === 'dip') dp = Math.max(dp, flashAt(t, c));
  }
  op($('#dip'), dp * .97);
  // a leak into a light scene is a plain pale flash (inverting a light picture would make it dark)
  let lkL = 0; for (const c of (window.LEAKS_LIGHT || [])) lkL = Math.max(lkL, leakAt(t, c));
  op($('#leakInv'), lk);
  op($('#leak'), Math.max(lk * (.30 - .14 * clamp((.97 - lk) / .5)), lkL * .9));
  let wh = 0; for (const w of WHITES) wh = Math.max(wh, whiteAt(t, w));
  // F dims to white before its hard cut into G
  wh = Math.max(wh, t >= 12.70 && t < 12.97 ? .86 * sm(seg(t, 12.70, 12.95)) : 0);
  if (window.extraWhite) wh = Math.max(wh, window.extraWhite(t));
  op($('#white'), wh);
  if (window.overlays2) window.overlays2(t);
}

window.__duration = DUR;
window.__seek = t => { render(t); };
window.__ready = document.fonts.ready.then(() => {
  buildA(); buildB(); buildC(); buildE();
  if (window.build2) window.build2();
  layoutA(); layoutC(); layoutD(); layoutE(); layoutF();
  if (window.layout2) window.layout2();
  render(0);
});
