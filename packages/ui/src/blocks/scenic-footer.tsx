/**
 * @registry name="scenic-footer" type="block" title="ScenicFooter" description="Illustrated hand-drawn landscape footer with ink-washed hills, lotus silhouettes, newsletter sketch input, and WoodblockSeal." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { WoodblockSeal } from "./woodblock-seal";

export interface ScenicFooterProps extends React.HTMLAttributes<HTMLElement> {
  brand?: string;
  tagline?: string;
}

export function ScenicFooter({
  brand = "inkwell-ui",
  tagline = "Hand-drawn ink, watercolor, draft, Đông Hồ woodblock & chalk UI crafted for React 19.",
  className,
  ...props
}: ScenicFooterProps) {
  const { playSound } = useInkwell();
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  return (
    <footer
      className={cn("ink-frame relative overflow-hidden p-5 pb-16 sm:p-6 sm:pb-20", className)}
      {...props}
    >
      <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="space-y-2 md:col-span-5">
          <div className="flex items-center gap-3">
            <WoodblockSeal text={"MỰC\nVẼ"} size={44} />
            <div>
              <div className="ink-font-display text-lg font-bold">{brand}</div>
              <div className="ink-font-hand text-xs text-[var(--ink-muted)]">
                Zero Pixel Art · 100% Organic
              </div>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs md:col-span-3">
          <div className="space-y-1.5">
            <div className="ink-font-display font-bold">Craft</div>
            <div className="text-[var(--ink-muted)]">5 Art Mediums</div>
            <div className="text-[var(--ink-muted)]">Sketch Engine</div>
            <div className="text-[var(--ink-muted)]">Đông Hồ Seals</div>
          </div>
          <div className="space-y-1.5">
            <div className="ink-font-display font-bold">Ecosystem</div>
            <div className="text-[var(--ink-muted)]">Registry JSON</div>
            <div className="text-[var(--ink-muted)]">stdio MCP</div>
            <div className="text-[var(--ink-muted)]">8 AI Skills</div>
          </div>
        </div>

        <div className="space-y-2 md:col-span-4">
          <div className="ink-font-display text-sm font-bold">Studio Dispatch</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.trim()) return;
              playSound("stamp");
              setSubscribed(true);
              setEmail("");
            }}
            className="flex gap-2"
          >
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@atelier.vn"
              className="h-9"
            />
            <Button type="submit" size="sm" variant="primary">
              {subscribed ? <CheckIcon size={14} /> : "Join"}
            </Button>
          </form>
          {subscribed ? (
            <p className="ink-font-hand text-xs text-[var(--ink-success)]">
              ✓ Sealed onto the studio dispatch list!
            </p>
          ) : null}
        </div>
      </div>

      {/* Hand-drawn distant hills & lotus horizon SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 84"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-55"
      >
        <path
          d="M0 64 Q 130 22, 270 54 T 540 42 T 800 58 L 800 84 L 0 84 Z"
          fill="var(--ink-wash-b)"
          stroke="var(--ink-border-subtle)"
          strokeWidth="1.4"
        />
        <path
          d="M0 74 Q 180 42, 360 66 T 660 52 T 800 68 L 800 84 L 0 84 Z"
          fill="var(--ink-wash-a)"
          stroke="var(--ink-border)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
      </svg>
    </footer>
  );
}
