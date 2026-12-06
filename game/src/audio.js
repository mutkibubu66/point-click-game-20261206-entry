// All sound is synthesised live with WebAudio — no audio files, no network.
// Clicks, chimes, a pour, a match strike, a cat's meow, a win fanfare, and a
// quiet wash of waves underneath it all. Nothing plays until the player
// first interacts, so the browser's autoplay rules stay happy.
let context = null;
let master = null;
let wavesStarted = false;

function ensureContext() {
  if (context) return context;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0.5;
    master.connect(context.destination);
  } catch {
    context = null;
  }
  return context;
}

export function unlockAudio() {
  const ctx = ensureContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  startWaves();
}

function tone(freq, dur, type, vol, when = 0, slideTo = null) {
  if (!context || !master) return;
  const t0 = context.currentTime + when;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur, filterFreq, vol, when = 0, type = 'lowpass') {
  if (!context || !master) return;
  const t0 = context.currentTime + when;
  const len = Math.max(1, Math.floor(context.sampleRate * dur));
  const buffer = context.createBuffer(1, len, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
  const src = context.createBufferSource();
  src.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = filterFreq;
  const gain = context.createGain();
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(t0);
}

/** The quiet sea under everything: looping filtered noise that swells slowly. */
function startWaves() {
  if (wavesStarted || !context || !master) return;
  wavesStarted = true;
  const len = context.sampleRate * 4;
  const buffer = context.createBuffer(1, len, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i += 1) {
    last = last * 0.96 + (Math.random() * 2 - 1) * 0.04;
    data[i] = last * 3;
  }
  const src = context.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = context.createGain();
  gain.gain.value = 0.05;
  const lfo = context.createOscillator();
  lfo.frequency.value = 0.11;
  const lfoGain = context.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start();
  lfo.start();
}

export function playSound(name) {
  if (!ensureContext()) return;
  if (context.state === 'suspended') context.resume().catch(() => {});
  switch (name) {
    case 'click':
      tone(620, 0.07, 'triangle', 0.18);
      break;
    case 'pickup':
      tone(523, 0.1, 'sine', 0.22);
      tone(784, 0.14, 'sine', 0.22, 0.08);
      break;
    case 'pour':
      noise(0.7, 500, 0.25);
      tone(180, 0.6, 'sine', 0.08, 0, 120);
      break;
    case 'strike':
      noise(0.18, 5200, 0.3, 0, 'highpass');
      tone(1400, 0.08, 'square', 0.06);
      break;
    case 'meow':
      tone(620, 0.22, 'sine', 0.2, 0, 880);
      tone(880, 0.18, 'sine', 0.14, 0.2, 620);
      break;
    case 'fanfare':
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.32, 'triangle', 0.22, i * 0.13));
      tone(1319, 0.6, 'triangle', 0.2, 0.55);
      break;
    case 'sad':
      [392, 330, 262].forEach((f, i) => tone(f, 0.5, 'sine', 0.18, i * 0.3));
      break;
    default:
      break;
  }
}
