// ---------- PDKT 01: "Stop nanya lagi apa" ----------
// 8 kalimat script -> 8 shot. Adegan mengikuti isi kalimat.

const ME = { cols: PAL.blue, dotCol: '#fff' };
const HER = { cols: PAL.purple, dotCol: '#fff' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 3) => shake(t * .35, a, 1, 2);

// latar kamar gelap
function roomBG(ctx, t, cam) {
  const g = ctx.createLinearGradient(0, -400, 0, 2200);
  g.addColorStop(0, '#141a2e');
  g.addColorStop(.55, '#1c2440');
  g.addColorStop(1, '#0d1120');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5080, 6000);

  applyCam(ctx, cam, .25);
  const gg = ctx.createRadialGradient(540, 520, 40, 540, 520, 900);
  gg.addColorStop(0, 'rgba(255,214,140,.16)');
  gg.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = gg; ctx.fillRect(-500, -500, 3000, 3000);

  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#0a0d18';
  ctx.fillRect(-600, 1560, 2300, 900);
  ctx.strokeStyle = 'rgba(120,140,200,.12)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-600, 1560); ctx.lineTo(1700, 1560); ctx.stroke();
}

// HP dengan layar chat
function phone(ctx, x, y, w, h, rot, screen, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  rrect(ctx, -w / 2, -h / 2, w, h, w * .13);
  ctx.fillStyle = '#10131f'; ctx.fill();
  ctx.strokeStyle = '#3a4460'; ctx.lineWidth = 7; ctx.stroke();

  const sw = w * .86, sh = h * .82;
  rrect(ctx, -sw / 2, -sh / 2, sw, sh, w * .08);
  ctx.fillStyle = '#1b2033'; ctx.fill();

  ctx.fillStyle = '#242b42';
  ctx.fillRect(-sw / 2, -sh / 2, sw, sh * .13);
  circle(ctx, -sw / 2 + sw * .12, -sh / 2 + sh * .065, sw * .045);
  ctx.fillStyle = '#7a4bc4'; ctx.fill();
  text(ctx, 'dia', -sw / 2 + sw * .26, -sh / 2 + sh * .065, sw * .085, '#dfe4f5', null, 0, 'Poppins', 600, 'left');

  if (screen === 'empty') {
    text(ctx, 'Aktif 2 menit lalu', 0, sh * .12, sw * .085, '#6f7794', null, 0, 'Poppins', 500);
  } else if (screen === 'hehe') {
    rrect(ctx, -sw * .30, sh * .02, sw * .60, sh * .12, sw * .06);
    ctx.fillStyle = '#2b3350'; ctx.fill();
    text(ctx, 'hehe', 0, sh * .08, sw * .11, '#e6eaf7', null, 0, 'Poppins', 600);
  } else if (screen === 'long') {
    for (let i = 0; i < 3; i++) {
      rrect(ctx, -sw * .40, -sh * .10 + i * sh * .15, sw * (.55 + (i % 2) * .2), sh * .10, sw * .05);
      ctx.fillStyle = '#2f6cd4'; ctx.fill();
    }
  }
  ctx.restore();
}

const SHOTS = [];

// 1 — HOOK: chat kosong, "Aktif 2 menit lalu"
SHOTS.push({ start: 0, end: 5.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 980 + hh[1] - lt * 12, z: 1 + lt * .04, r: Math.sin(t * .4) * .005 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, {
    x: 380, y: 1240, s: 430,
    face: { eyes: 'normal', look: [.5, 0], mouth: 'flat', browOne: lt > 2 ? -1 : 0 },
    arms: { L: [.45, -.9], R: { ik: [.55, -.62] } },
  }));
  phone(ctx, 700, 1080, 300, 600, -.12, 'empty', t);
} });

// 2 — dia bales hehe, lo kirim tiga paragraf
SHOTS.push({ start: 5.2, end: 11.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2.5);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.12 + lt * .05, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  phone(ctx, 540, 900, 560, 1120, Math.sin(lt * .8) * .02, lt > 2.4 ? 'hehe' : 'long', t);
} });

// 3 — "Terus lo mikir dia nggak tertarik. SALAH."
SHOTS.push({ start: 11.0, end: 15.4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.2, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, {
    x: 540, y: 1300, s: 620,
    face: { eyes: lt > 1.6 ? 'wide' : 'normal', look: [0, .2], mouth: lt > 1.6 ? 'o' : 'flat' },
    arms: { L: [.5, -.3], R: [.5, -.3] },
  }));
  const a = kf(lt, [[2.2, 0], [2.5, 1, backOut]]);
  if (a > 0) {
    ctx.save(); ctx.globalAlpha = a;
    text(ctx, 'SALAH', 540, 620, 150, '#e0392f', '#12060a', 14, 'Poppins', 700);
    ctx.restore();
  }
} });

// 4 — "dia cuma nggak tahu harus jawab apa"
SHOTS.push({ start: 15.4, end: 19.2, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 940, z: 1.1, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(HER, {
    x: 540, y: 1260, s: 560,
    face: { eyes: 'squint', look: [0, .1], mouth: 'flat' },
    arms: { L: [.7, .5], R: [.7, .5] },
  }));
  const a = kf(lt, [[.4, 0], [.9, 1]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, '?', 800, 780, 170, '#f2b52a', '#12060a', 12, 'Poppins', 700);
  ctx.restore();
} });

// 5 — "waktu lo cerita hal yang lo suka, dia balas panjang"
SHOTS.push({ start: 19.2, end: 25.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 950, z: 1.05, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 280, y: 1240, s: 400, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.3, -.2], R: [.9, -.4] } }));
  drawStick(ctx, C(HER, { x: 800, y: 1240, s: 400, flip: -1, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.3, -.2], R: [.9, -.4] } }));
  phone(ctx, 540, 880, 420, 840, 0, 'long', t);
} });

// 6 — "waktu lo nanya lagi apa, dia balas hehe"
SHOTS.push({ start: 25.4, end: 30.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 950, z: 1.05, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 280, y: 1240, s: 400, face: { eyes: 'normal', mouth: 'flat' }, arms: { L: [.3, -.2], R: [.9, -.4] } }));
  drawStick(ctx, C(HER, { x: 800, y: 1240, s: 400, flip: -1, face: { eyes: 'squint', mouth: 'flat' }, arms: { L: [.3, -.2], R: [.9, -.4] } }));
  phone(ctx, 540, 880, 420, 840, 0, 'hehe', t);
} });

// 7 — "bedanya bukan di dia, bedanya di lo yang nanya"
SHOTS.push({ start: 30.4, end: 35.6, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.15, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 540, y: 1300, s: 600, face: { eyes: 'normal', look: [0, -.3], mouth: 'flat' }, arms: { L: [.35, -.1], R: [.35, -.1] } }));
  const a = kf(lt, [[.3, 0], [.8, 1]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'BUKAN DI DIA', 540, 560, 92, '#dfe4f5', '#12060a', 10, 'Poppins', 700);
  ctx.restore();
} });

// 8 — penutup insight
SHOTS.push({ start: 35.6, end: 40.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 960, z: 1.0, r: 0 };
  roomBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(ME, { x: 540, y: 1420, s: 380, face: { eyes: 'normal', mouth: 'flat' }, arms: { L: [.25, -.05], R: [.25, -.05] } }));
  const a = kf(lt, [[.2, 0], [.7, 1]]);
  ctx.save(); ctx.globalAlpha = a;
  text(ctx, 'orang males', 540, 700, 96, '#dfe4f5', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'DITANYA', 540, 830, 130, '#f2b52a', '#12060a', 12, 'Poppins', 700);
  text(ctx, 'bukan males jawab', 540, 970, 68, '#a9b2cc', '#12060a', 8, 'Poppins', 600);
  ctx.restore();
} });
