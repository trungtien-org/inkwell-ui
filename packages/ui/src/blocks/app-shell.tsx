/**
 * @registry name="app-shell" type="block" title="AppShell" description="Creative sketchbook application layout shell with collapsible sidebar, topbar, active page selector, and canvas stage." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { ChevronLeftIcon, ChevronRightIcon, FountainPenIcon } from "../icons";
import { cn } from "../lib/cn";

export interface AppShellNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  brand?: string;
  navItems?: AppShellNavItem[];
  activeId?: string;
  onSelectNav?: (id: string) => void;
  topbarSlot?: React.ReactNode;
  children?: React.ReactNode;
}

const DEFAULT_NAV: AppShellNavItem[] = [
  { id: "canvas", label: "Studio Canvas", badge: "Live" },
  { id: "pigments", label: "Mineral Pigments" },
  { id: "plates", label: "Woodblock Plates", badge: "4" },
  { id: "exports", label: "Press Proofs" },
];

export function AppShell({
  brand = "Atelier Studio",
  navItems = DEFAULT_NAV,
  activeId: controlledId,
  onSelectNav,
  topbarSlot,
  children,
  className,
  ...props
}: AppShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [internalId, setInternalId] = React.useState(navItems[0]?.id ?? "canvas");
  const activeId = controlledId ?? internalId;

  const select = (id: string) => {
    if (controlledId === undefined) setInternalId(id);
    onSelectNav?.(id);
  };

  return (
    <div
      className={cn(
        "ink-frame flex min-h-[280px] overflow-hidden",
        className,
      )}
      {...props}
    >
      <aside
        className={cn(
          "flex shrink-0 flex-col justify-between border-r border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] p-3 transition-[width,background-color]",
          collapsed ? "w-16" : "w-52",
        )}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-2 overflow-hidden">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)]">
                <FountainPenIcon size={14} />
              </span>
              {!collapsed ? (
                <span className="ink-font-display truncate text-sm font-bold">{brand}</span>
              ) : null}
            </span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => select(item.id)}
                  title={item.label}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs font-medium [border-radius:var(--ink-radius-sm)]",
                    active
                      ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                      : "text-[var(--ink-fg)] hover:bg-[var(--ink-paper-tint)]",
                  )}
                >
                  <span className="truncate">{collapsed ? item.label.slice(0, 2) : item.label}</span>
                  {!collapsed && item.badge ? (
                    <Badge variant={active ? "default" : "wash"} className="py-0 text-[11px]">
                      {item.badge}
                    </Badge>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <Button
          size="sm"
          variant="ghost"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="w-full justify-center"
        >
          {collapsed ? <ChevronRightIcon size={14} /> : <ChevronLeftIcon size={14} />}
          {!collapsed ? <span>Collapse</span> : null}
        </Button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-4 py-2.5">
          <div className="ink-font-display text-sm font-bold">
            {navItems.find((i) => i.id === activeId)?.label ?? "Workspace"}
          </div>
          {topbarSlot ?? <Badge variant="wash">Auto-saved · Giấy Điệp</Badge>}
        </header>
        <div className="ink-wash flex-1 p-4">
          {children ?? (
            <p className="text-sm text-[var(--ink-muted)]">
              Active sketchbook canvas for <strong>{activeId}</strong>. Switch sidebar sections or collapse the rail.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
