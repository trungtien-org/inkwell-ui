/**
 * @registry name="kanban-board" type="block" title="KanbanBoard" description="Interactive hand-drawn sticky-note & sketchbook column Kanban board with live card moves and quick task creation." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { ArrowRightIcon, ChevronLeftIcon, PinIcon, PlusIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  columnId: string;
  priority?: "low" | "medium" | "high";
}

export interface KanbanColumn {
  id: string;
  title: string;
  wash?: string;
}

export interface KanbanBoardLabels {
  placeholder?: string;
  addCard?: string;
  newTag?: string;
  moveLeft?: string;
  moveRight?: string;
}

export interface KanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: KanbanColumn[];
  initialTasks?: KanbanTask[];
  locale?: "en" | "vi";
  labels?: KanbanBoardLabels;
}

const DEFAULT_COLUMNS: KanbanColumn[] = [
  { id: "sketch", title: "Sketching", wash: "var(--ink-wash-c)" },
  { id: "inking", title: "Inking & Wash", wash: "var(--ink-wash-b)" },
  { id: "sealed", title: "Sealed & Done", wash: "var(--ink-wash-a)" },
];

const DEFAULT_TASKS: KanbanTask[] = [
  { id: "k1", title: "Draft Đông Hồ lotus border", tag: "Woodblock", columnId: "sketch", priority: "high" },
  { id: "k2", title: "Mix indigo watercolor wash", tag: "Pigment", columnId: "sketch", priority: "medium" },
  { id: "k3", title: "Tune Vietnamese diacritic kerning", tag: "Type", columnId: "inking", priority: "high" },
  { id: "k4", title: "Export 65 organic SVG icons", tag: "Icons", columnId: "sealed", priority: "low" },
];

export function KanbanBoard({
  columns,
  initialTasks,
  locale = "en",
  labels,
  className,
  ...props
}: KanbanBoardProps) {
  const vi = locale === "vi";
  const resolvedColumns = React.useMemo<KanbanColumn[]>(
    () =>
      columns ??
      (vi
        ? [
            { id: "sketch", title: "Phác Thảo", wash: "var(--ink-wash-c)" },
            { id: "inking", title: "Đi Nét & Loang Màu", wash: "var(--ink-wash-b)" },
            { id: "sealed", title: "Đóng Triện Xong", wash: "var(--ink-wash-a)" },
          ]
        : DEFAULT_COLUMNS),
    [columns, vi],
  );
  const resolvedInitialTasks = React.useMemo<KanbanTask[]>(
    () =>
      initialTasks ??
      (vi
        ? [
            { id: "k1", title: "Vẽ viền hoa sen mộc bản Đông Hồ", tag: "Mộc bản", columnId: "sketch", priority: "high" },
            { id: "k2", title: "Pha màu nước chàm giấy ép lạnh", tag: "Sắc tố", columnId: "sketch", priority: "medium" },
            { id: "k3", title: "Cân dấu tiếng Việt tiêu đề", tag: "Kiểu chữ", columnId: "inking", priority: "high" },
            { id: "k4", title: "Xuất 65 biểu tượng SVG vẽ tay", tag: "Icon", columnId: "sealed", priority: "low" },
          ]
        : DEFAULT_TASKS),
    [initialTasks, vi],
  );
  const placeholderText = labels?.placeholder ?? (vi ? "Ghim thẻ mới vào xưởng..." : "Pin a new studio card...");
  const addCardLabel = labels?.addCard ?? (vi ? "Thêm thẻ" : "Add Card");
  const newTagLabel = labels?.newTag ?? (vi ? "Ghi chú" : "Note");
  const moveLeftLabel = labels?.moveLeft ?? (vi ? "Chuyển thẻ sang trái" : "Move card left");
  const moveRightLabel = labels?.moveRight ?? (vi ? "Chuyển thẻ sang phải" : "Move card right");

  const { playSound } = useInkwell();
  const [tasks, setTasks] = React.useState<KanbanTask[]>(resolvedInitialTasks);
  const [draft, setDraft] = React.useState("");

  React.useEffect(() => {
    setTasks(resolvedInitialTasks);
  }, [resolvedInitialTasks]);

  const moveTask = (taskId: string, dir: -1 | 1) => {
    playSound("page");
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const idx = resolvedColumns.findIndex((c) => c.id === t.columnId);
        const nextIdx = Math.max(0, Math.min(resolvedColumns.length - 1, idx + dir));
        return { ...t, columnId: resolvedColumns[nextIdx].id };
      }),
    );
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title || resolvedColumns.length === 0) return;
    playSound("pen");
    setTasks((prev) => [
      { id: `k-${Date.now()}`, title, tag: newTagLabel, columnId: resolvedColumns[0].id, priority: "medium" },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div className={cn("space-y-3.5", className)} {...props}>
      <form onSubmit={addTask} className="flex flex-wrap gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholderText}
          className="h-9 max-w-xs"
        />
        <Button type="submit" size="sm" variant="primary">
          <PlusIcon size={14} />
          {addCardLabel}
        </Button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {resolvedColumns.map((col, colIdx) => {
          const colTasks = tasks.filter((t) => t.columnId === col.id);
          return (
            <div
              key={col.id}
              className="ink-frame flex flex-col gap-2.5 p-3"
              style={{ backgroundImage: `radial-gradient(circle at top right, ${col.wash ?? "var(--ink-wash-a)"}, transparent 70%)` }}
            >
              <div className="flex items-center justify-between border-b border-dashed border-[var(--ink-border-subtle)] pb-2">
                <h4 className="ink-font-display text-sm font-bold">{col.title}</h4>
                <Badge variant="wash" className="py-0 text-[11px]">
                  {colTasks.length}
                </Badge>
              </div>

              <div className="space-y-2.5">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="ink-surface space-y-2 p-3 shadow-[2px_2px_0_var(--ink-shadow-color)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium leading-snug">{task.title}</span>
                      <PinIcon
                        size={13}
                        className={cn(
                          "shrink-0",
                          task.priority === "high"
                            ? "text-[var(--ink-seal)]"
                            : "text-[var(--ink-muted)]",
                        )}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={task.priority === "high" ? "seal" : "default"} className="py-0 text-[11px]">
                        {task.tag}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {colIdx > 0 ? (
                          <button
                            type="button"
                            aria-label={moveLeftLabel}
                            onClick={() => moveTask(task.id, -1)}
                            className="cursor-pointer rounded border border-[var(--ink-border-subtle)] p-1 hover:bg-[var(--ink-paper-tint)]"
                          >
                            <ChevronLeftIcon size={12} />
                          </button>
                        ) : null}
                        {colIdx < resolvedColumns.length - 1 ? (
                          <button
                            type="button"
                            aria-label={moveRightLabel}
                            onClick={() => moveTask(task.id, 1)}
                            className="cursor-pointer rounded border border-[var(--ink-border-subtle)] p-1 hover:bg-[var(--ink-wash-a)]"
                          >
                            <ArrowRightIcon size={12} />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
