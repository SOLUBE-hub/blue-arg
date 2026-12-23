/**
 * Optional Web Audio API archival sound engine.
 * Initial state is strictly OFF; audio plays ONLY after explicit user opt-in.
 * Pure synthesis — zero external MP3 dependencies, zero broken-asset risk.
 */

export interface AudioSettings {
  enabled: boolean;
  volume: number; // 0.0 - 1.0
  muted: boolean;
}

export const AUDIO_STORAGE_KEY = 'aea_audio_settings_v3';

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  enabled: false,
  volume: 0.35,
  muted: false,
};

let audioCtx: AudioContext | null = null;
let ambienceNodes: { osc1: OscillatorNode; osc2: OscillatorNode; gain: GainNode } | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    try {
      audioCtx = new AudioContextCtor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function loadAudioSettings(): AudioSettings {
  if (typeof window === 'undefined') return DEFAULT_AUDIO_SETTINGS;
  try {
    const raw = window.localStorage.getItem(AUDIO_STORAGE_KEY);
    if (!raw) return DEFAULT_AUDIO_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return {
      enabled: Boolean(parsed.enabled),
      volume:
        typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.35,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return DEFAULT_AUDIO_SETTINGS;
  }
}

export function saveAudioSettings(settings: AudioSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function playArchivalSound(
  type: 'paper' | 'typewriter' | 'key',
  settings: AudioSettings
): void {
  if (!settings.enabled || settings.muted || settings.volume <= 0) return;
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const vol = settings.volume * 0.28;

  if (type === 'paper') {
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    return;
  }

  if (type === 'typewriter') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.032);
    gain.gain.setValueAtTime(vol * 0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
    return;
  }

  if (type === 'key') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.22);
    gain.gain.setValueAtTime(vol * 0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }
}

export function syncAmbience(active: boolean, settings: AudioSettings): void {
  if (!active || !settings.enabled || settings.muted || settings.volume <= 0) {
    stopAmbience();
    return;
  }
  const ctx = ensureContext();
  if (!ctx) return;

  if (ambienceNodes) {
    ambienceNodes.gain.gain.setTargetAtTime(settings.volume * 0.045, ctx.currentTime, 0.2);
    return;
  }

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(55, ctx.currentTime);
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(82.4, ctx.currentTime);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(160, ctx.currentTime);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(settings.volume * 0.045, ctx.currentTime + 1.2);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start();
  osc2.start();
  ambienceNodes = { osc1, osc2, gain };
}

export function stopAmbience(): void {
  if (!ambienceNodes) return;
  try {
    ambienceNodes.osc1.stop();
    ambienceNodes.osc2.stop();
    ambienceNodes.osc1.disconnect();
    ambienceNodes.osc2.disconnect();
    ambienceNodes.gain.disconnect();
  } catch {
    // ignore already stopped oscillators
  }
  ambienceNodes = null;
}
