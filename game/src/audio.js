// audio.js — tiny WebAudio chimes, composed in code. No audio files,
// no network: a found difference rings a rising fifth, a wrong click
// thuds softly, and a finished scene plays a little fanfare.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function soundFound(streak) {
  const step = SCALE[Math.min(streak, SCALE.length - 1)];
  tone(step, 0, 0.34, 'sine', 0.18);
  tone(step * 1.5, 0.07, 0.4, 'sine', 0.14);
  tone(step * 2, 0.14, 0.3, 'triangle', 0.08);
}

export function soundWrong() {
  tone(196, 0, 0.22, 'triangle', 0.14);
  tone(147, 0.06, 0.28, 'triangle', 0.12);
}

export function soundHint() {
  tone(1567.98, 0, 0.3, 'sine', 0.1);
  tone(2093.0, 0.1, 0.36, 'sine', 0.08);
}

export function soundWin() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) => {
    tone(f, i * 0.13, 0.5, 'triangle', 0.16);
  });
  tone(261.63, 0, 1.1, 'sine', 0.08);
  tone(392.0, 0.26, 0.9, 'sine', 0.08);
}

export function soundLose() {
  [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.18, 0.42, 'triangle', 0.13));
}

export function soundClick() {
  tone(880, 0, 0.09, 'sine', 0.07);
}

export function setSoundEnabled(on) {
  enabled = on;
  return enabled;
}

export function isSoundEnabled() {
  return enabled;
}
