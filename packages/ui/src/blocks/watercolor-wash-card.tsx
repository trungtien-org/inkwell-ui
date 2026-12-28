/**
 * @registry name="watercolor-wash-card" type="block" title="WatercolorWashCard" description="Cold-press watercolor wash card with translucent pigment blooms, SVG edge displacement, and botanical ink sprig." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type WatercolorPalette = "botanical" | "sunset" | "dongho" | "indigo" | "meadow";

const PALETTES: Record<WatercolorPalette, [string, string, string]> = {
  botanical: ["rgba(42, 123, 123, 0.22)", "rgba(96, 153, 102, 0.2)", "rgba(232, 185, 86, 0.2)"],
  sunset: ["rgba(209, 109, 84, 0.24)", "rgba(232, 174, 82, 0.22)", "rgba(180, 92, 118, 0.16)"],
  dongho: ["rgba(192, 50, 33, 0.2)", "rgba(212, 155, 39, 0.26)", "rgba(35, 78, 82, 0.18)"],
  indigo: ["rgba(38, 84, 138, 0.22)", "rgba(94, 165, 189, 0.2)", "rgba(155, 126, 189, 0.18)"],
  meadow: ["rgba(82, 138, 92, 0.22)", "rgba(220, 195, 102, 0.22)", "rgba(116, 174, 176, 0.18)"],
};

export interface WatercolorWashCardProps extends React.HTMLAttributes<HTMLDivElement> {
  palette?: WatercolorPalette;
  title?: string;
  subtitle?: string;
  /** Optional small botanical ink sprig in top-right corner */
  botanicalSprig?: boolean;
  /** Render SVG watercolor edge-bloom blotches behind the card */
  pigmentBloom?: boolean;
}

export function WatercolorWashCard({
  palette = "botanical",
  title,
  subtitle,
  botanicalSprig = true,
  pigmentBloom = true,
  className,
  children,
  ...props
}: WatercolorWashCardProps) {
  const [c1, c2, c3] = PALETTES[palette];

  return (
    <div
      className={cn(
        "ink-frame relative overflow-hidden p-5 sm:p-6",
        className,
      )}
      {...props}
    >
      {/* Layered procedural SVG watercolor blobs with turbulence edge bloom */}
      {pigmentBloom ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g filter="url(#inkwell-watercolor-edge)" opacity="0.62">
            <ellipse cx="72" cy="52" rx="118" ry="74" fill={c1} />
            <ellipse cx="328" cy="204" rx="126" ry="82" fill={c2} />
            <ellipse cx="215" cy="148" rx="108" ry="64" fill={c3} />
          </g>
        </svg>
      ) : null}

      {/* Hand-drawn botanical corner sprig */}
      {botanicalSprig ? (
        <svg
          aria-hidden="true"
          width="68"
          height="68"
          viewBox="0 0 68 68"
          fill="none"
          className="pointer-events-none absolute top-2 right-2 text-[var(--ink-border)] opacity-35"
        >
          <path
            d="M58 10C44 16 32 28 24 46"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M46 18C42 10 34 8 28 11C31 18 39 20 46 18Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M36 28C43 27 51 31 54 37C46 39 39 35 36 28Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M29 37C23 33 17 34 13 38C18 42 25 42 29 37Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      ) : null}

      <div className="relative z-10">
        {title ? (
          <div className="mb-3 pr-10">
            <h3 className="ink-font-serif text-xl font-semibold leading-snug text-[var(--ink-fg)]">
              {title}
            </h3>
            {subtitle ? (
              <p className="mt-0.5 text-xs font-medium tracking-wide text-[var(--ink-muted)]">
                {subtitle}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}
