/**
 * @registry name="inline-edit" type="ui" title="InlineEdit" description="Click-to-edit inline sketchbook text field with ruled underline, Enter commit, and Escape cancel." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon, CloseIcon, EditIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface InlineEditProps {
  value?: string;
  defaultValue?: string;
  onSave?: (nextValue: string) => void;
  placeholder?: string;
  label?: string;
  editLabel?: string;
  saveLabel?: string;
  cancelLabel?: string;
  allowEmpty?: boolean;
  disabled?: boolean;
  saveOnBlur?: boolean;
  className?: string;
}

export function InlineEdit({
  value: controlledValue,
  defaultValue = "",
  onSave,
  placeholder = "Click to edit...",
  label,
  editLabel = "Edit",
  saveLabel = "Save",
  cancelLabel = "Cancel",
  allowEmpty = false,
  disabled = false,
  saveOnBlur = true,
  className,
}: InlineEditProps) {
  const { playSound } = useInkwell();
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const current = controlledValue ?? internalValue;
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const cancellingRef = React.useRef(false);

  React.useEffect(() => {
    if (!editing) setDraft(current);
  }, [current, editing]);

  React.useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const startEdit = () => {
    if (disabled) return;
    setDraft(current);
    cancellingRef.current = false;
    setEditing(true);
  };

  const commit = () => {
    const trimmed = draft.trim();
    if (!allowEmpty && trimmed.length === 0) {
      setDraft(current);
      setEditing(false);
      return;
    }
    if (trimmed !== current) {
      if (controlledValue === undefined) setInternalValue(trimmed);
      playSound("nib");
      onSave?.(trimmed);
    }
    setEditing(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const cancel = () => {
    cancellingRef.current = true;
    setDraft(current);
    setEditing(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    }
  };

  return (
    <div className={cn("inline-flex w-full min-w-0 max-w-full flex-col gap-1", className)}>
      {label ? <span className="text-xs font-medium text-[var(--ink-muted)]">{label}</span> : null}

      {editing ? (
        <div className="flex min-h-9 w-full min-w-0 items-center gap-1.5">
          <input
            ref={inputRef}
            type="text"
            value={draft}
            placeholder={placeholder}
            aria-label={label ?? editLabel}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              if (!saveOnBlur || cancellingRef.current) {
                cancellingRef.current = false;
                return;
              }
              commit();
            }}
            className="min-w-0 flex-1 border-b-2 border-[var(--ink-accent)] bg-[var(--ink-surface)] px-1.5 py-1 text-base leading-snug text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2 sm:text-sm"
          />
          <button
            type="button"
            aria-label={saveLabel}
            onMouseDown={(e) => e.preventDefault()}
            onClick={commit}
            className="ink-touch inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)] active:scale-[0.94]"
          >
            <CheckIcon size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={cancelLabel}
            onMouseDown={(e) => {
              e.preventDefault();
              cancellingRef.current = true;
            }}
            onClick={cancel}
            className="ink-touch inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] [border-radius:var(--ink-radius-sm)] hover:text-[var(--ink-fg)] active:scale-[0.94]"
          >
            <CloseIcon size={14} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          onClick={startEdit}
          aria-label={`${editLabel}: ${current || placeholder}`}
          className={cn(
            "group inline-flex min-h-9 w-fit max-w-full min-w-0 cursor-pointer items-center gap-2 border-b-2 border-dashed border-[var(--ink-border-subtle)] px-1 py-1 text-left text-base leading-snug transition-[border-color,background-color] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)] sm:text-sm",
            "hover:border-[var(--ink-accent)] hover:bg-[var(--ink-paper-tint)] disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          <span className={cn("min-w-0 truncate", current ? "text-[var(--ink-fg)]" : "italic text-[var(--ink-muted)]")}>
            {current || placeholder}
          </span>
          <EditIcon
            size={13}
            aria-hidden="true"
            className="shrink-0 text-[var(--ink-muted)] opacity-70 transition-opacity duration-[var(--ink-dur-fast)] group-hover:text-[var(--ink-accent)] group-hover:opacity-100 [@media(hover:hover)]:opacity-45"
          />
        </button>
      )}
    </div>
  );
}
