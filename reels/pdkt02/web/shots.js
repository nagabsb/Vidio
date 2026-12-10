// ---------- PDKT 02: "PDKT 3 bulan, nggak pernah ketemu" ----------
// Solusi konkret + CTA follow. 8 kalimat -> 8 shot.

const ME = { cols: PAL.blue, dotCol: '#fff', hat: 'none' };
const HER = { cols: PAL.purple, dotCol: '#fff', hat: 'none' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 3) => shake(t * .35, a, 1, 2);

// teks multi-baris di dalam kotak
function wrapText(ctx, str, x, y, maxW, size, fill, weight, lh) {
  ctx.font = `${weight} ${size}px Poppins`;
  const words = str.split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  lines.forEach((l, i) => text(ctx, l, x, y + i * lh, size, fill, null, 0, 'Poppins', weight));
  return lines.length;
}


function roomBG(ctx, t, cam) {
  const g = ctx.createLinearGradient(0, -400, 0, 2200);
  g.addColorStop(0, '#131a2d');
  g.addColorStop(.55, '#1b2340');
  g.addColorStop(1, '#0c1020');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5080, 6000);

  applyCam(ctx, cam, .25);
  const gg = ctx.createRadialGradient(540, 480, 40, 540, 480, 950);
  gg.addColorStop(0, 'rgba(255,214,140,.15)');
  gg.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = gg; ctx.fillRect(-500, -500, 3000, 3000);

  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#090c16';
  ctx.fillRect(-600, 1580, 2300, 900);
  ctx.strokeStyle = 'rgba(120,140,200,.10)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-600, 1580); ctx.lineTo(1700, 1580); ctx.stroke();
}

// HP + layar chat
function phone(ctx, x, y, w, h, rot, screen, t, lt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  rrect(ctx, -w / 2, -h / 2, w, h, w * .13);
  ctx.fillStyle = '#0f121e'; ctx.fill();
  ctx.strokeStyle = '#3a4460'; ctx.lineWidth = 7; ctx.stroke();

  const sw = w * .86, sh = h * .82;
  rrect(ctx, -sw / 2, -sh / 2, sw, sh, w * .08);
  ctx.fillStyle = '#181d2e'; ctx.fill();

  ctx.fillStyle = '#232a41';
  ctx.fillRect(-sw / 2, -sh / 2, sw, sh * .12);
  circle(ctx, -sw / 2 + sw * .11, -sh / 2 + sh * .06, sw * .042);
  ctx.fillStyle = '#7a4bc4'; ctx.fill();
  text(ctx, 'dia', -sw / 2 + sw * .24, -sh / 2 + sh * .06, sw * .08, '#dfe4f5', null, 0, 'Poppins', 600, 'left');

  const L = -sw / 2 + sw * .06;   // kiri
  const R = sw / 2 - sw * .06;    // kanan
  const bw = sw * .62, bh = sh * .085;

  if (screen === 'chat') {
    // bubble bolak balik
    const rows = [
      { x: L, w: bw * .8, a: 1 }, { x: R - bw * .7, w: bw * .7, a: 1 },
      { x: L, w: bw * .9, a: .9 }, { x: R - bw * .6, w: bw * .6, a: .85 },
      { x: L, w: bw * .75, a: .8 }, { x: R - bw * .5, w: bw * .5, a: .7 },
    ];
    rows.forEach((r, i) => {
      ctx.globalAlpha = r.a;
      rrect(ctx, r.x, -sh * .26 + i * bh * 1.5, r.w, bh, bh * .45);
      ctx.fillStyle = r.x < 0 ? '#2b3350' : '#2f6cd4'; ctx.fill();
      ctx.globalAlpha = 1;
    });
  } else if (screen === 'excuse') {
    // alasan muncul satu-satu
    const items = ['lagi banyak kerjaan', 'belum siap', 'nanti aja'];
    items.forEach((s, i) => {
      const a = kf(t % 6, [[i * 1.4, 0], [i * 1.4 + .35, 1]]);
      if (a <= 0) return;
      ctx.save(); ctx.globalAlpha = a;
      rrect(ctx, L, -sh * .22 + i * bh * 1.7, bw * .95, bh, bh * .45);
      ctx.fillStyle = '#2b3350'; ctx.fill();
      text(ctx, s, L + bw * .47, -sh * .22 + i * bh * 1.7 + bh * .5, sw * .072, '#cfd6ea', null, 0, 'Poppins', 500);
      ctx.restore();
    });
  } else if (screen === 'send') {
    // pesan ajakan diketik lalu terkirim
    const typed = 'Sabtu pagi aku ke coffee shop deket kantor kamu. Ikut nggak?';
    const n = Math.floor(clamp(lt / 1.6) * typed.length);
    rrect(ctx, R - bw * .95, -sh * .18, bw * .95, bh * 3.4, bh * .45);
    ctx.fillStyle = '#2f6cd4'; ctx.fill();
    wrapText(ctx, typed.slice(0, n), R - bw * .90, -sh * .13, bw * .80, sw * .060, '#eaf0ff', 500, sw * .075);
    if (n >= typed.length) {
      const a = kf(lt, [[2.0, 0], [2.3, 1, backOut]]);
      ctx.save(); ctx.globalAlpha = a;
      text(ctx, '✓ terkirim', R - bw * .30, sh * .14, sw * .075, '#7ee08a', null, 0, 'Poppins', 600);
      ctx.restore();
    }
  }
  ctx.restore();
}

const SHOTS = [];

// 1 — 3 bulan, belum ketemu
SHOTS.push({ start: 0, end: 7.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 980 + hh[1] - lt * 8, z: 1 + lt * .03, r: Math.sin(t * .4) * .005 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 340, y: 1250, s: 420, face: { eyes: 'normal', look: [.4, 0], mouth: 'flat' }, arms: { L: [.45, -.85], R: { ik: [.55, -.6] } } }));
  phone(ctx, 730, 1120, 290, 580, -.1, 'chat', t, lt);
  const a = kf(lt, [[.5, 0], [1.0, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, '3 BULAN', 540, 480, 130, '#f2b52a', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'belum pernah ketemu', 540, 590, 58, '#a9b2cc', '#12060a', 8, 'Poppins', 600);
  ctx.restore();
} });

// 2 — selalu ada alasan
SHOTS.push({ start: 7.0, end: 14.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 920 + hh[1], z: 1.15, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  phone(ctx, 540, 920, 600, 1180, Math.sin(lt * .6) * .015, 'excuse', t, lt);
} });

// 3 — tes 1 kalimat
SHOTS.push({ start: 14.0, end: 19.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const a = kf(lt, [[.2, 0], [.6, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'TES 1 KALIMAT', 540, 820, 112, '#dfe4f5', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'buat tahu dia serius atau nggak', 540, 950, 56, '#a9b2cc', '#12060a', 8, 'Poppins', 600);
  ctx.restore();
  drawStick(ctx, C(ME, { x: 540, y: 1560, s: 340, face: { eyes: 'normal', mouth: 'flat' }, arms: { L: [.3, -.1], R: [.3, -.1] } }));
} });

// 4 — kirim kalimat ini
SHOTS.push({ start: 19.0, end: 28.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 930 + hh[1], z: 1.1, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  phone(ctx, 540, 930, 600, 1180, 0, 'send', t, lt);
} });

// 5 — tiga tanda
SHOTS.push({ start: 28.0, end: 38.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const rows = [
    ['dia nawarin waktu lain', 'SERIUS', '#7ee08a', '✓'],
    ['dia bilang nanti aja lagi', 'NGGAK', '#e0392f', '✕'],
    ['dia diem aja', 'JAWABANNYA', '#f2b52a', '—'],
  ];
  rows.forEach((r, i) => {
    const a = kf(lt, [[i * 2.6, 0], [i * 2.6 + .45, 1, backOut]]);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const y = 700 + i * 260;
    rrect(ctx, 90, y - 70, 900, 170, 28);
    ctx.fillStyle = 'rgba(30,38,64,.85)'; ctx.fill();
    ctx.strokeStyle = r[2]; ctx.lineWidth = 5; ctx.stroke();
    text(ctx, r[3], 175, y + 15, 76, r[2], null, 0, 'Poppins', 700);
    text(ctx, r[0], 270, y - 18, 50, '#dfe4f5', null, 0, 'Poppins', 600, 'left');
    text(ctx, r[1], 270, y + 40, 44, r[2], null, 0, 'Poppins', 700, 'left');
    ctx.restore();
  });
} });

// 6 — jangan ajak 2 kali
SHOTS.push({ start: 38.0, end: 44.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const a = kf(lt, [[.2, 0], [.6, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'JANGAN AJAK', 540, 760, 96, '#dfe4f5', '#12060a', 12, 'Poppins', 700);
  text(ctx, '2 KALI', 540, 900, 150, '#e0392f', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'satu kali cukup', 540, 1030, 58, '#a9b2cc', '#12060a', 8, 'Poppins', 600);
  ctx.restore();
  drawStick(ctx, C(ME, { x: 540, y: 1620, s: 360, face: { eyes: 'squint', mouth: 'flat' }, arms: { L: [.4, -.2], R: [.4, -.2] } }));
} });

// 7 — insight
SHOTS.push({ start: 44.0, end: 50.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const a = kf(lt, [[.2, 0], [.7, 1]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'yang mau,', 540, 700, 84, '#a9b2cc', '#12060a', 10, 'Poppins', 600);
  text(ctx, 'NYARI WAKTU', 540, 830, 116, '#7ee08a', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'yang nggak,', 540, 990, 84, '#a9b2cc', '#12060a', 10, 'Poppins', 600);
  text(ctx, 'NYARI ALASAN', 540, 1120, 116, '#e0392f', '#12060a', 12, 'Poppins', 700);
  ctx.restore();
} });

// 8 — CTA follow
SHOTS.push({ start: 50.0, end: 55.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 540, y: 1420, s: 400, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.9, -.7], R: [.9, -.7] } }));
  const a = kf(lt, [[.2, 0], [.6, 1, backOut]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'FOLLOW', 540, 700, 140, '#f2b52a', '#12060a', 14, 'Poppins', 700);
  text(ctx, 'buat tips PDKT lain', 540, 830, 66, '#dfe4f5', '#12060a', 8, 'Poppins', 600);
  text(ctx, 'yang nggak bikin lo nunggu terus', 540, 910, 50, '#a9b2cc', '#12060a', 6, 'Poppins', 500);
  ctx.restore();
} });
