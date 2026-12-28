/**
 * @registry name="action-button" type="ui" title="ActionButton & HoldButton" description="Stateful ink action button (idle -> loading -> success/error) and tactile press-and-hold HoldButton that fills its organic frame with ink or watercolor wash." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon, CloseIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { Button, type ButtonProps } from "./button";
import { Spinner } from "./spinner";

export type ActionButtonStatus = "idle" | "loading" | "success" | "error";

export interface ActionButtonProps extends Omit<ButtonProps, "onClick"> {
  status?: ActionButtonStatus;
  onAction?: () => void | Promise<void>;
  loadingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
  resetAfterMs?: number;
}

export function ActionButton({
  status: controlledStatus,
  onAction,
  loadingLabel = "Sketching...",
  successLabel = "Saved!",
  errorLabel = "Retry",
  resetAfterMs = 1800,
  children,
  variant = "primary",
  className,
  disabled,
  ...props
}: ActionButtonProps) {
  const { playSound } = useInkwell();
  const [internalStatus, setInternalStatus] = React.useState<ActionButtonStatus>("idle");
  const timerRef = React.useRef<number | null>(null);
  const status = controlledStatus ?? internalStatus;

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = async () => {
    if (status === "loading" || disabled) return;
    if (controlledStatus === undefined) setInternalStatus("loading");
    try {
      await onAction?.();
      playSound("stamp");
      if (controlledStatus === undefined) {
        setInternalStatus("success");
        timerRef.current = window.setTimeout(() => setInternalStatus("idle"), resetAfterMs);
      }
    } catch {
      if (controlledStatus === undefined) {
        setInternalStatus("error");
        timerRef.current = window.setTimeout(() => setInternalStatus("idle"), resetAfterMs);
      }
    }
  };

  const resolvedVariant =
    status === "error" ? "danger" : status === "success" ? "secondary" : variant;

  return (
    <Button
      variant={resolvedVariant}
      disabled={disabled || status === "loading"}
      onClick={handleClick}
      aria-live="polite"
      className={cn("min-w-[126px]", className)}
      {...props}
    >
      {status === "loading" ? (
        <>
          <Spinner size={15} />
          <span>{loadingLabel}</span>
        </>
      ) : status === "success" ? (
        <>
          <CheckIcon size={15} />
          <span>{successLabel}</span>
        </>
      ) : status === "error" ? (
        <>
          <CloseIcon size={15} />
          <span>{errorLabel}</span>
        </>
      ) : (
        children
      )}
    </Button>
  );
}

export interface HoldButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onProgress"> {
  durationMs?: number;
  onConfirm?: () => void;
  holdingLabel?: React.ReactNode;
  confirmedLabel?: React.ReactNode;
  tone?: "accent" | "seal" | "danger";
}

export function HoldButton({
  durationMs = 1100,
  onConfirm,
  holdingLabel = "Keep holding...",
  confirmedLabel = "Confirmed!",
  tone = "seal",
  children = "Hold to Seal",
  className,
  disabled,
  ...props
}: HoldButtonProps) {
  const { playSound } = useInkwell();
  const [progress, setProgress] = React.useState(0);
  const [holding, setHolding] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const rafRef = React.useRef<number | null>(null);
  const startRef = React.useRef<number>(0);

  const stopHold = React.useCallback(() => {
    setHolding(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress((p) => (p >= 100 ? 100 : 0));
  }, []);

  const startHold = () => {
    if (disabled || confirmed) return;
    setHolding(true);
    startRef.current = performance.now();
    playSound("brush");

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - startRef.current) / durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        setHolding(false);
        setConfirmed(true);
        playSound("stamp");
        onConfirm?.();
        window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1600);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  React.useEffect(() => stopHold, [stopHold]);

  const fillColor =
    tone === "danger"
      ? "var(--ink-danger)"
      : tone === "accent"
        ? "var(--ink-accent)"
        : "var(--ink-seal)";

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") stopHold();
      }}
      className={cn(
        "ink-frame ink-interactive relative inline-flex h-10 min-w-[160px] select-none items-center justify-center overflow-hidden px-4 text-sm font-medium",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 transition-[width] duration-75"
        style={{
          width: `${progress}%`,
          backgroundColor: fillColor,
          opacity: confirmed ? 0.92 : 0.28,
        }}
      />
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2 transition-colors",
          confirmed ? "text-[var(--ink-seal-fg)]" : "text-[var(--ink-fg)]",
        )}
      >
        {confirmed ? (
          <>
            <CheckIcon size={15} />
            {confirmedLabel}
          </>
        ) : holding ? (
          holdingLabel
        ) : (
          children
        )}
      </span>
    </button>
  );
}
