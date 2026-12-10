// Gaya PDKT Rebel: kamar malam, karakter kartun outline putih, panel chat melayang,
// subtitle di BAWAH karakter (tidak menimpa badan).
// Karakter cowok: poni rata (bowl cut) + aksen biru, hoodie biru. TANPA topi/peci.
// Karakter cewek: rambut panjang, hoodie pink, bulu mata.
window.buildEpisode = (world, S) => {
  const { E, scene, ov, camera, live } = S;

  const INK = '#141018';
  const SKIN_M = '#c98d63', SKIN_MD = '#a06c47';
  const SKIN_F = '#dda57d', SKIN_FD = '#b8815c';
  const HOOD_M = '#2f6fd8', HOOD_MD = '#1f4fa8';
  const HOOD_F = '#d95f9a', HOOD_FD = '#a83f75';
  const HAIR = '#191420';
  const BLUE = '#3fa9f5';
  const PINK = '#f06fae';
  const FLOOR = 1440;

  // ---------------------------------------------------------------- ruangan
  function room(sc, mood) {
    const g = sc.cam;
    const wg = E('linearGradient', { id: 'wg-' + mood, x1: 0, y1: 0, x2: 0, y2: 1 }, sc.defs);
    E('stop', { offset: 0, 'stop-color': '#243356' }, wg);
    E('stop', { offset: 1, 'stop-color': '#131b2e' }, wg);
    E('rect', { x: 0, y: 0, width: 1080, height: FLOOR, fill: `url(#wg-${mood})` }, g);

    // lantai
    E('rect', { x: 0, y: FLOOR, width: 1080, height: 1920 - FLOOR, fill: '#3a2a1e' }, g);
    for (let i = 0; i < 5; i++)
      E('line', { x1: 0, y1: FLOOR + 34 + i * 96, x2: 1080, y2: FLOOR + 34 + i * 96, stroke: '#2a1d14', 'stroke-width': 4 }, g);

    // jendela
    const wx = 52, wy = 300, ww = 292, wh = 386;
    E('rect', { x: wx - 16, y: wy - 16, width: ww + 32, height: wh + 32, rx: 8, fill: '#6b4630' }, g);
    E('rect', { x: wx, y: wy, width: ww, height: wh, fill: '#0c1524' }, g);
    E('circle', { cx: wx + ww * .70, cy: wy + 92, r: 40, fill: '#f7f3e4' }, g);
    [[.2, .22, 4], [.38, .14, 3], [.56, .32, 3.5], [.82, .2, 3], [.16, .52, 3]].forEach(([fx, fy, r]) =>
      E('circle', { cx: wx + ww * fx, cy: wy + wh * fy, r, fill: '#f7f3e4', opacity: .85 }, g));
    E('line', { x1: wx + ww / 2, y1: wy, x2: wx + ww / 2, y2: wy + wh, stroke: '#6b4630', 'stroke-width': 11 }, g);
    E('line', { x1: wx, y1: wy + wh / 2, x2: wx + ww, y2: wy + wh / 2, stroke: '#6b4630', 'stroke-width': 11 }, g);
    // gorden
    E('path', { d: `M${wx - 34},${wy - 22} q44,${wh * .5} 8,${wh + 44} l-74,0 q32,-${wh * .5} 2,-${wh + 44} z`, fill: '#7d2138' }, g);

    // lampu meja
    const lx = 906, ly = 1150;
    E('circle', { cx: lx, cy: ly - 120, r: 250, fill: 'rgba(255,214,140,.12)' }, g);
    E('rect', { x: lx - 104, y: ly + 128, width: 208, height: 84, rx: 6, fill: '#5a3b28' }, g);
    E('rect', { x: lx - 15, y: ly - 34, width: 30, height: 166, fill: '#7a5236' }, g);
    E('path', { d: `M${lx - 104},${ly - 56} q104,-86 208,0 z`, fill: '#f2e2bd' }, g);
    E('rect', { x: lx - 104, y: ly - 56, width: 208, height: 15, fill: '#d9c69c' }, g);

    // kasur
    E('rect', { x: 236, y: 1252, width: 600, height: 230, rx: 22, fill: '#1d4a52' }, g);
    E('rect', { x: 292, y: 1224, width: 490, height: 86, rx: 38, fill: '#f2ede0' }, g);
    for (let i = 0; i < 3; i++)
      E('line', { x1: 256, y1: 1320 + i * 52, x2: 816, y2: 1320 + i * 52, stroke: '#173c43', 'stroke-width': 6 }, g);
  }

  // ---------------------------------------------------------------- helper gambar
  const OLW = 20;                       // tebal outline putih
  const out = (g, tag, a) => E(tag, Object.assign({}, a, { fill: '#fff', stroke: '#fff', 'stroke-width': OLW, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }), g);
  const fill = (g, tag, a) => E(tag, a, g);

  // lengan: bahu (sx,sy), sudut dari vertikal, panjang
  function arm(g, sx, sy, ang, len, col, colD, skin) {
    const hx = sx + Math.sin(ang) * len, hy = sy + Math.cos(ang) * len;
    out(g, 'line', { x1: sx, y1: sy, x2: hx, y2: hy, stroke: '#fff', 'stroke-width': 44 });
    fill(g, 'line', { x1: sx, y1: sy, x2: hx, y2: hy, stroke: col, 'stroke-width': 36, 'stroke-linecap': 'round' });
    fill(g, 'line', { x1: sx + (hx - sx) * .55, y1: sy + (hy - sy) * .55, x2: hx, y2: hy, stroke: colD, 'stroke-width': 36, 'stroke-linecap': 'round', opacity: .35 });
    out(g, 'circle', { cx: hx, cy: hy, r: 29 });
    fill(g, 'circle', { cx: hx, cy: hy, r: 29, fill: skin });
    return [hx, hy];
  }

  // ================================================================ COWOK
  // o: eyes normal|wide|squint|happy|side, mouth smile|flat|open|frown|grin,
  //    sweat, look (-1..1), armL/armR (sudut), t (waktu untuk animasi), blink bool
  function guy(g, t, x, y, s, o = {}) {
    const { eyes = 'normal', mouth = 'smile', sweat = false, look = 0, armL = .34, armR = -.34, blinkOn = true, headTilt = 0 } = o;
    const bob = Math.sin(t * 2.3) * 5;
    const tilt = Math.sin(t * 1.05) * 2.2 + headTilt;
    const G = E('g', { transform: `translate(${x},${y + bob}) scale(${s})` }, g);

    // badan
    out(G, 'path', { d: 'M-146,120 q-28,-206 30,-244 q118,-66 232,0 q58,38 30,244 z' });
    fill(G, 'path', { d: 'M-146,120 q-28,-206 30,-244 q118,-66 232,0 q58,38 30,244 z', fill: HOOD_M });
    fill(G, 'path', { d: 'M-146,120 q-28,-206 30,-244 q58,-34 116,-34 l0,278 z', fill: HOOD_MD, opacity: .38 });
    // kantong
    fill(G, 'path', { d: 'M-86,54 q86,56 172,0 l0,58 q-86,46 -172,0 z', fill: HOOD_MD, opacity: .5 });
    // tali
    fill(G, 'line', { x1: -28, y1: -116, x2: -21, y2: 16, stroke: '#f2f4f8', 'stroke-width': 10, 'stroke-linecap': 'round' });
    fill(G, 'line', { x1: 28, y1: -116, x2: 21, y2: 16, stroke: '#f2f4f8', 'stroke-width': 10, 'stroke-linecap': 'round' });

    // lengan
    arm(G, -122, -74, armL, 150, HOOD_M, HOOD_MD, SKIN_M);
    arm(G, 122, -74, armR, 150, HOOD_M, HOOD_MD, SKIN_M);

    // kepala (diputar sedikit)
    const H = E('g', { transform: `rotate(${tilt.toFixed(2)},0,-250)` }, G);
    out(H, 'ellipse', { cx: 0, cy: -270, rx: 130, ry: 136 });
    fill(H, 'ellipse', { cx: 0, cy: -270, rx: 130, ry: 136, fill: SKIN_M });
    // telinga
    [[-127, -262], [127, -262]].forEach(([ex, ey]) => {
      out(H, 'circle', { cx: ex, cy: ey, r: 24 });
      fill(H, 'circle', { cx: ex, cy: ey, r: 24, fill: SKIN_MD });
    });

    // ---- rambut: bowl cut (poni rata + side lock), BUKAN topi
    // kubah rambut, tepi bawah rata di y=-332
    out(H, 'path', { d: 'M-144,-332 C-144,-442 144,-442 144,-332 Z' });
    fill(H, 'path', { d: 'M-144,-332 C-144,-442 144,-442 144,-332 Z', fill: HAIR });
    // side lock kiri & kanan (turun melewati telinga sedikit)
    out(H, 'path', { d: 'M-146,-334 q-16,44 -4,96 q18,10 34,-2 q-14,-52 -6,-94 z' });
    fill(H, 'path', { d: 'M-146,-334 q-16,44 -4,96 q18,10 34,-2 q-14,-52 -6,-94 z', fill: HAIR });
    out(H, 'path', { d: 'M146,-334 q16,44 4,96 q-18,10 -34,-2 q14,-52 6,-94 z' });
    fill(H, 'path', { d: 'M146,-334 q16,44 4,96 q-18,10 -34,-2 q14,-52 6,-94 z', fill: HAIR });
    // aksen biru di poni kanan
    fill(H, 'path', { d: 'M58,-334 q40,-4 62,18 q-6,-46 -34,-58 q-24,6 -28,40 z', fill: BLUE });

    // alis
    const by = -316;
    const browL = eyes === 'wide' ? `M-92,${by - 12} q34,-20 64,-2` : eyes === 'squint' ? `M-92,${by} q34,12 64,0` : `M-92,${by - 4} q34,-14 64,-2`;
    const browR = eyes === 'wide' ? `M28,${by - 16} q34,-16 64,0` : eyes === 'squint' ? `M28,${by} q34,12 64,0` : `M28,${by - 6} q34,-12 64,2`;
    fill(H, 'path', { d: browL, fill: 'none', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' });
    fill(H, 'path', { d: browR, fill: 'none', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' });

    // mata
    const blink = blinkOn && ((t + .8) % 3.3) < .11;
    const ex1 = -54 + look * 9, ex2 = 54 + look * 9, ey = -268;
    if (eyes === 'happy') {
      [ex1, ex2].forEach(ex => fill(H, 'path', { d: `M${ex - 24},${ey + 4} q24,-28 48,0`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' }));
    } else if (eyes === 'squint') {
      [ex1, ex2].forEach(ex => fill(H, 'path', { d: `M${ex - 24},${ey} q24,20 48,0`, fill: 'none', stroke: INK, 'stroke-width': 15, 'stroke-linecap': 'round' }));
    } else if (blink) {
      [ex1, ex2].forEach(ex => fill(H, 'path', { d: `M${ex - 22},${ey} q22,10 44,0`, fill: 'none', stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round' }));
    } else {
      const r = eyes === 'wide' ? 24 : 21;
      [ex1, ex2].forEach(ex => {
        fill(H, 'ellipse', { cx: ex, cy: ey, rx: r * .92, ry: r, fill: INK });
        fill(H, 'circle', { cx: ex + r * .3, cy: ey - r * .34, r: r * .32, fill: '#fff' });
      });
    }

    // hidung
    fill(H, 'path', { d: 'M-5,-246 q9,18 -11,22', fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round' });
    // pipi
    fill(H, 'ellipse', { cx: -88, cy: -226, rx: 24, ry: 14, fill: '#e8756b', opacity: .5 });
    fill(H, 'ellipse', { cx: 88, cy: -226, rx: 24, ry: 14, fill: '#e8756b', opacity: .5 });

    // mulut
    if (mouth === 'smile') fill(H, 'path', { d: 'M-28,-202 q28,24 56,0', fill: 'none', stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round' });
    else if (mouth === 'grin') { fill(H, 'path', { d: 'M-34,-206 q34,34 68,0 z', fill: '#3a1a22' }); fill(H, 'path', { d: 'M-34,-206 q34,34 68,0', fill: 'none', stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }); }
    else if (mouth === 'open') fill(H, 'ellipse', { cx: 0, cy: -196, rx: 26, ry: 22, fill: '#3a1a22' });
    else if (mouth === 'frown') fill(H, 'path', { d: 'M-28,-194 q28,-22 56,0', fill: 'none', stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round' });
    else fill(H, 'line', { x1: -24, y1: -200, x2: 24, y2: -200, stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' });

    if (sweat) fill(H, 'path', { d: 'M130,-320 q13,24 0,37 q-13,-13 0,-37 z', fill: '#8fd8ff', stroke: INK, 'stroke-width': 6 });

    return G;
  }

  // ================================================================ CEWEK
  function girl(g, t, x, y, s, o = {}) {
    const { eyes = 'normal', mouth = 'smile', look = 0, armL = .3, armR = -.3, headTilt = 0 } = o;
    const bob = Math.sin(t * 2.1 + 1.2) * 5;
    const tilt = Math.sin(t * .95 + .6) * 2.4 + headTilt;
    const G = E('g', { transform: `translate(${x},${y + bob}) scale(${s})` }, g);

    // rambut belakang (panjang) — digambar dulu supaya badan menutupinya
    out(G, 'path', { d: 'M-152,-300 C-152,-452 152,-452 152,-300 L152,60 q-26,-34 -54,-46 L-98,14 q-28,12 -54,46 Z' });
    fill(G, 'path', { d: 'M-152,-300 C-152,-452 152,-452 152,-300 L152,60 q-26,-34 -54,-46 L-98,14 q-28,12 -54,46 Z', fill: '#2a1f2e' });

    // badan
    out(G, 'path', { d: 'M-140,120 q-26,-200 30,-238 q112,-64 220,0 q56,38 30,238 z' });
    fill(G, 'path', { d: 'M-140,120 q-26,-200 30,-238 q112,-64 220,0 q56,38 30,238 z', fill: HOOD_F });
    fill(G, 'path', { d: 'M-140,120 q-26,-200 30,-238 q56,-32 110,-32 l0,270 z', fill: HOOD_FD, opacity: .36 });

    arm(G, -116, -72, armL, 146, HOOD_F, HOOD_FD, SKIN_F);
    arm(G, 116, -72, armR, 146, HOOD_F, HOOD_FD, SKIN_F);

    const H = E('g', { transform: `rotate(${tilt.toFixed(2)},0,-250)` }, G);
    out(H, 'ellipse', { cx: 0, cy: -268, rx: 126, ry: 132 });
    fill(H, 'ellipse', { cx: 0, cy: -268, rx: 126, ry: 132, fill: SKIN_F });
    [[-123, -260], [123, -260]].forEach(([ex, ey]) => {
      out(H, 'circle', { cx: ex, cy: ey, r: 22 });
      fill(H, 'circle', { cx: ex, cy: ey, r: 22, fill: SKIN_FD });
    });

    // poni miring + side bang
    out(H, 'path', { d: 'M-142,-330 C-142,-444 142,-444 142,-330 q-46,-52 -122,-42 q-58,8 -88,60 z' });
    fill(H, 'path', { d: 'M-142,-330 C-142,-444 142,-444 142,-330 q-46,-52 -122,-42 q-58,8 -88,60 z', fill: '#2a1f2e' });
    // side bang kanan
    out(H, 'path', { d: 'M132,-336 q22,54 4,110 q-20,8 -34,-6 q18,-54 8,-100 z' });
    fill(H, 'path', { d: 'M132,-336 q22,54 4,110 q-20,8 -34,-6 q18,-54 8,-100 z', fill: '#2a1f2e' });
    // aksen ungu
    fill(H, 'path', { d: 'M-96,-334 q-30,20 -38,54 q30,-32 62,-32 q-14,-18 -24,-22 z', fill: '#b46fe0' });

    // alis
    const by = -314;
    fill(H, 'path', { d: `M-88,${by - 2} q30,-14 58,-2`, fill: 'none', stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' });
    fill(H, 'path', { d: `M30,${by - 4} q30,-12 58,2`, fill: 'none', stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' });

    // mata + bulu mata
    const blink = ((t + 1.6) % 3.7) < .11;
    const ex1 = -52 + look * 9, ex2 = 52 + look * 9, ey = -266;
    if (eyes === 'happy') {
      [ex1, ex2].forEach(ex => fill(H, 'path', { d: `M${ex - 23},${ey + 4} q23,-27 46,0`, fill: 'none', stroke: INK, 'stroke-width': 14, 'stroke-linecap': 'round' }));
    } else if (blink) {
      [ex1, ex2].forEach(ex => fill(H, 'path', { d: `M${ex - 21},${ey} q21,10 42,0`, fill: 'none', stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }));
    } else {
      [ex1, ex2].forEach(ex => {
        fill(H, 'ellipse', { cx: ex, cy: ey, rx: 19, ry: 23, fill: INK });
        fill(H, 'circle', { cx: ex + 6, cy: ey - 8, r: 6.5, fill: '#fff' });
        // bulu mata
        fill(H, 'path', { d: `M${ex - 20},${ey - 16} q20,-14 42,-4`, fill: 'none', stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' });
      });
    }

    fill(H, 'path', { d: 'M-4,-244 q8,16 -10,20', fill: 'none', stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round' });
    fill(H, 'ellipse', { cx: -86, cy: -224, rx: 23, ry: 13, fill: '#ef7f92', opacity: .55 });
    fill(H, 'ellipse', { cx: 86, cy: -224, rx: 23, ry: 13, fill: '#ef7f92', opacity: .55 });

    if (mouth === 'smile') fill(H, 'path', { d: 'M-22,-200 q22,20 44,0', fill: 'none', stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' });
    else if (mouth === 'open') fill(H, 'ellipse', { cx: 0, cy: -194, rx: 21, ry: 18, fill: '#3a1a22' });
    else if (mouth === 'flat') fill(H, 'line', { x1: -18, y1: -198, x2: 18, y2: -198, stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' });
    else fill(H, 'path', { d: 'M-20,-194 q20,-16 40,0', fill: 'none', stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' });

    return G;
  }

  // ---------------------------------------------------------------- panel chat
  function chatPanel(sc, o = {}) {
    const { name = 'angel', status = 'Active 3m ago', time = '22.00', msgs = [], W = 720, Y = 170 } = o;
    const H = 500, X = (1080 - W) / 2;
    const g = E('g', {}, sc.cam);
    E('rect', { x: X + 10, y: Y + 12, width: W, height: H, rx: 36, fill: 'rgba(0,0,0,.32)' }, g);
    E('rect', { x: X, y: Y, width: W, height: H, rx: 36, fill: '#fff', stroke: INK, 'stroke-width': 11 }, g);
    E('text', { x: X + 38, y: Y + 58, fill: '#5a5a66', 'font-family': 'Inter,sans-serif', 'font-size': 30, 'font-weight': 700 }, g).textContent = time;
    for (let i = 0; i < 3; i++) E('circle', { cx: X + W - 42, cy: Y + 42 + i * 12, r: 4.5, fill: '#5a5a66' }, g);
    E('line', { x1: X + 18, y1: Y + 88, x2: X + W - 18, y2: Y + 88, stroke: '#e6e6ee', 'stroke-width': 4 }, g);
    E('path', { d: `M${X + 50},${Y + 128} l-20,18 l20,18`, fill: 'none', stroke: '#2b2b36', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    E('circle', { cx: X + 122, cy: Y + 146, r: 38, fill: '#f6c9dc', stroke: INK, 'stroke-width': 5 }, g);
    for (let i = 0; i < 6; i++) {
      const an = i * 1.05;
      E('circle', { cx: X + 122 + Math.cos(an) * 16, cy: Y + 146 + Math.sin(an) * 16, r: 4.5, fill: '#fff' }, g);
    }
    E('text', { x: X + 178, y: Y + 140, fill: '#1a1a22', 'font-family': 'Inter,sans-serif', 'font-size': 36, 'font-weight': 800 }, g).textContent = name;
    E('text', { x: X + 178, y: Y + 176, fill: '#8a8a96', 'font-family': 'Inter,sans-serif', 'font-size': 25, 'font-weight': 600 }, g).textContent = status;

    const bx0 = X + 32, bx1 = X + W - 32;
    msgs.forEach((m, i) => {
      const my = Y + 220 + i * 72;
      const tw = Math.min(m.t.length * 15.5 + 48, 440);
      const bx = m.me ? bx1 - tw : bx0;
      E('rect', { x: bx, y: my, width: tw, height: 58, rx: 24, fill: m.me ? '#3fa9f5' : '#eceef4', stroke: INK, 'stroke-width': 6 }, g);
      E('text', { x: bx + tw / 2, y: my + 38, fill: m.me ? '#fff' : '#22222c', 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 27, 'font-weight': 600 }, g).textContent = m.t;
    });
    E('rect', { x: bx0, y: Y + H - 82, width: W - 64, height: 56, rx: 28, fill: '#f1f2f6', stroke: '#dcdce6', 'stroke-width': 4 }, g);
    E('text', { x: bx0 + 26, y: Y + H - 44, fill: '#a0a0ac', 'font-family': 'Inter,sans-serif', 'font-size': 26, 'font-weight': 600 }, g).textContent = 'Message...';
    return g;
  }

  // ---------------------------------------------------------------- teks
  // subtitle di bawah karakter
  function sub(sc, l1, l2, at) {
    // at = "L0+.2" ; at2 = "L0+.32"
    const m = /^L(\d+)(?:([+-])([\d.]+))?$/.exec(at);
    const at2 = m ? `L${m[1]}${m[2] || '+'}${(parseFloat(m[3] || 0) + .12).toFixed(2)}` : at;
    const d = ov(sc, '', `left:50px;right:50px;top:1600px;text-align:center;font:400 78px/1.06 Anton,Impact,sans-serif;text-transform:lowercase;letter-spacing:.01em;color:#fff;-webkit-text-stroke:15px ${INK};paint-order:stroke fill;filter:drop-shadow(0 8px 0 rgba(0,0,0,.45))`, `slam@${at}`);
    d.textContent = l1;
    if (l2) {
      const d2 = ov(sc, '', `left:50px;right:50px;top:1692px;text-align:center;font:400 62px/1.06 Anton,Impact,sans-serif;text-transform:lowercase;color:#ffd23f;-webkit-text-stroke:13px ${INK};paint-order:stroke fill;filter:drop-shadow(0 8px 0 rgba(0,0,0,.45))`, `slam@${at2}`);
      d2.textContent = l2;
    }
    return d;
  }
  // teks besar tengah (untuk emphasis)
  function big(sc, txt, at, o = {}) {
    const { size = 130, y = 900, color = '#fff' } = o;
    const d = ov(sc, '', `left:50px;right:50px;top:${y}px;text-align:center;font:400 ${size}px/0.98 Anton,Impact,sans-serif;text-transform:lowercase;color:${color};-webkit-text-stroke:18px ${INK};paint-order:stroke fill;filter:drop-shadow(0 10px 0 rgba(0,0,0,.5))`, `slam@${at}`);
    d.textContent = txt;
    return d;
  }
  function watermark(sc) {
    const d = ov(sc, '', 'left:0;right:0;top:1820px;text-align:center;font:600 22px Inter,sans-serif;letter-spacing:.40em;color:rgba(255,255,255,.5);text-transform:lowercase');
    d.textContent = 'nagabook.id';
  }

  const FEET = 1470, SC = 0.92;   // posisi kaki & skala karakter

  // ================================================================ SCENE 1 — hook
  {
    const sc = scene(world, 'hook', 'cut');
    room(sc, 'hook');
    chatPanel(sc, { msgs: [{ t: 'hai', me: true }] });
    live(sc, (g, t) => guy(g, t, 540, FEET, SC, { eyes: 'normal', mouth: 'flat', look: .35, armR: -.30 }));
    sub(sc, 'udah 3 bulan', 'belum pernah ketemu', 'L0+.2');
    watermark(sc);
    camera(sc, 'hook', 'hooke', 1.0, 1.04, 540, 1150);
  }

  // ================================================================ SCENE 2 — alasan
  {
    const sc = scene(world, 'alasan', 'whip');
    room(sc, 'alasan');
    chatPanel(sc, { name: 'angel', msgs: [{ t: 'lagi sibuk', me: false }, { t: 'belum siap', me: false }, { t: 'nanti aja', me: false }] });
    live(sc, (g, t) => guy(g, t, 540, FEET, SC, { eyes: 'wide', mouth: 'frown', sweat: true, armL: -1.15, armR: 1.15 }));
    sub(sc, 'selalu ada alasan', null, 'L1+.2');
    watermark(sc);
  }

  // ================================================================ SCENE 3 — tes 1 kalimat
  {
    const sc = scene(world, 'tes', 'zoom');
    room(sc, 'tes');
    big(sc, 'tes 1 kalimat', 'L2+.1', { size: 128, y: 560, color: '#ffd23f' });
    const d2 = ov(sc, '', 'left:70px;right:70px;top:730px;text-align:center;font:700 42px Inter,sans-serif;color:#cfd6ea', 'up@L2%40');
    d2.textContent = 'buat tahu dia serius atau nggak';
    live(sc, (g, t) => guy(g, t, 540, FEET + 10, SC, { eyes: 'happy', mouth: 'grin', armR: -.75 }));
    watermark(sc);
  }

  // ================================================================ SCENE 4 — kirim pesan
  {
    const sc = scene(world, 'kirim', 'whip');
    room(sc, 'kirim');
    const g = E('g', {}, sc.cam);
    const W = 820, H = 420, X = (1080 - W) / 2, Y = 170;
    E('rect', { x: X + 10, y: Y + 12, width: W, height: H, rx: 34, fill: 'rgba(0,0,0,.32)' }, g);
    E('rect', { x: X, y: Y, width: W, height: H, rx: 34, fill: '#fff', stroke: INK, 'stroke-width': 11 }, g);
    E('rect', { x: X + 36, y: Y + 96, width: W - 72, height: 224, rx: 24, fill: '#3fa9f5', stroke: INK, 'stroke-width': 6 }, g);
    ['sabtu pagi aku ke coffee shop', 'deket kantor kamu.', 'ikut nggak? nggak usah lama.'].forEach((t, i) =>
      E('text', { x: X + W / 2, y: Y + 152 + i * 58, fill: '#fff', 'text-anchor': 'middle', 'font-family': 'Inter,sans-serif', 'font-size': 31, 'font-weight': 700 }, g).textContent = t);
    E('text', { x: X + W - 46, y: Y + H - 30, fill: '#3fbf6a', 'text-anchor': 'end', 'font-family': 'Inter,sans-serif', 'font-size': 26, 'font-weight': 700 }, g).textContent = '✓ terkirim';
    live(sc, (g2, t) => guy(g2, t, 540, FEET, SC, { eyes: 'normal', mouth: 'smile', look: .4 }));
    sub(sc, 'kirim gini', null, 'L3+.1');
    watermark(sc);
  }

  // ================================================================ SCENE 5 — tiga tanda
  {
    const sc = scene(world, 'tanda', 'zoom');
    room(sc, 'tanda');
    E('rect', { x: 64, y: 250, width: 952, height: 690, rx: 32, fill: 'rgba(11,15,26,.9)', stroke: INK, 'stroke-width': 10 }, sc.cam);
    const rows = [
      ['nawarin waktu lain', 'serius', '#3fbf6a', '✓'],
      ['bilang nanti aja lagi', 'nggak', '#e8343d', '✕'],
      ['diem aja', 'jawabannya', '#ffd23f', '—'],
    ];
    rows.forEach((r, i) => {
      const y = 330 + i * 205;
      const k = ['L4%8', 'L4%40', 'L4%70'][i];
      const gg = E('g', { 'data-k': `pop@${k}` }, sc.cam);
      E('rect', { x: 100, y, width: 880, height: 170, rx: 24, fill: 'rgba(30,38,64,.92)', stroke: r[2], 'stroke-width': 7 }, gg);
      E('text', { x: 166, y: y + 112, fill: r[2], 'text-anchor': 'middle', 'font-family': 'Anton,Impact,sans-serif', 'font-size': 80 }, gg).textContent = r[3];
      E('text', { x: 238, y: y + 72, fill: '#dfe4f5', 'font-family': 'Inter,sans-serif', 'font-size': 35, 'font-weight': 700 }, gg).textContent = r[0];
      E('text', { x: 238, y: y + 128, fill: r[2], 'font-family': 'Anton,Impact,sans-serif', 'font-size': 46 }, gg).textContent = r[1];
    });
    live(sc, (g, t) => girl(g, t, 540, 1580, .68, { eyes: 'normal', mouth: 'flat', armL: .42, armR: -.42 }));
    watermark(sc);
  }

  // ================================================================ SCENE 6 — jangan ajak 2x
  {
    const sc = scene(world, 'aturan', 'cut');
    room(sc, 'aturan');
    big(sc, 'jangan ajak', 'L5+.1', { size: 96, y: 470 });
    big(sc, '2 kali', 'L5%32', { size: 196, y: 600, color: '#e8343d' });
    const d3 = ov(sc, '', 'left:70px;right:70px;top:840px;text-align:center;font:700 44px Inter,sans-serif;color:#cfd6ea', 'up@L5%68');
    d3.textContent = 'satu kali cukup';
    live(sc, (g, t) => guy(g, t, 540, FEET + 20, SC, { eyes: 'squint', mouth: 'frown', armL: .5, armR: -.5 }));
    watermark(sc);
    S.shake('L5%32', .4, 26);
  }

  // ================================================================ SCENE 7 — insight (dua orang)
  {
    const sc = scene(world, 'insight', 'zoom');
    room(sc, 'insight');
    const a = ov(sc, '', 'left:60px;right:60px;top:300px;text-align:center;font:700 52px Inter,sans-serif;color:#a9b2cc', 'up@L6+.1');
    a.textContent = 'yang mau,';
    big(sc, 'nyari waktu', 'L6%22', { size: 118, y: 370, color: '#3fbf6a' });
    const c = ov(sc, '', 'left:60px;right:60px;top:530px;text-align:center;font:700 52px Inter,sans-serif;color:#a9b2cc', 'up@L6%52');
    c.textContent = 'yang nggak,';
    big(sc, 'nyari alasan', 'L6%70', { size: 118, y: 600, color: '#e8343d' });
    live(sc, (g, t) => {
      guy(g, t, 340, 1620, .80, { eyes: 'normal', mouth: 'smile', armR: -.5 });
      girl(g, t, 760, 1620, .80, { eyes: 'happy', mouth: 'smile', armL: .5 });
    });
    watermark(sc);
  }

  // ================================================================ SCENE 8 — CTA
  {
    const sc = scene(world, 'cta', 'flash');
    room(sc, 'cta');
    big(sc, 'follow', 'L7+.1', { size: 148, y: 430, color: '#ffd23f' });
    const d2 = ov(sc, '', 'left:70px;right:70px;top:610px;text-align:center;font:700 46px Inter,sans-serif;color:#dfe4f5;line-height:1.35;white-space:pre-line', 'up@L7%35');
    d2.textContent = 'buat tips PDKT lain\nyang nggak bikin lo nunggu terus';
    live(sc, (g, t) => {
      guy(g, t, 350, 1630, .82, { eyes: 'happy', mouth: 'grin', armR: -.9 });
      girl(g, t, 750, 1630, .82, { eyes: 'happy', mouth: 'smile', armL: .9 });
    });
    watermark(sc);
  }
};
