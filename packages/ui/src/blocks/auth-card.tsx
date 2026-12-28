/**
 * @registry name="auth-card" type="block" title="AuthCard" description="Woodblock-sealed Sign In / Sign Up card with hand-drawn inputs, password visibility toggle, mode switch, and instant validation." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { FormField, PasswordInput } from "../components/form-field";
import { Input } from "../components/input";
import { Separator } from "../components/separator";
import { CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { WoodblockSeal } from "./woodblock-seal";

export interface AuthCardProps extends React.HTMLAttributes<HTMLDivElement> {
  onAuthSubmit?: (payload: { mode: "signin" | "signup"; email: string }) => void;
}

export function AuthCard({ onAuthSubmit, className, ...props }: AuthCardProps) {
  const { playSound } = useInkwell();
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [email, setEmail] = React.useState("artisan@inkwell.dev");
  const [password, setPassword] = React.useState("dongho-giay-diep");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    playSound("stamp");
    setSubmitted(true);
    onAuthSubmit?.({ mode, email });
    window.setTimeout(() => setSubmitted(false), 1800);
  };

  return (
    <div className={cn("ink-frame ink-wash mx-auto w-full max-w-md space-y-4 p-5", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="ink-font-display text-xl font-bold">
            {mode === "signin" ? "Enter the Atelier" : "Open Your Sketchbook"}
          </h4>
          <p className="text-xs text-[var(--ink-muted)]">
            {mode === "signin"
              ? "Sign in with your studio seal & ink pass."
              : "Create a free creative workspace in seconds."}
          </p>
        </div>
        <WoodblockSeal text={"MỰC\nẤN"} size={48} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <FormField label="Studio Email" required>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@studio.vn"
          />
        </FormField>

        <FormField label="Passphrase" required>
          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </FormField>

        <Button type="submit" variant="primary" className="w-full">
          {submitted ? <CheckIcon size={15} /> : null}
          <span>
            {submitted
              ? "Stamped & Authenticated!"
              : mode === "signin"
                ? "Sign In"
                : "Create Account"}
          </span>
        </Button>
      </form>

      <Separator label="or continue with" />

      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" size="sm" onClick={() => playSound()}>
          GitHub
        </Button>
        <Button variant="outline" size="sm" onClick={() => playSound()}>
          Passkey
        </Button>
      </div>

      <p className="text-center text-xs text-[var(--ink-muted)]">
        {mode === "signin" ? "New to Inkwell? " : "Already have a studio? "}
        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="cursor-pointer font-semibold text-[var(--ink-accent)] underline underline-offset-4"
        >
          {mode === "signin" ? "Create sketchbook" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
