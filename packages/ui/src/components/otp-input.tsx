/**
 * @registry name="otp-input" type="ui" title="OtpInput" description="6-slot hand-ruled verification code input with paste distribution, auto-advance, arrow navigation, and optional masking." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  masked?: boolean;
  className?: string;
}

export function OtpInput({
  length = 6,
  value: controlledValue,
  onChange,
  onComplete,
  masked = false,
  className,
}: OtpInputProps) {
  const { playSound } = useInkwell();
  const [internal, setInternal] = React.useState("");
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const value = (controlledValue ?? internal).slice(0, length);

  const commit = (next: string) => {
    const clean = next.replace(/[^0-9A-Za-z]/g, "").slice(0, length).toUpperCase();
    if (controlledValue === undefined) setInternal(clean);
    onChange?.(clean);
    if (clean.length === length) {
      playSound("stamp");
      onComplete?.(clean);
    }
  };

  const setCharAt = (idx: number, char: string) => {
    const chars = Array.from({ length }, (_, i) => value[i] ?? "");
    chars[idx] = char;
    commit(chars.join(""));
  };

  return (
    <div
      className={cn("inline-flex flex-wrap items-center gap-2", className)}
      role="group"
      aria-label="Verification code"
    >
      {Array.from({ length }, (_, idx) => {
        const ch = value[idx] ?? "";
        return (
          <React.Fragment key={idx}>
            {length === 6 && idx === 3 ? (
              <span className="ink-font-hand text-lg text-[var(--ink-muted)]">—</span>
            ) : null}
            <input
              ref={(el) => {
                refs.current[idx] = el;
              }}
              type={masked ? "password" : "text"}
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${idx + 1}`}
              value={ch}
              onChange={(e) => {
                const char = e.target.value.slice(-1);
                playSound("pen");
                setCharAt(idx, char);
                if (char && idx < length - 1) refs.current[idx + 1]?.focus();
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !ch && idx > 0) {
                  refs.current[idx - 1]?.focus();
                } else if (e.key === "ArrowLeft" && idx > 0) {
                  refs.current[idx - 1]?.focus();
                } else if (e.key === "ArrowRight" && idx < length - 1) {
                  refs.current[idx + 1]?.focus();
                }
              }}
              onPaste={(e) => {
                e.preventDefault();
                const pasted = e.clipboardData.getData("text");
                if (pasted) {
                  commit(pasted);
                  const focusIdx = Math.min(length - 1, pasted.replace(/[^0-9A-Za-z]/g, "").length);
                  refs.current[focusIdx]?.focus();
                }
              }}
              className={cn(
                "ink-inset ink-font-display h-11 w-10 text-center text-lg font-bold transition-colors focus:border-[var(--ink-accent)] focus:bg-[var(--ink-surface)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)] sm:h-12 sm:w-11",
                ch && "border-[var(--ink-border)] bg-[var(--ink-wash-c)]",
              )}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
}
