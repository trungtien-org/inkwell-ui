/**
 * @registry name="pricing-table" type="block" title="PricingTable" description="3-tier hand-drawn pricing table with Monthly/Yearly toggle, hand-circled recommended tier, hachure accent header, and feature checkmarks." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Switch } from "../components/switch";
import { CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { sketchEllipse } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  featured?: boolean;
  features: string[];
  cta: string;
}

export interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  tiers?: PricingTier[];
  onSelectTier?: (tierId: string, billing: "monthly" | "yearly") => void;
}

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: "sketch",
    name: "Sketchbook",
    tagline: "For indie makers & journals",
    monthly: 0,
    yearly: 0,
    features: ["5 art mediums × Light/Dark", "52 Base UI primitives", "MIT open-source license"],
    cta: "Start Free",
  },
  {
    id: "atelier",
    name: "Atelier Pro",
    tagline: "For design-forward teams",
    monthly: 24,
    yearly: 19,
    featured: true,
    features: ["All 101+ registry items", "Custom Đông Hồ woodblock seals", "Built-in MCP & 8 AI skills", "Priority Vietnamese typography kit"],
    cta: "Choose Atelier",
  },
  {
    id: "guild",
    name: "Master Guild",
    tagline: "For multi-brand studios",
    monthly: 79,
    yearly: 64,
    features: ["Unlimited team seats", "Bespoke pigment themes", "Dedicated visual QA pipeline", "Direct architect support"],
    cta: "Contact Guild",
  },
];

export function PricingTable({
  tiers = DEFAULT_TIERS,
  onSelectTier,
  className,
  ...props
}: PricingTableProps) {
  const { roughnessValue, playSound } = useInkwell();
  const [yearly, setYearly] = React.useState(true);
  const [picked, setPicked] = React.useState<string | null>(null);

  const circle = React.useMemo(
    () => sketchEllipse(52, 18, 48, 15, { seed: "price-circle", roughness: roughnessValue }),
    [roughnessValue],
  );

  return (
    <div className={cn("space-y-5", className)} {...props}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className={cn("text-sm", !yearly ? "font-bold" : "text-[var(--ink-muted)]")}>
          Monthly
        </span>
        <Switch
          checked={yearly}
          onCheckedChange={(v) => {
            playSound("toggle");
            setYearly(v);
          }}
        />
        <span className={cn("text-sm", yearly ? "font-bold" : "text-[var(--ink-muted)]")}>
          Yearly
        </span>
        <Badge variant="seal">Save 20%</Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {tiers.map((tier) => {
          const price = yearly ? tier.yearly : tier.monthly;
          const isPicked = picked === tier.id;
          return (
            <div
              key={tier.id}
              className={cn(
                "ink-frame relative flex flex-col justify-between gap-4 p-5",
                tier.featured && "ink-wash border-[var(--ink-accent)] ring-2 ring-[var(--ink-accent)]/30",
              )}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="ink-font-display text-lg font-bold">{tier.name}</h4>
                  {tier.featured ? <Badge variant="seal">Popular</Badge> : null}
                </div>
                <p className="text-xs text-[var(--ink-muted)]">{tier.tagline}</p>

                <div className="flex items-baseline gap-1.5 pt-1">
                  <span className="relative inline-block px-2 py-0.5">
                    <span className="ink-font-display relative z-10 text-3xl font-bold tabular-nums">
                      ${price}
                    </span>
                    {tier.featured ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 104 36"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                      >
                        <path
                          d={circle.primary}
                          fill="none"
                          stroke="var(--ink-seal)"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : null}
                  </span>
                  <span className="ink-font-hand text-xs text-[var(--ink-muted)]">/month</span>
                </div>

                <ul className="space-y-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3 text-xs">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckIcon size={14} className="mt-0.5 shrink-0 text-[var(--ink-success)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={tier.featured ? "primary" : "outline"}
                className="w-full"
                onClick={() => {
                  playSound("stamp");
                  setPicked(tier.id);
                  onSelectTier?.(tier.id, yearly ? "yearly" : "monthly");
                }}
              >
                {isPicked ? "✓ Selected" : tier.cta}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
