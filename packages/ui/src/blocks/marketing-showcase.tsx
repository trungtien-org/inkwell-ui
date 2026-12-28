/**
 * @registry name="marketing-showcase" type="block" title="MarketingShowcase" description="Illustrated Bento showcase grid combining watercolor washes, SketchBox hachure frames, metrics, and Đông Hồ badges." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { AnimatedNumber } from "../components/animated-number";
import { Badge } from "../components/badge";
import { BrushIcon, FountainPenIcon, LotusIcon, SparkleIcon } from "../icons";
import { cn } from "../lib/cn";
import { SketchBox } from "./sketch-box";
import { WoodblockSeal } from "./woodblock-seal";

export interface MarketingShowcaseProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

export function MarketingShowcase({
  locale = "en",
  className,
  ...props
}: MarketingShowcaseProps) {
  const vi = locale === "vi";

  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-12", className)} {...props}>
      <SketchBox seed="bento-hero" fillStyle="wash" className="md:col-span-7">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="seal">
              <LotusIcon size={12} />
              {vi ? "Thủ Công Việt Nam × React 19" : "Vietnamese Craft × React 19"}
            </Badge>
            <h4 className="ink-font-display text-2xl font-bold leading-snug">
              {vi
                ? "Thiết kế giao diện ấm áp như tranh màu nước & mộc bản Đông Hồ"
                : "Warm illustrated software sketched in living ink & mineral pigments"}
            </h4>
            <p className="text-sm text-[var(--ink-muted)]">
              {vi
                ? "Không còn những khối hộp lạnh lẽo — toàn bộ hệ component tự biến hóa mượt mà qua 5 chất liệu."
                : "Leave sterile flat boxes behind — every accessible primitive morphs across 5 authentic art mediums."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <AnimatedNumber value={101} suffix="+" className="text-2xl font-bold text-[var(--ink-accent)]" />
              <div className="ink-font-hand text-xs text-[var(--ink-muted)]">
                {vi ? "Mục Registry" : "Registry Items"}
              </div>
            </div>
            <div>
              <AnimatedNumber value={5} suffix="×2" className="text-2xl font-bold text-[var(--ink-secondary)]" />
              <div className="ink-font-hand text-xs text-[var(--ink-muted)]">
                {vi ? "Chất liệu Sáng/Tối" : "Mediums Light/Dark"}
              </div>
            </div>
            <WoodblockSeal text={"ĐÔNG\nHỒ"} size={48} className="ml-auto" />
          </div>
        </div>
      </SketchBox>

      <div className="grid grid-cols-1 gap-4 md:col-span-5">
        <div className="ink-frame flex items-start gap-3 p-4">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-wash-a)] text-[var(--ink-accent)] [border-radius:var(--ink-radius-sm)]">
            <FountainPenIcon size={17} />
          </span>
          <div>
            <h5 className="ink-font-display text-sm font-bold">
              {vi ? "Động cơ nét vẽ không rung" : "Deterministic Sketch Engine"}
            </h5>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {vi
                ? "Hạt giống Mulberry32 tạo đường cong tự nhiên, ổn định tuyệt đối qua mọi lần render."
                : "Mulberry32 seeded Bézier curves & scanline hachure with zero re-render jitter."}
            </p>
          </div>
        </div>

        <div className="ink-frame ink-wash flex items-start gap-3 p-4">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-wash-b)] text-[var(--ink-secondary)] [border-radius:var(--ink-radius-sm)]">
            <BrushIcon size={17} />
          </span>
          <div>
            <h5 className="ink-font-display text-sm font-bold">
              {vi ? "Phân phối kép + MCP cho AI" : "Dual Distribution + AI MCP"}
            </h5>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {vi
                ? "Cài gói npm hoặc kéo từng file JSON, tích hợp sẵn 8 AI Skills và stdio MCP Server."
                : "Standalone npm package or shadcn /r/*.json registry plus built-in stdio MCP server."}
            </p>
          </div>
        </div>

        <div className="ink-frame flex items-center justify-between gap-2 p-3.5">
          <div className="flex items-center gap-2 text-xs font-medium">
            <SparkleIcon size={15} className="text-[var(--ink-warning)]" />
            <span>{vi ? "0% Pixel Art · 100% Hữu Cơ" : "0% Pixel Art · 100% Organic"}</span>
          </div>
          <Badge variant="success">WCAG AA</Badge>
        </div>
      </div>
    </div>
  );
}
