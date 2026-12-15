// Nile Eyes — the six Sudanese scenes, painted entirely in code.
// paintScene(ctx, levelId, diffs, t) draws one 580×500 panel; the right
// panel receives the level's difference ids and each painter quietly
// changes exactly those details — subtly: a hue warmed by a shade, an
// object shrunk a little, a detail shifted a few pixels. Nothing
// vanishes outright, so every find has to be earned by looking. Animated touches (birds, smoke, water,
// fan, fireflies) use the same clock on both panels, so motion itself
// is never a difference — except the boss falcon, which is one.

const W = 580, H = 500;

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function sky(c, stops, horizon = H) {
  const g = c.createLinearGradient(0, 0, 0, horizon);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(0, 0, W, horizon);
}
function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function bird(c, x, y, s, color, flap = 0) {
  const w = Math.sin(flap) * 4 * s;
  c.strokeStyle = color; c.lineWidth = 2.4 * s; c.lineCap = "round";
  c.beginPath();
  c.moveTo(x - 13 * s, y + w); c.quadraticCurveTo(x - 4 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 4 * s, y - 6 * s, x + 13 * s, y + w);
  c.stroke();
}
function palm(c, x, y, h, lean, frondColor, trunkColor, missingFrond = -1) {
  c.strokeStyle = trunkColor; c.lineCap = "round";
  c.lineWidth = 11;
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h); c.stroke();
  c.lineWidth = 3; c.strokeStyle = "rgba(0,0,0,0.18)";
  for (let i = 1; i < 6; i++) {
    const ty = y - (h / 6) * i, tx = x + lean * (i / 6) * 0.85;
    c.beginPath(); c.moveTo(tx - 6, ty); c.lineTo(tx + 6, ty - 3); c.stroke();
  }
  const tx = x + lean, ty = y - h;
  c.strokeStyle = frondColor; c.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    if (i === missingFrond) continue;
    const a = Math.PI * (0.08 + i * 0.12);
    const len = 74 - Math.abs(i - 3.5) * 7;
    const ex = tx + Math.cos(a) * len * (i < 4 ? -1 : 1) * 0.95;
    const ey = ty - Math.sin(a) * len * 0.55 + 26;
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + (ex - tx) * 0.6, ty - 30, ex, ey); c.stroke();
  }
  return [tx, ty];
}
function lantern(c, x, y, lit, scale = 1) {
  const s = scale;
  if (lit) glow(c, x, y, 44 * s, "rgba(255,190,80,0.35)");
  c.strokeStyle = "#3a2a18"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x, y - 26 * s); c.lineTo(x, y - 14 * s); c.stroke();
  poly(c, [[x - 11 * s, y - 14 * s], [x + 11 * s, y - 14 * s], [x + 7 * s, y - 22 * s], [x - 7 * s, y - 22 * s]], "#8a5a24");
  rr(c, x - 11 * s, y - 14 * s, 22 * s, 30 * s, 6 * s);
  c.fillStyle = lit ? "#ffd98a" : "#5d6a72"; c.fill();
  c.strokeStyle = "#8a5a24"; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.moveTo(x, y - 14 * s); c.lineTo(x, y + 16 * s); c.stroke();
  circ(c, x, y + 1 * s, 4.5 * s, lit ? "#fff3cf" : "#48545c");
  poly(c, [[x - 8 * s, y + 16 * s], [x + 8 * s, y + 16 * s], [x + 4 * s, y + 23 * s], [x - 4 * s, y + 23 * s]], "#8a5a24");
}
function cat(c, x, y, color) {
  c.fillStyle = color;
  c.beginPath(); c.ellipse(x, y, 20, 15, 0, 0, Math.PI * 2); c.fill(); // body
  circ(c, x + 13, y - 15, 11, color); // head
  poly(c, [[x + 5, y - 23], [x + 9, y - 33], [x + 13, y - 24]], color);
  poly(c, [[x + 15, y - 24], [x + 21, y - 32], [x + 23, y - 22]], color);
  c.strokeStyle = color; c.lineWidth = 5; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - 18, y + 6);
  c.quadraticCurveTo(x - 34, y - 2, x - 30, y - 20); c.stroke(); // tail
  circ(c, x + 17, y - 16, 1.8, "#ffe9a8");
}
function figure(c, x, y, h, robe, skin = "#7a4a2b") {
  circ(c, x, y - h, h * 0.11, skin);
  c.fillStyle = "#f4ead2";
  c.beginPath(); c.arc(x, y - h - 2, h * 0.12, Math.PI, 0); c.fill(); // turban
  poly(c, [[x - h * 0.16, y], [x - h * 0.1, y - h * 0.82], [x + h * 0.1, y - h * 0.82], [x + h * 0.17, y]], robe);
  c.strokeStyle = robe; c.lineWidth = h * 0.07; c.lineCap = "round";
  c.beginPath(); c.moveTo(x - h * 0.09, y - h * 0.72); c.lineTo(x - h * 0.22, y - h * 0.4); c.stroke();
  c.beginPath(); c.moveTo(x + h * 0.09, y - h * 0.72); c.lineTo(x + h * 0.2, y - h * 0.45); c.stroke();
}
function shadow(c, x, y, w) {
  c.fillStyle = "rgba(40,20,5,0.22)";
  c.beginPath(); c.ellipse(x, y, w, w * 0.16, 0, 0, Math.PI * 2); c.fill();
}
function smoke(c, x, y, t, color = "rgba(240,235,225,0.5)") {
  c.strokeStyle = color; c.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const ph = t * 0.7 + i * 2.1;
    c.lineWidth = 3.5 - i * 0.7;
    c.beginPath();
    for (let s = 0; s <= 1; s += 0.1) {
      const px = x + Math.sin(ph + s * 5) * (4 + s * 13);
      const py = y - s * 86;
      if (s === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.stroke();
  }
}

/* ---------------- 1 · Omdurman Market ---------------- */
function paintMarket(c, d, t) {
  sky(c, [[0, "#2c3e63"], [0.38, "#8a5570"], [0.62, "#e07a4a"], [0.78, "#f7b95c"]], 470);
  const sunR = d.has("sun") ? 36 : 42;
  glow(c, 455, 102, 130, "rgba(255,180,70,0.5)");
  circ(c, 455, 102, sunR, d.has("sun") ? "#f7c873" : "#ffd166");
  circ(c, 455, 102, sunR * 0.72, d.has("sun") ? "#ffdf9e" : "#ffe29a");
  bird(c, 120, 60, 0.9, "#2c2a44", t * 6);
  bird(c, d.has("bird") ? 218 : 196, d.has("bird") ? 90 : 76, 1.05, "#2c2a44", t * 6 + 1.4);
  bird(c, 268, 48, 0.75, "#2c2a44", t * 6 + 2.6);
  // distant rooftops
  c.fillStyle = "#5a3d55";
  for (const [x, w, h] of [[0, 120, 90], [150, 150, 70], [330, 130, 82], [480, 120, 66]])
    c.fillRect(x, 330 - h, w, h + 40);
  c.fillStyle = "rgba(255,205,110,0.85)";
  for (let i = 0; i < 26; i++) {
    const wx = 18 + ((i * 83) % 540), wy = 268 + ((i * 37) % 52);
    c.fillRect(wx, wy, 7, 10);
  }
  // minaret
  c.fillStyle = "#e8d5ae"; c.fillRect(60, 120, 28, 215);
  c.fillStyle = "#d9c08d"; c.fillRect(52, 168, 44, 12);
  poly(c, [[56, 122], [92, 122], [74, 74]], "#2e7d74");
  circ(c, 74, 70, 5, "#f0c774");
  c.strokeStyle = "#4a3620"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(74, 70); c.lineTo(74, 38); c.stroke();
  poly(c, [[74, 38], [d.has("flag") ? 98 : 104, 46], [74, 56]], d.has("flag") ? "#1e7d6b" : "#1e8a5a");
  rr(c, 66, 140, 16, 30, 7); c.fillStyle = "#ffd98a"; c.fill();
  // ground
  const gg = c.createLinearGradient(0, 440, 0, H);
  gg.addColorStop(0, "#c98d54"); gg.addColorStop(1, "#9a6538");
  c.fillStyle = gg; c.fillRect(0, 440, W, 60);
  // lantern string
  c.strokeStyle = "rgba(40,26,14,0.8)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, 176);
  c.quadraticCurveTo(290, 238, W, 170); c.stroke();
  const lanternXs = [96, 200, 302, 404, 500];
  lanternXs.forEach((x, i) => {
    const y = 176 + Math.sin((x / W) * Math.PI) * 34 + 24;
    lantern(c, x, y, true, x === 302 && d.has("lantern") ? 0.74 : 0.92);
  });
  // stalls
  const stalls = [
    { x: 110, a: "#b8452e", b: "#f2e3c2" },
    { x: 292, a: d.has("awning") ? "#c9552e" : "#b8452e", b: "#f2e3c2" },
    { x: 472, a: "#7a4a9e", b: "#f2e3c2" },
  ];
  for (const s of stalls) {
    shadow(c, s.x, 468, 88);
    c.fillStyle = "#6e4525";
    c.fillRect(s.x - 76, 318, 9, 140); c.fillRect(s.x + 67, 318, 9, 140);
    c.fillStyle = "#8a5a30"; c.fillRect(s.x - 82, 392, 164, 62);
    c.fillStyle = "#74491f"; c.fillRect(s.x - 82, 392, 164, 10);
    // goods on the counter
    const goods = ["#e07a2e", "#c0392b", "#e8b93c", "#5a9e3c", "#d95f8e", "#e07a2e", "#8a5a9e"];
    goods.forEach((col, i) => circ(c, s.x - 58 + i * 19, 384 - (i % 2) * 7, 11, col));
    goods.forEach((col, i) => circ(c, s.x - 48 + i * 19, 368 - (i % 2) * 5, 9, col));
    // fabric bolts hanging
    ["#1e8a8a", "#d95f3c", "#e8b93c"].forEach((col, i) => {
      c.fillStyle = col; c.fillRect(s.x - 70 + i * 16, 410, 12, 40);
    });
    // striped awning
    for (let i = 0; i < 8; i++) {
      const ax = s.x - 92 + i * 23;
      poly(c, [[ax, 322], [ax + 23, 322], [ax + 16, 282], [ax + 7, 282]], i % 2 ? s.b : s.a);
    }
    c.fillStyle = "rgba(0,0,0,0.16)"; c.fillRect(s.x - 92, 316, 184, 7);
  }
  // crates, sacks, big pot
  c.fillStyle = "#a9743c"; c.fillRect(78, 434, 72, 34);
  c.strokeStyle = "#7d5426"; c.lineWidth = 3; c.strokeRect(78, 434, 72, 34);
  c.beginPath(); c.moveTo(78, 434); c.lineTo(150, 468); c.moveTo(150, 434); c.lineTo(78, 468); c.stroke();
  cat(c, 118, 424, d.has("cat") ? "#57463c" : "#3a3230");
  for (const [x, col] of [[212, "#c9a35f"], [238, "#b98d4a"], [368, "#c9a35f"]]) {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(x, 452, 19, 17, 0, 0, Math.PI * 2); c.fill();
    circ(c, x, 436, 7, col);
  }
  shadow(c, 472, 484, 42);
  c.fillStyle = d.has("pot") ? "#b85c2e" : "#a83c2a";
  c.beginPath(); c.ellipse(472, 452, 30, 33, 0, 0, Math.PI * 2); c.fill();
  c.fillRect(456, 414, 32, 12);
  c.strokeStyle = "rgba(255,235,200,0.8)"; c.lineWidth = 3;
  c.beginPath(); c.ellipse(472, 448, 30, 10, 0, 0.15, Math.PI - 0.15); c.stroke();
  figure(c, 196, 474, 92, "#f0e6d2");
  figure(c, 392, 478, 86, "#2e6d8a");
  palm(c, 566, 452, 190, -34, "#2e6d4a", "#6e4a2a");
}

/* ---------------- 2 · Feluccas on the Nile ---------------- */
function paintNile(c, d, t) {
  sky(c, [[0, "#7fb6c9"], [0.45, "#cfe3d8"], [0.72, "#f7d774"], [0.86, "#f2a65a"]], 330);
  glow(c, 120, 250, 150, "rgba(255,200,90,0.55)");
  circ(c, 120, 252, 40, "#ffd166");
  bird(c, 250, 70, 0.9, "#33505e", t * 5);
  bird(c, 320, 52, 0.7, "#33505e", t * 5 + 2);
  {
    // heron standing in the shallows, right (shifts a step in the diff)
    c.save(); if (d.has("heron")) c.translate(-16, 6);
    c.strokeStyle = "#e8e4da"; c.lineWidth = 4; c.lineCap = "round";
    c.beginPath(); c.moveTo(512, 150); c.lineTo(510, 116); c.stroke();
    c.beginPath(); c.moveTo(520, 150); c.lineTo(522, 118); c.stroke();
    c.fillStyle = "#f2efe6";
    c.beginPath(); c.ellipse(512, 108, 24, 13, -0.25, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#f2efe6"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(530, 100); c.quadraticCurveTo(544, 84, 540, 70); c.stroke();
    circ(c, 541, 68, 6, "#f2efe6");
    poly(c, [[546, 68], [566, 74], [546, 76]], "#e8a33c");
    c.restore();
  }
  // far bank
  c.fillStyle = "#7a9e5a";
  c.beginPath(); c.moveTo(0, 318);
  c.quadraticCurveTo(160, 282, 330, 308);
  c.quadraticCurveTo(470, 326, W, 306);
  c.lineTo(W, 340); c.lineTo(0, 340); c.closePath(); c.fill();
  const [px, py] = palm(c, 60, 330, 165, 26, "#2e7d4a", "#6e4a2a");
  palm(c, 128, 334, 128, 18, "#35875a", "#6e4a2a");
  {
    const dates = d.has("coconuts") ? [[-12, 8], [12, 8], [7, 18]] : [[-12, 8], [0, 13], [12, 8], [-5, 18], [7, 18]];
    for (const [ox, oy] of dates)
      circ(c, px + ox, py + oy, 7, "#d95f2e");
  }
  // river
  const rg = c.createLinearGradient(0, 330, 0, H);
  rg.addColorStop(0, "#3e8aa8"); rg.addColorStop(0.5, "#2a6d8f"); rg.addColorStop(1, "#1d5273");
  c.fillStyle = rg; c.fillRect(0, 330, W, H - 330);
  // sun path + ripples
  for (let i = 0; i < 42; i++) {
    const ry = 342 + ((i * 53) % 146);
    const spread = 26 + (ry - 330) * 0.55;
    const rx = 120 + Math.sin(i * 7.3 + t * 1.6) * spread;
    c.strokeStyle = `rgba(255,214,120,${0.5 - (ry - 330) / 420})`;
    c.lineWidth = 3; c.lineCap = "round";
    c.beginPath(); c.moveTo(rx - 16, ry); c.lineTo(rx + 16, ry); c.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const ry = 346 + ((i * 67) % 140);
    const rx = (i * 149 + Math.sin(t + i) * 9) % W;
    c.strokeStyle = "rgba(220,245,255,0.28)"; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + 30, ry); c.stroke();
  }
  // big felucca
  const bob = Math.sin(t * 1.1) * 3;
  c.save(); c.translate(0, bob);
  c.strokeStyle = "#5a3d20"; c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.moveTo(356, 348); c.lineTo(356, 66); c.stroke();
  poly(c, [[356, 66], [d.has("boatflag") ? 386 : 392, 76], [356, 90]], d.has("boatflag") ? "#d95f2e" : "#c0392b");
  // lateen sail
  c.beginPath();
  c.moveTo(356, 78);
  c.quadraticCurveTo(300, 210, 238, 338);
  c.quadraticCurveTo(340, 322, 446, 340);
  c.quadraticCurveTo(408, 200, 356, 78);
  c.closePath();
  const sg = c.createLinearGradient(240, 80, 450, 340);
  sg.addColorStop(0, "#fff7e0"); sg.addColorStop(1, "#ecd9ae");
  c.fillStyle = sg; c.fill();
  c.strokeStyle = "rgba(140,110,60,0.5)"; c.lineWidth = 2; c.stroke();
  c.strokeStyle = "rgba(160,125,70,0.35)";
  for (let i = 1; i < 4; i++) {
    c.beginPath(); c.moveTo(356 - i * 8, 78 + i * 62);
    c.quadraticCurveTo(330, 200 + i * 30, 250 + i * 46, 336); c.stroke();
  }
  if (d.has("sailpatch")) {
    c.save(); c.translate(318, 196); c.rotate(-0.18);
    rr(c, -16, -12, 32, 24, 4); c.fillStyle = "#d9b878"; c.fill();
    c.strokeStyle = "#a87f3d"; c.setLineDash([4, 3]); c.lineWidth = 2; c.stroke();
    c.restore();
  }
  // hull
  poly(c, [[222, 348], [470, 348], [432, 384], [262, 384]], "#7a4a26");
  c.fillStyle = "#96602f"; c.fillRect(222, 342, 248, 10);
  c.strokeStyle = "#f0c774"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(240, 362); c.lineTo(452, 362); c.stroke();
  figure(c, 300, 344, 58, "#f0e6d2");
  figure(c, 408, 344, 54, "#b8452e");
  c.restore();
  // small boat right
  const bob2 = Math.sin(t * 1.3 + 2) * 2.5;
  c.save(); c.translate(0, bob2);
  poly(c, [[398, 330], [512, 330], [488, 352], [420, 352]], "#5d7d8a");
  c.fillStyle = "#7d9dab"; c.fillRect(398, 324, 114, 8);
  c.strokeStyle = "#4a3620"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(452, 326); c.lineTo(452, 282); c.stroke();
  lantern(c, 452, 300, true, d.has("lanternboat") ? 0.66 : 0.85);
  figure(c, 488, 326, 44, "#2e6d8a");
  c.restore();
  // buoy
  const by = 402 + Math.sin(t * 1.8) * 3;
  poly(c, [[492, by - 26], [510, by + 14], [474, by + 14]], d.has("buoy") ? "#d95f2e" : "#c0392b");
  c.fillStyle = "#f4ead2"; c.fillRect(481, by - 4, 22, 9);
  circ(c, 492, by - 30, 6, "#ffd166");
  // leaping fish
  {
    const fx = 150, fy = (d.has("fish") ? 404 : 392) - Math.abs(Math.sin(t * 1.4)) * (d.has("fish") ? 6 : 14);
    c.save(); c.translate(fx, fy); c.rotate(-0.5);
    c.fillStyle = "#9fd4e8";
    c.beginPath(); c.ellipse(0, 0, 26, 10, 0, 0, Math.PI * 2); c.fill();
    poly(c, [[-24, 0], [-40, -12], [-40, 12]], "#6fb3cc");
    circ(c, 15, -3, 3, "#17384a");
    c.restore();
    c.strokeStyle = "rgba(230,250,255,0.75)"; c.lineWidth = 2.6;
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (0.15 + i * 0.18);
      c.beginPath();
      c.moveTo(150 + Math.cos(a) * 30, 412);
      c.lineTo(150 + Math.cos(a) * 44, 412 - Math.sin(a) * 18);
      c.stroke();
    }
  }
  // reeds + lily pads
  for (const baseX of [14, 540]) {
    for (let i = 0; i < 7; i++) {
      const rx = baseX + i * 7, sway = Math.sin(t * 1.2 + i) * 4;
      c.strokeStyle = "#2e7d4a"; c.lineWidth = 4; c.lineCap = "round";
      c.beginPath(); c.moveTo(rx, H);
      c.quadraticCurveTo(rx + sway, H - 44, rx + sway * 1.8, H - 78 - (i % 3) * 12);
      c.stroke();
    }
  }
  for (const [lx, ly] of [[70, 462], [520, 466], [300, 478]]) {
    c.fillStyle = "#35875a";
    c.beginPath(); c.ellipse(lx, ly, 26, 9, 0, 0.3, Math.PI * 2 - 0.3); c.fill();
  }
  circ(c, 70, 456, 7, "#f2a7c3");
}

/* ---------------- 3 · Jabana Corner ---------------- */
function paintJabana(c, d, t) {
  const wg = c.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, "#e8c48f"); wg.addColorStop(0.7, "#d9a868"); wg.addColorStop(1, "#b97f42");
  c.fillStyle = wg; c.fillRect(0, 0, W, H);
  // wall pattern band
  c.fillStyle = "#a83c2a"; c.fillRect(0, 196, W, 16);
  c.fillStyle = "#f2e3c2";
  for (let x = 14; x < W; x += 36) poly(c, [[x, 204], [x + 9, 196], [x + 18, 204], [x + 9, 212]], "#f2e3c2");
  // arched window
  const winCol = "#f7c873";
  c.beginPath();
  c.moveTo(96, 196); c.lineTo(96, 118);
  c.arc(150, 118, 54, Math.PI, 0);
  c.lineTo(204, 196); c.closePath();
  c.fillStyle = winCol; c.fill();
  c.strokeStyle = "#7d5426"; c.lineWidth = 7; c.stroke();
  c.strokeStyle = "rgba(90,60,30,0.75)"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(150, 66); c.lineTo(150, 196);
  if (!d.has("window")) { c.moveTo(96, 140); c.lineTo(204, 140); }
  c.stroke();
  glow(c, 150, 130, 120, "rgba(255,205,110,0.4)");
  // decorative plates
  for (const [px, py, r, col] of [[300, 96, 34, "#1e7d74"], [392, 76, 26, "#b8452e"], [300, 160, 22, "#e8b93c"]]) {
    circ(c, px, py, r, col); circ(c, px, py, r * 0.68, "#f2e3c2"); circ(c, px, py, r * 0.36, col);
  }
  lantern(c, 470, 120, true, d.has("lantern") ? 1.02 : 1.25);
  // shelf with jars
  c.fillStyle = "#7d5426"; c.fillRect(408, 196, 150, 9);
  for (const [jx, col] of [[432, "#b8452e"], [472, "#1e7d74"], [512, "#e8b93c"]]) {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(jx, 176, 16, 20, 0, 0, Math.PI * 2); c.fill();
    c.fillRect(jx - 8, 150, 16, 9);
  }
  // rug
  poly(c, [[60, H], [150, 428], [440, 428], [530, H]], "#8a2f3c");
  poly(c, [[92, H], [168, 442], [424, 442], [498, H]], "#a83c4a");
  poly(c, [[292, 440], [338, 466], [292, 494], [246, 466]], "#f0c774");
  poly(c, [[292, 454], [316, 466], [292, 480], [268, 466]], d.has("rug") ? "#2e8a7d" : "#1e7d74");
  // plant
  c.fillStyle = "#b85c2e";
  poly(c, [[66, 322], [118, 322], [108, 368], [76, 368]], "#b85c2e");
  c.fillRect(62, 310, 60, 14);
  const leaves = d.has("plant") ? 6 : 7;
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.42;
    const ex = 92 + Math.cos(a) * 62, ey = 312 + Math.sin(a) * 66;
    c.strokeStyle = "#2e7d4a"; c.lineWidth = 6; c.lineCap = "round";
    c.beginPath(); c.moveTo(92, 312);
    c.quadraticCurveTo(92 + Math.cos(a) * 34, 312 + Math.sin(a) * 40 - 8, ex, ey);
    c.stroke();
    c.fillStyle = "#35875a";
    c.beginPath(); c.ellipse(ex, ey, 15, 7, a, 0, Math.PI * 2); c.fill();
  }
  // brazier + jebena
  shadow(c, 292, 428, 96);
  c.fillStyle = "#4a3626";
  poly(c, [[226, 396], [358, 396], [336, 428], [248, 428]], "#4a3626");
  for (let i = 0; i < 9; i++)
    circ(c, 244 + i * 12, 392 - (i % 2) * 5, 8, i % 3 ? "#2e2a28" : "#e05a2e");
  glow(c, 292, 388, 70, "rgba(255,120,40,0.35)");
  const jebCol = d.has("jebena") ? "#3d2c22" : "#241f1e";
  const jebHi = d.has("jebena") ? "#6e5540" : "#55483f";
  c.fillStyle = jebCol;
  c.beginPath(); c.ellipse(292, 344, 40, 46, 0, 0, Math.PI * 2); c.fill(); // belly
  poly(c, [[278, 312], [306, 312], [300, 262], [284, 262]], jebCol); // neck
  c.beginPath(); c.ellipse(292, 260, 15, 7, 0, 0, Math.PI * 2); c.fill(); // mouth
  // long spout
  c.strokeStyle = jebCol; c.lineWidth = 11; c.lineCap = "round";
  c.beginPath(); c.moveTo(322, 322);
  c.quadraticCurveTo(368, 306, 382, 272); c.stroke();
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(256, 316);
  c.quadraticCurveTo(224, 330, 232, 362); c.stroke(); // handle
  c.strokeStyle = jebHi; c.lineWidth = 4;
  c.beginPath(); c.ellipse(292, 344, 40, 46, 0, Math.PI * 1.15, Math.PI * 1.55); c.stroke();
  smoke(c, 292, 252, t);
  // incense burner
  c.fillStyle = "#8a5a24";
  poly(c, [[392, 420], [430, 420], [420, 398], [402, 398]], "#8a5a24");
  circ(c, 411, 396, 7, "#e05a2e");
  smoke(c, 411, 392, t + 3, "rgba(245,240,230,0.55)");
  // cups tray
  shadow(c, 150, 470, 84);
  c.fillStyle = "#c9a35f";
  c.beginPath(); c.ellipse(150, 448, 82, 20, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#a87f3d";
  c.beginPath(); c.ellipse(150, 443, 82, 20, 0, 0, Math.PI * 2); c.fill();
  const cups = [[96, 430], [128, 420], [162, 428], [196, 422]];
  cups.forEach(([cx, cy], i) => {
    const cupCol = i === 1 && d.has("cup") ? "#2e8a7d" : (i % 2 ? "#1e7d74" : "#f2e3c2");
    poly(c, [[cx - 13, cy], [cx + 13, cy], [cx + 9, cy + 20], [cx - 9, cy + 20]], cupCol);
    c.fillStyle = "#3a2415";
    c.beginPath(); c.ellipse(cx, cy, 13, 4, 0, 0, Math.PI * 2); c.fill();
  });
  // bean sack
  shadow(c, 470, 462, 56);
  c.fillStyle = "#c9a35f";
  c.beginPath(); c.ellipse(470, 428, 44, 38, 0, 0, Math.PI * 2); c.fill();
  {
    const beanCount = d.has("beans") ? 6 : 14;
    c.fillStyle = "#4a2e1a";
    c.beginPath(); c.ellipse(470, 396, 36, 12, 0, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < beanCount; i++)
      circ(c, 442 + ((i * 37) % 56), 390 + ((i * 13) % 11), 4.5, "#6e4525");
  }
  figure(c, 516, 470, 104, "#7a3a5e");
}

/* ---------------- 4 · Golden Oasis ---------------- */
function paintOasis(c, d, t) {
  sky(c, [[0, "#f7d774"], [0.5, "#f2a65a"], [0.8, "#e07a4a"]], 360);
  glow(c, 292, 96, 160, "rgba(255,220,120,0.65)");
  circ(c, 292, 96, d.has("sun") ? 41 : 46, d.has("sun") ? "#ffe9a8" : "#fff0b8");
  {
    // hoopoe with its crest, only on the right
    c.save(); c.translate(140, 92);
    c.fillStyle = "#e8913c";
    c.beginPath(); c.ellipse(0, 0, 20, 11, -0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#2e2a28";
    poly(c, [[-16, -4], [-44, 8], [-14, 8]], "#2e2a28");
    c.fillStyle = "#f4ead2"; c.fillRect(-34, 0, 12, 5);
    circ(c, 18, -8, 8, "#e8913c");
    const crest = d.has("bird") ? 3 : 5;
    for (let i = 0; i < crest; i++) {
      c.strokeStyle = "#e8913c"; c.lineWidth = 3.4; c.lineCap = "round";
      c.beginPath(); c.moveTo(16, -14);
      c.lineTo(4 + i * 6, -30 - Math.sin(i) * 3); c.stroke();
      circ(c, 4 + i * 6, -30 - Math.sin(i) * 3, 3, "#2e2a28");
    }
    poly(c, [[25, -8], [48, -3], [25, -3]], "#4a3620");
    c.restore();
  }
  bird(c, 430, 66, 0.85, "#7a4a2b", t * 5);
  bird(c, 486, 88, 0.65, "#7a4a2b", t * 5 + 1.8);
  // dunes
  const dune = (y, col, amp) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, y);
    c.quadraticCurveTo(150, y - amp, 300, y - amp * 0.3);
    c.quadraticCurveTo(450, y + amp * 0.4, W, y - amp * 0.5);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  };
  dune(330, "#e8b96a", 46);
  dune(392, "#dda855", 34);
  // pool
  c.fillStyle = "#2a8aa8";
  c.beginPath(); c.ellipse(310, 458, 190, 38, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#3ea8c4";
  c.beginPath(); c.ellipse(310, 452, 176, 32, 0, 0, Math.PI * 2); c.fill();
  for (let i = 0; i < 16; i++) {
    const ry = 434 + ((i * 29) % 38);
    const rx = 310 + Math.sin(i * 5.1 + t * 1.4) * (40 + (ry - 430) * 2.4);
    c.strokeStyle = d.has("reflection") && i % 3 === 0
      ? "rgba(235,240,255,0.65)" : "rgba(255,220,130,0.7)";
    c.lineWidth = 3.4; c.lineCap = "round";
    c.beginPath(); c.moveTo(rx - 18, ry); c.lineTo(rx + 18, ry); c.stroke();
  }
    // palms
  palm(c, 66, 420, 210, 30, "#2e7d4a", "#7d5426");
  palm(c, 540, 430, 268, -30, "#2e7d4a", "#7d5426", d.has("palm") ? 0 : -1);
  palm(c, 486, 436, 190, -20, "#35875a", "#7d5426");
  // tent
  shadow(c, 128, 404, 96);
  poly(c, [[34, 398], [128, 262], [226, 398]], "#8a5a3a");
  poly(c, [[34, 398], [128, 262], [128, 398]], "#9e6a42");
  poly(c, [[96, 398], [128, 318], [162, 398]], d.has("tent") ? "#54402a" : "#3a2a1c");
  c.strokeStyle = "#f0c774"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(48, 368); c.lineTo(212, 368); c.stroke();
  for (let x = 62; x < 210; x += 24) poly(c, [[x, 368], [x + 8, 356], [x + 16, 368]], "#b8452e");
  c.strokeStyle = "#5a3d20"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(34, 398); c.lineTo(8, 428); c.moveTo(226, 398); c.lineTo(252, 428); c.stroke();
  // camel
  shadow(c, 428, 414, 92);
  c.fillStyle = "#c98d54";
  c.beginPath(); c.ellipse(428, 330, 66, 34, 0, 0, Math.PI * 2); c.fill(); // body
  c.beginPath(); c.ellipse(412, 302, 30, 20, 0, Math.PI, 0); c.fill(); // hump
  c.strokeStyle = "#c98d54"; c.lineWidth = 17; c.lineCap = "round";
  c.beginPath(); c.moveTo(484, 316); c.quadraticCurveTo(516, 286, 512, 252); c.stroke(); // neck
  c.fillStyle = "#d9a868";
  c.beginPath(); c.ellipse(520, 246, 20, 11, 0.35, 0, Math.PI * 2); c.fill(); // head
  circ(c, 514, 240, 3, "#2e2a28");
  c.strokeStyle = "#b97f42"; c.lineWidth = 13;
  for (const lx of [386, 408, 452, 472]) {
    c.beginPath(); c.moveTo(lx, 356); c.lineTo(lx - 3, 408); c.stroke();
  }
  c.lineWidth = 6; c.strokeStyle = "#c98d54";
  c.beginPath(); c.moveTo(364, 318); c.quadraticCurveTo(348, 350, 354, 378); c.stroke();
  {
    rr(c, 382, 288, 62, 40, 7); c.fillStyle = "#b8452e"; c.fill();
    c.fillStyle = d.has("camel") ? "#e8b93c" : "#f0c774"; c.fillRect(382, 304, 62, 7);
    for (let x = 388; x < 440; x += 14) poly(c, [[x, 328], [x + 6, 340], [x + 12, 328]], "#f0c774");
  }
  // jars
  const jar = (x, y, col) => {
    shadow(c, x, y + 30, 26);
    c.fillStyle = col;
    c.beginPath(); c.ellipse(x, y, 21, 27, 0, 0, Math.PI * 2); c.fill();
    c.fillRect(x - 10, y - 34, 20, 12);
    c.strokeStyle = "rgba(255,240,210,0.8)"; c.lineWidth = 3;
    c.beginPath(); c.ellipse(x, y - 4, 21, 8, 0, 0.2, Math.PI - 0.2); c.stroke();
  };
  jar(196, 442, "#a85a2e");
  jar(250, 440, d.has("jar") ? "#2e8a6b" : "#1e7d74");
  jar(150, 456, "#c9552e");
  // grass tufts
  for (let i = 0; i < 22; i++) {
    const gx = 20 + ((i * 97) % 540), gy = 420 + ((i * 41) % 66);
    if (Math.abs(gx - 310) < 180 && gy > 428) continue;
    c.strokeStyle = "#5a9e3c"; c.lineWidth = 3; c.lineCap = "round";
    for (let b = -1; b <= 1; b++) {
      c.beginPath(); c.moveTo(gx, gy);
      c.quadraticCurveTo(gx + b * 6, gy - 14, gx + b * 11, gy - 22); c.stroke();
    }
  }
}

/* ---------------- 5 · Electrician's Workshop ---------------- */
function paintWorkshop(c, d, t) {
  const wg = c.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, "#4a6d7a"); wg.addColorStop(1, "#33525e");
  c.fillStyle = wg; c.fillRect(0, 0, W, H);
  c.fillStyle = "#8a6a48"; c.fillRect(0, 452, W, 48);
  c.strokeStyle = "rgba(60,40,20,0.5)"; c.lineWidth = 2;
  for (let x = 0; x < W; x += 72) { c.beginPath(); c.moveTo(x, 452); c.lineTo(x - 20, H); c.stroke(); }
  // bulb string
  c.strokeStyle = "#22303a"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 44); c.quadraticCurveTo(290, 108, W, 38); c.stroke();
  [70, 150, 232, 348, 432, 512].forEach((x) => {
    const y = 44 + Math.sin((x / W) * Math.PI) * 34 + 16;
    const lit = true; const dim = x === 150 && d.has("bulb");
    if (lit) glow(c, x, y + 8, 40, "rgba(255,205,110,0.4)");
    c.strokeStyle = "#22303a"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y - 16); c.lineTo(x, y); c.stroke();
    circ(c, x, y + 9, dim ? 9 : 11, dim ? "#e8c88a" : "#ffd98a");
    circ(c, x - 3, y + 5, 3.5, lit ? "#fff6dc" : "#7d8a92");
  });
  // pegboard with tools
  rr(c, 196, 128, 196, 150, 10); c.fillStyle = "#c9a35f"; c.fill();
  c.fillStyle = "rgba(110,75,35,0.55)";
  for (let x = 212; x < 384; x += 18)
    for (let y = 144; y < 268; y += 18) circ(c, x, y, 2.4, "rgba(110,75,35,0.55)");
  // wrench, screwdrivers, pliers silhouettes
  c.strokeStyle = "#3a4750"; c.lineWidth = 9; c.lineCap = "round";
  c.beginPath(); c.moveTo(232, 160); c.lineTo(232, 226); c.stroke();
  circ(c, 232, 152, 12, "#3a4750"); circ(c, 232, 152, 6, "#c9a35f");
  ["#c0392b", "#1e7d74", "#e8b93c"].forEach((col, i) => {
    const x = 252 + i * 26;
    c.fillStyle = col; rr(c, x - 6, 216, 12, 34, 6); c.fill();
    c.strokeStyle = "#9fb3bd"; c.lineWidth = 5;
    c.beginPath(); c.moveTo(x, 250); c.lineTo(x, 272); c.stroke();
  });
  c.strokeStyle = "#3a4750"; c.lineWidth = 8;
  c.beginPath(); c.moveTo(362, 222); c.lineTo(350, 262);
  c.moveTo(362, 222); c.lineTo(376, 262); c.stroke();
  poly(c, [[353, 222], [371, 222], [362, 188]], "#9fb3bd");
  // the wall meter dial, centred on the pegboard
  circ(c, 292, 170, 37, "#f2e3c2");
  c.strokeStyle = "#3a4750"; c.lineWidth = 5; c.stroke();
  c.lineWidth = 3;
  c.beginPath(); c.arc(292, 178, 26, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  for (let i = 0; i <= 4; i++) {
    const a = Math.PI * (1.08 + i * 0.21);
    c.strokeStyle = i === 4 ? "#c0392b" : "#3a4750"; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(292 + Math.cos(a) * 20, 178 + Math.sin(a) * 20);
    c.lineTo(292 + Math.cos(a) * 27, 178 + Math.sin(a) * 27);
    c.stroke();
  }
  const needleA = d.has("meter") ? -1.55 : -2.75;
  c.strokeStyle = "#c0392b"; c.lineWidth = 4; c.lineCap = "round";
  c.beginPath(); c.moveTo(292, 178);
  c.lineTo(292 + Math.cos(needleA) * 25, 178 + Math.sin(needleA) * 25); c.stroke();
  circ(c, 292, 178, 4.5, "#3a4750");
  // safety poster
  rr(c, 56, 176, 84, 112, 6); c.fillStyle = "#f2e3c2"; c.fill();
  c.strokeStyle = "#b8452e"; c.lineWidth = 4; c.stroke();
  {
    poly(c, [[98, 188], [126, 240], [70, 240]], "#e8b93c");
    c.strokeStyle = "#2e2a28"; c.lineWidth = 3; c.stroke();
    poly(c, [[102, 202], [90, 224], [99, 224], [94, 238], [110, 218], [100, 218]], d.has("poster") ? "#7d5426" : "#2e2a28");
  }
  c.fillStyle = "#7d5426";
  c.fillRect(70, 254, 56, 6); c.fillRect(78, 266, 40, 6);
  // fan
  circ(c, 470, 140, 56, "#dfe9ec");
  c.strokeStyle = "#7d9dab"; c.lineWidth = 4; c.stroke();
  const blades = d.has("fan") ? 2 : 3;
  for (let i = 0; i < blades; i++) {
    const a = t * 7 + (i * Math.PI * 2) / 3;
    c.save(); c.translate(470, 140); c.rotate(a);
    c.fillStyle = "#5d8aa0";
    c.beginPath(); c.ellipse(26, 0, 26, 13, 0.5, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  circ(c, 470, 140, 11, "#33525e");
  c.strokeStyle = "rgba(125,157,171,0.6)"; c.lineWidth = 2;
  for (const r of [24, 38, 50]) { c.beginPath(); c.arc(470, 140, r, 0, Math.PI * 2); c.stroke(); }
  // bench
  shadow(c, 300, 464, 210);
  c.fillStyle = "#7d5426"; c.fillRect(96, 404, 420, 16);
  c.fillStyle = "#5d3d1c";
  c.fillRect(112, 420, 14, 44); c.fillRect(486, 420, 14, 44);
  // desk lamp
  const lampLit = true; const lampDim = d.has("lamp");
  if (lampLit) {
    const lg = c.createRadialGradient(300, 360, 4, 300, 360, 130);
    lg.addColorStop(0, "rgba(255,215,130,0.55)"); lg.addColorStop(1, "rgba(255,215,130,0)");
    c.fillStyle = lg; c.fillRect(170, 230, 260, 190);
  }
  c.strokeStyle = "#22303a"; c.lineWidth = 8; c.lineCap = "round";
  c.beginPath(); c.moveTo(252, 404); c.lineTo(276, 344); c.lineTo(302, 356); c.stroke();
  poly(c, [[282, 332], [326, 344], [316, 376], [290, 368]], lampDim ? "#d9a83c" : "#e8b93c");
  circ(c, 252, 406, 16, "#22303a");
  // toolbox
  shadow(c, 140, 462, 62);
  rr(c, 84, 404, 112, 52, 9);
  c.fillStyle = d.has("toolbox") ? "#c9552e" : "#c0392b"; c.fill();
  c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(84, 424, 112, 8);
  c.strokeStyle = "#3a4750"; c.lineWidth = 7;
  c.beginPath(); c.arc(140, 404, 26, Math.PI, 0); c.stroke();
  rr(c, 128, 420, 24, 18, 4); c.fillStyle = "#f0c774"; c.fill();
  // coiled wire
  const wireCol = d.has("wire") ? "#a83c2a" : "#c0392b";
  c.strokeStyle = wireCol; c.lineWidth = 8;
  for (const r of [40, 30, 20]) {
    c.beginPath(); c.arc(430, 352, r, 0, Math.PI * 2); c.stroke();
  }
  c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.moveTo(466, 330); c.quadraticCurveTo(502, 356, 496, 398); c.stroke();
  circ(c, 496, 402, 6, "#9fb3bd");
  // shelf of bulbs + jars right
  c.fillStyle = "#5d3d1c"; c.fillRect(404, 238, 150, 9);
  [428, 466, 504, 536].forEach((x, i) => {
    circ(c, x, 220, 13, ["#ffd98a", "#9fd4e8", "#f2a7c3", "#b8e0a8"][i]);
    c.fillStyle = "#3a4750"; c.fillRect(x - 5, 200, 10, 9);
  });
  // stool + hanging cable
  c.fillStyle = "#96602f"; c.fillRect(330, 438, 62, 10);
  c.fillRect(340, 448, 9, 22); c.fillRect(374, 448, 9, 22);
  c.strokeStyle = "#22303a"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(540, 60);
  c.quadraticCurveTo(512, 180, 536, 300); c.stroke();
  circ(c, 536, 308, 8, "#e8b93c");
}

/* ---------------- 6 · Boss: Where the Two Niles Meet ---------------- */
function paintBoss(c, d, t) {
  sky(c, [[0, "#0d1b33"], [0.55, "#1d3355"], [0.8, "#3a4a6e"]], 330);
  // stars
  for (let i = 0; i < 90; i++) {
    const sx = (i * 137) % W, sy = (i * 89) % 260;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + i * 1.7));
    c.fillStyle = `rgba(255,246,220,${tw})`;
    circ(c, sx, sy, i % 9 === 0 ? 2.2 : 1.3, c.fillStyle);
  }
  {
    glow(c, 330, 70, d.has("star") ? 20 : 34, "rgba(255,240,200,0.7)");
    c.strokeStyle = "#fff3cf"; c.lineWidth = 3; c.lineCap = "round";
    const starArm = d.has("star") ? 9 : 15;
    for (const [dx, dy] of [[0, -starArm], [0, starArm], [-starArm, 0], [starArm, 0], [-starArm*0.6, -starArm*0.6], [starArm*0.6, starArm*0.6], [starArm*0.6, -starArm*0.6], [-starArm*0.6, starArm*0.6]]) {
      c.beginPath(); c.moveTo(330, 70); c.lineTo(330 + dx, 70 + dy); c.stroke();
    }
    circ(c, 330, 70, 4.5, "#fff8e0");
  }
  // moon: crescent on the left, full on the right
  glow(c, 472, 84, 90, "rgba(220,232,255,0.35)");
  circ(c, 472, 84, 34, "#f2ecd8");
  circ(c, d.has("moon") ? 484 : 490, 74, 30, "#16294a");
  circ(c, 458, 96, 6, "rgba(190,185,165,0.6)");
  circ(c, 466, 70, 4, "rgba(190,185,165,0.5)");
  // falcon — the moving difference
  const fx = d.has("falcon") ? 206 : 180;
  const fy = (d.has("falcon") ? 106 : 120) + Math.sin(t * 2.2) * 5;
  c.save(); c.translate(fx, fy);
  c.fillStyle = "#0a1424";
  c.beginPath(); c.ellipse(0, 0, 17, 7, 0.12, 0, Math.PI * 2); c.fill();
  const flap = Math.sin(t * 6) * 9;
  poly(c, [[-2, -2], [-38, -14 - flap], [-30, 2], [-4, 4]], "#0a1424");
  poly(c, [[2, -2], [34, -16 - flap], [30, 1], [4, 4]], "#0a1424");
  poly(c, [[-15, 2], [-30, 10], [-14, 9]], "#0a1424");
  circ(c, 17, -3, 5.5, "#0a1424");
  poly(c, [[22, -4], [30, -1], [22, 1]], "#e8a33c");
  c.restore();
  // skyline + tower
  c.fillStyle = "#14263f";
  for (const [x, w, h] of [[0, 70, 150], [150, 84, 104], [420, 70, 128], [500, 90, 96]])
    c.fillRect(x, 330 - h, w, h);
  c.fillRect(70, 150, 52, 180); // tower block
  poly(c, [[70, 150], [122, 150], [96, 116]], "#1d3355");
  for (let i = 0; i < 46; i++) {
    const wx = 12 + ((i * 71) % 548), wy = 196 + ((i * 43) % 118);
    if (wx > 240 && wx < 350 && wy > 240) continue;
    c.fillStyle = i % 4 ? "rgba(255,205,110,0.9)" : "rgba(170,215,255,0.85)";
    c.fillRect(wx, wy, 7, 10);
  }
  // the one tower window that goes dark
  c.fillStyle = d.has("tower") ? "#c9a35f" : "#ffd98a";
  c.fillRect(88, 202, 16, 20);
  c.strokeStyle = "#3a5a7d"; c.lineWidth = 2; c.strokeRect(88, 202, 16, 20);
  // bridge
  c.strokeStyle = "#8fb3cc"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(0, 268); c.quadraticCurveTo(290, 232, W, 268); c.stroke();
  c.lineWidth = 3;
  for (let x = 24; x < W; x += 42) {
    const y = 268 - Math.sin((x / W) * Math.PI) * 30;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 26); c.stroke();
  }
  c.fillStyle = "#1d3355"; c.fillRect(0, 288, W, 12);
  for (let i = 0; i < 13; i++) {
    const x = 26 + i * 44;
    const y = 262 - Math.sin((x / W) * Math.PI) * 30;
    const isDiff = Math.abs(x - 292) < 24;
    const dimLight = isDiff && d.has("bridge");
    glow(c, x, y, dimLight ? 14 : 26, "rgba(255,205,110,0.45)");
    circ(c, x, y, dimLight ? 4 : 5.5, dimLight ? "#e8c88a" : "#ffd98a");
  }
  // two rivers meeting in a V
  const rg = c.createLinearGradient(0, 300, 0, H);
  rg.addColorStop(0, "#1d4a6e"); rg.addColorStop(1, "#0f2c47");
  c.fillStyle = rg; c.fillRect(0, 300, W, H - 300);
  poly(c, [[0, 300], [252, 300], [290, H], [0, H]], "rgba(70,140,180,0.35)"); // Blue Nile arm
  poly(c, [[330, 300], [W, 300], [W, H], [290, H]], "rgba(150,170,140,0.28)"); // White Nile arm
  for (let i = 0; i < 44; i++) {
    const ry = 316 + ((i * 47) % 170);
    const rx = (i * 131 + Math.sin(t * 1.3 + i * 2) * 12) % W;
    c.strokeStyle = i % 3 ? "rgba(190,225,255,0.3)" : "rgba(255,214,140,0.45)";
    c.lineWidth = 2.6; c.lineCap = "round";
    c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + 30, ry); c.stroke();
  }
  // moon path
  for (let i = 0; i < 14; i++) {
    const ry = 322 + i * 13;
    const rx = 472 + Math.sin(i * 3.7 + t * 1.5) * (8 + i * 2.2);
    c.strokeStyle = "rgba(240,244,255,0.55)"; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(rx - 15, ry); c.lineTo(rx + 15, ry); c.stroke();
  }
  // night boat
  const bob = Math.sin(t * 1.2) * 2.6;
  c.save(); c.translate(0, bob);
  c.strokeStyle = "#3a2c1a"; c.lineWidth = 5; c.lineCap = "round";
  c.beginPath(); c.moveTo(420, 420); c.lineTo(420, 318); c.stroke();
  c.beginPath();
  c.moveTo(420, 326);
  c.quadraticCurveTo(382, 372, 356, 416);
  c.quadraticCurveTo(420, 406, 486, 418);
  c.quadraticCurveTo(456, 368, 420, 326);
  c.closePath();
  c.fillStyle = "#e8dfc8"; c.fill();
  {
    c.save(); c.clip();
    c.fillStyle = d.has("boat") ? "#c9552e" : "#b8452e";
    c.fillRect(348, 378, 146, d.has("boat") ? 9 : 15);
    c.restore();
  }
  poly(c, [[346, 420], [496, 420], [466, 446], [376, 446]], "#5d3d1c");
  lantern(c, 420, 404, true, 0.8);
  c.restore();
  // fireflies — appearing difference (right panel only, pulsing)
  if (d.has("fireflies")) {
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + t * 0.9;
      const fx2 = 110 + Math.cos(a) * (18 + (i % 4) * 11);
      const fy2 = 392 + Math.sin(a * 1.3) * 26;
      const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + i * 1.9));
      glow(c, fx2, fy2, 15, `rgba(190,255,140,${0.4 * pulse})`);
      circ(c, fx2, fy2, 2.8, `rgba(225,255,180,${pulse})`);
    }
  }
  // reeds silhouettes
  for (const baseX of [8, 532]) {
    for (let i = 0; i < 8; i++) {
      const rx = baseX + i * 6.5, sway = Math.sin(t * 1.1 + i) * 4;
      c.strokeStyle = "#0a1a2e"; c.lineWidth = 4.5; c.lineCap = "round";
      c.beginPath(); c.moveTo(rx, H);
      c.quadraticCurveTo(rx + sway, H - 48, rx + sway * 1.7, H - 86 - (i % 3) * 14);
      c.stroke();
    }
  }
}

const PAINTERS = {
  market: paintMarket,
  nile: paintNile,
  jabana: paintJabana,
  oasis: paintOasis,
  workshop: paintWorkshop,
  boss: paintBoss,
};

export function paintScene(c, levelId, diffs, t) {
  c.save();
  c.beginPath(); c.rect(0, 0, W, H); c.clip();
  PAINTERS[levelId](c, diffs, t);
  c.restore();
}
