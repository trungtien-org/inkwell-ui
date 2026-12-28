/**
 * @registry name="woodblock-seal" type="block" title="WoodblockSeal" description="Traditional Vietnamese Dong Ho & East Asian carved cinnabar chop stamp supporting custom Vietnamese, Latin, or CJK text." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { hashSeed } from "../lib/sketch-engine";

export type WoodblockSealShape = "square" | "oval" | "gourd" | "circle";
export type WoodblockSealStyle = "yin" | "yang";

export interface WoodblockSealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Short 1-6 character inscription or 2 lines separated by \n */
  text: string;
  /** Optional subtitle/year below the seal */
  caption?: string;
  shape?: WoodblockSealShape;
  /** "yin" = white carved characters on vermilion red; "yang" = red relief characters on paper */
  carveStyle?: WoodblockSealStyle;
  size?: number;
  /** Slight organic hand-stamped tilt in degrees (default derived from text seed) */
  rotation?: number;
  /** Distress filter intensity */
  distressed?: boolean;
  /** Custom vermilion ink color (defaults to var(--ink-seal)) */
  color?: string;
}

export function WoodblockSeal({
  text,
  caption,
  shape = "square",
  carveStyle = "yin",
  size = 64,
  rotation,
  distressed = true,
  color,
  className,
  ...props
}: WoodblockSealProps) {
  const autoRot = React.useMemo(() => {
    if (rotation !== undefined) return rotation;
    const h = hashSeed(text);
    return ((h % 9) - 4) * 1.1; // subtle -4.4deg to +4.4deg hand stamp angle
  }, [text, rotation]);

  const lines = React.useMemo(() => {
    const clean = text.trim() || "ẤN";
    if (clean.includes("\n")) {
      return clean.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 2);
    }
    if (clean.includes(" ")) {
      return clean.split(/\s+/).slice(0, 2);
    }
    if (clean.length > 3) {
      const mid = Math.ceil(clean.length / 2);
      return [clean.slice(0, mid), clean.slice(mid)];
    }
    return [clean];
  }, [text]);

  const ink = color ?? "var(--ink-seal)";
  const fg = carveStyle === "yin" ? "var(--ink-seal-fg)" : ink;
  const fill = carveStyle === "yin" ? ink : "transparent";

  const maxLineLen = Math.max(...lines.map((l) => l.length), 1);
  const fontSize = lines.length === 1 ? (maxLineLen <= 2 ? 26 : 19) : maxLineLen <= 2 ? 19 : 14.5;

  return (
    <div className={cn("inline-flex flex-col items-center gap-1 select-none", className)} {...props}>
      <svg
        width={size}
        height={shape === "oval" || shape === "gourd" ? Math.round(size * 1.24) : size}
        viewBox={shape === "oval" || shape === "gourd" ? "0 0 80 100" : "0 0 80 80"}
        role="img"
        aria-label={`Woodblock seal: ${text}`}
        style={{ transform: `rotate(${autoRot}deg)` }}
        className="overflow-visible drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]"
      >
        <g filter={distressed ? "url(#inkwell-woodblock-carve)" : undefined}>
          {shape === "square" ? (
            <>
              <rect
                x="5"
                y="5"
                width="70"
                height="70"
                rx="9"
                fill={fill}
                stroke={ink}
                strokeWidth="4.2"
              />
              <rect
                x="11"
                y="11"
                width="58"
                height="58"
                rx="5"
                fill="none"
                stroke={fg}
                strokeOpacity={carveStyle === "yin" ? 0.55 : 0.45}
                strokeWidth="1.4"
              />
            </>
          ) : null}

          {shape === "circle" ? (
            <>
              <circle cx="40" cy="40" r="35" fill={fill} stroke={ink} strokeWidth="4.2" />
              <circle
                cx="40"
                cy="40"
                r="29"
                fill="none"
                stroke={fg}
                strokeOpacity="0.5"
                strokeWidth="1.3"
              />
            </>
          ) : null}

          {shape === "oval" ? (
            <>
              <ellipse cx="40" cy="50" rx="32" ry="44" fill={fill} stroke={ink} strokeWidth="4.2" />
              <ellipse
                cx="40"
                cy="50"
                rx="26"
                ry="38"
                fill="none"
                stroke={fg}
                strokeOpacity="0.5"
                strokeWidth="1.3"
              />
            </>
          ) : null}

          {shape === "gourd" ? (
            <path
              d="M40 6 C56 6 62 18 57 31 C54 38 66 48 66 66 C66 84 55 94 40 94 C25 94 14 84 14 66 C14 48 26 38 23 31 C18 18 24 6 40 6 Z"
              fill={fill}
              stroke={ink}
              strokeWidth="4.2"
            />
          ) : null}

          {lines.map((line, i) => {
            const centerY = shape === "oval" || shape === "gourd" ? 52 : 41;
            const offset =
              lines.length === 1 ? 0 : i === 0 ? -(fontSize * 0.6) : fontSize * 0.68;
            return (
              <text
                key={`${line}-${i}`}
                x="40"
                y={centerY + offset}
                textAnchor="middle"
                dominantBaseline="central"
                fill={fg}
                fontFamily="var(--ink-font-serif)"
                fontWeight="700"
                fontSize={fontSize}
                letterSpacing="0.06em"
              >
                {line}
              </text>
            );
          })}
        </g>
      </svg>
      {caption ? (
        <span className="ink-font-hand text-[11px] text-[var(--ink-muted)]">{caption}</span>
      ) : null}
    </div>
  );
}
