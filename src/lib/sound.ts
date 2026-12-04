/** Tiny synthesized sounds, so there are no audio files to ship. */

type SoundName = 'move' | 'capture' | 'wrong' | 'done';

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) {
    try {
      ctx = new Ctor();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function click(ac: AudioContext, at: number, gain: number, freq: number) {
  const len = Math.floor(ac.sampleRate * 0.05);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  filter.Q.value = 1.2;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(at);
}

function tone(ac: AudioContext, at: number, freq: number, dur: number, gain: number, type: OscillatorType = 'sine') {
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

export function playSound(name: SoundName, enabled: boolean) {
  if (!enabled) return;
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + 0.005;
  switch (name) {
    case 'move':
      click(ac, t, 0.9, 1800);
      break;
    case 'capture':
      click(ac, t, 1.1, 1100);
      click(ac, t + 0.035, 0.6, 1500);
      break;
    case 'wrong':
      tone(ac, t, 196, 0.12, 0.12, 'square');
      tone(ac, t + 0.13, 147, 0.16, 0.12, 'square');
      break;
    case 'done':
      tone(ac, t, 523, 0.12, 0.15);
      tone(ac, t + 0.1, 659, 0.12, 0.15);
      tone(ac, t + 0.2, 784, 0.22, 0.15);
      break;
  }
}
