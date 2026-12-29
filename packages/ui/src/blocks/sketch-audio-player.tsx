/**
 * @registry name="sketch-audio-player" type="block" title="SketchAudioPlayer" description="Hand-drawn ambient audio & podcast player with organic SVG ink waveform bars, scrubbable progress, and track switcher." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { PauseIcon, PlayIcon, VolumeIcon } from "../icons";
import { cn } from "../lib/cn";
import { createPrng } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
}

export interface SketchAudioPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  tracks?: AudioTrack[];
}

const DEFAULT_TRACKS: AudioTrack[] = [
  { id: "t1", title: "Rain on Bamboo Courtyard", artist: "Inkwell Atelier Foley", durationSec: 184 },
  { id: "t2", title: "Brush & Cold-Press Tea", artist: "Bắc Ninh Studio", durationSec: 142 },
];

function fmtTime(s: number) {
  const m = Math.floor(s / 60);
  const rem = Math.floor(s % 60);
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export function SketchAudioPlayer({
  tracks = DEFAULT_TRACKS,
  className,
  ...props
}: SketchAudioPlayerProps) {
  const { playSound } = useInkwell();
  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(48);

  const track = tracks[trackIdx] ?? tracks[0];
  const bars = React.useMemo(() => {
    const rand = createPrng(`wave-${track.id}`);
    return Array.from({ length: 34 }, () => Math.round(18 + rand() * 76));
  }, [track.id]);

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((e) => (e + 1 >= track.durationSec ? 0 : e + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, track.durationSec]);

  const progressRatio = elapsed / Math.max(1, track.durationSec);

  const handleScrubClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setElapsed(Math.round(ratio * track.durationSec));
  };

  const handleScrubKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setElapsed((prev) => Math.min(track.durationSec, prev + 5));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setElapsed((prev) => Math.max(0, prev - 5));
    }
  };

  return (
    <div className={cn("ink-frame ink-wash space-y-3.5 p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={playing ? "Pause audio" : "Play audio"}
            onClick={() => {
              playSound("brush");
              setPlaying((p) => !p);
            }}
            className="ink-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)]"
          >
            {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
          </button>
          <div>
            <div className="ink-font-display text-sm font-bold">{track.title}</div>
            <div className="ink-font-hand text-xs text-[var(--ink-muted)]">{track.artist}</div>
          </div>
        </div>
        <VolumeIcon size={16} className="text-[var(--ink-muted)]" />
      </div>

      {/* Hand-drawn waveform scrub bar */}
      <div
        role="slider"
        aria-label="Audio progress"
        aria-valuemin={0}
        aria-valuemax={track.durationSec}
        aria-valuenow={elapsed}
        tabIndex={0}
        onKeyDown={handleScrubKeyDown}
        onClick={handleScrubClick}
        className="flex h-12 cursor-pointer items-end gap-1 px-1"
      >
        {bars.map((height, i) => {
          const filled = i / bars.length <= progressRatio;
          return (
            <span
              key={i}
              style={{ height: `${height}%` }}
              className={cn(
                "flex-1 rounded-full transition-colors",
                filled ? "bg-[var(--ink-accent)]" : "bg-[var(--ink-border-subtle)]",
              )}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="ink-font-mono text-[var(--ink-muted)]">
          {fmtTime(elapsed)} / {fmtTime(track.durationSec)}
        </span>
        <div className="flex gap-1.5">
          {tracks.map((tr, i) => (
            <button
              key={tr.id}
              type="button"
              onClick={() => {
                playSound("page");
                setTrackIdx(i);
                setElapsed(0);
              }}
              className={cn(
                "cursor-pointer border px-2 py-0.5 text-[11px] [border-radius:var(--ink-radius-pill)]",
                i === trackIdx
                  ? "border-[var(--ink-border)] bg-[var(--ink-surface)] font-semibold"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-fg)]",
              )}
            >
              Track {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
