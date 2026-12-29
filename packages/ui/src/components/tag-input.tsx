/**
 * @registry name="tag-input" type="ui" title="TagInput" description="Interactive watercolor-tinted tag chip input with Enter/comma creation, Backspace deletion, and quick suggestion pills." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  maxTags?: number;
  className?: string;
}

const WASH_CLASSES = [
  "bg-[var(--ink-wash-a)]",
  "bg-[var(--ink-wash-b)]",
  "bg-[var(--ink-wash-c)]",
];

export function TagInput({
  value: controlledValue,
  defaultValue = ["Đông Hồ", "Watercolor"],
  onChange,
  placeholder = "Add pigment tag & press Enter...",
  suggestions = [],
  maxTags = 12,
  className,
}: TagInputProps) {
  const { playSound } = useInkwell();
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");
  const tags = controlledValue ?? internal;

  const commit = (next: string[]) => {
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean || tags.includes(clean) || tags.length >= maxTags) return;
    playSound("brush");
    commit([...tags, clean]);
    setDraft("");
  };

  const removeTag = (tag: string) => {
    playSound("page");
    commit(tags.filter((t) => t !== tag));
  };

  const unusedSuggestions = suggestions.filter((s) => !tags.includes(s));

  return (
    <div className={cn("space-y-2", className)}>
      <div className="ink-inset flex min-h-11 flex-wrap items-center gap-1.5 p-2 focus-within:border-[var(--ink-accent)] focus-within:bg-[var(--ink-surface)]">
        {tags.map((tag, idx) => (
          <span
            key={tag}
            className={cn(
              "inline-flex items-center gap-1 border border-[var(--ink-border-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-pill)]",
              WASH_CLASSES[idx % WASH_CLASSES.length],
            )}
          >
            <span>{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => removeTag(tag)}
              className="cursor-pointer opacity-70 hover:opacity-100"
            >
              <CloseIcon size={11} />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addTag(draft);
            } else if (e.key === "Backspace" && !draft && tags.length > 0) {
              removeTag(tags[tags.length - 1]);
            }
          }}
          placeholder={tags.length >= maxTags ? "Max tags reached" : placeholder}
          disabled={tags.length >= maxTags}
          className="min-w-[140px] flex-1 bg-transparent px-1 text-sm text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]"
        />
      </div>

      {unusedSuggestions.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="ink-font-hand text-xs text-[var(--ink-muted)]">+ Quick add:</span>
          {unusedSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              className="cursor-pointer border border-dashed border-[var(--ink-border-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)] hover:border-[var(--ink-accent)] hover:text-[var(--ink-accent)] [border-radius:var(--ink-radius-pill)]"
            >
              + {s}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
