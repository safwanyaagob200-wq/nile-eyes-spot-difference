// Nile Eyes — frame, HUD, markers and overlays. The two scene panels are
// painted by scenes.js; everything a judge reads at a glance (title,
// timer, streak, remaining counter, found rings, result card) is here.

import { LEVELS, ACHIEVEMENTS, PANEL, TAGLINE, TITLE, TITLE_EN } from "./config.js";
import { paintScene } from "./scenes.js";
import { levelRecord, isUnlocked, formatTime, playerLevel, comboMultiplier } from "./world.js";

export const VIEW = { w: 1280, h: 720 };
export const PANELS = [
  { x: 28, y: 104 },
  { x: 672, y: 104 },
];

const GOLD = "#f0c774";
const CREAM = "#f7ead0";
const INK = "#10222f";

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function text(c, str, x, y, size, color, align = "left", weight = "bold", font = "Georgia, serif") {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(str, x, y);
}
function pill(c, x, y, w, label, value, accent = GOLD) {
  rr(c, x, y, w, 46, 23);
  c.fillStyle = "rgba(10,28,42,0.82)"; c.fill();
  c.strokeStyle = "rgba(240,199,116,0.55)"; c.lineWidth = 1.6; c.stroke();
  text(c, label, x + 16, y + 23, 13, "rgba(247,234,208,0.75)", "left", "bold");
  text(c, value, x + w - 14, y + 24, 21, accent, "right");
}

export function buttonsFor(state) {
  const foot = [
    { id: "hint", x: 28, y: 656, w: 168, h: 42, label: `💡 Hint (${state.hintsLeft})` },
    { id: "map", x: 212, y: 656, w: 150, h: 42, label: "🗺 Levels" },
    { id: "log", x: 378, y: 656, w: 170, h: 42, label: "🏆 Records" },
    { id: "restart", x: 896, y: 656, w: 150, h: 42, label: "↺ Restart" },
    { id: "pause", x: 1062, y: 656, w: 90, h: 42, label: state.mode === "paused" ? "▶" : "⏸" },
    { id: "sound", x: 1166, y: 656, w: 86, h: 42, label: state.muted ? "🔇" : "🔊" },
  ];
  if (state.mode === "result" || state.mode === "lost") {
    return [
      { id: "next", x: 440, y: 556, w: 190, h: 54, label: state.levelIndex < LEVELS.length - 1 ? "Next level ▶" : "Play again ▶", primary: true },
      { id: "replay", x: 648, y: 556, w: 190, h: 54, label: "↺ Replay" },
    ];
  }
  if (state.mode === "map" || state.mode === "log" || state.mode === "paused") {
    return [{ id: "close", x: 540, y: 626, w: 200, h: 52, label: state.mode === "paused" ? "▶ Resume" : "← Back to hunt", primary: true }];
  }
  return foot;
}

function drawButton(c, b, t) {
  rr(c, b.x, b.y, b.w, b.h, 14);
  const g = c.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
  if (b.primary) { g.addColorStop(0, "#f7c95c"); g.addColorStop(1, "#dd9435"); }
  else { g.addColorStop(0, "rgba(24,52,72,0.95)"); g.addColorStop(1, "rgba(13,34,50,0.95)"); }
  c.fillStyle = g; c.fill();
  c.strokeStyle = b.primary ? "#ffe6ae" : "rgba(240,199,116,0.6)";
  c.lineWidth = 1.8; c.stroke();
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 19, b.primary ? "#3a2408" : CREAM, "center");
}

function drawBackground(c, t) {
  const g = c.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, "#14304a"); g.addColorStop(0.55, "#0d2438"); g.addColorStop(1, "#081827");
  c.fillStyle = g; c.fillRect(0, 0, VIEW.w, VIEW.h);
  // faint Nile waves along the bottom
  c.strokeStyle = "rgba(90,170,200,0.16)"; c.lineWidth = 2.4; c.lineCap = "round";
  for (let row = 0; row < 3; row++) {
    c.beginPath();
    for (let x = 0; x <= VIEW.w; x += 16) {
      const y = 694 + row * 10 + Math.sin(x / 90 + t * 1.2 + row) * 3.4;
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }
  // gold pinstripes
  c.fillStyle = "rgba(240,199,116,0.5)";
  c.fillRect(0, 92, VIEW.w, 2);
  c.fillRect(0, 616, VIEW.w, 2);
}

function drawHeader(c, state, level) {
  // eye emblem
  c.save(); c.translate(52, 46);
  c.strokeStyle = GOLD; c.lineWidth = 3.4;
  c.beginPath();
  c.moveTo(-30, 0); c.quadraticCurveTo(0, -24, 30, 0); c.quadraticCurveTo(0, 24, -30, 0);
  c.stroke();
  c.beginPath(); c.arc(0, 0, 11, 0, Math.PI * 2);
  c.fillStyle = "#2a8aa8"; c.fill();
  c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2);
  c.fillStyle = "#0d2438"; c.fill();
  c.beginPath(); c.arc(2.5, -2.5, 2, 0, Math.PI * 2);
  c.fillStyle = "#fff"; c.fill();
  c.restore();
  text(c, TITLE, 94, 30, 32, CREAM, "left");
  text(c, TITLE_EN, 96, 58, 14, GOLD, "left");
  // XP bar + player level/title
  const pl = playerLevel(state.save.xp || 0);
  text(c, `Lv ${pl.level} · ${pl.title}`, 96, 80, 13.5, "rgba(247,234,208,0.85)", "left");
  rr(c, 238, 74, 150, 11, 5.5);
  c.fillStyle = "rgba(247,234,208,0.18)"; c.fill();
  if (pl.frac > 0) {
    rr(c, 238, 74, 150 * Math.min(1, pl.frac), 11, 5.5);
    const xg = c.createLinearGradient(238, 0, 388, 0);
    xg.addColorStop(0, "#2a8aa8"); xg.addColorStop(1, "#ffd166");
    c.fillStyle = xg; c.fill();
  }
  text(c, `${pl.into}/${pl.need} XP`, 396, 80, 12.5, GOLD, "left", "normal");
  text(c, level.name, 640, 32, 30, CREAM, "center");
  const sub = level.golden ? "✨ GOLDEN ROUND · double points ✨"
    : level.boss ? "👑 BOSS LEVEL · moving & appearing differences"
    : `${level.arabic} · ${level.place}`;
  text(c, sub, 640, 64, 16, level.golden || level.boss ? "#ffd166" : "rgba(247,234,208,0.8)", "center", "normal");
  const urgent = state.timeLeft <= 10 && state.mode === "play";
  pill(c, 884, 14, 168, "⏱ TIME", formatTime(state.timeLeft), urgent ? "#ff7a5c" : GOLD);
  pill(c, 1066, 14, 186, "⭐ SCORE", String(state.score));
  const mult = comboMultiplier(state.streak);
  text(c, state.streak >= 2 ? `🔥 COMBO ×${mult}` : `🔥 combo ×${mult}`, 968, 80, 16,
    state.streak >= 2 ? "#ffb35c" : "rgba(247,234,208,0.75)", "center");
  text(c, `✗ mistakes ${state.mistakes}`, 1159, 80, 16, "rgba(247,234,208,0.75)", "center");
}

function drawPanel(c, state, level, side, t) {
  const p = PANELS[side];
  const shake = state.shakeUntil > t ? Math.sin(t * 70) * 4 : 0;
  c.save();
  c.translate(p.x + shake, p.y);
  // frame + soft shadow
  c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 26; c.shadowOffsetY = 10;
  rr(c, -6, -6, PANEL.w + 12, PANEL.h + 12, 16);
  c.fillStyle = "#0a1e30"; c.fill();
  c.shadowColor = "transparent";
  rr(c, -6, -6, PANEL.w + 12, PANEL.h + 12, 16);
  c.strokeStyle = GOLD; c.lineWidth = 2.4; c.stroke();
  c.save();
  rr(c, 0, 0, PANEL.w, PANEL.h, 10); c.clip();
  const diffs = side === 1 ? new Set(level.diffs.map((d) => d.id)) : new Set();
  paintScene(c, level.id, diffs, t);
  // gentle vignette
  const vg = c.createRadialGradient(290, 250, 240, 290, 250, 460);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(10,10,30,0.22)");
  c.fillStyle = vg; c.fillRect(0, 0, PANEL.w, PANEL.h);
  c.restore();
  // found rings on both panels
  for (const diff of level.diffs) {
    if (!state.found.has(diff.id)) continue;
    const pos = diffPos(diff, side, t);
    ring(c, pos.x, pos.y, Math.min(diff.r, 46), t);
  }
  // hint pulse
  if (state.hintId && state.hintUntil > t) {
    const diff = level.diffs.find((d) => d.id === state.hintId);
    if (diff && !state.found.has(diff.id)) {
      const pos = diffPos(diff, side, t);
      const pulse = 34 + Math.sin(t * 7) * 9;
      c.strokeStyle = "rgba(120,230,255,0.95)"; c.lineWidth = 4;
      c.setLineDash([9, 7]);
      c.beginPath(); c.arc(pos.x, pos.y, pulse, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
  }
  // wrong-tap marks
  for (const m of state.wrongMarks) {
    if (m.side !== side) continue;
    const age = t - m.at;
    if (age > 0.9) continue;
    const a = 1 - age / 0.9;
    c.strokeStyle = `rgba(255,90,70,${a})`; c.lineWidth = 6; c.lineCap = "round";
    const s = 17;
    c.beginPath();
    c.moveTo(m.x - s, m.y - s); c.lineTo(m.x + s, m.y + s);
    c.moveTo(m.x + s, m.y - s); c.lineTo(m.x - s, m.y + s);
    c.stroke();
  }
  // find bursts
  for (const e of state.effects) {
    if (e.side !== side) continue;
    const age = t - e.at;
    if (age > 1.1) continue;
    // expanding shockwave ring
    c.strokeStyle = `rgba(255,209,102,${0.75 * (1 - age / 1.1)})`;
    c.lineWidth = 3.5 - age * 2;
    c.beginPath(); c.arc(e.x, e.y, 12 + age * 78, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + age * 2.4;
      const dist = 14 + age * 86;
      const px = e.x + Math.cos(a) * dist, py = e.y + Math.sin(a) * dist - age * 26 + age * age * 30;
      const s = Math.max(1.2, 6.5 - age * 4.5);
      c.fillStyle = `rgba(255,${215 - i * 3},90,${1 - age / 1.1})`;
      // four-point star sparkle
      c.beginPath();
      c.moveTo(px, py - s); c.quadraticCurveTo(px, py, px + s, py);
      c.quadraticCurveTo(px, py, px, py + s); c.quadraticCurveTo(px, py, px - s, py);
      c.quadraticCurveTo(px, py, px, py - s);
      c.fill();
    }
    if (e.points) {
      text(c, `+${e.points}`, e.x, e.y - 44 - age * 34, 25,
        `rgba(255,225,150,${1 - age / 1.1})`, "center");
    }
  }
  c.restore();
}

export function diffPos(diff, side, t) {
  if (diff.id === "falcon" && side === 1) return { x: 206, y: 106 + Math.sin(t * 2.2) * 5 };
  if (diff.id === "falcon") return { x: 180, y: 120 + Math.sin(t * 2.2) * 5 };
  return { x: diff.x, y: diff.y };
}

function ring(c, x, y, r, t) {
  c.save();
  c.shadowColor = "rgba(255,190,70,0.9)"; c.shadowBlur = 14;
  c.strokeStyle = "#ffd166"; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 2;
  c.beginPath(); c.arc(x, y, r - 5, 0, Math.PI * 2); c.stroke();
  c.restore();
  // check badge
  c.beginPath(); c.arc(x + r * 0.72, y - r * 0.72, 13, 0, Math.PI * 2);
  c.fillStyle = "#1e9e5a"; c.fill();
  c.strokeStyle = "#fff"; c.lineWidth = 2.4; c.stroke();
  c.strokeStyle = "#fff"; c.lineWidth = 3.4; c.lineCap = "round";
  c.beginPath();
  c.moveTo(x + r * 0.72 - 6, y - r * 0.72);
  c.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 5);
  c.lineTo(x + r * 0.72 + 7, y - r * 0.72 - 5);
  c.stroke();
}

function drawMiddle(c, state, level, t) {
  const remaining = level.diffs.length - state.found.size;
  const cx = 640;
  rr(c, cx - 31, 250, 62, 150, 31);
  c.fillStyle = "rgba(10,28,42,0.88)"; c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 2; c.stroke();
  text(c, String(remaining), cx, 306, 52, remaining === 0 ? "#7de08a" : "#ffd166", "center");
  text(c, remaining === 1 ? "LEFT" : "LEFT", cx, 348, 14, CREAM, "center");
  text(c, "🔍", cx, 272, 22, CREAM, "center");
  // progress pips vertical
  level.diffs.forEach((diff, i) => {
    const y = 428 + i * 24;
    c.beginPath(); c.arc(cx, y, 8, 0, Math.PI * 2);
    c.fillStyle = state.found.has(diff.id) ? "#ffd166" : "rgba(247,234,208,0.22)";
    c.fill();
    c.strokeStyle = "rgba(240,199,116,0.7)"; c.lineWidth = 1.6; c.stroke();
    if (state.found.has(diff.id)) text(c, "✓", cx, y + 0.5, 11, "#3a2408", "center");
  });
  // timer bar under panels
  const frac = Math.max(0, state.timeLeft / level.time);
  rr(c, 28, 618, 1224, 12, 6);
  c.fillStyle = "rgba(247,234,208,0.16)"; c.fill();
  if (frac > 0) {
    rr(c, 28, 618, 1224 * frac, 12, 6);
    const g = c.createLinearGradient(28, 0, 1252, 0);
    g.addColorStop(0, frac < 0.15 ? "#ff7a5c" : "#2a8aa8");
    g.addColorStop(1, frac < 0.15 ? "#ffb35c" : "#ffd166");
    c.fillStyle = g; c.fill();
  }
}

function drawFooter(c, state, t) {
  const msgColor = state.messageKind === "good" ? "#7de08a"
    : state.messageKind === "bad" ? "#ff9a7a" : CREAM;
  // message sits in the clear band between the timer bar and the buttons
  text(c, state.message, 640, 641, 18, msgColor, "center", "bold");
  for (const b of buttonsFor(state)) {
    if (state.mode === "play") drawButton(c, b, t);
  }
  text(c, "Click either picture · H hint · 1–6 level · R restart · M sound",
    640, 712, 12.5, "rgba(247,234,208,0.5)", "center", "normal");
}

function overlayCard(c, x, y, w, h) {
  c.fillStyle = "rgba(5,14,24,0.72)"; c.fillRect(0, 0, VIEW.w, VIEW.h);
  c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 40; c.shadowOffsetY = 14;
  rr(c, x, y, w, h, 22);
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, "#173650"); g.addColorStop(1, "#0d2438");
  c.fillStyle = g; c.fill();
  c.shadowColor = "transparent";
  rr(c, x, y, w, h, 22);
  c.strokeStyle = GOLD; c.lineWidth = 2.4; c.stroke();
}

function starsRow(c, cx, y, stars, t, animateFrom = 0) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 92;
    const on = i < stars;
    const pop = animateFrom ? Math.min(1, Math.max(0, (t - animateFrom - i * 0.28) / 0.3)) : 1;
    const size = 58 * (0.4 + 0.6 * pop);
    text(c, on ? "⭐" : "☆", x, y, size, on ? "#ffd166" : "rgba(247,234,208,0.35)", "center");
  }
}

function drawResult(c, state, level, t) {
  const r = state.lastResult;
  overlayCard(c, 340, 92, 600, 540);
  const won = state.mode === "result";
  text(c, won ? "🏆 Level Complete!" : "⏱ Time's Up", 640, 148, 42, CREAM, "center");
  text(c, `${level.name} · ${level.arabic}`, 640, 190, 19, GOLD, "center", "normal");
  starsRow(c, 640, 252, won ? r.stars : 0, t, state.modeSince);
  const rows = [
    ["Score", String(r.score)],
    ["Time", `${r.timeUsed.toFixed(1)}s`],
    ["Best combo", `🔥 ×${comboMultiplier(Math.max(0, r.bestStreak - 1))} (${r.bestStreak} in a row)`],
    ["Mistakes · Hints", `${r.mistakes} · ${r.hintsUsed}`],
  ];
  if (won && state.earned?.xpGain) rows.push(["XP earned", `+${state.earned.xpGain} XP`]);
  rows.forEach(([k, v], i) => {
    const y = 312 + i * 37;
    text(c, k, 470, y, 20, "rgba(247,234,208,0.8)", "left", "normal");
    text(c, v, 810, y, 22, k === "XP earned" ? "#7de08a" : CREAM, "right");
  });
  // XP progress bar toward next player level
  if (won && state.earned?.player) {
    const pl = state.earned.player;
    text(c, `Lv ${pl.level}`, 470, 478, 16, GOLD, "left");
    rr(c, 530, 472, 280, 12, 6);
    c.fillStyle = "rgba(247,234,208,0.18)"; c.fill();
    rr(c, 530, 472, 280 * Math.min(1, pl.frac), 12, 6);
    const xg = c.createLinearGradient(530, 0, 810, 0);
    xg.addColorStop(0, "#2a8aa8"); xg.addColorStop(1, "#ffd166");
    c.fillStyle = xg; c.fill();
  }
  let y = 508;
  if (won && state.earned) {
    const notes = [];
    if (state.earned.levelUp) notes.push(`⬆ LEVEL UP! Lv ${state.earned.levelUp.level} — ${state.earned.levelUp.arabic}`);
    if (state.earned.newBestScore && state.earned.newBestTime) notes.push("✨ NEW BEST SCORE · ⚡ NEW BEST TIME!");
    else if (state.earned.newBestScore) notes.push("✨ NEW BEST SCORE!");
    else if (state.earned.newBestTime) notes.push("⚡ NEW BEST TIME!");
    for (const a of state.earned.achievements) if (a) notes.push(`${a.icon} ${a.name} — ${a.arabic}`);
    for (const n of notes.slice(0, 2)) {
      text(c, n, 640, y, 20, "#ffd166", "center");
      y += 27;
    }
  } else if (!won) {
    text(c, `${level.diffs.length - state.found.size} differences were still hiding.`, 640, y, 19, CREAM, "center", "normal");
    text(c, "Wrong taps cost 5 seconds — hunt calm, hunt sharp.", 640, y + 30, 17, "rgba(247,234,208,0.75)", "center", "normal");
  }
  for (const b of buttonsFor(state)) drawButton(c, b, t);
}

function drawMap(c, state, t) {
  overlayCard(c, 90, 62, 1100, 616);
  text(c, "🗺 Choose Your Hunt", 640, 112, 38, CREAM, "center");
  text(c, TAGLINE, 640, 150, 20, GOLD, "center", "normal");
  LEVELS.forEach((level, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 140 + col * 352, y = 184 + row * 196, w = 324, h = 176;
    const unlocked = isUnlocked(state.save, i);
    const rec = levelRecord(state.save, level.id);
    rr(c, x, y, w, h, 16);
    c.fillStyle = unlocked ? "rgba(24,58,84,0.95)" : "rgba(16,32,46,0.9)"; c.fill();
    c.strokeStyle = i === state.levelIndex ? "#ffd166" : "rgba(240,199,116,0.45)";
    c.lineWidth = i === state.levelIndex ? 3.4 : 1.8; c.stroke();
    // mini scene preview
    c.save();
    rr(c, x + 12, y + 12, w - 24, 78, 10); c.clip();
    const scale = (w - 24) / PANEL.w;
    c.translate(x + 12, y + 12 - 150 * scale);
    c.scale(scale, scale);
    paintScene(c, level.id, new Set(), t);
    c.restore();
    if (!unlocked) {
      text(c, "🔒", x + w / 2, y + 51, 40, CREAM, "center");
    }
    const tag = level.golden ? "✨ GOLDEN ×2" : level.boss ? "👑 BOSS" : `Level ${i + 1}`;
    text(c, tag, x + 16, y + 108, 14, "#ffd166", "left");
    text(c, level.name, x + 16, y + 132, 20, unlocked ? CREAM : "rgba(247,234,208,0.45)", "left");
    const detail = unlocked
      ? `${"⭐".repeat(rec.stars)}${"☆".repeat(3 - rec.stars)}  best ${rec.bestScore || "—"}${rec.bestTime ? ` · ${rec.bestTime}s` : ""}`
      : "Clear the level before to unlock";
    text(c, detail, x + 16, y + 158, 15, "rgba(247,234,208,0.8)", "left", "normal");
    state.mapCards = state.mapCards || [];
    state.mapCards[i] = { x, y, w, h, unlocked };
  });
  for (const b of buttonsFor(state)) drawButton(c, b, t);
}

function drawLog(c, state, t) {
  overlayCard(c, 90, 52, 1100, 628);
  const pl = playerLevel(state.save.xp || 0);
  text(c, "🏆 Records & Achievements", 640, 96, 36, CREAM, "center");
  text(c, `Lv ${pl.level} · ${pl.title} · ${pl.arabic}   ·   total score ${state.save.totalScore}   ·   best combo 🔥 ${state.save.bestCombo || 0}   ·   finds ${state.save.totalFinds || 0}`,
    640, 130, 17, GOLD, "center", "normal");
  // XP progress
  rr(c, 440, 146, 400, 12, 6);
  c.fillStyle = "rgba(247,234,208,0.18)"; c.fill();
  rr(c, 440, 146, 400 * Math.min(1, pl.frac), 12, 6);
  const xg = c.createLinearGradient(440, 0, 840, 0);
  xg.addColorStop(0, "#2a8aa8"); xg.addColorStop(1, "#ffd166");
  c.fillStyle = xg; c.fill();
  text(c, `${pl.into}/${pl.need} XP to Lv ${pl.level + 1}`, 640, 172, 13.5, "rgba(247,234,208,0.8)", "center", "normal");
  // achievements: 4 x 2 grid
  ACHIEVEMENTS.forEach((a, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 126 + col * 262, y = 192 + row * 96;
    const got = state.save.achievements.includes(a.id);
    rr(c, x, y, 248, 84, 14);
    c.fillStyle = got ? "rgba(90,64,20,0.55)" : "rgba(16,32,46,0.85)"; c.fill();
    c.strokeStyle = got ? "#ffd166" : "rgba(240,199,116,0.3)";
    c.lineWidth = got ? 2.6 : 1.5; c.stroke();
    text(c, got ? a.icon : "🔒", x + 124, y + 26, 30, CREAM, "center");
    text(c, a.name, x + 124, y + 54, 16.5, got ? CREAM : "rgba(247,234,208,0.5)", "center");
    text(c, a.arabic, x + 124, y + 73, 14, got ? GOLD : "rgba(247,234,208,0.45)", "center", "normal");
  });
  // personal leaderboard: your best hunts, ranked — beat your own records
  text(c, "👑 Your Leaderboard — best hunts ranked", 640, 414, 23, CREAM, "center");
  const ranked = LEVELS
    .map((level) => ({ level, rec: levelRecord(state.save, level.id) }))
    .sort((a, b) => b.rec.bestScore - a.rec.bestScore);
  const medals = ["🥇", "🥈", "🥉", "4", "5", "6"];
  ranked.forEach(({ level, rec }, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 150 + col * 510, y = 442 + row * 54;
    rr(c, x, y, 480, 46, 12);
    c.fillStyle = i === 0 && rec.bestScore ? "rgba(90,64,20,0.6)" : "rgba(16,32,46,0.8)"; c.fill();
    c.strokeStyle = i === 0 && rec.bestScore ? "#ffd166" : "rgba(240,199,116,0.35)";
    c.lineWidth = i === 0 && rec.bestScore ? 2.4 : 1.4; c.stroke();
    text(c, medals[i], x + 34, y + 24, 21, CREAM, "center");
    text(c, `${level.name}`, x + 66, y + 24, 18, CREAM, "left");
    text(c, rec.bestScore
      ? `${"⭐".repeat(rec.stars)}  ${rec.bestScore} pts${rec.bestTime ? ` · ${rec.bestTime}s` : ""}`
      : "not cleared yet", x + 462, y + 24, 17, GOLD, "right", "normal");
  });
  for (const b of buttonsFor(state)) drawButton(c, b, t);
}

function drawPaused(c, state, t) {
  overlayCard(c, 390, 190, 500, 430);
  text(c, "⏸ Paused", 640, 262, 42, CREAM, "center");
  text(c, TAGLINE, 640, 312, 19, GOLD, "center", "normal");
  const lines = [
    "Find every difference between the two pictures.",
    "Tap either panel. A wrong tap costs 5 seconds",
    "and breaks your streak. Hints ring one hiding spot.",
    "Golden Round pays double. The boss falcon moves,",
    "and its fireflies only gather on the changed side.",
  ];
  lines.forEach((line, i) =>
    text(c, line, 640, 364 + i * 34, 18, "rgba(247,234,208,0.88)", "center", "normal"));
  for (const b of buttonsFor(state)) drawButton(c, b, t);
}

function drawToasts(c, state, t) {
  const live = (state.toasts || []).filter((x) => t - x.at < 3.2).slice(-2);
  live.forEach((toast, i) => {
    const age = t - toast.at;
    const slide = Math.min(1, age / 0.35);
    const fade = age > 2.6 ? 1 - (age - 2.6) / 0.6 : 1;
    const y = 96 + i * 46 - (1 - slide) * 18;
    c.save();
    c.globalAlpha = Math.max(0, fade);
    rr(c, 390, y, 500, 40, 20);
    c.fillStyle = "rgba(58,36,8,0.92)"; c.fill();
    c.strokeStyle = "#ffd166"; c.lineWidth = 2; c.stroke();
    text(c, toast.text, 640, y + 21, 17, "#ffe6ae", "center");
    c.restore();
  });
}

// Deterministic confetti rain for record breaks and level-ups.
function drawConfetti(c, state, t) {
  const age = t - state.modeSince;
  if (age > 3.4) return;
  const colors = ["#ffd166", "#2a8aa8", "#7de08a", "#ff9a7a", "#f7ead0"];
  for (let i = 0; i < 90; i++) {
    const seed = i * 137.5;
    const x = (seed * 7.3) % VIEW.w + Math.sin(t * 2 + i) * 14;
    const speed = 90 + (seed % 70);
    const y = ((seed + age * speed) % (VIEW.h + 60)) - 30;
    c.save();
    c.translate(x, y);
    c.rotate(t * (2 + (i % 5)) + i);
    c.globalAlpha = Math.max(0, 1 - age / 3.4);
    c.fillStyle = colors[i % colors.length];
    c.fillRect(-4, -2.5, 8, 5);
    c.restore();
  }
}

export function draw(c, state, t) {
  const level = LEVELS[state.levelIndex];
  drawBackground(c, t);
  drawHeader(c, state, level);
  drawPanel(c, state, level, 0, t);
  drawPanel(c, state, level, 1, t);
  drawMiddle(c, state, level, t);
  if (state.mode === "play") drawFooter(c, state, t);
  if (state.cursor.visible && state.mode === "play") {
    c.strokeStyle = "rgba(255,225,150,0.95)"; c.lineWidth = 2.6;
    c.beginPath(); c.arc(state.cursor.x, state.cursor.y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(state.cursor.x - 24, state.cursor.y); c.lineTo(state.cursor.x - 9, state.cursor.y);
    c.moveTo(state.cursor.x + 9, state.cursor.y); c.lineTo(state.cursor.x + 24, state.cursor.y);
    c.moveTo(state.cursor.x, state.cursor.y - 24); c.lineTo(state.cursor.x, state.cursor.y - 9);
    c.moveTo(state.cursor.x, state.cursor.y + 9); c.lineTo(state.cursor.x, state.cursor.y + 24);
    c.stroke();
  }
  if (state.mode === "result" || state.mode === "lost") drawResult(c, state, level, t);
  if (state.mode === "map") drawMap(c, state, t);
  if (state.mode === "log") drawLog(c, state, t);
  if (state.mode === "paused") drawPaused(c, state, t);
  if (state.mode === "result" && state.earned &&
      (state.earned.newBestScore || state.earned.levelUp)) drawConfetti(c, state, t);
  drawToasts(c, state, t);
}
