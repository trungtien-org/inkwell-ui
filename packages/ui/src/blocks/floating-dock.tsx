/**
 * @registry name="floating-dock" type="block" title="FloatingDock" description="Floating hand-drawn artist tool & brush tray with tactile elevation, active ink dot, and tool labels." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import {
  BrushIcon,
  CompassIcon,
  FountainPenIcon,
  LayersIcon,
  PaletteIcon,
  SealStampIcon,
} from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface DockTool {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface FloatingDockProps extends React.HTMLAttributes<HTMLDivElement> {
  tools?: DockTool[];
  activeId?: string;
  onSelectTool?: (id: string) => void;
}

const DEFAULT_TOOLS: DockTool[] = [
  { id: "pen", label: "Fountain Pen", icon: <FountainPenIcon size={18} /> },
  { id: "brush", label: "Watercolor Brush", icon: <BrushIcon size={18} /> },
  { id: "palette", label: "Pigment Pan", icon: <PaletteIcon size={18} /> },
  { id: "compass", label: "Draft Compass", icon: <CompassIcon size={18} /> },
  { id: "layers", label: "Paper Layers", icon: <LayersIcon size={18} /> },
  { id: "seal", label: "Woodblock Seal", icon: <SealStampIcon size={18} /> },
];

export function FloatingDock({
  tools = DEFAULT_TOOLS,
  activeId: controlledId,
  onSelectTool,
  className,
  ...props
}: FloatingDockProps) {
  const { playSound } = useInkwell();
  const [internalId, setInternalId] = React.useState(tools[0]?.id ?? "pen");
  const activeId = controlledId ?? internalId;

  const select = (id: string) => {
    playSound(id === "seal" ? "stamp" : id === "brush" ? "brush" : "pen");
    if (controlledId === undefined) setInternalId(id);
    onSelectTool?.(id);
  };

  const activeTool = tools.find((t) => t.id === activeId);

  return (
    <div className={cn("inline-flex flex-col items-center gap-2", className)} {...props}>
      <div
        role="toolbar"
        aria-label="Artist tool dock"
        className="ink-frame inline-flex flex-wrap items-center gap-1.5 px-2.5 py-2 [border-radius:var(--ink-radius-pill)]"
      >
        {tools.map((tool) => {
          const active = tool.id === activeId;
          return (
            <button
              key={tool.id}
              type="button"
              title={tool.label}
              aria-label={tool.label}
              aria-pressed={active}
              onClick={() => select(tool.id)}
              className={cn(
                "relative flex h-10 w-10 cursor-pointer items-center justify-center border transition-[transform,background-color,border-color] duration-150 hover:-translate-y-1.5 [border-radius:var(--ink-radius-sm)]",
                active
                  ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] -translate-y-1 shadow-[2px_3px_0_var(--ink-shadow-color)]"
                  : "border-transparent bg-[var(--ink-surface-alt)] text-[var(--ink-fg)] hover:border-[var(--ink-border-subtle)]",
              )}
            >
              {tool.icon}
              {active ? (
                <span className="absolute -bottom-1.5 h-1.5 w-1.5 rounded-full bg-[var(--ink-seal)]" />
              ) : null}
            </button>
          );
        })}
      </div>
      {activeTool ? (
        <span className="ink-font-hand text-xs text-[var(--ink-muted)]">
          Active tool: <strong className="text-[var(--ink-fg)]">{activeTool.label}</strong>
        </span>
      ) : null}
    </div>
  );
}
