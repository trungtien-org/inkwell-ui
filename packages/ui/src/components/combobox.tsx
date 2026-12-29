/**
 * @registry name="combobox" type="ui" title="Combobox" description="Searchable single or multi-select sketchbook combobox with grouped options, watercolor tag chips, clear button, and keyboard navigation." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon, ChevronDownIcon, CloseIcon, SearchIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface ComboboxOption {
  value: string;
  label: string;
  group?: string;
  hint?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  multiple?: boolean;
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox({
  options,
  multiple = false,
  value: controlledValue,
  onChange,
  placeholder = "Select pigment or medium...",
  searchPlaceholder = "Type to filter...",
  emptyText = "No matching items.",
  className,
}: ComboboxProps) {
  const { playSound } = useInkwell();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [internal, setInternal] = React.useState<string[]>(() =>
    Array.isArray(controlledValue)
      ? controlledValue
      : controlledValue
        ? [controlledValue]
        : [],
  );
  const containerRef = React.useRef<HTMLDivElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => searchInputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  const selectedList = React.useMemo<string[]>(() => {
    if (controlledValue === undefined) return internal;
    return Array.isArray(controlledValue)
      ? controlledValue
      : controlledValue
        ? [controlledValue]
        : [];
  }, [controlledValue, internal]);

  React.useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.group && o.group.toLowerCase().includes(q)) ||
        (o.hint && o.hint.toLowerCase().includes(q)),
    );
  }, [options, query]);

  const toggleOption = (val: string) => {
    playSound("pen");
    if (multiple) {
      const next = selectedList.includes(val)
        ? selectedList.filter((v) => v !== val)
        : [...selectedList, val];
      if (controlledValue === undefined) setInternal(next);
      onChange?.(next);
    } else {
      const next = [val];
      if (controlledValue === undefined) setInternal(next);
      onChange?.(val);
      setOpen(false);
    }
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (controlledValue === undefined) setInternal([]);
    onChange?.(multiple ? [] : "");
  };

  const optionMap = React.useMemo(
    () => new Map(options.map((o) => [o.value, o])),
    [options],
  );

  const toggleOpen = () => setOpen((o) => !o);
  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((o) => !o);
    }
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        tabIndex={0}
        onKeyDown={handleTriggerKeyDown}
        onClick={toggleOpen}
        className="ink-inset flex min-h-10 cursor-pointer flex-wrap items-center justify-between gap-1.5 px-3 py-1.5 text-sm"
      >
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {selectedList.length === 0 ? (
            <span className="text-[var(--ink-muted)]">{placeholder}</span>
          ) : multiple ? (
            selectedList.map((val) => {
              const opt = optionMap.get(val);
              return (
                <span
                  key={val}
                  className="inline-flex items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-wash-a)] px-2 py-0.5 text-xs font-medium [border-radius:var(--ink-radius-pill)]"
                >
                  {opt?.label ?? val}
                  <button
                    type="button"
                    aria-label={`Remove ${opt?.label ?? val}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleOption(val);
                    }}
                    className="cursor-pointer opacity-70 hover:opacity-100"
                  >
                    <CloseIcon size={11} />
                  </button>
                </span>
              );
            })
          ) : (
            <span className="font-medium text-[var(--ink-fg)]">
              {optionMap.get(selectedList[0])?.label ?? selectedList[0]}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-[var(--ink-muted)]">
          {selectedList.length > 0 ? (
            <button
              type="button"
              aria-label="Clear selection"
              onClick={clearAll}
              className="cursor-pointer p-0.5 hover:text-[var(--ink-fg)]"
            >
              <CloseIcon size={13} />
            </button>
          ) : null}
          <ChevronDownIcon size={15} className={cn("transition-transform", open && "rotate-180")} />
        </div>
      </div>

      {open ? (
        <div
          role="listbox"
          className="ink-frame absolute left-0 right-0 z-50 mt-1.5 overflow-hidden p-2"
        >
          <div className="mb-2 flex items-center gap-2 border-b border-dashed border-[var(--ink-border-subtle)] px-2 pb-1.5">
            <SearchIcon size={14} className="text-[var(--ink-muted)]" />
            <input
              ref={searchInputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-sm text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]"
            />
          </div>

          <div className="max-h-52 space-y-0.5 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-2 py-4 text-center text-xs text-[var(--ink-muted)]">
                {emptyText}
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = selectedList.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => toggleOption(opt.value)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left text-sm transition-colors [border-radius:var(--ink-radius-sm)]",
                      isSelected
                        ? "bg-[var(--ink-wash-a)] font-semibold text-[var(--ink-accent)]"
                        : "hover:bg-[var(--ink-paper-tint)]",
                    )}
                  >
                    <span className="flex flex-col">
                      <span>{opt.label}</span>
                      {opt.hint ? (
                        <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                          {opt.hint}
                        </span>
                      ) : null}
                    </span>
                    {isSelected ? <CheckIcon size={14} /> : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
