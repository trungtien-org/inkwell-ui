/**
 * @registry name="context-menu" type="ui" title="ContextMenu & Menubar" description="Right-click ink-framed context menu and classic sketchbook studio Menubar with keyboard shortcuts, checkable items, and destructive actions." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface ContextMenuItemDef {
  id: string;
  label: string;
  shortcut?: string;
  checked?: boolean;
  destructive?: boolean;
  separatorBefore?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: ContextMenuItemDef[];
  children: React.ReactNode;
  className?: string;
}

export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const { playSound } = useInkwell();
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!pos) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof MouseEvent && menuRef.current?.contains(e.target as Node)) return;
      setPos(null);
    };
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", close);
    };
  }, [pos]);

  return (
    <div
      className={cn("relative", className)}
      onContextMenu={(e) => {
        e.preventDefault();
        playSound("page");
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        setPos({
          x: Math.min(e.clientX, vw - 220),
          y: Math.min(e.clientY, vh - 240),
        });
      }}
    >
      {children}
      {pos ? (
        <div
          ref={menuRef}
          role="menu"
          style={{ left: pos.x, top: pos.y }}
          className="ink-frame fixed z-50 min-w-[205px] p-1.5"
        >
          {items.map((item) => (
            <React.Fragment key={item.id}>
              {item.separatorBefore ? (
                <div className="my-1 border-t border-dashed border-[var(--ink-border-subtle)]" />
              ) : null}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  playSound();
                  item.onSelect?.();
                  setPos(null);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-3 px-2.5 py-1.5 text-left text-sm transition-colors disabled:opacity-40 [border-radius:var(--ink-radius-sm)]",
                  item.destructive
                    ? "text-[var(--ink-danger)] hover:bg-[var(--ink-danger)]/10"
                    : "text-[var(--ink-fg)] hover:bg-[var(--ink-wash-a)]",
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex w-3.5 items-center justify-center">
                    {item.checked ? <CheckIcon size={13} /> : null}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.shortcut}
                  </span>
                ) : null}
              </button>
            </React.Fragment>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface MenubarMenu {
  id: string;
  label: string;
  items: ContextMenuItemDef[];
}

export interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  menus: MenubarMenu[];
}

export function Menubar({ menus, className, ...props }: MenubarProps) {
  const { playSound } = useInkwell();
  const [openId, setOpenId] = React.useState<string | null>(null);
  const barRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div
      ref={barRef}
      role="menubar"
      className={cn(
        "ink-surface inline-flex items-center gap-1 px-1.5 py-1 text-sm",
        className,
      )}
      {...props}
    >
      {menus.map((menu) => {
        const isOpen = openId === menu.id;
        return (
          <div key={menu.id} className="relative">
            <button
              type="button"
              role="menuitem"
              aria-expanded={isOpen}
              onClick={() => {
                playSound("page");
                setOpenId(isOpen ? null : menu.id);
              }}
              onMouseEnter={() => {
                if (openId && openId !== menu.id) setOpenId(menu.id);
              }}
              className={cn(
                "ink-font-display cursor-pointer px-2.5 py-1 text-xs font-semibold transition-colors [border-radius:var(--ink-radius-sm)]",
                isOpen
                  ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                  : "text-[var(--ink-fg)] hover:bg-[var(--ink-paper-tint)]",
              )}
            >
              {menu.label}
            </button>

            {isOpen ? (
              <div
                role="menu"
                className="ink-frame absolute left-0 top-full z-50 mt-1.5 min-w-[195px] p-1.5"
              >
                {menu.items.map((item) => (
                  <React.Fragment key={item.id}>
                    {item.separatorBefore ? (
                      <div className="my-1 border-t border-dashed border-[var(--ink-border-subtle)]" />
                    ) : null}
                    <button
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      onClick={() => {
                        playSound();
                        item.onSelect?.();
                        setOpenId(null);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 px-2.5 py-1.5 text-left text-xs transition-colors [border-radius:var(--ink-radius-sm)]",
                        item.destructive
                          ? "text-[var(--ink-danger)] hover:bg-[var(--ink-danger)]/10"
                          : "hover:bg-[var(--ink-wash-a)]",
                      )}
                    >
                      <span>{item.label}</span>
                      {item.shortcut ? (
                        <span className="ink-font-mono text-[10px] text-[var(--ink-muted)]">
                          {item.shortcut}
                        </span>
                      ) : null}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
