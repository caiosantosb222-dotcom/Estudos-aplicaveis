'use strict';
/* =====================================================================
   A  the ring (measured on the reference frame by frame, 23.976 fps) - same curves as the approved 4 s opening
   ===================================================================== */
const P = 1100, NT = 8;
const thetaRaw = t => 35 * t - 101 * .449 * Math.exp(-(t - .334) / .449) + (t > 1.38 ? 373.5 / 2.5 * Math.pow(t - 1.38, 2.5) : 0) + (t > 1.95 ? 1040 * Math.pow(t - 1.95, 2.5) : 0);
const TH0 = 22.8 - thetaRaw(1.25);
const RHO = t => 461 + 88 * Math.exp(-(t - .29) / .269);
const PUSH = t => (t > 1.1 ? 1 + .678 * Math.pow(t - 1.1, 2.95) : 1) + (t > 1.95 ? 3.0 * Math.pow(t - 1.95, 1.6) : 0);
const CX = t => 525 - 79 * Math.exp(-(t - .29) / .272), CY = t => 960 - 42 * Math.exp(-(t - .29) / .30);
const TILT = mono([[0, 66], [.21, 58], [.29, 55], [.334, 50], [.375, 34], [.417, 20], [.5, 15], [.584, 15.5], [.667, 14], [.75, 10], [.834, 6.5], [1.0, 2.5], [1.25, 0]]);
const NEAR = mono([[0, 160], [.21, 180], [.29, 205], [.334, 250], [.417, 360], [.5, 460], [.584, 530], [.667, 585], [.75, 615], [.834, 630], [1.0, 640], [1.3, 645]]);
const tiltP = t => 16 * Math.pow(seg(t, 1.45, 2.135), 1.6), DIRP = 35;
const FOCUS = t => 1 - .1 * Math.exp(-t / .3);
const X1 = mono([[.06, 597], [.209, 585.6], [.25, 576.6], [.292, 569.6], [.334, 566], [.375, 564.3], [.459, 561.8], [.584, 559.7], [.751, 557.6], [.876, 556], [1.3, 553]]);
const Y1 = mono([[.06, 1262], [.209, 1116], [.25, 1066.5], [.292, 1033.5], [.334, 1012.5], [.375, 1006.5], [.417, 1009.5], [.459, 1018], [.5, 1026], [.542, 1033], [.584, 1036],
  [.626, 1033.5], [.667, 1029], [.709, 1022.5], [.751, 1017], [.792, 1016], [.834, 1017], [.876, 1020], [1.0, 1024], [1.15, 1022], [1.3, 1019]]);
const R1 = mono([[.06, -7.6], [.209, -3.53], [.25, -2.14], [.292, -1.37], [.334, -.85], [.375, -.41], [.417, -.1], [.459, .1], [.5, .26], [.542, .41], [.584, .57],
  [.626, .67], [.667, .79], [.709, .84], [.751, .88], [.792, .94], [.834, .98], [.876, 1.01], [1.3, 1.22]]);
const S1 = mono([[.06, 1.16], [.209, 1.1], [.292, 1.083], [.375, 1.068], [.459, 1.042], [.5, 1.024], [.542, 1.013], [.584, 1.0], [.626, .989], [.667, .98], [.709, .969],
  [.751, .961], [.792, .954], [.834, .947], [.876, .943], [1.0, .933], [1.3, .916]]);
const B1 = mono([[0, 20], [.12, 15], [.2, 5], [.26, 1], [.31, 0]]);
const G1 = mono([[0, 1.9], [.2, 1.65], [.3, 1.3], [.46, 1.0]]);
const S2 = mono([[1.55, 1], [2.135, 1.22]], { s0: 0, s1: 'lin' });
const Y2 = mono([[1.37, 0], [1.55, -6], [1.75, -46], [2.0, -31], [2.135, -24]]);
const R2 = mono([[1.37, .3], [2.135, 1.6]]);
const A2X = 563, A2Y = 1023;
const CW = 950;
const SC3 = mono([[2.12, .31], [2.135, .335], [2.169, .43], [2.21, .557], [2.252, .636], [2.294, .72], [2.336, .795], [2.377, .864], [2.419, .91], [2.461, .955], [2.544, 1.0],
  [2.75, .995], [3.0, .86], [3.126, .80], [3.30, .72]], { s0: 'lin', s1: 'lin', x1: true });
const X7 = mono([[2.395, 315], [2.417, 198], [2.459, 65], [2.50, 9], [2.56, 0]], { s0: 'lin' });

const L = {};
const tiles = [];
let dustA, dustC, dustE, dustE2;

function buildA() {
  const ring = $('#ringA');
  for (let i = 0; i < NT; i++) { const e = document.createElement('div'); e.className = 'tile'; e.innerHTML = markSVG('var(--icon)'); ring.appendChild(e); tiles.push(e); }
  dustA = new Dust($('#ptA'), 90, 7, { col: '150,200,255', col2: '90,150,255', size: 3.2, focus: .55, bokeh: 4 });
}
function eoScreen(t) {
  const s = S2(t), r = R2(t) * Math.PI / 180, dx = L.eo.x * s, dy = L.eo.y * s;
  return { x: A2X + dx * Math.cos(r) - dy * Math.sin(r), y: A2Y + Y2(t) + dx * Math.sin(r) + dy * Math.cos(r) };
}
function layoutA() {
  const a1 = $('#a1'), a2 = $('#a2'), a3 = $('#a3'), a4 = $('#a4'), a5 = $('#a5'), a6 = $('#a6'), a7 = $('#a7');
  const fBig = fitFont(a3, 686, 200), fSm = fitFont(a2, 505, 100);
  a3.style.fontSize = fBig + 'px'; a1.style.fontSize = a2.style.fontSize = a4.style.fontSize = fSm + 'px';
  fitFont(a5, 640, 200);
  a1.style.marginLeft = (fSm * .03) + 'px'; a3.style.marginTop = (-fBig * .02) + 'px'; a5.style.marginTop = (-fSm * .05) + 'px';
  a7.style.fontSize = '200px'; const f7 = 200 * 560 / a7.getBoundingClientRect().width; a7.style.fontSize = f7 + 'px';
  const r3 = a3.getBoundingClientRect(), b1 = $('#txtA1').getBoundingClientRect(), r5 = a5.getBoundingClientRect(), r4 = a4.getBoundingClientRect(), b2 = $('#txtA2').getBoundingClientRect();
  Object.assign(L, { ax1: r3.left - b1.left + r3.width / 2, ay1: r3.top - b1.top + r3.height * .58, ax2: r5.left - b2.left + r5.width / 2, ay2: r5.top - b2.top + r5.height * .58 });
  L.eo = { x: r4.left - b2.left + r4.width / 2 - L.ax2, y: r4.top - b2.top + r4.height * .55 - L.ay2 };
  const w6 = a6.getBoundingClientRect().width, h7 = a7.getBoundingClientRect().height;
  L.ch = Math.round(86 + h7 + 48);
  const c = $('#cardA3'); c.style.width = CW + 'px'; c.style.height = L.ch + 'px'; c.style.left = (-CW / 2) + 'px'; c.style.top = (-L.ch / 2) + 'px';
  const ca = $('#cardA'); ca.style.width = CW + 'px'; ca.style.height = L.ch + 'px'; ca.style.marginLeft = (-CW / 2) + 'px'; ca.style.marginTop = (-L.ch / 2) + 'px';
  a6.style.left = (CW - 60 - w6) + 'px'; a6.style.top = '46px';
  a7.style.top = '78px';
  const e = eoScreen(2.135); L.eoX = e.x; L.eoY = e.y;
}
function ringState(t) {
  const th = thetaRaw(t) + TH0, rho = RHO(t), push = PUSH(t), cx = CX(t), cy = CY(t);
  const aE = TILT(t), gE = NEAR(t) * Math.PI / 180, aP = tiltP(t), gP = DIRP * Math.PI / 180;
  const vx = aE * Math.cos(gE) + aP * Math.cos(gP), vy = aE * Math.sin(gE) + aP * Math.sin(gP), vm = Math.hypot(vx, vy);
  const al = vm * Math.PI / 180, nx = vm > 1e-6 ? vx / vm : 1, ny = vm > 1e-6 ? vy / vm : 0;
  const ca = Math.cos(al), sa = Math.sin(al), out = [];
  for (let i = 0; i < NT; i++) {
    const ph = (th + i * 45) * Math.PI / 180, ux = rho * Math.cos(ph), uy = rho * Math.sin(ph);
    const dn = ux * nx + uy * ny;
    const x3 = ux - (1 - ca) * dn * nx, y3 = uy - (1 - ca) * dn * ny, z3 = dn * sa;
    const s = 1 / Math.max(.12, 1 / push - z3 / P);
    out.push({ i, x: cx + x3 * s, y: cy + y3 * s, s, z: z3 });
  }
  return out;
}
function frameA(t) {
  const camBlur = mono([[0, 16], [.1, 12], [.2, 2.5], [.3, 0]])(t) + mono([[2.02, 0], [2.135, 5]], { s0: 0 })(t);
  set($('#camA'), 'filter', blurF(camBlur));
  tf($('#camA'), `scale(${n3(mono([[0, 1.07], [.3, 1]])(t))})`);
  op($('#lightA'), mono([[0, 1], [.3, .62], [.8, .3], [1.5, .26], [2.135, .55]])(t));
  op($('#floodA'), mono([[1.7, 0], [2.135, 1]], { s1: 'lin' })(t));
  dustA.draw(t, { s: PUSH(t), a: .7 });
  const push = PUSH(t), f0 = FOCUS(t), st = ringState(t);
  const SRt = SR(), dt = 1 / 960, sP = SRt ? ringState(t - dt) : null, sN = SRt ? ringState(t + dt) : null;
  st.forEach(q => {
    if (!SRt) { q.vb = 0; return; }
    const a = sP[q.i], b = sN[q.i], v = Math.hypot(b.x - a.x, b.y - a.y) / (2 * dt) + Math.abs(b.s - a.s) / (2 * dt) * 109;
    q.vb = clamp(.55 * v / SRt, 0, 14);
  });
  st.sort((a, b) => a.z - b.z);
  st.forEach((q, k) => {
    const e = tiles[q.i];
    const lr = Math.log(q.s / f0), dof = Math.hypot(clamp((lr > 0 ? 11 * lr : -27 * lr) + 6 * (push - 1) - .4, 0, 36), q.vb);
    const br = clamp(.8 + .34 * (q.s - .82), .72, 1.0);
    tf(e, `translate(${n2(q.x)}px,${n2(q.y)}px) scale(${n3(q.s)})`);
    set(e, 'filter', `blur(${n2(dof)}px) brightness(${n2(br)})`);
    set(e, 'zIndex', String(k + 1));
  });
  tf($('#txtA1'), `translate(${n2(X1(t) - L.ax1)}px,${n2(Y1(t) - L.ay1)}px) rotate(${n2(R1(t))}deg) scale(${n3(S1(t))})`);
  set($('#txtA1'), 'transformOrigin', `${n2(L.ax1)}px ${n2(L.ay1)}px`);
  set($('#txtA1'), 'zIndex', '20');
  const b1 = B1(t), g1 = G1(t);
  const ex = (t0, t1) => { const u = seg(t, t0, t1); return { o: 1 - pIn(1.6)(u), b: 7 * pIn(1.4)(u), s: 1 - .045 * sm(u), on: u < 1 }; };
  const e3 = ex(.92, 1.10), e2 = ex(1.06, 1.18), e1 = ex(1.12, 1.24);
  [[$('#a1'), e1], [$('#a2'), e2], [$('#a3'), e3]].forEach(([el, e]) => { show(el, e.on); wordFx(el, e.o, b1 + e.b, e.s); });
  set($('#a3'), 'textShadow', glow(PAL.gA, PAL.gB, g1));
  set($('#a1'), 'textShadow', glow(PAL.gA, PAL.gB, .35 * g1));
  set($('#a2'), 'textShadow', glow(PAL.gA, PAL.gB, .35 * g1));
  const on2 = t >= 1.33;
  show($('#txtA2'), on2);
  if (on2) {
    tf($('#txtA2'), `translate(${n2(A2X - L.ax2)}px,${n2(A2Y - L.ay2 + Y2(t))}px) rotate(${n2(R2(t))}deg) scale(${n3(S2(t))})`);
    set($('#txtA2'), 'transformOrigin', `${n2(L.ax2)}px ${n2(L.ay2)}px`);
    set($('#txtA2'), 'zIndex', '20');
    const blurEnd = mono([[1.98, 0], [2.135, 3]], { s0: 0 })(t);
    wordFx($('#a4'), mono([[1.33, .42], [1.42, 1]])(t), mono([[1.33, 6], [1.4, 0]])(t) + blurEnd * .5, 1);
    set($('#a4'), 'textShadow', glow(PAL.gA, PAL.gB, .3));
    const u5 = seg(t, 1.37, 1.49), dy = -56 * (1 - xOut(4.2)(u5));
    show($('#a5'), t >= 1.37);
    wordFx($('#a5'), mono([[1.37, 0], [1.395, 1]])(t) * mono([[1.96, 1], [2.135, .3]])(t), mono([[1.37, 12], [1.43, 0]])(t) + blurEnd, mono([[1.37, 1.075], [1.49, 1]])(t), `translateY(${n2(dy)}px)`);
    const hot = 1 - sm(seg(t, 1.39, 1.58));
    set($('#a5'), 'color', rgb(mixc(PAL.acc, [255, 255, 255], hot)));
    set($('#a5'), 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], hot * .8), PAL.aB, mono([[1.37, 2.3], [1.62, 1.08]])(t)));
  }
  const uc = seg(t, 2.05, 2.135);
  show($('#cardA'), uc > 0);
  if (uc > 0) {
    const e = eoScreen(t), s = lerp(.2, .335, sm(uc));
    op($('#cardA'), sm(clamp(uc * 1.6)));
    tf($('#cardA'), `translate(${n2(e.x)}px,${n2(e.y + 18)}px) scale(${n3(s)})`);
    set($('#cardA'), 'zIndex', '19');
  }
}
function frameA3(t) {
  const blur = mono([[2.135, 14], [2.21, 6], [2.29, 1.5], [2.34, 0]])(t) + mono([[3.06, 0], [3.25, 15]], { s0: 0 })(t);
  set($('#camA3'), 'filter', blurF(blur));
  tf($('#camA3'), `scale(${n3(mono([[3.06, 1], [3.25, 1.085]], { s0: 0 })(t))})`);
  op($('#hitA3'), mono([[2.398, 0], [2.417, .62], [2.67, .13], [3.07, 0]])(t));
  op($('#desatA3'), mono([[2.93, 0], [3.22, .55]])(t));
  const ux = xOut(5)(seg(t, 2.135, 2.30));
  const cx = lerp(L.eoX, 540, ux) + mono([[2.544, 0], [3.30, -80]], { s1: 'lin' })(t), cy = lerp(L.eoY + 18, 915, ux);
  const sc = SC3(t);
  const ry = mono([[2.12, -58], [2.17, -30], [2.21, -14], [2.26, -7], [2.40, -6], [2.47, 2], [2.57, -4], [3.30, -3]])(t), rx = mono([[2.135, 8], [3.30, 5]])(t);
  const rz = mono([[2.135, -2.5], [2.40, -1.5], [2.50, 2.6], [3.30, 2]])(t);
  tf($('#cardA3w'), `translate(${n2(cx)}px,${n2(cy)}px) rotateY(${n2(ry)}deg) rotateX(${n2(rx)}deg) rotateZ(${n2(rz)}deg) scale(${n3(sc)})`);
  const on7 = t >= 2.395;
  show($('#a7'), on7);
  if (on7) {
    const x7 = X7(t), v7 = vel(X7, t);
    tf($('#a7'), `translate(${n2(64 + x7)}px,0px)`);
    op($('#a7'), mono([[2.395, 0], [2.405, 1]])(t));
    const hot = 1 - sm(seg(t, 2.417, 2.60));
    set($('#a7'), 'color', rgb(mixc(PAL.loss, [255, 255, 255], hot)));
    set($('#a7'), 'textShadow', glow(mixc(PAL.lA, [255, 255, 255], hot), PAL.lB, lerp(1.0, 2.1, hot)));
    const sx = Math.min(30, Math.abs(v7) * .0036);
    $('#hbg').setAttribute('stdDeviation', `${n2(sx)} 0`);
    set($('#a7'), 'filter', sx > .3 ? 'url(#hb)' : 'none');
  }
  op($('#a6'), mono([[2.135, .8], [2.25, 1]])(t));
}

/* =====================================================================
   B  3.25-5.38  the app tile, the camera pulls back over the waiting chats; at "as mesmas" every chat flips to the
   question it keeps asking (the real ones: price, hours, delivery, address)
   ===================================================================== */
const QS = ['Quanto\ncusta?', 'Qual o\nhorário?', 'Faz\nentrega?', 'Onde\nfica?'];
const gcells = [];
function buildB() {
  const ORDER = [[-1, -2, 3.44], [1, -2, 3.46], [0, 1, 3.47], [-1, 0, 3.51], [-1, -1, 3.58], [1, -1, 3.70], [0, 2, 3.75], [-1, 1, 3.80], [0, -2, 3.84], [0, -1, 3.88], [1, 0, 3.92], [1, 1, 3.95], [-1, 2, 3.97], [1, 2, 3.99]];
  const QI = { '-1,-2': 0, '0,-2': 1, '1,-2': 2, '-1,-1': 3, '0,-1': 0, '1,-1': 1, '-1,0': 2, '1,0': 0, '-1,1': 1, '0,1': 3, '1,1': 0, '-1,2': 3, '0,2': 2, '1,2': 1 };
  const grid = $('#gridB');
  for (const [c, r, t0] of ORDER) {
    const e = document.createElement('div'); e.className = 'gt';
    e.style.left = (c * 360) + 'px'; e.style.top = (r * 360) + 'px';
    e.innerHTML = `<div class="fc"></div><div class="ic">${markSVG('var(--gfIcon)')}</div><div class="q">${QS[QI[c + ',' + r]]}</div>`;
    grid.appendChild(e);
    // flip order: from the centre outwards, 2 frames apart
    const d = Math.hypot(c * 1.0, r * .82) + (Math.atan2(r, c) + Math.PI) * .01;
    gcells.push({ e, t0, d, ic: e.querySelector('.ic'), q: e.querySelector('.q') });
  }
  [...gcells].sort((a, b) => a.d - b.d).forEach((g, k) => { g.tf = 4.46 + k * .045; });
}
const SB = mono([[3.25, .29], [3.294, .9], [3.336, 1.15], [3.378, 1.27], [3.42, 1.29], [3.461, 1.2], [3.503, 1.08], [3.545, .96], [3.586, .9], [3.628, .865], [3.67, .848], [3.712, .835], [3.753, .825], [4.0, .80], [4.6, .783], [5.38, .762]], { s1: 'lin', x1: true });
function frameB(t) {
  tf($('#worldB'), `translate(540px,${n2(845 - 10 * seg(t, 4, 5.38))}px) scale(${n3(SB(t))})`);
  set($('#camB'), 'filter', blurF(mono([[3.25, 16], [3.34, 5], [3.40, 0]])(t) + mono([[5.3, 0], [5.38, 6]], { s0: 0 })(t)));
  op($('#lightB'), mono([[4.7, 0], [5.38, 1]])(t));
  gcells.forEach(c => {
    const u = seg(t, c.t0, c.t0 + .22);
    // the flip: the tile turns edge-on (icon side), then opens on the question side
    const f1 = seg(t, c.tf, c.tf + .075), f2 = seg(t, c.tf + .075, c.tf + .19);
    const sx = f2 > 0 ? xOut(3.4)(f2) : 1 - pIn(1.7)(f1);
    const lift = 1 + .07 * Math.sin(Math.PI * clamp((t - c.tf) / .19));
    op(c.e, .8 * sm(u) + .2 * sm(f2));
    tf(c.e, `scale(${n3(.94 + .06 * xOut(4)(u))}) scale(${n3(Math.max(.002, sx) * lift)},${n3(lift)})`);
    const back = t >= c.tf + .075;
    show(c.ic, !back); show(c.q, back);
  });
  const py = mono([[3.262, 1640], [3.294, 1574], [3.336, 1380], [3.378, 1362], [3.5, 1352], [4.0, 1334], [5.38, 1306]], { s1: 'lin' })(t);
  const ps = mono([[3.262, 1.9], [3.294, 1.55], [3.336, 1.06], [3.42, 1.0]])(t), pb = mono([[3.262, 18], [3.294, 12], [3.336, 4], [3.40, 0]])(t);
  const pill = $('#pb'), word = t < 3.73 ? 'enquanto' : t < 4.45 ? 'você responde' : t < 5.0 ? 'as mesmas' : 'perguntas';
  if (pill.textContent !== word) pill.textContent = word;
  // each new word gives the label a small kick (the reference swaps the word hard; the label breathes on it)
  const kick = [3.73, 4.45, 5.0].reduce((a, k) => a + (t >= k ? .05 * Math.exp(-(t - k) / .07) : 0), 0);
  tf($('#pillB'), `translate(0px,${n2(py)}px) scale(${n3(ps + kick)})`);
  tf(pill, 'translate(-50%,-50%)');
  set(pill, 'filter', blurF(pb));
  op(pill, mono([[3.262, 0], [3.285, 1]])(t));
}

/* =====================================================================
   C  5.38-7.47  the client: a white person turns to us (30 deg -> 0, 8 frames, softLand), "tem cliente" above;
   "indo embora." crashes in under red light; the waiting chats turn red and leave; the ground floods red
   ===================================================================== */
const tilesC = [];
function buildC() {
  const p = $('#personC'), NL = 9;
  for (let k = NL - 1; k >= 0; k--) {
    const u = k / (NL - 1), c = k === 0 ? '#ffffff' : rgb(mixc([224, 232, 255], [120, 140, 205], u));
    const z = -k * 4.5;
    const fx = k === 0 ? 'background:linear-gradient(170deg,#ffffff 0%,#f4f7ff 60%,#dfe7ff 100%)' : `background:${c}`;
    p.insertAdjacentHTML('beforeend', `<div class="hd" style="${fx};transform:translateZ(${z}px)"></div><div class="bd" style="${fx};transform:translateZ(${z}px)"></div>`);
  }
  // the waiting chats, seen again round the client: they turn red and leave
  const r = rng(31), box = $('#tilesC');
  const SPOTS = [[-.38, -.33], [.36, -.30], [-.43, .05], [.42, .12], [-.30, .36], [.30, .40], [-.05, -.45], [.02, .5], [-.47, -.15], [.47, -.08]];
  SPOTS.forEach(([x, y], i) => {
    const e = document.createElement('div'); e.className = 'tile';
    e.style.width = e.style.height = '190px'; e.style.margin = '-95px 0 0 -95px'; e.style.borderRadius = '46px';
    e.innerHTML = markSVG('#ffffff'); box.appendChild(e);
    tilesC.push({ e, x, y, z: .4 + r() * .9, ph: r() * 6.28, t0: 6.42 + i * .035 + r() * .05, sp: .8 + r() * .5 });
  });
  dustC = new Dust($('#ptC'), 110, 11, { col: '150,200,255', col2: '80,140,255', size: 3.4, focus: .5, bokeh: 5 });
}
function layoutC() {
  const c1 = $('#c1'), c2 = $('#c2'), c3 = $('#c3');
  const b1 = box(c1); c1.style.left = (-b1.w / 2) + 'px'; c1.style.top = '-470px';
  fitFont(c3, 800, 200); c2.style.fontSize = c3.style.fontSize;
  L.c2 = box(c2); L.c3 = box(c3);
}
const ROTC = t => xOut(4.2)(seg(t, 5.38, 5.86));
function frameC(t) {
  const u = ROTC(t);
  // camera: arrives close and blurred through the leak, settles; pulls back as the client leaves
  const S = mono([[5.38, 1.24], [5.5, 1.1], [5.86, 1.0], [6.36, .965], [6.62, .80], [6.86, .64], [7.47, .58]])(t);
  const blur = mono([[5.38, 16], [5.47, 9], [5.58, 2], [5.66, 0]])(t) + mono([[7.30, 0], [7.46, 14]], { s0: 0 })(t);
  set($('#camC'), 'filter', blurF(blur));
  tf($('#camC'), `scale(${n3(mono([[7.30, 1], [7.47, 1.08]], { s0: 0 })(t))})`);
  dustC.draw(t, { s: 1 / Math.max(.5, S) * .9, a: .8 * (1 - seg(t, 6.6, 7.1) * .6) });
  op($('#lightC'), 1 - .7 * seg(t, 6.6, 7.2));
  op($('#floodC'), mono([[6.62, 0], [6.9, .42], [7.2, .8], [7.47, .88]])(t));
  const gx = 540 + mono([[5.38, -60], [5.86, 0]])(t), gy = 930 + mono([[5.38, 40], [5.86, 0], [7.47, -10]])(t);
  tf($('#grpC'), `translate(${n2(gx)}px,${n2(gy)}px) scale(${n3(S)})`);
  const ry = lerp(34, 0, u), rx = lerp(-9, 0, u), rz = lerp(-11, 0, u) + mono([[6.4, 0], [7.47, -2]])(t);
  tf($('#rotC'), `rotateY(${n2(ry)}deg) rotateX(${n2(rx)}deg) rotateZ(${n2(rz)}deg)`);
  // the client fades a little as the loss takes over
  set($('#personC'), 'filter', `brightness(${n2(1 - .18 * seg(t, 6.7, 7.3))})`);
  op($('#c1'), mono([[5.38, 0], [5.42, 1]])(t));
  set($('#c1'), 'textShadow', halo(.8));
  // "indo" slams in from the left, "embora." from below-right, white-hot -> red
  const slam = (el, t0, dx, dy, bx, w) => {
    const on = t >= t0; show(el, on); if (!on) return;
    const k = xOut(4.6)(seg(t, t0, t0 + .2)), ox = dx * (1 - k), oy = dy * (1 - k);
    const vx = Math.abs(dx) * 4.6 * Math.exp(-4.6 * seg(t, t0, t0 + .2)) / .2 / (1 - Math.exp(-4.6));
    const hot = 1 - sm(seg(t, t0 + .03, t0 + .42));
    set(el, 'color', rgb(mixc(PAL.loss, [255, 255, 255], hot)));
    set(el, 'textShadow', glow(mixc(PAL.lA, [255, 255, 255], hot), PAL.lB, lerp(1.0, 2.0, hot)));
    tf(el, `translate(${n2(bx + ox - w / 2)}px,${n2(oy)}px) scale(${n3(lerp(1.08, 1, k))})`);
    set(el, 'filter', blurF(mono([[t0, 12], [t0 + .08, 0]])(t) + gapBlur(vx) * .6));
    op(el, mono([[t0, 0], [t0 + .03, 1]])(t));
  };
  $('#c2').style.top = '120px'; $('#c3').style.top = '305px';
  slam($('#c2'), 6.38, -420, 0, -150, L.c2.w);
  slam($('#c3'), 6.50, 260, 120, 60, L.c3.w);
  // the waiting chats round the client: they come into view as the camera pulls back, turn red, drift away
  tilesC.forEach(q => {
    const a = seg(t, q.t0, q.t0 + .16);
    show(q.e, a > 0);
    if (a <= 0) return;
    const red = sm(seg(t, q.t0 + .18, q.t0 + .4));
    const away = pIn(2.2)(seg(t, q.t0 + .3, 7.6)) * q.sp;
    const x = 540 + q.x * 1080 * (1 + away * .9), y = 930 + q.y * 1500 * (1 + away * .9);
    const s = (.85 + .25 * q.z) * (1 + away * 1.1);
    tf(q.e, `translate(${n2(x)}px,${n2(y)}px) scale(${n3(s)}) rotate(${n2(Math.sin(q.ph + t * 2) * 6)}deg)`);
    set(q.e, 'filter', `blur(${n2(4 + 10 * Math.abs(q.z - .8) + away * 10)}px)`);
    op(q.e, a * (1 - .3 * seg(t, 7.2, 7.47)));
    set(q.e, 'background', red > .01 ? `linear-gradient(155deg,rgba(255,${Math.round(lerp(200, 70, red))},${Math.round(lerp(255, 90, red))},${n2(.22 + .3 * red)}),rgba(255,60,80,${n2(.06 + .2 * red)}))` : '');
    set(q.e, 'borderColor', red > .01 ? `rgba(255,${Math.round(lerp(210, 120, red))},${Math.round(lerp(255, 130, red))},.55)` : '');
    set(q.e.firstChild, 'filter', red > .01 ? `drop-shadow(0 0 10px rgba(255,90,100,${n2(.9 * red)})) drop-shadow(0 0 30px rgba(255,40,70,${n2(.6 * red)}))` : '');
  });
}

/* =====================================================================
   D  7.47-8.63  a white speech bubble (the logo's own shape) sharpens out of the white-out; "resolve?" lands;
   then the bubble rushes into the lens and becomes the brand
   ===================================================================== */
function layoutD() {
  $('#bubDp').setAttribute('d', MARKD);
  const d1 = $('#d1'), d2 = $('#d2');
  fitFont(d2, 560, 150);
  const b1 = box(d1), b2 = box(d2);
  d1.style.left = (-b1.w / 2) + 'px'; d1.style.top = (-56 - 128) + 'px';
  d2.style.left = (-b2.w / 2) + 'px'; d2.style.top = (-56 - 24) + 'px';
}
function frameD(t) {
  const S = mono([[7.49, 1.07], [7.62, 1.0], [8.38, 1.035]], { s1: 'lin' })(t) * (1 + 1.6 * pIn(2.6)(seg(t, 8.36, 8.53)));
  const blur = mono([[7.49, 16], [7.55, 12], [7.6, 7], [7.66, 2], [7.72, 0]])(t) + mono([[8.40, 0], [8.53, 16]], { s0: 0 })(t);
  const x = 540 + mono([[7.49, -6], [8.4, 10]])(t), y = 905 + mono([[8.36, 0], [8.53, -260]])(t);
  tf($('#bubD'), `translate(${n2(x)}px,${n2(y)}px) scale(${n3(S)})`);
  set($('#bubD'), 'filter', blurF(blur));
  set($('#bubDs'), 'filter', `drop-shadow(22px 4px 46px rgba(110,180,255,.55)) drop-shadow(0 26px 60px rgba(30,60,170,.16))`);
  const w = landW($('#d2'), t, 7.92, { b0: 12, tb: .12, s0: 1.08, ts: .3 });
  if (w) { wordFx($('#d2'), w.a, w.blur, w.sc); }
  op($('#d1'), mono([[7.48, 0], [7.49, 1]])(t));
}

/* =====================================================================
   E  8.63-11.39  RelayVoid: the bubble arrives oversize and soft through the leak and settles high (orb curve of
   the reference: diameter .29 W at 8.70 -> .15 W at 9.7), types, and answers; particles drift; slow pull back
   ===================================================================== */
function buildE() {
  ['#orbP', '#orbS', '#orbH', '#orbR'].forEach(q => $(q).setAttribute('d', MARKD));
  dustE2 = new Dust($('#ptE2'), 70, 41, { col: '120,180,255', col2: '60,120,255', size: 9, focus: .05, bokeh: 3.5, mix: .7, band: [.35, 1.1] });
  dustE = new Dust($('#ptE'), 360, 23, { col: '150,205,255', col2: '70,130,255', size: 3.6, focus: .42, bokeh: 6, mix: .45, band: [.25, 1.15] });
}
function layoutE() {
  const e1 = $('#e1'), e2 = $('#e2'), e3 = $('#e3'), e4 = $('#e4');
  fitFont(e1, 800, 118);
  const b1 = box(e1); e1.style.left = (-b1.w / 2) + 'px'; e1.style.top = '0px'; L.e1 = b1;
  const b3 = box(e3), b4 = box(e4);
  const x0 = -b3.w / 2 - 40;
  e2.style.left = x0 + 'px'; e2.style.top = '-34px';
  e3.style.left = (x0 + 40) + 'px'; e3.style.top = '52px';
  e4.style.left = (-b4.w / 2) + 'px'; e4.style.top = '150px';
}
const ORB_S = mono([[8.5, 1.9], [8.63, 1.55], [8.70, 1.22], [8.85, .98], [9.0, .84], [9.3, .74], [9.7, .70], [10.1, .68], [10.8, .65], [11.39, .62]]);
const ORB_Y = mono([[8.5, 470], [8.63, 500], [8.70, 560], [8.85, 590], [9.0, 630], [9.3, 668], [9.7, 690], [10.1, 700], [11.39, 712]]);
function frameE(t) {
  const G = mono([[8.63, 1.04], [9.0, 1.0], [11.39, .9]], { s0: 'lin' })(t);
  const camBlur = mono([[8.51, 18], [8.62, 10], [8.75, 3], [8.86, 0]])(t) + mono([[11.24, 0], [11.39, 14]], { s0: 0 })(t);
  set($('#camE'), 'filter', blurF(camBlur));
  tf($('#camE'), `scale(${n3(mono([[11.22, 1], [11.39, 1.07]], { s0: 0 })(t))})`);
  dustE.draw(t, { s: 1 + (1 - G) * 1.4, y: (t - 8.6) * -8, a: mono([[8.51, .5], [8.9, 1]])(t) });
  dustE2.draw(t, { s: 1 + (1 - G) * 2.2, y: (t - 8.6) * -14, a: mono([[8.51, .3], [8.9, .75]])(t) });
  op($('#lightE'), .75 + .25 * Math.sin((t - 8.6) * 2.4));
  tf($('#grpE'), `translate(540px,${n2(960 + (1 - G) * 40)}px) scale(${n3(G)})`);
  // the brand bubble
  const os = ORB_S(t), oy = ORB_Y(t) - 960, ob = mono([[8.51, 16], [8.70, 7], [8.85, 2], [9.0, .6], [9.3, 0]])(t);
  const vy = vel(ORB_Y, t), vs = vel(ORB_S, t) * 200;
  tf($('#orbE'), `translate(0px,${n2(oy)}px) scale(${n3(os)}) rotate(${n2(mono([[8.6, -6], [9.3, 0], [11.4, 1.5]])(t))}deg)`);
  set($('#orbE'), 'filter', fx(blurF(Math.hypot(ob, gapBlur(Math.hypot(vy, vs)))), 'drop-shadow(0 0 40px rgba(120,190,255,.75)) drop-shadow(0 0 120px rgba(60,130,255,.55))'));
  // typing: three dots wave while it answers
  const ty = seg(t, 9.52, 9.62);
  ['#dE0', '#dE1', '#dE2'].forEach((s, i) => {
    const ph = (t - 9.52) * 2 * Math.PI / .62 - i * 0.9;
    const a = clamp(ty * 3 - i * .6);
    const bob = t > 9.52 ? Math.max(0, Math.sin(ph)) : 0;
    const el = $(s);
    el.setAttribute('cy', String(n2(598 - 30 * bob)));
    el.setAttribute('r', String(n2(38 * a)));
    el.style.opacity = String(n2((.55 + .45 * bob) * a));
  });
  // "Um assistente": arrives big and soft, settles; leaves as the answer starts
  const e1 = $('#e1');
  const a1 = mono([[8.6, 0], [8.66, 1]])(t) * (1 - pIn(1.5)(seg(t, 9.40, 9.56)));
  const s1 = mono([[8.6, 1.42], [8.70, 1.2], [8.85, 1.03], [9.0, 1.0]])(t) * (1 - .04 * seg(t, 9.4, 9.56));
  const y1 = mono([[8.6, 120], [8.70, 70], [8.85, 18], [9.0, 0]])(t);
  show(e1, a1 > .005);
  tf(e1, `translate(0px,${n2(y1)}px) scale(${n3(s1)})`); set(e1, 'transformOrigin', `${n2(L.e1.w / 2)}px 50%`);
  set(e1, 'filter', blurF(mono([[8.6, 22], [8.7, 12], [8.85, 2], [8.95, 0]])(t) + 9 * pIn(1.4)(seg(t, 9.40, 9.56))));
  op(e1, a1); set(e1, 'textShadow', halo(1.0));
  // "que / responde" small, then "por você." big in the accent
  [['#e2', 9.50], ['#e3', 9.63]].forEach(([s, t0]) => {
    const el = $(s), w = landW(el, t, t0, { b0: 10, tb: .1, s0: 1.06, ts: .25, dy: 24 });
    if (w) { wordFx(el, w.a, w.blur, w.sc, `translateY(${n2(w.dy)}px)`); set(el, 'textShadow', halo(.8)); }
  });
  const e4 = $('#e4'), w4 = landW(e4, t, 10.15, { b0: 14, tb: .13, s0: 1.12, ts: .34, dy: 40 });
  if (w4) {
    wordFx(e4, w4.a, w4.blur, w4.sc, `translateY(${n2(w4.dy)}px)`);
    set(e4, 'color', rgb(mixc(PAL.acc, [255, 255, 255], w4.h)));
    set(e4, 'textShadow', glow(mixc(PAL.aA, [255, 255, 255], w4.h * .8), PAL.aB, lerp(1.0, 2.2, w4.h)));
  }
}

/* =====================================================================
   F  11.39-12.97  "no WhatsApp"; the chat tile swings up from below-left past the lens and settles; "do seu negócio."
   wraps round it; the picture dims to white; hard cut
   ===================================================================== */
function layoutF() {
  ['#f1', '#f2', '#f3', '#f4'].forEach(s => { L[s] = box($(s)); });
}
// tile flight (3D, perspective 1600): far below-left -> past the lens -> settles
const FZ = mono([[11.74, -2600], [11.80, -1500], [11.86, 420], [11.92, 520], [12.0, 330], [12.1, 120], [12.22, 10], [12.97, -40]]);
const FX = mono([[11.74, -420], [11.80, -300], [11.86, -60], [11.92, 40], [12.0, 30], [12.2, 20], [12.97, 26]]);
const FY = mono([[11.74, 620], [11.80, 480], [11.86, 190], [11.92, 60], [12.0, 20], [12.2, -5], [12.97, -12]]);
const FR = mono([[11.74, -38], [11.80, -30], [11.86, -12], [11.92, -6], [12.0, -4.5], [12.2, -3], [12.97, -1.2]]);
function frameF(t) {
  set($('#camF'), 'filter', blurF(mono([[11.39, 10], [11.46, 2], [11.52, 0]])(t)));
  tf($('#grpF'), `translate(540px,930px) scale(${n3(mono([[12.2, 1], [12.97, .965]], { s1: 'lin' })(t))})`);
  op($('#grpF'), 1 - .55 * sm(seg(t, 12.7, 12.95)));
  // text: "no" from blur; "WhatsApp" slides in from the right, smeared
  const f1 = $('#f1'), f2 = $('#f2'), f3 = $('#f3'), f4 = $('#f4');
  const up = xOut(3.2)(seg(t, 11.72, 12.06));                 // the pair moves up and right to make room
  const ax = lerp(-370, -175, up), ay = lerp(-210, -470, up);
  tf(f1, `translate(${n2(ax)}px,${n2(ay - 140)}px)`);
  set(f1, 'filter', blurF(mono([[11.36, 14], [11.45, 3], [11.5, 0]])(t)));
  op(f1, mono([[11.36, 0], [11.4, 1]])(t));
  const X2 = mono([[11.39, 640], [11.45, 210], [11.5, 60], [11.56, 8], [11.62, 0]], { s0: 'lin' });
  const v2 = vel(X2, t), sx2 = Math.min(34, Math.abs(v2) * .004);
  tf(f2, `translate(${n2(ax + X2(t) + lerp(0, -95, up))}px,${n2(ay)}px)`);
  $('#hbg2').setAttribute('stdDeviation', `${n2(sx2)} 0`);
  set(f2, 'filter', sx2 > .3 ? 'url(#hb2)' : 'none');
  op(f2, mono([[11.39, 0], [11.41, 1]])(t));
  show(f1, t >= 11.36); show(f2, t >= 11.39);
  // the tile
  const z = FZ(t), sc = 1600 / (1600 - Math.min(z, 1300));
  const on = t >= 11.74; show($('#tileF'), on);
  if (on) {
    const vz = vel(FZ, t), vx = vel(FX, t), vy = vel(FY, t);
    const speed = Math.hypot(vx, vy) * sc + Math.abs(vz) * .35;
    tf($('#tileF'), `translate3d(${n2(FX(t))}px,${n2(FY(t))}px,${n2(z)}px) rotateX(${n2(FR(t) * -.55)}deg) rotateY(${n2(FR(t) * .8)}deg) rotateZ(${n2(FR(t) * .55)}deg)`);
    set($('#tileF'), 'filter', blurF(mono([[11.74, 14], [11.84, 9], [11.92, 6], [12.0, 2], [12.1, 0]])(t) + gapBlur(speed) * .7));
    op($('#tileF'), mono([[11.74, 0], [11.78, 1]])(t));
  }
  // "do seu" / "negócio." wrap the tile's lower left
  [['#f3', 11.97, -500, 250], ['#f4', 12.06, -390, 380]].forEach(([s, t0, x, y]) => {
    const el = $(s), w = landW(el, t, t0, { b0: 12, tb: .1, s0: 1.1, ts: .26, dx: -80 });
    if (w) { wordFx(el, w.a, w.blur, w.sc, `translate(${n2(x + w.dx)}px,${n2(y)}px)`); set(el, 'transformOrigin', '0 50%'); }
  });
}
