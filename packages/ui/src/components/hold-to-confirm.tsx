/**
 * @registry name="hold-to-confirm" type="ui" title="SealHoldConfirm" description="High-stakes vermilion seal press-and-hold confirmation control with linear progress wash, early-cancel snapback, and keyboard confirmation fallback." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { SealStampIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface SealHoldConfirmProps {
  label?: React.ReactNode;
  holdingLabel?: React.ReactNode;
  confirmedLabel?: React.ReactNode;
  keyboardFallbackLabel?: string;
  durationMs?: number;
  tone?: "seal" | "danger" | "accent";
  onConfirm?: () => void;
  resetAfterMs?: number;
  disabled?: boolean;
  className?: string;
}

const TONE_BORDER: Record<NonNullable<SealHoldConfirmProps["tone"]>, string> = {
  seal: "border-[var(--ink-seal)] text-[var(--ink-seal)]",
  danger: "border-[var(--ink-danger)] text-[var(--ink-danger)]",
  accent: "border-[var(--ink-border)] text-[var(--ink-fg)]",
};

const TONE_FILL: Record<NonNullable<SealHoldConfirmProps["tone"]>, string> = {
  seal: "bg-[var(--ink-seal)] text-[var(--ink-seal-fg)]",
  danger: "bg-[var(--ink-danger)] text-[var(--ink-danger-fg)]",
  accent: "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]",
};

export function SealHoldConfirm({
  label = "Hold to Seal",
  holdingLabel = "Keep holding...",
  confirmedLabel = "Sealed!",
  keyboardFallbackLabel = "Press again to confirm",
  durationMs = 900,
  tone = "seal",
  onConfirm,
  resetAfterMs = 1800,
  disabled = false,
  className,
}: SealHoldConfirmProps) {
  const { playSound } = useInkwell();
  const [phase, setPhase] = React.useState<"idle" | "holding" | "armed" | "confirmed">("idle");
  const holdTimerRef = React.useRef<number | null>(null);
  const resetTimerRef = React.useRef<number | null>(null);
  const armTimerRef = React.useRef<number | null>(null);
  const keyDownAtRef = React.useRef<number | null>(null);

  const clearTimers = React.useCallback(() => {
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    if (armTimerRef.current) window.clearTimeout(armTimerRef.current);
    holdTimerRef.current = null;
    resetTimerRef.current = null;
    armTimerRef.current = null;
  }, []);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  const finishConfirm = React.useCallback(() => {
    clearTimers();
    setPhase("confirmed");
    playSound("stamp");
    onConfirm?.();
    if (resetAfterMs > 0) {
      resetTimerRef.current = window.setTimeout(() => setPhase("idle"), resetAfterMs);
    }
  }, [clearTimers, onConfirm, playSound, resetAfterMs]);

  const startHold = () => {
    if (disabled || phase === "confirmed") return;
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    if (armTimerRef.current) window.clearTimeout(armTimerRef.current);
    setPhase("holding");
    holdTimerRef.current = window.setTimeout(() => finishConfirm(), durationMs);
  };

  const cancelHold = () => {
    if (phase !== "holding") return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setPhase("idle");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || phase === "confirmed" || e.repeat) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (phase === "armed") {
        finishConfirm();
        return;
      }
      keyDownAtRef.current = Date.now();
      startHold();
    } else if (e.key === "Escape" && (phase === "holding" || phase === "armed")) {
      clearTimers();
      setPhase("idle");
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    const downAt = keyDownAtRef.current;
    keyDownAtRef.current = null;
    const elapsed = downAt ? Date.now() - downAt : durationMs;
    if (phase === "holding") {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      // Short keyboard tap activates 2-step confirmation fallback for accessibility
      if (elapsed < 220) {
        setPhase("armed");
        armTimerRef.current = window.setTimeout(() => setPhase("idle"), 3000);
      } else {
        setPhase("idle");
      }
    }
  };

  const fillScale = phase === "holding" || phase === "confirmed" ? 1 : phase === "armed" ? 0.25 : 0;
  const fillTransition =
    phase === "holding"
      ? `transform ${durationMs}ms linear`
      : "transform var(--ink-dur-fast) var(--ink-ease-out)";

  return (
    <div className={cn("inline-flex flex-col items-start gap-1.5", className)}>
      <button
        type="button"
        disabled={disabled}
        aria-pressed={phase === "holding" || phase === "confirmed"}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          startHold();
        }}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
        onPointerCancel={cancelHold}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onContextMenu={(e) => e.preventDefault()}
        className={cn(
          "ink-btn ink-touch relative inline-flex h-11 min-w-[196px] cursor-pointer items-center justify-center gap-2 overflow-hidden border-[length:var(--ink-stroke-width)] bg-[var(--ink-surface)] px-5 text-sm font-semibold select-none",
          "transition-[transform,border-color,color] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)]",
          "active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45",
          phase === "confirmed" ? TONE_FILL[tone] : TONE_BORDER[tone],
        )}
      >
        <span
          aria-hidden="true"
          style={{ transform: `scaleX(${fillScale})`, transition: fillTransition }}
          className={cn(
            "pointer-events-none absolute inset-0 origin-left opacity-90 will-change-transform",
            TONE_FILL[tone],
          )}
        />
        <span
          className={cn(
            "relative z-10 inline-flex items-center gap-2",
            (phase === "holding" || phase === "confirmed") && "text-[var(--ink-seal-fg)]",
            phase === "confirmed" && tone === "accent" && "text-[var(--ink-accent-fg)]",
            phase === "holding" && tone === "accent" && "text-[var(--ink-accent-fg)]",
            (phase === "holding" || phase === "confirmed") && tone === "danger" && "text-[var(--ink-danger-fg)]",
          )}
        >
          <SealStampIcon size={16} aria-hidden="true" />
          <span>
            {phase === "confirmed"
              ? confirmedLabel
              : phase === "holding"
                ? holdingLabel
                : phase === "armed"
                  ? keyboardFallbackLabel
                  : label}
          </span>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {phase === "confirmed"
          ? typeof confirmedLabel === "string"
            ? confirmedLabel
            : "Confirmed"
          : phase === "armed"
            ? keyboardFallbackLabel
            : ""}
      </span>
    </div>
  );
}
