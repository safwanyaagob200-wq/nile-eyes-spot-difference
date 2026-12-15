// Nile Eyes — synthesized WebAudio: soft oud-like plucks, a warm find
// chime that climbs with the streak, a dull thud for a wrong tap, and a
// little river-noise bed. No audio files, everything is generated.

let ctx = null;
let master = null;
let muted = false;
let bedStarted = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  return ctx;
}

export function unlockAudio() {
  const c = ensure();
  if (c && c.state === "suspended") c.resume();
  if (c && !bedStarted) { bedStarted = true; riverBed(); }
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}
export function isMuted() { return muted; }

function tone(freq, dur, type = "sine", gain = 0.2, slideTo = null, delay = 0) {
  const c = ensure();
  if (!c || muted) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A plucked string: triangle fundamental plus a quiet octave shimmer.
function pluck(freq, delay = 0, gain = 0.22) {
  tone(freq, 0.55, "triangle", gain, null, delay);
  tone(freq * 2, 0.28, "sine", gain * 0.35, null, delay);
  tone(freq * 3.01, 0.14, "sine", gain * 0.12, null, delay);
}

const SCALE = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99];

export function playFind(streak) {
  const note = SCALE[Math.min(streak, SCALE.length - 1)];
  pluck(note, 0, 0.26);
  pluck(note * 1.5, 0.07, 0.14);
}

export function playWrong() {
  tone(130, 0.22, "sine", 0.28, 82);
  tone(65, 0.3, "triangle", 0.2, 49);
}

export function playHint() {
  pluck(880, 0, 0.14);
  pluck(1174.66, 0.12, 0.12);
}

export function playTick() { tone(1046.5, 0.06, "sine", 0.07); }

export function playWin(stars) {
  const seq = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
  seq.forEach((f, i) => pluck(f, i * 0.11, 0.24));
  if (stars >= 3) pluck(1174.66, seq.length * 0.11, 0.2);
}

export function playLose() {
  [392, 329.63, 293.66, 220].forEach((f, i) => pluck(f, i * 0.16, 0.18));
}

export function playUnlock() {
  pluck(587.33, 0, 0.2);
  pluck(880, 0.1, 0.2);
}

function riverBed() {
  const c = ctx;
  if (!c) return;
  const len = c.sampleRate * 2;
  const buffer = c.createBuffer(1, len, c.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.94 + white * 0.06; // brown-ish, gentle
    data[i] = last * 2.4;
  }
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  const g = c.createGain();
  g.gain.value = 0.035;
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.13;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.014;
  lfo.connect(lfoGain).connect(g.gain);
  src.connect(filter).connect(g).connect(master);
  src.start();
  lfo.start();
}
