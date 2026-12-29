// Zero-dependency Web Audio synthesizer for subtle, studio-grade interaction feedback.
// Respects user mute toggle stored in localStorage.

const SOUND_KEY = 'dsa_quest_sfx_enabled';
let ctx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isSoundEnabled() {
  try {
    const val = localStorage.getItem(SOUND_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    localStorage.setItem(SOUND_KEY, String(Boolean(enabled)));
  } catch {
    // Ignore storage issues
  }
}

function playTone(freq, duration = 0.08, type = 'sine', volume = 0.04, delay = 0) {
  if (!isSoundEnabled()) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  step: () => playTone(520, 0.045, 'triangle', 0.025),
  swap: () => playTone(380, 0.06, 'sine', 0.03),
  click: () => playTone(660, 0.035, 'sine', 0.02),
  success: () => {
    playTone(523.25, 0.12, 'triangle', 0.04, 0);
    playTone(659.25, 0.12, 'triangle', 0.04, 0.07);
    playTone(783.99, 0.22, 'triangle', 0.045, 0.14);
  },
  error: () => {
    playTone(210, 0.12, 'sawtooth', 0.025, 0);
    playTone(170, 0.16, 'sawtooth', 0.022, 0.08);
  },
};
