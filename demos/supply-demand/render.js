// Motion graphics demo: supply vs demand. node render.js [out.mp4] | node render.js --sheet out.png
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { spawn } = require('child_process');
const { once } = require('events');
const fs = require('fs'), path = require('path');
const F = path.dirname(require.resolve('@fontsource/montserrat/package.json')) + '/files/';
// One family per subset, so Cyrillic and Latin both resolve.
for (const w of [500, 700]) for (const s of ['cyrillic', 'latin'])
  GlobalFonts.registerFromPath(`${F}montserrat-${s}-${w}-normal.woff2`, `M${w}${s}`);
const font = (w, s) => `${s}px M${w}cyrillic, M${w}latin`;

const W = 1920, H = 1080, FPS = 60, DUR = 13, BASE = 830, BW = 240, XD = 690, XS = 1230;
const c = createCanvas(W, H), g = c.getContext('2d');
const cl = (x) => Math.max(0, Math.min(1, x));
const p = (t, a, d) => cl((t - a) / d);
const out = (x) => 1 - Math.pow(1 - x, 4);
const io = (x) => (x < .5 ? 4 * x ** 3 : 1 - Math.pow(-2 * x + 2, 3) / 2);
const spring = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * Math.cos(9 * x) * (1 - x));
const mix = (a, b, k) => a + (b - a) * k;
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, h / 2, w / 2))); };

function bg(t) {
  g.fillStyle = '#060607'; g.fillRect(0, 0, W, H);
  const r = g.createRadialGradient(W / 2 + Math.sin(t * .5) * 60, 470, 0, W / 2, 470, 1050);
  r.addColorStop(0, '#202126'); r.addColorStop(1, '#060607');
  g.fillStyle = r; g.fillRect(0, 0, W, H);
}
function headline(t, a, b, parts) {
  const i = out(p(t, a, .7)), o = io(p(t, b, .4)), al = i * (1 - o);
  if (al <= 0) return;
  g.save(); g.globalAlpha = al; g.font = font(700, 66); g.textAlign = 'left';
  const ws = parts.map(([s]) => g.measureText(s).width);
  let x = (W - ws.reduce((m, n) => m + n, 0)) / 2;
  const y = 165 + (1 - i) * 40 - o * 30;
  parts.forEach(([s, col], k) => { g.fillStyle = col || '#fff'; g.fillText(s, x, y); x += ws[k]; });
  g.restore();
}
function label(s, x, a, al) {
  g.save(); g.globalAlpha = al * out(p(a, 0, 1)); g.font = font(500, 40); g.textAlign = 'center';
  g.fillStyle = '#a9abb3'; g.fillText(s, x, BASE + 68); g.restore();
}
function bar(x, h, alpha) {
  if (h < 1 || alpha <= 0) return;
  g.save(); g.globalAlpha = alpha;
  g.shadowColor = 'rgba(255,255,255,.22)'; g.shadowBlur = 60;
  const q = g.createLinearGradient(0, BASE - h, 0, BASE);
  q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#8e9098');
  g.fillStyle = q; rr(x - BW / 2, BASE - h, BW, h, 26); g.fill(); g.restore();
}
const TH = 62, GAP = 8, N = 8;
function tile(x, y, alpha, red) {
  g.save(); g.globalAlpha = alpha;
  const q = g.createLinearGradient(0, y, 0, y + TH);
  const k = red;
  q.addColorStop(0, `rgb(${mix(92, 255, k)},${mix(94, 72, k)},${mix(104, 72, k)})`);
  q.addColorStop(1, `rgb(${mix(62, 205, k)},${mix(64, 32, k)},${mix(72, 44, k)})`);
  if (k > 0) { g.shadowColor = `rgba(255,50,60,${.4 * k})`; g.shadowBlur = 34; }
  g.fillStyle = q; rr(x - BW / 2, y, BW, TH, 16); g.fill();
  g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.92)';
  g.beginPath(); g.moveTo(x - 10, y + TH / 2 - 14); g.lineTo(x + 15, y + TH / 2); g.lineTo(x - 10, y + TH / 2 + 14); g.closePath(); g.fill();
  g.restore();
}
const T2 = 4, T3 = 8.4;
function bars(t) {
  const ex = io(p(t, T3, .7)), al = 1 - ex;
  if (al <= 0) return;
  g.save(); g.translate(0, ex * 60);
  g.globalAlpha = al * out(p(t, .1, .8)) * .22; g.fillStyle = '#fff';
  const lw = 1000 * out(p(t, .1, .9)); g.fillRect(W / 2 - lw / 2, BASE + 6, lw, 2); g.globalAlpha = 1;
  bar(XD, 400 * spring(p(t, .5, 1.3)), al);
  label('Спрос', XD, p(t, .8, .6), al); label('Предложение', XS, p(t, 1.3, .6), al);
  for (let i = 0; i < N; i++) {
    const a = i === 0 ? 1.1 : T2 + .35 + (i - 1) * .3, k = p(t, a, .5);
    if (k <= 0) continue;
    const y = BASE - TH - i * (TH + GAP), e = k < .6 ? (k / .6) ** 2 : 1 - .05 * Math.sin((k - .6) / .4 * Math.PI);
    tile(XS, mix(Math.max(y - 260, 225), y, e), al * cl(k * 4), io(p(t, T2 + 1.9, .8)));
  }
  g.restore();
}
function chart(t) {
  const t0 = T3 + .55, a = out(p(t, t0, .6)) * (1 - io(p(t, DUR - .5, .5)));
  if (a <= 0) return;
  const x0 = 420, x1 = 1500, y0 = 330, y1 = 770, f = (u) => mix(y0, y1, 1 / (1 + Math.exp(-7 * (u - .42))));
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(255,255,255,.08)';
  for (let i = 0; i < 4; i++) g.fillRect(x0, BASE - i * 170, x1 - x0, 2);
  const k = io(p(t, t0 + .3, 2)), pts = [];
  for (let i = 0; i <= 160; i++) { const u = i / 160 * k; pts.push([mix(x0, x1, u), f(u)]); }
  const [ex, ey] = pts[160];
  const line = () => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  const q = g.createLinearGradient(0, y0, 0, BASE); q.addColorStop(0, 'rgba(255,64,72,.34)'); q.addColorStop(1, 'rgba(255,64,72,0)');
  line(); g.lineTo(ex, BASE); g.lineTo(x0, BASE); g.closePath(); g.fillStyle = q; g.fill();
  line(); g.lineWidth = 10; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#ff4850'; g.shadowColor = 'rgba(255,60,70,.8)'; g.shadowBlur = 36; g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(ex, ey, 15 + 2 * Math.sin(t * 6), 0, 7); g.fill();
  g.shadowBlur = 0; g.font = font(500, 36); g.fillStyle = '#a9abb3';
  g.textAlign = 'left'; g.fillText('Было мало роликов', x0, BASE + 62);
  g.textAlign = 'right'; g.globalAlpha = a * out(p(t, t0 + 1.6, .6)); g.fillText('Стало много', x1, BASE + 62);
  g.restore();
}
function frame(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); bg(t);
  const z = 1 + .035 * t / DUR; g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2);
  headline(t, .3, T2 - .3, [['Спрос большой, '], ['роликов мало', '#8f929c']]);
  headline(t, T2 + .1, T3 - .1, [['Но роликов становится '], ['больше', '#ff4850']]);
  headline(t, T3 + .4, DUR - .5, [['Просмотров на ролик '], ['всё меньше', '#ff4850']]);
  bars(t); chart(t);
}
(async () => {
  if (process.argv[2] === '--sheet') {
    const ts = [.8, 1.5, 3, 4.9, 6, 7.8, 8.8, 10, 12], s = createCanvas(1920, 1080), q = s.getContext('2d');
    ts.forEach((t, i) => { frame(t); q.drawImage(c, i % 3 * 640, (i / 3 | 0) * 360, 640, 360); });
    return fs.writeFileSync(process.argv[3], s.toBuffer('image/png'));
  }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', FPS, '-i', '-',
    '-vf', 'noise=alls=3:allf=t', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', process.argv[2] || 'out.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < DUR * FPS; i++) { frame(i / FPS); if (!ff.stdin.write(Buffer.from(c.data()))) await once(ff.stdin, 'drain'); }
  ff.stdin.end(); await once(ff, 'close');
})();
