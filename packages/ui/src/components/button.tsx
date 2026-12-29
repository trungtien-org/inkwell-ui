/**
 * @registry name="button" type="ui" title="Button & InkRippleButton" description="Hand-drawn tactile button with ink-drop ripple, pigment wash, stamp, and ghost variants." dependencies="class-variance-authority, clsx, tailwind-merge"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

const buttonVariants = cva(
  "ink-btn ink-interactive relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium select-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] [border-radius:var(--ink-radius-sm)] shadow-[var(--ink-shadow-offset-x)_var(--ink-shadow-offset-y)_0_var(--ink-shadow-color)]",
        secondary:
          "bg-[var(--ink-secondary)] text-[var(--ink-secondary-fg)] border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] [border-radius:var(--ink-radius-sm)] shadow-[var(--ink-shadow-offset-x)_var(--ink-shadow-offset-y)_0_var(--ink-shadow-color)]",
        outline:
          "bg-[var(--ink-surface)] text-[var(--ink-fg)] border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] [border-radius:var(--ink-radius-sm)] shadow-[var(--ink-shadow-offset-x)_var(--ink-shadow-offset-y)_0_var(--ink-shadow-color)] hover:bg-[var(--ink-surface-alt)]",
        wash:
          "ink-wash bg-[var(--ink-surface)] text-[var(--ink-fg)] border-[length:var(--ink-stroke-width)] border-[var(--ink-border-subtle)] [border-radius:var(--ink-radius-md)] hover:border-[var(--ink-border)]",
        seal:
          "bg-[var(--ink-seal)] text-[var(--ink-seal-fg)] border-[2px] border-[var(--ink-seal)] [border-radius:var(--ink-radius-sm)] shadow-[2px_2px_0_var(--ink-shadow-color)] font-serif tracking-wide",
        ghost:
          "bg-transparent text-[var(--ink-fg)] border border-transparent [border-radius:var(--ink-radius-sm)] hover:bg-[var(--ink-paper-tint)] hover:border-[var(--ink-border-subtle)]",
        danger:
          "bg-[var(--ink-danger)] text-[var(--ink-danger-fg)] border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] [border-radius:var(--ink-radius-sm)] shadow-[var(--ink-shadow-offset-x)_var(--ink-shadow-offset-y)_0_var(--ink-shadow-color)]",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Enable organic ink-drop ripple animation on click */
  inkRipple?: boolean;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, inkRipple = true, onClick, children, ...props }, ref) => {
    const { playSound } = useInkwell();
    const [ripples, setRipples] = React.useState<RippleItem[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      playSound(variant === "seal" ? "stamp" : undefined);
      if (inkRipple) {
        const rect = e.currentTarget.getBoundingClientRect();
        const item = {
          id: Date.now() + Math.random(),
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
        setRipples((prev) => [...prev.slice(-3), item]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== item.id));
        }, 540);
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type={props.type ?? "button"}
        data-variant={variant ?? "outline"}
        className={cn(buttonVariants({ variant, size }), className)}
        onClick={handleClick}
        {...props}
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            aria-hidden="true"
            className="ink-ripple-dot"
            style={{ left: r.x, top: r.y }}
          />
        ))}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </button>
    );
  },
);
Button.displayName = "Button";

export const InkRippleButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", inkRipple = true, ...props }, ref) => (
    <Button ref={ref} variant={variant} inkRipple={inkRipple} {...props} />
  ),
);
InkRippleButton.displayName = "InkRippleButton";

export { buttonVariants };
