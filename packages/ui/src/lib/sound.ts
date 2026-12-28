import type { InkwellSoundKind, InkwellTheme } from "./types";

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * SSR-safe, zero-asset Web Audio foley synthesizer for Inkwell UI.
 * Generates tactile paper-and-ink micro-sounds tailored to the active medium.
 */
export function playInkSound(
  kind: InkwellSoundKind = "nib",
  options: { enabled?: boolean; volume?: number; theme?: InkwellTheme } = {},
): void {
  if (!options.enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const vol = Math.max(0, Math.min(0.35, options.volume ?? 0.12));
  const now = ctx.currentTime;

  try {
    if (kind === "nib" || kind === "pen" || kind === "toggle") {
      // Crisp fountain-pen nib touch on cotton paper
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, 0.055);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(kind === "toggle" ? 2400 : 3100, now);
      filter.Q.setValueAtTime(2.8, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol * 0.9, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.055);
      return;
    }

    if (kind === "brush") {
      // Soft wet watercolor bristle whisper + gentle water drop overtone
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, 0.09);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1250, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.085);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol * 0.65, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.09);
      return;
    }

    if (kind === "stamp") {
      // Warm carved woodblock thud on giấy điệp
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.085);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol * 1.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
      return;
    }

    if (kind === "chalk") {
      // Dry powdery chalk tap on slate
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, 0.075);
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(2200, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol * 0.65, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.075);
      return;
    }

    if (kind === "page") {
      // Soft notebook page turn swish
      const src = ctx.createBufferSource();
      src.buffer = createNoiseBuffer(ctx, 0.14);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.linearRampToValueAtTime(2100, now + 0.07);
      filter.frequency.linearRampToValueAtTime(750, now + 0.13);
      filter.Q.setValueAtTime(1.1, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol * 0.75, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.135);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.14);
      return;
    }

    if (kind === "success") {
      // Gentle pentatonic wooden chime (warm East Asian harmonic fifth)
      const freqs = [523.25, 659.25];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const t = now + idx * 0.07;
        osc.frequency.setValueAtTime(f, t);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(vol * 0.7, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.23);
      });
    }
  } catch {
    // Ignore audio errors on restricted environments
  }
}

export function soundForTheme(theme: InkwellTheme): InkwellSoundKind {
  switch (theme) {
    case "watercolor":
      return "brush";
    case "woodblock":
      return "stamp";
    case "chalk":
      return "chalk";
    case "draft":
    case "ink":
    default:
      return "nib";
  }
}
