/**
 * @registry name="spinner" type="ui" title="Spinner" description="Calligraphic ink-brush circle spinner respecting reduced motion." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  label?: string;
}

export function Spinner({ size = 22, label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <svg
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={cn("animate-spin text-[var(--ink-accent)] motion-reduce:animate-none", className)}
      {...props}
    >
      <circle
        cx="14"
        cy="14"
        r="10.5"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="2.4"
        strokeDasharray="4 3"
      />
      <path
        d="M14 3.5a10.5 10.5 0 0 1 9.8 6.8"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
