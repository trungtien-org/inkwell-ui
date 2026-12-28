/**
 * @registry name="project-checklist" type="block" title="ProjectChecklist" description="Interactive sketchbook checklist with hand-drawn ink strikethrough SVG strokes on completed items, hachure progress bar, and quick add." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { Checkbox } from "../components/checkbox";
import { Input } from "../components/input";
import { Progress } from "../components/progress";
import { PlusIcon } from "../icons";
import { cn } from "../lib/cn";
import { sketchLine } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface ChecklistTask {
  id: string;
  label: string;
  done: boolean;
}

export interface ProjectChecklistProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  initialTasks?: ChecklistTask[];
}

const DEFAULT_CHECKLIST: ChecklistTask[] = [
  { id: "c1", label: "Prepare 300gsm cold-press cotton paper", done: true },
  { id: "c2", label: "Carve Đông Hồ vermilion seal stamp", done: true },
  { id: "c3", label: "Verify 100% live showcase coverage", done: false },
  { id: "c4", label: "Inspect Playwright Visual QA PNGs", done: false },
];

export function ProjectChecklist({
  title = "Atelier Release Checklist",
  initialTasks = DEFAULT_CHECKLIST,
  className,
  ...props
}: ProjectChecklistProps) {
  const { roughnessValue, playSound } = useInkwell();
  const [tasks, setTasks] = React.useState(initialTasks);
  const [draft, setDraft] = React.useState("");

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const strikePath = React.useMemo(
    () => sketchLine(2, 10, 298, 10, { seed: "check-strike", roughness: roughnessValue }),
    [roughnessValue],
  );

  const toggle = (id: string) => {
    playSound("pen");
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const label = draft.trim();
    if (!label) return;
    playSound("page");
    setTasks((prev) => [...prev, { id: `t-${Date.now()}`, label, done: false }]);
    setDraft("");
  };

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="ink-font-display text-base font-bold">{title}</h4>
          <span className="ink-font-mono text-xs text-[var(--ink-muted)]">
            {doneCount}/{tasks.length} done
          </span>
        </div>
        <Progress value={pct} fillStyle="hatch" />
      </div>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="ink-surface flex items-center gap-2.5 px-3 py-2"
          >
            <Checkbox
              checked={task.done}
              onCheckedChange={() => toggle(task.id)}
              aria-label={task.label}
            />
            <button
              type="button"
              onClick={() => toggle(task.id)}
              className="relative flex-1 cursor-pointer text-left text-sm"
            >
              <span className={cn(task.done && "text-[var(--ink-muted)]")}>{task.label}</span>
              {task.done ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-4 w-full -translate-y-1/2"
                >
                  <path
                    d={strikePath.primary}
                    fill="none"
                    stroke="var(--ink-seal)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={addTask} className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Jot down a new task..."
          className="h-9"
        />
        <Button type="submit" size="sm" variant="outline">
          <PlusIcon size={14} />
          Add
        </Button>
      </form>
    </div>
  );
}
