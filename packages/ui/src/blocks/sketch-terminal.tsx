/**
 * @registry name="sketch-terminal" type="block" title="SketchTerminal" description="Interactive hand-drawn ink/chalk command terminal supporting live commands (help, theme, seal, ls, clear) and command history." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { TerminalIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface TerminalLine {
  id: string;
  kind: "cmd" | "out" | "accent";
  text: string;
}

export interface SketchTerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  prompt?: string;
  initialLines?: TerminalLine[];
}

const DEFAULT_LINES: TerminalLine[] = [
  { id: "1", kind: "accent", text: "Inkwell Atelier Shell v2.4 — type 'help', 'theme', 'ls', or 'seal'" },
  { id: "2", kind: "cmd", text: "npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json" },
  { id: "3", kind: "out", text: "✓ 5 art mediums · 65 organic icons · 114 registry items · 0 pixel art" },
];

export function SketchTerminal({
  title = "inkwell-atelier ~ bash",
  prompt = "atelier $",
  initialLines = DEFAULT_LINES,
  className,
  ...props
}: SketchTerminalProps) {
  const { theme, mode, playSound } = useInkwell();
  const [lines, setLines] = React.useState<TerminalLine[]>(initialLines);
  const [input, setInput] = React.useState("");

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    playSound("pen");

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    let reply = `Executed "${cmd}" — try: help, theme, ls, seal, clear`;
    if (cmd === "help") {
      reply = "Available: help | theme | ls | seal | clear";
    } else if (cmd === "theme") {
      reply = `Active medium: ${theme} (${mode} mode) — powered by --ink-* tokens`;
    } else if (cmd === "ls") {
      reply = "components/ (52)   blocks/ (46)   icons/ (65)   skills/ (8)";
    } else if (cmd === "seal") {
      reply = "[ ĐÔNG HỒ · INKWELL ] Vermilion woodblock seal stamped!";
    }

    setLines((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, kind: "cmd", text: cmd },
      { id: `o-${Date.now() + 1}`, kind: "out", text: reply },
    ]);
  };

  return (
    <div className={cn("ink-frame overflow-hidden", className)} {...props}>
      <div className="flex items-center justify-between border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <TerminalIcon size={14} className="text-[var(--ink-accent)]" />
          <span className="ink-font-mono text-xs font-semibold">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink-seal)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink-warning)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink-success)]" />
        </div>
      </div>

      <div className="ink-font-mono space-y-1.5 bg-[var(--ink-surface)] p-3.5 text-xs">
        <div className="max-h-44 space-y-1.5 overflow-y-auto">
          {lines.map((line) => (
            <div
              key={line.id}
              className={cn(
                "leading-relaxed",
                line.kind === "cmd"
                  ? "font-semibold text-[var(--ink-fg)]"
                  : line.kind === "accent"
                    ? "text-[var(--ink-accent)]"
                    : "text-[var(--ink-muted)]",
              )}
            >
              {line.kind === "cmd" ? <span className="mr-2 text-[var(--ink-secondary)]">{prompt}</span> : null}
              {line.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-2"
        >
          <span className="shrink-0 font-semibold text-[var(--ink-secondary)]">{prompt}</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type help and press Enter..."
            className="w-full bg-transparent text-xs text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]"
          />
        </form>
      </div>
    </div>
  );
}
