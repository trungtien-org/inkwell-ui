/**
 * @registry name="notification-center" type="block" title="NotificationCenter" description="Sketchbook notification tray with vermilion unread ink dots, category filter tabs, and mark-all-read controls." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { BellIcon, CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  category: "system" | "mention";
  read?: boolean;
}

export interface NotificationCenterProps extends React.HTMLAttributes<HTMLDivElement> {
  initialItems?: NotificationItem[];
}

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "Woodblock Seal Approved",
    body: "Minh Khuê stamped the v2.0 Đông Hồ palette edition.",
    time: "2m ago",
    category: "mention",
    read: false,
  },
  {
    id: "n2",
    title: "Registry Build Complete",
    body: "101 hand-drawn items published to /r/registry.json.",
    time: "18m ago",
    category: "system",
    read: false,
  },
  {
    id: "n3",
    title: "Watercolor Filter Tuned",
    body: "Cold-press edge bloom alpha smoothed for dark mode.",
    time: "1h ago",
    category: "system",
    read: true,
  },
];

export function NotificationCenter({
  initialItems = DEFAULT_NOTIFICATIONS,
  className,
  ...props
}: NotificationCenterProps) {
  const { playSound } = useInkwell();
  const [items, setItems] = React.useState(initialItems);
  const [filter, setFilter] = React.useState<"all" | "unread" | "mention">("all");

  const unreadCount = items.filter((i) => !i.read).length;
  const visible = items.filter((i) => {
    if (filter === "unread") return !i.read;
    if (filter === "mention") return i.category === "mention";
    return true;
  });

  const markAllRead = () => {
    playSound("brush");
    setItems((prev) => prev.map((i) => ({ ...i, read: true })));
  };

  const toggleRead = (id: string) => {
    playSound("pen");
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, read: !i.read } : i)));
  };

  return (
    <div className={cn("ink-frame space-y-3 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative inline-flex">
            <BellIcon size={17} className="text-[var(--ink-accent)]" />
            {unreadCount > 0 ? (
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[var(--ink-seal)]" />
            ) : null}
          </span>
          <h4 className="ink-font-display text-base font-bold">Notifications</h4>
          {unreadCount > 0 ? (
            <Badge variant="seal" className="py-0 text-[11px]">
              {unreadCount} new
            </Badge>
          ) : null}
        </div>
        <Button size="sm" variant="ghost" onClick={markAllRead} disabled={unreadCount === 0}>
          <CheckIcon size={13} />
          Mark all read
        </Button>
      </div>

      <div className="flex gap-1.5">
        {(["all", "unread", "mention"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={cn(
              "cursor-pointer px-2.5 py-0.5 text-xs font-medium capitalize [border-radius:var(--ink-radius-pill)]",
              filter === tab
                ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)]",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <ul className="space-y-2">
        {visible.length === 0 ? (
          <li className="py-5 text-center text-xs text-[var(--ink-muted)]">
            All ink notes caught up!
          </li>
        ) : (
          visible.map((item) => (
            <li
              key={item.id}
              onClick={() => toggleRead(item.id)}
              className={cn(
                "ink-surface flex cursor-pointer items-start gap-2.5 p-3 transition-colors hover:bg-[var(--ink-paper-tint)]",
                !item.read && "ink-wash border-[var(--ink-border)]",
              )}
            >
              <span
                className={cn(
                  "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                  item.read ? "bg-[var(--ink-border-subtle)]" : "bg-[var(--ink-seal)]",
                )}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ink-fg)]">{item.title}</span>
                  <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.time}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{item.body}</p>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
