/**
 * @registry name="form-field" type="ui" title="FormField, PasswordInput, SearchInput & NumberInput" description="Accessible form field wrapper with hand-drawn error notes, plus PasswordInput, SearchInput, and tactile stepper NumberInput." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon, EyeIcon, EyeOffIcon, MinusIcon, PlusIcon, SearchIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { Input, type InputProps } from "./input";
import { Label } from "./label";

export interface FormFieldProps {
  id?: string;
  label: React.ReactNode;
  required?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required,
  description,
  error,
  children,
  className,
}: FormFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={fieldId} requiredMark={required}>
        {label}
      </Label>
      <div>{children}</div>
      {error ? (
        <p role="alert" className="ink-font-hand text-xs font-medium text-[var(--ink-danger)]">
          ✎ {error}
        </p>
      ) : description ? (
        <p className="text-xs text-[var(--ink-muted)]">{description}</p>
      ) : null}
    </div>
  );
}

export interface PasswordInputProps extends Omit<InputProps, "type"> {}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);
    return (
      <div className="relative">
        <Input
          ref={ref}
          type={visible ? "text" : "password"}
          className={cn("pr-10", className)}
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
        >
          {visible ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export interface SearchInputProps extends InputProps {
  onClear?: () => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onClear, ...props }, ref) => (
    <div className="relative">
      <SearchIcon
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]"
      />
      <Input ref={ref} value={value} className={cn("pl-9 pr-8", className)} {...props} />
      {value && onClear ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={onClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
        >
          <CloseIcon size={13} />
        </button>
      ) : null}
    </div>
  ),
);
SearchInput.displayName = "SearchInput";

export interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange?: (val: number) => void;
  className?: string;
}

export function NumberInput({
  value: controlledValue,
  defaultValue = 1,
  min = 0,
  max = 100,
  step = 1,
  unit,
  onChange,
  className,
}: NumberInputProps) {
  const { playSound } = useInkwell();
  const [internal, setInternal] = React.useState(defaultValue);
  const val = controlledValue ?? internal;

  const commit = (next: number) => {
    const clamped = Math.max(min, Math.min(max, Number(next.toFixed(4))));
    playSound("pen");
    if (controlledValue === undefined) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div
      className={cn(
        "ink-inset inline-flex h-10 items-center overflow-hidden p-0.5",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease"
        disabled={val <= min}
        onClick={() => commit(val - step)}
        className="ink-interactive inline-flex h-8 w-8 items-center justify-center bg-[var(--ink-surface)] disabled:opacity-40 [border-radius:var(--ink-radius-sm)]"
      >
        <MinusIcon size={14} />
      </button>
      <div className="flex min-w-[68px] items-center justify-center gap-1 px-2 text-sm font-semibold tabular-nums">
        <span>{val}</span>
        {unit ? <span className="text-xs font-normal text-[var(--ink-muted)]">{unit}</span> : null}
      </div>
      <button
        type="button"
        aria-label="Increase"
        disabled={val >= max}
        onClick={() => commit(val + step)}
        className="ink-interactive inline-flex h-8 w-8 items-center justify-center bg-[var(--ink-surface)] disabled:opacity-40 [border-radius:var(--ink-radius-sm)]"
      >
        <PlusIcon size={14} />
      </button>
    </div>
  );
}
