// stick-figure-id engine — original canvas scenes (no third-party art code)
const W = 1080, H = 1920, FPS = 30;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const INK = '#221c22';
const SKILL = window.SKILL || 'stick-figure';

const BEATS = [];
if (typeof WORDS !== 'undefined') {
  for (const w of WORDS) {
    if (!BEATS.length || BEATS[BEATS.length - 1].i !== w.line) BEATS.push({ i: w.line, start: w.s, end: w.e });
    else BEATS[BEATS.length - 1].end = w.e;
  }
}
const DUR = Math.max(BEATS.length ? BEATS[BEATS.length - 1].end + 0.9 : 6, 4);
window.DUR = DUR;

function beatAt(t) {
  let idx = 0;
  for (let i = 0; i < BEATS.length; i++) if (t >= BEATS[i].start - 0.02) idx = i;
  const b = BEATS[idx] || { start: 0, end: DUR };
  return { idx, lt: t - b.start, b };
}
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function lerp(a, b, k) { return a + (b - a) * Math.max(0, Math.min(1, k)); }
function ease(k) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, k)), 3); }

function caption(t, y = H * 0.76, size = 88) {
  if (typeof WORDS === 'undefined' || !WORDS.length) return;
  let cur = null;
  for (const w of WORDS) if (w.s <= t) cur = w;
  if (!cur || !cur.w) return;
  const text = cur.w.toLowerCase();
  ctx.save();
  ctx.font = `900 ${size}px system-ui, "Segoe UI", sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.24; ctx.strokeStyle = 'rgba(18,14,20,.92)';
  const pop = ease((t - cur.s) / 0.16);
  ctx.translate(W / 2, y); ctx.scale(0.88 + 0.12 * pop, 0.88 + 0.12 * pop);
  ctx.strokeText(text, 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(text, 0, 0);
  ctx.restore();
}

function vignette() {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.78);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.38)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function grain(t) {
  ctx.save(); ctx.globalAlpha = 0.05; ctx.fillStyle = '#000';
  for (let i = 0; i < 80; i++) ctx.fillRect((i * 137.5 + t * 91) % W, (i * 251.3 + t * 57) % H, 3, 3);
  ctx.restore();
}

/* ---------------------------------------------------------------- stick */
function sky(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
}
function sun(x, y, r) {
  ctx.save(); ctx.fillStyle = 'rgba(255,226,140,.35)';
  ctx.beginPath(); ctx.arc(x, y, r * 1.7, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
function cloud(x, y, s, a) {
  ctx.save(); ctx.globalAlpha = a || 1; ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(x, y, 60 * s, 0, 7); ctx.arc(x + 70 * s, y + 10 * s, 48 * s, 0, 7);
  ctx.arc(x - 70 * s, y + 12 * s, 44 * s, 0, 7); ctx.arc(x, y + 30 * s, 55 * s, 0, 7); ctx.fill(); ctx.restore();
}
function sea(y, h, c1, c2) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(-200, y, W + 400, h);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 8;
  for (let i = 0; i < 5; i++) {
    const yy = y + 90 + i * 70; ctx.beginPath();
    for (let x = -100; x < W + 200; x += 160) { ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 40, yy - 12, x + 80, yy); }
    ctx.stroke();
  }
}
function deck(y) {
  ctx.fillStyle = '#c98a4b'; ctx.fillRect(-200, y, W + 400, H - y + 200);
  ctx.strokeStyle = '#9c6533'; ctx.lineWidth = 6;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-200, y + i * 46); ctx.lineTo(W + 200, y + i * 46); ctx.stroke(); }
  ctx.strokeStyle = '#7a4d24'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(W + 200, y); ctx.stroke();
}
function stick(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 150); ctx.lineTo(-40 - (o.legs || 0), 270);
  ctx.moveTo(6, 150); ctx.lineTo(44 + (o.legs || 0), 270); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, 160); ctx.stroke();
  const a1 = o.arm1 === undefined ? -0.9 : o.arm1, a2 = o.arm2 === undefined ? 0.7 : o.arm2;
  ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(Math.cos(a1) * 110, 70 + Math.sin(a1) * 110);
  ctx.moveTo(0, 70); ctx.lineTo(Math.cos(a2) * 110, 70 + Math.sin(a2) * 110); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -20, 92, 0, 7); ctx.fill(); ctx.stroke();
  drawFace(o.face || 'happy', -14, o.look);
  if (o.hat) { ctx.fillStyle = '#b00020'; ctx.beginPath(); ctx.arc(0, -92, 88, Math.PI, 0); ctx.fill(); ctx.fillRect(-90, -96, 180, 22); ctx.strokeRect(-90, -96, 180, 22); }
  ctx.restore();
}
function drawFace(kind, y, look) {
  ctx.save(); ctx.translate(0, y); ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  if (kind === 'scared') { ctx.beginPath(); ctx.arc(-26, -10, 11, 0, 7); ctx.arc(26, -10, 11, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 34, 16, 0, 7); ctx.fill(); }
  else if (kind === 'wow') { ctx.beginPath(); ctx.arc(-26, -12, 14, 0, 7); ctx.arc(26, -12, 14, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 30, 13, 0, 7); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(-26, -8, 9, 0, 7); ctx.arc(26, -8, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 22, 18, 0.15, Math.PI - 0.15); ctx.stroke(); }
  if (look === 'patch') {
    ctx.fillStyle = '#1c1c22'; ctx.beginPath(); ctx.ellipse(26, -8, 26, 20, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#1c1c22'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(4, -34); ctx.lineTo(52, 6); ctx.stroke();
  }
  ctx.restore();
}
function burst(x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * 7 + t * 2, q = r * (0.7 + 0.3 * Math.sin(t * 9 + i));
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * q * 0.55, Math.sin(a) * q * 0.55); ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); ctx.stroke();
  }
  ctx.restore();
}
function sceneStick(i, lt, t) {
  if (i <= 3 || i === 9) {
    sky('#8ed6ff', '#d9f3ff'); sun(830, 260, 90); cloud(200, 300, 1.1); cloud(650, 430, 0.8, 0.8);
    sea(920, 1000, '#2fb3c8', '#0b7285');
    if (i === 0) {
      ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(520, 1080); ctx.lineTo(490, 380); ctx.stroke();
      ctx.fillStyle = '#f5f1ea'; ctx.strokeStyle = INK; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(500, 420); ctx.quadraticCurveTo(730, 520, 490, 700); ctx.closePath(); ctx.fill(); ctx.stroke();
      stick(760, 700, 1.15, { hat: true, look: 'patch', face: 'wow', arm1: -1.2, arm2: 0.4 });
      ctx.save(); ctx.translate(250, 620); ctx.scale(1 + 0.03 * Math.sin(lt * 3), 1 + 0.03 * Math.sin(lt * 3));
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.font = '900 220px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); ctx.restore();
    } else if (i === 1) {
      deck(1290); stick(360, 980, 1.25, { hat: true, face: 'happy', legs: Math.sin(lt * 6) * 14 });
      stick(760, 1000, 1.15, { face: 'happy', arm1: -1.1 });
    } else if (i === 2) {
      deck(1290); stick(300, 980, 1.2, { face: 'scared', arm1: -2.2, arm2: -2, legs: 18 });
      stick(760, 980, 1.2, { face: 'scared', arm1: -1.2, arm2: 1.8, legs: 12 }); burst(520, 640, 120, lt);
    } else if (i === 3) {
      deck(1290); ctx.fillStyle = 'rgba(10,12,25,.88)'; ctx.fillRect(80, 1120, 420, 300);
      ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeRect(80, 1120, 420, 300);
      stick(820, 1000, 1.2, { face: 'scared', arm1: -2.4, arm2: 2.2 });
    } else {
      sky('#8ed6ff', '#ffe9c9'); sun(560, 420, 130); deck(1300);
      stick(540, 1010, 1.3, { hat: true, look: 'patch', face: 'happy' });
    }
  } else if (i <= 5) {
    sky('#0b1020', '#05070f');
    const k = Math.min(1, lt / 2.2);
    [[330, 820], [740, 820]].forEach(([x, y]) => {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.ellipse(x, y, 90 * (1 + 0.1 * k), 55 * (1 + 0.1 * k), 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#185abd'; ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.fill();
    });
    stick(540, 1080, 1.25, { face: 'blind', arm1: -1.5, arm2: 1.5 });
    if (i === 5) { burst(300, 700, 90, lt); burst(800, 660, 80, lt + 1); }
  } else if (i === 6) {
    sky('#0b1020', '#101a2e'); stick(540, 1050, 1.35, { hat: true, look: 'patch', face: 'wow', arm1: -1.6, arm2: 0.2 });
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(560, 980); ctx.quadraticCurveTo(700, 900, 760, 1000); ctx.stroke();
  } else if (i === 7) {
    sky('#0b1020', '#0a1224'); stick(540, 1060, 1.3, { hat: true, face: 'happy', look: 'patch' });
    ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.arc(760, 960, 170, 0, 7); ctx.fill();
  } else {
    sky('#d9f3ff', '#fff3d6'); sun(820, 300, 100); deck(1300);
    stick(340, 1000, 1.2, { face: 'wow', arm1: -1.4, arm2: 1.3 });
    stick(780, 1000, 1.2, { hat: true, look: 'patch', face: 'happy' }); burst(560, 640, 90, lt);
  }
}

/* ---------------------------------------------------------------- graph */
function sceneGraph(i, lt, t) {
  sky('#0d1117', '#161b22');
  const x0 = 140, y0 = 1480, w = 800, h = 980;
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2;
  for (let k = 0; k <= 5; k++) { const y = y0 - (h / 5) * k; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke(); }
  const pts = [[0, .12], [.18, .2], [.34, .3], [.5, .46], [.66, .62], [.82, .8], [1, .93]];
  const k = Math.min(1, (lt + 0.2) / Math.max(1.6, BEATS[i].end - BEATS[i].start));
  const seg = k * (pts.length - 1);
  const upto = Math.floor(seg), frac = seg - upto;
  ctx.strokeStyle = '#3fb950'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = '#3fb950'; ctx.shadowBlur = 30;
  ctx.beginPath();
  for (let p = 0; p <= Math.min(upto, pts.length - 1); p++) {
    const x = x0 + w * pts[p][0], y = y0 - h * pts[p][1];
    p === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  if (upto < pts.length - 1) {
    const a = pts[upto], b = pts[upto + 1];
    ctx.lineTo(x0 + w * lerp(a[0], b[0], frac), y0 - h * lerp(a[1], b[1], frac));
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  const last = k >= 1 ? pts[pts.length - 1] : null;
  if (last) { ctx.fillStyle = '#3fb950'; ctx.beginPath(); ctx.arc(x0 + w * last[0], y0 - h * last[1], 26, 0, 7); ctx.fill(); }
  const val = Math.round(87 * ease(k));
  ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.font = '900 240px system-ui';
  ctx.fillText(val + '%', x0 + w, 420);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.font = '600 52px system-ui';
  ctx.fillText('pertumbuhan', x0 + w, 500);
  caption(t, H * 0.86, 76);
}

/* ---------------------------------------------------------------- map */
function sceneMap(i, lt, t) {
  sky('#0a0f1a', '#101a2b');
  ctx.save(); ctx.translate(0, 40);
  ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 2;
  for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(W / 2 + k * 150, 300); ctx.lineTo(W / 2 + k * 30, 1500); ctx.stroke(); }
  for (let y = 400; y <= 1400; y += 110) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const cities = [[260, 1180], [540, 900], [820, 560]];
  cities.forEach(([x, y], n) => {
    ctx.fillStyle = n === 1 ? '#fff' : 'rgba(255,255,255,.75)';
    ctx.beginPath(); ctx.arc(x, y, n === 1 ? 18 : 12, 0, 7); ctx.fill();
  });
  const k = Math.min(1, (lt + 0.2) / Math.max(1.8, BEATS[i].end - BEATS[i].start));
  const path = new Path2D();
  path.moveTo(cities[0][0], cities[0][1]);
  path.quadraticCurveTo(380, 980, cities[1][0], cities[1][1]);
  path.quadraticCurveTo(700, 700, cities[2][0], cities[2][1]);
  ctx.strokeStyle = '#4da3ff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([26, 22]); ctx.lineDashOffset = -t * 90;
  ctx.stroke(path); ctx.setLineDash([]);
  if (k > 0.95) {
    const [px, py] = cities[2];
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(px, py - 20, 30, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px, py + 30); ctx.lineTo(px - 20, py - 6); ctx.lineTo(px + 20, py - 6); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  const eta = Math.max(0, Math.round(24 * (1 - k)));
  ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.font = '900 150px system-ui';
  ctx.fillText(eta + ' mnt', 80, 1300);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.font = '600 48px system-ui'; ctx.fillText('estimasi tiba', 84, 1360);
  caption(t, H * 0.88, 74);
}

/* ---------------------------------------------------------------- minimal */
function sceneMinimal(i, lt, t) {
  ctx.fillStyle = '#f5f1ea'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.lineCap = 'square';
  const x0 = 180, y0 = 1500, steps = 5, sw = 130, sh = 130;
  for (let s = 0; s < steps; s++) {
    ctx.beginPath(); ctx.moveTo(x0 + s * sw, y0 - s * sh); ctx.lineTo(x0 + s * sw + sw, y0 - s * sh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + s * sw + sw, y0 - s * sh); ctx.lineTo(x0 + s * sw + sw, y0 - (s + 1) * sh); ctx.stroke();
  }
  const k = Math.min(1, (lt + 0.1) / Math.max(1.6, BEATS[i].end - BEATS[i].start));
  const s = Math.min(steps - 1, Math.floor(k * steps));
  const fx = x0 + s * sw + sw * (k * steps - s), fy = y0 - s * sh - 24;
  const orbit = k > 0.92;
  const px = orbit ? x0 + steps * sw + Math.cos(lt * 4) * 46 : fx;
  const py = orbit ? y0 - steps * sh - 60 + Math.sin(lt * 4) * 46 : fy - Math.abs(Math.sin(k * Math.PI * steps)) * 46;
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.fill();
  if (orbit) { ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0 + steps * sw, y0 - steps * sh - 60, 46, 0, 7); ctx.stroke(); }
  caption(t, H * 0.84, 70);
}

/* ---------------------------------------------------------------- breakdown */
function sceneBreakdown(i, lt, t) {
  sky('#0f1218', '#1a2030');
  const cx = W / 2;
  const k = Math.min(1, (lt + 0.2) / Math.max(1.8, BEATS[i].end - BEATS[i].start));
  const layers = [
    { c: '#4da3ff', label: 'kamera' }, { c: '#3fb950', label: 'baterai' },
    { c: '#ffd166', label: 'layar' }, { c: '#b00020', label: 'casing' },
  ];
  layers.forEach((L, n) => {
    const y = 480 + n * 300 - ease(k) * n * 40;
    ctx.save(); ctx.translate(cx, y); ctx.rotate(-0.18);
    ctx.fillStyle = L.c; ctx.strokeStyle = '#0b0d12'; ctx.lineWidth = 8;
    rr(-190, -120, 380, 240, 26); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (k > 0.35) {
      ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + 210, y - 40); ctx.lineTo(cx + 380, y - 120); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '600 44px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(L.label, cx + 395, y - 118);
    }
  });
  caption(t, H * 0.88, 76);
}

/* ---------------------------------------------------------------- low poly */
function tri(x1, y1, x2, y2, x3, y3, c) {
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function sceneLowPoly(i, lt, t) {
  sky('#2b1e4a', '#ff8a5c');
  const cols = ['#3a2b5e', '#4b3675', '#5d4288', '#2b1e4a', '#6e4f9e'];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 300; y < 1900; y += 130) {
    for (let x = -60; x < W + 60; x += 160) {
      tri(x, y, x + 160, y, x + 80, y + 130, cols[Math.floor(rnd() * cols.length)]);
    }
  }
  tri(0, 1500, 540, 620, 1080, 1500, '#1b1230');
  tri(0, 1500, 540, 620, 300, 1500, '#241740');
  sun(760, 420, 90);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#000';
  for (let y = 0; y < H; y += 8) for (let x = (y / 8 % 2) * 4; x < W; x += 8) ctx.fillRect(x, y, 2, 2);
  ctx.restore();
  caption(t, H * 0.86, 62);
}

/* ---------------------------------------------------------------- minecraft */
function cube(x, y, s, top, side, front) {
  ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y - s * 0.5); ctx.lineTo(x + 2 * s, y); ctx.lineTo(x + s, y + s * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = side; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y + s * 0.5); ctx.lineTo(x + s, y + s * 1.5); ctx.lineTo(x, y + s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = front; ctx.beginPath(); ctx.moveTo(x + s, y + s * 0.5); ctx.lineTo(x + 2 * s, y); ctx.lineTo(x + 2 * s, y + s); ctx.lineTo(x + s, y + s * 1.5); ctx.closePath(); ctx.fill();
}
function sceneMinecraft(i, lt, t) {
  const night = i >= 5 ? 1 : i >= 3 ? 0.55 : 0;
  sky(i >= 5 ? '#0b132b' : i >= 3 ? '#5b6b8c' : '#79b7ff', i >= 5 ? '#1c2a4a' : i >= 3 ? '#c9a27a' : '#cfe9ff');
  if (night > 0) { ctx.fillStyle = `rgba(6,8,20,${night * 0.55})`; ctx.fillRect(0, 0, W, H); }
  if (i >= 5) {
    let seed = 5;
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let n = 0; n < 70; n++) {
      ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 2 + n));
      ctx.fillStyle = '#fff'; ctx.fillRect(rnd() * W, rnd() * 900, 3, 3);
    }
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = i >= 5 ? '#2e6b34' : '#4caf50'; ctx.fillRect(0, 1380, W, 540);
  ctx.fillStyle = i >= 5 ? '#255a2a' : '#3d8f40'; ctx.fillRect(0, 1380, W, 40);

  const k = Math.min(1, (lt + 0.25) / Math.max(1.8, BEATS[i].end - BEATS[i].start));
  const total = 26, show = Math.max(0, Math.round(total * k));
  for (let n = 0; n < show; n++) {
    const row = Math.floor(n / 6), col = n % 6;
    cube(240 + col * 100 - row * 50, 1240 - row * 50, 46, '#8d6e63', '#6d4c41', '#795548');
  }
  if (show >= 18) {
    for (let n = 0; n < 4; n++) cube(300 + n * 90, 1010, 46, '#b00020', '#8c0018', '#a3001b');
    cube(450, 960, 46, '#b00020', '#8c0018', '#a3001b');
  }
  if (i >= 6) {
    // campfire
    const fx = 760, fy = 1360;
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(fx - 60, fy, 120, 16);
    ctx.fillStyle = '#ff8a00';
    ctx.beginPath(); ctx.moveTo(fx, fy - 90 - Math.sin(t * 9) * 12);
    ctx.quadraticCurveTo(fx + 46, fy - 30, fx, fy); ctx.quadraticCurveTo(fx - 46, fy - 30, fx, fy - 90 - Math.sin(t * 9) * 12); ctx.fill();
    ctx.fillStyle = 'rgba(255,170,60,.28)'; ctx.beginPath(); ctx.arc(fx, fy - 40, 170 + Math.sin(t * 5) * 10, 0, 7); ctx.fill();
    // smoke
    ctx.strokeStyle = 'rgba(220,220,220,.5)'; ctx.lineWidth = 8;
    for (let s = 0; s < 3; s++) {
      ctx.beginPath(); ctx.arc(500 + Math.sin(t * 2 + s) * 20, 900 - s * 70 - (t * 30 % 70), 26, 0, 7); ctx.stroke();
    }
  }
  if (i === 3 || i === 4) {
    ctx.strokeStyle = 'rgba(200,225,255,.75)'; ctx.lineWidth = 4;
    for (let n = 0; n < 60; n++) {
      const x = (n * 173 + t * 700) % W, y = (n * 97 + t * 1400) % 1300;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y + 46); ctx.stroke();
    }
  }
  caption(t, H * 0.87, 64);
}

/* ---------------------------------------------------------------- kurzgesagt */
function sceneKurz(i, lt, t) {
  sky('#05060f', '#101a3a');
  let seed = 11;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let n = 0; n < 140; n++) {
    const x = rnd() * W, y = rnd() * 1200, r = rnd() * 2.6 + 0.6;
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + n));
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const g = ctx.createRadialGradient(540, 760, 40, 540, 760, 320);
  g.addColorStop(0, '#7ee8ff'); g.addColorStop(0.55, '#2f7fd0'); g.addColorStop(1, '#0a2a5e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(540, 760, 300, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(126,232,255,.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(540, 760, 430, 120, -0.35, 0, 7); ctx.stroke();
  const tags = [['planet', 200, 500], ['orbit', 800, 1000], ['bintang', 720, 430]];
  tags.forEach(([s, x, y], n) => {
    const a = Math.min(1, Math.max(0, lt * 1.2 - n * 0.5));
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y + 30); ctx.lineTo(x + 40, y + 90); ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.font = '700 44px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(s, x, y);
    ctx.globalAlpha = 1;
  });
  caption(t, H * 0.87, 70);
}

/* ---------------------------------------------------------------- dan koe */
function branch(x, y, ang, len, depth, grow, t) {
  if (depth === 0 || len < 6) {
    if (grow > 0.9) {
      ctx.fillStyle = 'rgba(255,209,102,.9)';
      ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill();
    }
    return;
  }
  const k = Math.min(1, grow * 1.35 - (5 - depth) * 0.12);
  if (k <= 0) return;
  const nx = x + Math.cos(ang) * len * k, ny = y + Math.sin(ang) * len * k;
  ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(0.7, depth * 0.55);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
  branch(nx, ny, ang - 0.42, len * 0.72, depth - 1, grow, t);
  branch(nx, ny, ang + 0.38, len * 0.7, depth - 1, grow, t);
}
function sceneDanKoe(i, lt, t) {
  ctx.fillStyle = '#f7f4ee'; ctx.fillRect(0, 0, W, H);
  const k = Math.min(1, (lt + 0.15) / Math.max(2, BEATS[i].end - BEATS[i].start));
  ctx.save(); ctx.translate(W / 2, H * 0.9);
  branch(0, 0, -Math.PI / 2, 260, 7, k, t);
  ctx.restore();
  ctx.fillStyle = '#111'; ctx.font = '600 46px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('satu ide, bercabang', W / 2, 180);
  caption(t, H * 0.83, 66);
}

const SCENES = { 'stick-figure': sceneStick, graph: sceneGraph, 'map-route': sceneMap, minimalistic: sceneMinimal, breakdown: sceneBreakdown, 'low-poly': sceneLowPoly, minecraft: sceneMinecraft, kurzgesagt: sceneKurz, 'dan-koe': sceneDanKoe };

window.renderAt = function (t) {
  const { idx, lt } = beatAt(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.save();
  const zoom = 1.03 + 0.02 * Math.sin(t * 0.7);
  const dx = Math.sin(t * 1.1) * 8, dy = Math.cos(t * 0.9) * 6;
  ctx.translate(W / 2 + dx, H / 2 + dy); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
  (SCENES[SKILL] || sceneStick)(idx, lt, t);
  ctx.restore();
  vignette(); grain(t);
  return true;
};
