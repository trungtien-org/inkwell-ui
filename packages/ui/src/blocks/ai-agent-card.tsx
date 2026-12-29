/**
 * @registry name="ai-agent-card" type="block" title="AiAgentCard" description="Creative AI Muse & assistant card with live thinking/sketching/tool-calling states, hand-drawn tool badges, and interactive step trigger." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Spinner } from "../components/spinner";
import { BrushIcon, CheckIcon, FountainPenIcon, SparkleIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export type AiAgentState = "idle" | "thinking" | "tool-calling" | "sketching" | "ready";

export interface AiAgentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  role?: string;
  initialState?: AiAgentState;
  tools?: string[];
  thought?: string;
  locale?: "en" | "vi";
}

const STATE_SEQUENCE: AiAgentState[] = ["thinking", "tool-calling", "sketching", "ready"];

export function AiAgentCard({
  name = "Inkwell Muse",
  role,
  initialState = "sketching",
  tools = ["sketchRect", "watercolorWash", "dongHoPalette", "vietnameseKern"],
  thought,
  locale = "en",
  className,
  ...props
}: AiAgentCardProps) {
  const vi = locale === "vi";
  const resolvedRole = role ?? (vi ? "Trợ Lý Thủ Công Vẽ Tay" : "Hand-Drawn Craft Co-Pilot");
  const resolvedThought =
    thought ??
    (vi
      ? "Đang dựng khung nét đôi trên nền giấy điệp ấm cùng dấu triện đỏ son cân đối..."
      : "Composing double-stroke frame with warm giấy điệp undertones and balanced vermilion seal...");
  const { playSound } = useInkwell();
  const [state, setState] = React.useState<AiAgentState>(initialState);
  const [activeToolIdx, setActiveToolIdx] = React.useState(0);

  const cycleState = () => {
    playSound("pen");
    const idx = STATE_SEQUENCE.indexOf(state);
    const next = STATE_SEQUENCE[(idx + 1) % STATE_SEQUENCE.length];
    setState(next);
    setActiveToolIdx((i) => (i + 1) % Math.max(1, tools.length));
  };

  const stateBadge: Record<AiAgentState, { label: string; variant: "wash" | "warning" | "accent" | "success" | "default" }> = {
    idle: { label: vi ? "Đang chờ" : "Idle", variant: "default" },
    thinking: { label: vi ? "Đang suy luận..." : "Pondering...", variant: "wash" },
    "tool-calling": { label: vi ? "Đang gọi công cụ" : "Invoking Tool", variant: "warning" },
    sketching: { label: vi ? "Đang đi nét mực" : "Inking Strokes", variant: "accent" },
    ready: { label: vi ? "Đã hoàn thiện" : "Masterpiece Ready", variant: "success" },
  };

  const meta = stateBadge[state];

  return (
    <div className={cn("ink-frame ink-wash space-y-3.5 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface)] text-[var(--ink-accent)] [border-radius:var(--ink-radius-sm)] shadow-[2px_2px_0_var(--ink-shadow-color)]">
            {state === "sketching" ? (
              <BrushIcon size={18} />
            ) : state === "ready" ? (
              <CheckIcon size={18} />
            ) : (
              <SparkleIcon size={18} />
            )}
          </span>
          <div>
            <div className="ink-font-display text-base font-bold leading-tight">{name}</div>
            <div className="ink-font-hand text-xs text-[var(--ink-muted)]">{resolvedRole}</div>
          </div>
        </div>

        <Badge variant={meta.variant} className="gap-1.5">
          {state === "thinking" || state === "tool-calling" || state === "sketching" ? (
            <Spinner size={12} />
          ) : null}
          <span>{meta.label}</span>
        </Badge>
      </div>

      <p className="ink-surface ink-font-serif p-3 text-xs italic leading-relaxed text-[var(--ink-fg)]">
        “{resolvedThought}”
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        {tools.map((tool, i) => (
          <span
            key={tool}
            className={cn(
              "ink-font-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] [border-radius:var(--ink-radius-pill)]",
              state === "tool-calling" && i === activeToolIdx
                ? "border-[var(--ink-accent)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)]",
            )}
          >
            <FountainPenIcon size={11} />
            {tool}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-2.5">
        <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">
          mcp://inkwell-ui · 8 tools
        </span>
        <Button size="sm" variant="outline" onClick={cycleState}>
          {vi ? "Bước tiếp →" : "Next Step →"}
        </Button>
      </div>
    </div>
  );
}
