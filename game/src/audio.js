// Tiny WebAudio sound kit: every sound is synthesised, nothing is loaded.
// A pentatonic pluck for gentle moments, a dull thud for the lead coin,
// a soft chime when the scale balances, and water that never stops.
let audioContext = null;
let muted = false;

function ensureContext() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  }
  if (audioContext.state === 'suspended') void audioContext.resume();
  return audioContext;
}

export function unlockAudio() {
  ensureContext();
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function tone(freq, startAt, length, kind, peak) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = kind;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + startAt;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

// A soft plucked-string note, pentatonic so any run of notes sounds calm.
export function pluck(noteIndex) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const freq = scale[((noteIndex % scale.length) + scale.length) % scale.length];
  tone(freq, 0, 0.9, 'triangle', 0.12);
  tone(freq * 2, 0, 0.35, 'sine', 0.05);
}

// The dull clunk of lead hitting brass: low thud, no ring.
export function clunk() {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(140, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.18);
  gain.gain.setValueAtTime(0.35, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.32);
  tone(190, 0.02, 0.12, 'square', 0.05);
}

// The pure chime of a balanced scale.
export function chime() {
  tone(1046.5, 0, 1.4, 'sine', 0.14);
  tone(1318.5, 0.08, 1.4, 'sine', 0.1);
  tone(1567.98, 0.16, 1.6, 'sine', 0.08);
}

// Paper rustle: filtered noise burst, very short.
export function rustle() {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const dur = 0.25;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2400;
  const gain = ctx.createGain();
  gain.gain.value = 0.12;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();
}

// A wooden footstep on the pier planks.
export function footstep() {
  tone(95, 0, 0.09, 'sine', 0.08);
  tone(210, 0, 0.05, 'triangle', 0.04);
}
