/**
 * @registry name="ink-command-palette" type="block" title="InkCommandPalette" description="Sketchbook index command palette dialog with keyboard search and instant navigation." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/dialog";
import { Input } from "../components/input";
import { Kbd } from "../components/kbd";
import { SearchIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export interface CommandPaletteItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface InkCommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandPaletteItem[];
  placeholder?: string;
  title?: string;
}

export function InkCommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = "Search sketchbook...",
  title = "Sketchbook Index",
}: InkCommandPaletteProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        (i.group && i.group.toLowerCase().includes(q)),
    );
  }, [items, query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-5">
        <DialogHeader className="pb-2">
          <DialogTitle className="text-base">{title}</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <SearchIcon
            size={16}
            className="pointer-events-none absolute top-3 left-3 text-[var(--ink-muted)]"
          />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="pl-9"
          />
        </div>
        <div className="mt-3 max-h-64 space-y-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="ink-font-hand py-6 text-center text-sm text-[var(--ink-muted)]">
              No matching entries found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect();
                  onOpenChange(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors [border-radius:var(--ink-radius-sm)] hover:bg-[var(--ink-wash-a)]",
                )}
              >
                <div>
                  <span className="font-medium text-[var(--ink-fg)]">{item.label}</span>
                  {item.group ? (
                    <span className="ml-2 text-xs text-[var(--ink-muted)]">· {item.group}</span>
                  ) : null}
                </div>
                {item.shortcut ? <Kbd>{item.shortcut}</Kbd> : null}
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
