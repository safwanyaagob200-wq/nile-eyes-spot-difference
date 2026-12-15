// Nile Eyes — persistent records and scoring rules.
// Best score, best time, stars and achievements per level live in
// localStorage; the hunt itself is pure functions so it can be tested.

import { LEVELS, ACHIEVEMENTS } from "./config.js";

const SAVE_KEY = "nile-eyes-save-v1";

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data === "object") return normalise(data);
    }
  } catch { /* private mode: play without saving */ }
  return normalise({});
}

function normalise(data) {
  return {
    levels: data.levels && typeof data.levels === "object" ? data.levels : {},
    achievements: Array.isArray(data.achievements) ? data.achievements : [],
    totalScore: Number(data.totalScore) || 0,
    gamesPlayed: Number(data.gamesPlayed) || 0,
    xp: Number(data.xp) || 0,
    bestCombo: Number(data.bestCombo) || 0,
    totalFinds: Number(data.totalFinds) || 0,
  };
}

// Player progression: XP accumulates across hunts; each level needs a
// little more than the last and carries a title worthy of the Nile.
export const TITLES = [
  { title: "Novice Eye", arabic: "عين مبتدئة" },
  { title: "River Watcher", arabic: "مراقب النهر" },
  { title: "Market Hawk", arabic: "صقر السوق" },
  { title: "Falcon Eye", arabic: "عين الصقر" },
  { title: "Legendary Seeker", arabic: "الباحث الأسطوري" },
  { title: "Lord of the Nile", arabic: "سيد النيل" },
  { title: "Eye of the Two Niles", arabic: "عين النيلين" },
];

export function xpForLevel(level) { return 100 + (level - 1) * 80; }

export function playerLevel(xp) {
  let level = 1, rest = xp;
  while (rest >= xpForLevel(level)) { rest -= xpForLevel(level); level += 1; }
  const need = xpForLevel(level);
  const t = TITLES[Math.min(level - 1, TITLES.length - 1)];
  return { level, title: t.title, arabic: t.arabic, into: rest, need, frac: rest / need };
}

// Combo: consecutive finds without a mistake multiply every find.
// ×1 → ×1.5 → ×2 → ×2.5 → ×3 cap, so a clean run truly pays.
export function comboMultiplier(streak) {
  return Math.min(3, 1 + Math.max(0, streak) * 0.5);
}

export function xpForResult(result, level) {
  let xp = 40 + result.stars * 25 + result.bestStreak * 6;
  if (result.mistakes === 0) xp += 30;
  if (result.hintsUsed === 0) xp += 20;
  if (level.golden) xp = Math.round(xp * 1.5);
  if (level.boss) xp *= 2;
  return xp;
}

export function storeSave(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* ignore */ }
}

export function levelRecord(save, levelId) {
  return save.levels[levelId] || { bestScore: 0, bestTime: null, stars: 0, clears: 0 };
}

export function isUnlocked(save, index) {
  if (index === 0) return true;
  const prev = LEVELS[index - 1];
  return levelRecord(save, prev.id).clears > 0;
}

// Stars reward a clean, fast hunt: three for a flawless or near-flawless
// clear with time to spare, two for a solid clear, one for finishing.
export function starsFor({ mistakes, hintsUsed, timeLeft, timeTotal }) {
  const spare = timeLeft / timeTotal;
  if (mistakes === 0 && hintsUsed === 0 && spare > 0.18) return 3;
  if (mistakes <= 2 && spare > 0.08) return 2;
  return 1;
}

export function findPoints(streak, golden) {
  const base = Math.round(100 * comboMultiplier(streak));
  return golden ? base * 2 : base;
}

export function finishBonus(timeLeft, golden) {
  const bonus = Math.round(timeLeft) * 10;
  return golden ? bonus * 2 : bonus;
}

// Record a finished level; returns what was newly earned so the result
// card can celebrate records and achievements by name.
export function recordResult(save, level, result) {
  const rec = levelRecord(save, level.id);
  const before = playerLevel(save.xp || 0).level;
  const xpGain = xpForResult(result, level);
  save.xp = (save.xp || 0) + xpGain;
  save.bestCombo = Math.max(save.bestCombo || 0, result.bestStreak);
  save.totalFinds = (save.totalFinds || 0) + level.diffs.length;
  const after = playerLevel(save.xp);
  const earned = {
    newBestScore: false, newBestTime: false, achievements: [],
    xpGain, levelUp: after.level > before ? after : null, player: after,
  };
  if (result.score > rec.bestScore) { rec.bestScore = result.score; earned.newBestScore = true; }
  if (rec.bestTime === null || result.timeUsed < rec.bestTime) {
    rec.bestTime = Math.round(result.timeUsed * 10) / 10;
    earned.newBestTime = true;
  }
  rec.stars = Math.max(rec.stars, result.stars);
  rec.clears += 1;
  save.levels[level.id] = rec;
  save.totalScore += result.score;
  save.gamesPlayed += 1;

  const grant = (id) => {
    if (!save.achievements.includes(id)) {
      save.achievements.push(id);
      earned.achievements.push(ACHIEVEMENTS.find((a) => a.id === id));
    }
  };
  if (result.mistakes === 0) grant("falcon-eye");
  if (result.hintsUsed === 0) grant("legend");
  if (result.timeUsed <= level.time * 0.45) grant("speed");
  if (result.bestStreak >= 7) grant("streak");
  if (comboMultiplier(result.bestStreak - 1) >= 3) grant("combo");
  if (after.level >= 5) grant("veteran");
  if (level.boss) grant("nile-lord");
  if (LEVELS.every((l) => levelRecord(save, l.id).stars >= 3)) grant("stars");
  storeSave(save);
  return earned;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
