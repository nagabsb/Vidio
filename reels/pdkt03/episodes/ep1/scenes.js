// PDKT Rebel style — mengikuti referensi @pdkt_rebel (DfozkCOx8FS)
// Kamar malam: dinding navy, jendela kusen coklat + gorden marun, lampu meja krem, lantai kayu.
// Karakter: cowok sawo matang, poni rata + aksen biru, hoodie biru royal, outline putih (stiker).
// Panel chat melayang di atas kepala. Teks besar putih outline hitam di bawah.
window.buildEpisode = (world, S) => {
  const { E, tr, scene, ov, camera, during, eout } = S;

  const INK = '#141018';
  const SKIN = '#c98d63', SKIN_D = '#a06c47';
  const HOOD = '#2f6fd8', HOOD_D = '#1f4fa8';
  const HAIR = '#15121c';
  const BLUE = '#3fa9f5';
  const FLOOR = 1440;

  function room(sc, mood) {
    const g = sc.cam;
    E('rect', { x: 0, y: 0, width: 1080, height: FLOOR, fill: '#1e2a4a' }, g);
    const wg = E('linearGradient', { id: 'wallg-' + mood, x1: 0, y1: 0, x2: 0, y2: 1 }, sc.defs);
    E('stop', { offset: 0, 'stop-color': '#243356' }, wg);
    E('stop', { offset: 1, 'stop-color': '#141d33' }, wg);
    E('rect', { x: 0, y: 0, width: 1080, height: FLOOR, fill: `url(#wallg-${mood})` }, g);

    E('rect', { x: 0, y: FLOOR, width: 1080, height: 1920 - FLOOR, fill: '#3a2a1e' }, g);
    for (let i = 0; i < 5; i++)
      E('line', { x1: 0, y1: FLOOR + 30 + i * 100, x2: 1080, y2: FLOOR + 30 + i * 100, stroke: '#2a1d14', 'stroke-width': 4 }, g);

    const wx = 60, wy = 300, ww = 300, wh = 400;
    E('rect', { x: wx - 16, y: wy - 16, width: ww + 32, height: wh + 32, rx: 8, fill: '#6b4630' }, g);
    E('rect', { x: wx, y: wy, width: ww, height: wh, fill: '#0d1626' }, g);
    E('circle', { cx: wx + ww * .72, cy: wy + 90, r: 42, fill: '#f7f3e4' }, g);
    [[.2, .22, 4], [.35, .15, 3], [.55, .3, 3.5], [.8, .18, 3], [.15, .5, 3]].forEach(([fx, fy, r]) =>
      E('circle', { cx: wx + ww * fx, cy: wy + wh * fy, r, fill: '#f7f3e4', opacity: .85 }, g));
    E('line', { x1: wx + ww / 2, y1: wy, x2: wx + ww / 2, y2: wy + wh, stroke: '#6b4630', 'stroke-width': 12 }, g);
    E('line', { x1: wx, y1: wy + wh / 2, x2: wx + ww, y2: wy + wh / 2, stroke: '#6b4630', 'stroke-width': 12 }, g);
    E('path', { d: `M${wx - 30},${wy - 20} q40,${wh * .5} 10,${wh + 40} l-70,0 q30,-${wh * .5} 0,-${wh + 40} z`, fill: '#7d2138' }, g);

    const lx = 900, ly = 1180;
    E('circle', { cx: lx, cy: ly - 130, r: 260, fill: 'rgba(255,214,140,.13)' }, g);
    E('rect', { x: lx - 110, y: ly + 130, width: 220, height: 90, rx: 6, fill: '#5a3b28' }, g);
    E('rect', { x: lx - 16, y: ly - 40, width: 32, height: 175, fill: '#7a5236' }, g);
    E('path', { d: `M${lx - 110},${ly - 60} q110,-90 220,0 z`, fill: '#f2e2bd' }, g);
    E('rect', { x: lx - 110, y: ly - 60, width: 220, height: 16, fill: '#d9c69c' }, g);

    E('rect', { x: 250, y: 1240, width: 580, height: 240, rx: 22, fill: '#1d4a52' }, g);
    E('rect', { x: 300, y: 1210, width: 480, height: 90, rx: 40, fill: '#f2ede0' }, g);
    for (let i = 0; i < 3; i++)
      E('line', { x1: 270, y1: 1310 + i * 55, x2: 810, y2: 1310 + i * 55, stroke: '#173c43', 'stroke-width': 6 }, g);
  }

  function guy(g, x, y, s, o = {}) {
    const { eyes = 'normal', mouth = 'smile', sweat = false, shrug = false, look = 0 } = o;
    const G = E('g', { transform: `translate(${x},${y}) scale(${s})` }, g);
    const OL = (tag, attrs) => E(tag, Object.assign({}, attrs, { fill: '#fff', stroke: '#fff', 'stroke-width': 22, 'stroke-linejoin': 'round' }), G);
    const F = (tag, attrs) => E(tag, attrs, G);

    OL('path', { d: 'M-150,120 q-30,-210 30,-250 q120,-70 240,0 q60,40 30,250 z' });
    F('path', { d: 'M-150,120 q-30,-210 30,-250 q120,-70 240,0 q60,40 30,250 z', fill: HOOD });
    F('path', { d: 'M-150,120 q-30,-210 30,-250 q60,-35 120,-35 l0,285 z', fill: HOOD_D, opacity: .45 });
    F('path', { d: 'M-90,60 q90,60 180,0 l0,60 q-90,50 -180,0 z', fill: HOOD_D, opacity: .55 });
    F('line', { x1: -30, y1: -120, x2: -22, y2: 20, stroke: '#f2f4f8', 'stroke-width': 11, 'stroke-linecap': 'round' });
    F('line', { x1: 30, y1: -120, x2: 22, y2: 20, stroke: '#f2f4f8', 'stroke-width': 11, 'stroke-linecap': 'round' });

    const armR = shrug ? 'M120,-90 q90,-30 110,-90' : 'M120,-70 q100,40 130,130';
    const armL = shrug ? 'M-120,-90 q-90,-30 -110,-90' : 'M-120,-70 q-100,40 -130,130';
    OL('path', { d: armL, fill: 'none', stroke: '#fff', 'stroke-width': 46, 'stroke-linecap': 'round' });
    F('path', { d: armL, fill: 'none', stroke: HOOD, 'stroke-width': 38, 'stroke-linecap': 'round' });
    OL('path', { d: armR, fill: 'none', stroke: '#fff', 'stroke-width': 46, 'stroke-linecap': 'round' });
    F('path', { d: armR, fill: 'none', stroke: HOOD, 'stroke-width': 38, 'stroke-linecap': 'round' });
    const hR = shrug ? [230, -180] : [250, 60];
    const hL = shrug ? [-230, -180] : [-250, 60];
    [[hL[0], hL[1]], [hR[0], hR[1]]].forEach(([hx, hy]) => {
      OL('circle', { cx: hx, cy: hy, r: 30 });
      F('circle', { cx: hx, cy: hy, r: 30, fill: SKIN });
    });

    OL('ellipse', { cx: 0, cy: -270, rx: 132, ry: 138 });
    F('ellipse', { cx: 0, cy: -270, rx: 132, ry: 138, fill: SKIN });

    [[-128, -265], [128, -265]].forEach(([ex, ey]) => {
      OL('circle', { cx: ex, cy: ey, r: 26 });
      F('circle', { cx: ex, cy: ey, r: 26, fill: SKIN_D });
    });

    OL('path', { d: 'M-140,-300 q0,-150 140,-150 q140,0 140,150 q-30,-70 -70,-88 q-70,-24 -140,0 q-40,18 -70,88 z' });
    F('path', { d: 'M-140,-300 q0,-150 140,-150 q140,0 140,150 q-30,-70 -70,-88 q-70,-24 -140,0 q-40,18 -70,88 z', fill: HAIR });
    F('path', { d: 'M62,-352 q56,4 74,52 q-44,-30 -80,-20 z', fill: BLUE });

    const browY = -320;
    if (eyes === 'wide') {
      F('path', { d: `M-88,${browY - 16} q34,-22 66,-4`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
      F('path', { d: `M22,${browY - 20} q34,-18 66,0`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
    } else if (eyes === 'squint') {
      F('path', { d: `M-88,${browY} q34,14 66,0`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
      F('path', { d: `M22,${browY} q34,14 66,0`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
    } else {
      F('path', { d: `M-92,${browY - 6} q34,-16 68,-2`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
      F('path', { d: `M24,${browY - 8} q34,-14 68,2`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' });
    }

    const ex1 = -56 + look * 10, ex2 = 56 + look * 10, ey = -272;
    if (eyes === 'happy') {
      [ex1, ex2].forEach(ex => F('path', { d: `M${ex - 26},${ey} q26,-30 52,0`, fill: 'none', stroke: INK, 'stroke-width': 16, 'stroke-linecap': 'round' }));
    } else if (eyes === 'squint') {
      [ex1, ex2].forEach(ex => F('path', { d: `M${ex - 26},${ey} q26,22 52,0`, fill: 'none', stroke: INK, 'stroke-width': 16, 'stroke-linecap': 'round' }));
    } else {
      const r = eyes === 'wide' ? 26 : 22;
      [ex1, ex2].forEach(ex => {
        F('circle', { cx: ex, cy: ey, r, fill: INK });
        F('circle', { cx: ex + r * .32, cy: ey - r * .36, r: r * .34, fill: '#fff' });
      });
    }

    F('path', { d: 'M-6,-248 q10,20 -12,24', fill: 'none', stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' });
    F('ellipse', { cx: -92, cy: -228, rx: 26, ry: 16, fill: '#e8756b', opacity: .55 });
    F('ellipse', { cx: 92, cy: -228, rx: 26, ry: 16, fill: '#e8756b', opacity: .55 });

    if (mouth === 'smile') F('path', { d: 'M-30,-206 q30,26 60,0', fill: 'none', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' });
    else if (mouth === 'open') F('ellipse', { cx: 0, cy: -200, rx: 30, ry: 24, fill: '#3a1a22' });
    else if (mouth === 'frown') F('path', { d: 'M-30,-198 q30,-24 60,0', fill: 'none', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' });
    else F('line', { x1: -26, y1: -204, x2: 26, y2: -204, stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round' });

    if (sweat) F('path', { d: 'M132,-330 q14,26 0,40 q-14,-14 0,-40 z', fill: '#8fd8ff', stroke: INK, 'stroke-width': 6 });

    return G;
  }

  function chatPanel(sc, opts = {}) {
    const { name = 'angel', status = 'Active 3m ago', time = '22.00', msgs = [] } = opts;
    const W = 760, H = 470, X = (1080 - W) / 2, Y = 210;
    const g = E('g', {}, sc.cam);
    E('rect', { x: X + 12, y: Y + 14, width: W, height: H, rx: 40, fill: 'rgba(0,0,0,.35)' }, g);
    E('rect', { x: X, y: Y, width: W, height: H, rx: 40, fill: '#fff', stroke: INK, 'stroke-width': 12 }, g);
    E('text', { x: X + 42, y: Y + 66, fill: '#5a5a66', 'font-family': 'Inter, sans-serif', 'font-size': 32, 'font-weight': 700 }, g).textContent = time;
    for (let i = 0; i < 3; i++) E('circle', { cx: X + W - 46, cy: Y + 48 + i * 13, r: 5, fill: '#5a5a66' }, g);
    E('line', { x1: X + 20, y1: Y + 96, x2: X + W - 20, y2: Y + 96, stroke: '#e4e4ec', 'stroke-width': 4 }, g);
    E('path', { d: `M${X + 52},${Y + 138} l-22,20 l22,20`, fill: 'none', stroke: '#2b2b36', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    E('circle', { cx: X + 128, cy: Y + 158, r: 42, fill: '#f6c9dc', stroke: INK, 'stroke-width': 5 }, g);
    for (let i = 0; i < 6; i++) {
      const an = i * 1.05;
      E('circle', { cx: X + 128 + Math.cos(an) * 18, cy: Y + 158 + Math.sin(an) * 18, r: 5, fill: '#fff' }, g);
    }
    E('text', { x: X + 190, y: Y + 150, fill: '#1a1a22', 'font-family': 'Inter, sans-serif', 'font-size': 38, 'font-weight': 800 }, g).textContent = name;
    E('text', { x: X + 190, y: Y + 188, fill: '#8a8a96', 'font-family': 'Inter, sans-serif', 'font-size': 26, 'font-weight': 600 }, g).textContent = status;

    const bx0 = X + 36, bx1 = X + W - 36;
    msgs.forEach((m, i) => {
      const my = Y + 240 + i * 76;
      const tw = Math.min(m.t.length * 16 + 52, 460);
      const bx = m.me ? bx1 - tw : bx0;
      E('rect', { x: bx, y: my, width: tw, height: 60, rx: 24, fill: m.me ? '#3fa9f5' : '#eceef4', stroke: INK, 'stroke-width': 6 }, g);
      E('text', {
        x: bx + tw / 2, y: my + 39, fill: m.me ? '#fff' : '#22222c', 'text-anchor': 'middle',
        'font-family': 'Inter, sans-serif', 'font-size': 28, 'font-weight': 600
      }, g).textContent = m.t;
    });

    E('rect', { x: bx0, y: Y + H - 92, width: W - 72, height: 62, rx: 31, fill: '#f1f2f6', stroke: '#dcdce6', 'stroke-width': 4 }, g);
    E('text', { x: bx0 + 30, y: Y + H - 52, fill: '#a0a0ac', 'font-family': 'Inter, sans-serif', 'font-size': 28, 'font-weight': 600 }, g).textContent = 'Message...';
    return g;
  }

  function bigText(sc, txt, at, opts = {}) {
    const { size = 118, y = 1560, color = '#fff' } = opts;
    const d = ov(sc, '', `left:40px;right:40px;top:${y}px;text-align:center;font:400 ${size}px/0.95 Anton,Impact,sans-serif;text-transform:lowercase;letter-spacing:.01em;color:${color};-webkit-text-stroke:18px ${INK};paint-order:stroke fill;filter:drop-shadow(0 10px 0 rgba(0,0,0,.45))`, `slam@${at}`);
    d.textContent = txt;
    return d;
  }
  function watermark(sc) {
    const d = ov(sc, '', 'left:0;right:0;top:1795px;text-align:center;font:600 24px Inter,sans-serif;letter-spacing:.42em;color:rgba(255,255,255,.55);text-transform:lowercase');
    d.textContent = 'nagabook.id';
  }

  // ---- SCENE 1: hook
  {
    const sc = scene(world, 'hook', 'cut');
    room(sc, 'hook');
    guy(sc.cam, 540, 1560, 1.0, { eyes: 'normal', mouth: 'flat' });
    chatPanel(sc, { msgs: [{ t: 'hai', me: true }] });
    bigText(sc, 'jangan mimpi', 'L0+.25', { size: 128, y: 1520 });
    watermark(sc);
    camera(sc, 'hook', 'hooke', 1.0, 1.05, 540, 1200);
  }

  // ---- SCENE 2: alasan
  {
    const sc = scene(world, 'alasan', 'whip');
    room(sc, 'alasan');
    guy(sc.cam, 540, 1580, 1.0, { eyes: 'wide', mouth: 'frown', sweat: true, shrug: true });
    chatPanel(sc, { msgs: [{ t: 'lagi sibuk', me: false }, { t: 'belum siap', me: false }, { t: 'nanti aja', me: false }] });
    bigText(sc, 'dibales.', 'L1+.2', { size: 126, y: 1530 });
    watermark(sc);
  }

  // ---- SCENE 3: tes
  {
    const sc = scene(world, 'tes', 'zoom');
    room(sc, 'tes');
    guy(sc.cam, 540, 1560, 1.0, { eyes: 'happy', mouth: 'smile' });
    const d = ov(sc, '', `left:60px;right:60px;top:560px;text-align:center;font:400 132px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#ffd23f;-webkit-text-stroke:18px ${INK};paint-order:stroke fill;filter:drop-shadow(0 12px 0 rgba(0,0,0,.5))`, 'slam@L2+.1');
    d.textContent = 'tes 1 kalimat';
    const d2 = ov(sc, '', 'left:80px;right:80px;top:760px;text-align:center;font:700 44px Inter,sans-serif;color:#cfd6ea', 'up@L2%45');
    d2.textContent = 'buat tahu dia serius atau nggak';
    watermark(sc);
  }

  // ---- SCENE 4: kirim
  {
    const sc = scene(world, 'kirim', 'whip');
    room(sc, 'kirim');
    guy(sc.cam, 540, 1620, 1.0, { eyes: 'normal', mouth: 'smile', look: .3 });
    const g = E('g', {}, sc.cam);
    const W = 860, H = 430, X = (1080 - W) / 2, Y = 200;
    E('rect', { x: X + 12, y: Y + 14, width: W, height: H, rx: 38, fill: 'rgba(0,0,0,.35)' }, g);
    E('rect', { x: X, y: Y, width: W, height: H, rx: 38, fill: '#fff', stroke: INK, 'stroke-width': 12 }, g);
    E('rect', { x: X + 40, y: Y + 110, width: W - 80, height: 230, rx: 26, fill: '#3fa9f5', stroke: INK, 'stroke-width': 6 }, g);
    ['sabtu pagi aku ke coffee', 'shop deket kantor kamu.', 'ikut nggak?'].forEach((t, i) =>
      E('text', { x: X + W / 2, y: Y + 170 + i * 62, fill: '#fff', 'text-anchor': 'middle', 'font-family': 'Inter, sans-serif', 'font-size': 34, 'font-weight': 700 }, g).textContent = t);
    E('text', { x: X + W - 50, y: Y + H - 34, fill: '#3fbf6a', 'text-anchor': 'end', 'font-family': 'Inter, sans-serif', 'font-size': 28, 'font-weight': 700 }, g).textContent = '✓ terkirim';
    bigText(sc, 'kirim gini', 'L3+.1', { size: 122, y: 1560 });
    watermark(sc);
  }

  // ---- SCENE 5: tiga tanda
  {
    const sc = scene(world, 'tanda', 'zoom');
    room(sc, 'tanda');
    E('rect', { x: 70, y: 300, width: 940, height: 800, rx: 34, fill: 'rgba(12,16,28,.88)', stroke: INK, 'stroke-width': 10 }, sc.cam);
    const rows = [
      ['nawarin waktu lain', 'SERIUS', '#3fbf6a', '✓'],
      ['bilang nanti aja lagi', 'NGGAK', '#e8343d', '✕'],
      ['diem aja', 'JAWABANNYA', '#ffd23f', '—'],
    ];
    rows.forEach((r, i) => {
      const y = 400 + i * 230;
      const k = ['L4%10', 'L4%42', 'L4%72'][i];
      const gg = E('g', { 'data-k': `pop@${k}` }, sc.cam);
      E('rect', { x: 110, y, width: 860, height: 190, rx: 26, fill: 'rgba(30,38,64,.9)', stroke: r[2], 'stroke-width': 8 }, gg);
      E('text', { x: 180, y: y + 120, fill: r[2], 'text-anchor': 'middle', 'font-family': 'Anton,Impact,sans-serif', 'font-size': 92 }, gg).textContent = r[3];
      E('text', { x: 260, y: y + 78, fill: '#dfe4f5', 'font-family': 'Inter, sans-serif', 'font-size': 38, 'font-weight': 700 }, gg).textContent = r[0];
      E('text', { x: 260, y: y + 138, fill: r[2], 'font-family': 'Anton,Impact,sans-serif', 'font-size': 52 }, gg).textContent = r[1];
    });
    guy(sc.cam, 540, 1660, 0.62, { eyes: 'squint', mouth: 'flat' });
    watermark(sc);
  }

  // ---- SCENE 6: jangan ajak 2x
  {
    const sc = scene(world, 'aturan', 'cut');
    room(sc, 'aturan');
    guy(sc.cam, 540, 1600, 1.0, { eyes: 'squint', mouth: 'frown' });
    const d = ov(sc, '', `left:60px;right:60px;top:520px;text-align:center;font:400 96px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#fff;-webkit-text-stroke:16px ${INK};paint-order:stroke fill`, 'slam@L5+.1');
    d.textContent = 'jangan ajak';
    const d2 = ov(sc, '', `left:60px;right:60px;top:650px;text-align:center;font:400 200px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#e8343d;-webkit-text-stroke:20px ${INK};paint-order:stroke fill;filter:drop-shadow(0 14px 0 rgba(0,0,0,.5))`, 'smash@L5%35');
    d2.textContent = '2 kali';
    const d3 = ov(sc, '', 'left:80px;right:80px;top:900px;text-align:center;font:700 46px Inter,sans-serif;color:#cfd6ea', 'up@L5%70');
    d3.textContent = 'satu kali cukup';
    watermark(sc);
    S.shake('L5%35', .4, 28);
  }

  // ---- SCENE 7: insight
  {
    const sc = scene(world, 'insight', 'zoom');
    room(sc, 'insight');
    const a = ov(sc, '', 'left:60px;right:60px;top:640px;text-align:center;font:700 60px Inter,sans-serif;color:#a9b2cc', 'up@L6+.1');
    a.textContent = 'yang mau,';
    const b = ov(sc, '', `left:60px;right:60px;top:740px;text-align:center;font:400 140px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#3fbf6a;-webkit-text-stroke:18px ${INK};paint-order:stroke fill`, 'slam@L6%25');
    b.textContent = 'nyari waktu';
    const c = ov(sc, '', 'left:60px;right:60px;top:930px;text-align:center;font:700 60px Inter,sans-serif;color:#a9b2cc', 'up@L6%55');
    c.textContent = 'yang nggak,';
    const d = ov(sc, '', `left:60px;right:60px;top:1030px;text-align:center;font:400 140px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#e8343d;-webkit-text-stroke:18px ${INK};paint-order:stroke fill`, 'slam@L6%72');
    d.textContent = 'nyari alasan';
    guy(sc.cam, 540, 1780, 0.82, { eyes: 'normal', mouth: 'smile' });
    watermark(sc);
  }

  // ---- SCENE 8: CTA
  {
    const sc = scene(world, 'cta', 'flash');
    room(sc, 'cta');
    guy(sc.cam, 540, 1640, 1.0, { eyes: 'happy', mouth: 'smile' });
    const d = ov(sc, '', `left:60px;right:60px;top:600px;text-align:center;font:400 150px/1.0 Anton,Impact,sans-serif;text-transform:lowercase;color:#ffd23f;-webkit-text-stroke:20px ${INK};paint-order:stroke fill;filter:drop-shadow(0 14px 0 rgba(0,0,0,.5))`, 'slam@L7+.1');
    d.textContent = 'follow';
    const d2 = ov(sc, '', 'left:70px;right:70px;top:790px;text-align:center;font:700 48px Inter,sans-serif;color:#dfe4f5;line-height:1.35;white-space:pre-line', 'up@L7%40');
    d2.textContent = 'buat tips PDKT lain\nyang nggak bikin lo nunggu terus';
    watermark(sc);
  }
};
