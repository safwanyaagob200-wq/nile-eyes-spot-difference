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
  };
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
  const base = 100 + Math.min(streak, 8) * 25;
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
  const earned = { newBestScore: false, newBestTime: false, achievements: [] };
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
  if (level.boss) grant("nile-lord");
  if (LEVELS.every((l) => levelRecord(save, l.id).stars >= 3)) grant("stars");
  storeSave(save);
  return earned;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
