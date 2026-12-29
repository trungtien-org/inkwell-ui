/**
 * @registry name="execution-trace" type="block" title="ExecutionTrace" description="Notebook-styled expandable AI agent reasoning & tool execution waterfall with hand-drawn spine, status badges, and duration metrics." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, ClockIcon } from "../icons";
import { cn } from "../lib/cn";

export interface TraceStep {
  id: string;
  title: string;
  kind: "thought" | "tool" | "output";
  durationMs: number;
  status: "done" | "running" | "error";
  detail: string;
}

export interface ExecutionTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  steps?: TraceStep[];
}

const DEFAULT_STEPS: TraceStep[] = [
  {
    id: "s1",
    title: "Inspect active medium tokens",
    kind: "thought",
    durationMs: 42,
    status: "done",
    detail: 'Detected data-inkwell-theme="woodblock" & light giấy điệp contrast ratio 9.8:1.',
  },
  {
    id: "s2",
    title: "mcp.call(generate_sketch_spec)",
    kind: "tool",
    durationMs: 118,
    status: "done",
    detail: '{ "medium": "woodblock", "blocks": ["SketchBox", "WoodblockSeal", "WatercolorWashCard"] }',
  },
  {
    id: "s3",
    title: "Render organic JSX composition",
    kind: "output",
    durationMs: 85,
    status: "done",
    detail: "Generated deterministic Mulberry32 seed paths with zero pixel artifacts.",
  },
];

export function ExecutionTrace({
  title = "Agent Sketchbook Trace",
  steps = DEFAULT_STEPS,
  className,
  ...props
}: ExecutionTraceProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set([steps[1]?.id ?? ""]));
  const totalMs = steps.reduce((acc, s) => acc + s.durationMs, 0);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className={cn("ink-frame space-y-3 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2.5">
        <h4 className="ink-font-display text-base font-bold">{title}</h4>
        <span className="ink-font-mono inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
          <ClockIcon size={13} />
          {totalMs}ms total
        </span>
      </div>

      <ol className="relative space-y-2.5 pl-5 before:absolute before:bottom-2 before:left-2 before:top-2 before:w-0.5 before:border-l-2 before:border-dashed before:border-[var(--ink-border-subtle)]">
        {steps.map((step) => {
          const isOpen = expanded.has(step.id);
          return (
            <li key={step.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[19px] top-2.5 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--ink-border)] text-[11px]",
                  step.status === "done"
                    ? "bg-[var(--ink-success)] text-[var(--ink-success-fg)]"
                    : step.status === "error"
                      ? "bg-[var(--ink-danger)] text-[var(--ink-danger-fg)]"
                      : "bg-[var(--ink-warning)] text-[var(--ink-warning-fg)]",
                )}
              >
                {step.status === "done" ? <CheckIcon size={9} /> : "•"}
              </span>

              <div className="ink-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggle(step.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs hover:bg-[var(--ink-paper-tint)]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {isOpen ? <ChevronDownIcon size={13} /> : <ChevronRightIcon size={13} />}
                    <Badge
                      variant={step.kind === "tool" ? "accent" : step.kind === "output" ? "secondary" : "wash"}
                      className="py-0 text-[11px]"
                    >
                      {step.kind}
                    </Badge>
                    <span className="truncate font-semibold text-[var(--ink-fg)]">
                      {step.title}
                    </span>
                  </span>
                  <span className="ink-font-mono shrink-0 text-[11px] text-[var(--ink-muted)]">
                    {step.durationMs}ms
                  </span>
                </button>
                {isOpen ? (
                  <div className="ink-font-mono border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-3 py-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                    {step.detail}
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
