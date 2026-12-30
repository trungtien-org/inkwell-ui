import * as React from "react";
import { cn } from "../lib/cn";
import { playInkSound, soundForTheme } from "../lib/sound";
import { InkwellSvgDefs } from "../lib/svg-filters";
import {
  ROUGHNESS_NUMERIC,
  type InkwellMode,
  type InkwellRoughness,
  type InkwellSoundKind,
  type InkwellTheme,
} from "../lib/types";

export interface InkwellContextValue {
  theme: InkwellTheme;
  setTheme: (theme: InkwellTheme) => void;
  mode: InkwellMode;
  setMode: (mode: InkwellMode) => void;
  toggleMode: () => void;
  roughness: InkwellRoughness;
  setRoughness: (roughness: InkwellRoughness) => void;
  roughnessValue: number;
  animatedStrokes: boolean;
  setAnimatedStrokes: (animated: boolean) => void;
  sound: boolean;
  setSound: (sound: boolean) => void;
  playSound: (kind?: InkwellSoundKind) => void;
}

const InkwellContext = React.createContext<InkwellContextValue | null>(null);

export interface InkwellProviderProps {
  children: React.ReactNode;
  defaultTheme?: InkwellTheme;
  theme?: InkwellTheme;
  onThemeChange?: (theme: InkwellTheme) => void;
  defaultMode?: InkwellMode;
  mode?: InkwellMode;
  onModeChange?: (mode: InkwellMode) => void;
  defaultRoughness?: InkwellRoughness;
  roughness?: InkwellRoughness;
  onRoughnessChange?: (roughness: InkwellRoughness) => void;
  defaultAnimatedStrokes?: boolean;
  animatedStrokes?: boolean;
  onAnimatedStrokesChange?: (animated: boolean) => void;
  defaultSound?: boolean;
  sound?: boolean;
  onSoundChange?: (sound: boolean) => void;
  /**
   * "root" applies data-inkwell-* attributes to document.documentElement.
   * "self" wraps children in a scoped div so multiple mediums can be previewed side-by-side.
   */
  target?: "root" | "self";
  /** Optional className applied when target="self" */
  className?: string;
  /** Optional localStorage prefix for persisting user theme & mode when target="root" */
  storageKey?: string;
}

export function InkwellProvider({
  children,
  defaultTheme = "ink",
  theme: controlledTheme,
  onThemeChange,
  defaultMode = "light",
  mode: controlledMode,
  onModeChange,
  defaultRoughness = "hand",
  roughness: controlledRoughness,
  onRoughnessChange,
  defaultAnimatedStrokes = true,
  animatedStrokes: controlledAnimated,
  onAnimatedStrokesChange,
  defaultSound = false,
  sound: controlledSound,
  onSoundChange,
  target = "root",
  className,
  storageKey,
}: InkwellProviderProps): React.ReactElement {
  const [internalTheme, setInternalTheme] = React.useState<InkwellTheme>(() => {
    if (storageKey && typeof window !== "undefined") {
      const saved = window.localStorage.getItem(`${storageKey}:theme`) as InkwellTheme | null;
      if (saved && ["ink", "draft", "watercolor", "woodblock", "chalk"].includes(saved)) {
        return saved;
      }
    }
    return defaultTheme;
  });

  const [internalMode, setInternalMode] = React.useState<InkwellMode>(() => {
    if (storageKey && typeof window !== "undefined") {
      const saved = window.localStorage.getItem(`${storageKey}:mode`) as InkwellMode | null;
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    }
    return defaultMode;
  });

  const [internalRoughness, setInternalRoughness] =
    React.useState<InkwellRoughness>(defaultRoughness);
  const [internalAnimated, setInternalAnimated] = React.useState<boolean>(defaultAnimatedStrokes);
  const [internalSound, setInternalSound] = React.useState<boolean>(defaultSound);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState<boolean>(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const theme = controlledTheme ?? internalTheme;
  const mode = controlledMode ?? internalMode;
  const roughness = controlledRoughness ?? internalRoughness;
  const animatedStrokes = (controlledAnimated ?? internalAnimated) && !prefersReducedMotion;
  const sound = controlledSound ?? internalSound;

  const setTheme = React.useCallback(
    (next: InkwellTheme) => {
      if (controlledTheme === undefined) setInternalTheme(next);
      onThemeChange?.(next);
      if (storageKey && typeof window !== "undefined") {
        window.localStorage.setItem(`${storageKey}:theme`, next);
      }
    },
    [controlledTheme, onThemeChange, storageKey],
  );

  const setMode = React.useCallback(
    (next: InkwellMode) => {
      if (controlledMode === undefined) setInternalMode(next);
      onModeChange?.(next);
      if (storageKey && typeof window !== "undefined") {
        window.localStorage.setItem(`${storageKey}:mode`, next);
      }
    },
    [controlledMode, onModeChange, storageKey],
  );

  const toggleMode = React.useCallback(() => {
    setMode(mode === "light" ? "dark" : "light");
  }, [mode, setMode]);

  const setRoughness = React.useCallback(
    (next: InkwellRoughness) => {
      if (controlledRoughness === undefined) setInternalRoughness(next);
      onRoughnessChange?.(next);
    },
    [controlledRoughness, onRoughnessChange],
  );

  const setAnimatedStrokes = React.useCallback(
    (next: boolean) => {
      if (controlledAnimated === undefined) setInternalAnimated(next);
      onAnimatedStrokesChange?.(next);
    },
    [controlledAnimated, onAnimatedStrokesChange],
  );

  const setSound = React.useCallback(
    (next: boolean) => {
      if (controlledSound === undefined) setInternalSound(next);
      onSoundChange?.(next);
    },
    [controlledSound, onSoundChange],
  );

  const playSound = React.useCallback(
    (kind?: InkwellSoundKind) => {
      playInkSound(kind ?? soundForTheme(theme), { enabled: sound, theme });
    },
    [sound, theme],
  );

  const prevAppearanceRef = React.useRef<{ theme: InkwellTheme; mode: InkwellMode } | null>(null);

  React.useEffect(() => {
    if (target !== "root" || typeof document === "undefined") return;
    const root = document.documentElement;
    const prev = prevAppearanceRef.current;
    const appearanceChanged = prev !== null && (prev.theme !== theme || prev.mode !== mode);
    prevAppearanceRef.current = { theme, mode };

    let raf1 = 0;
    let raf2 = 0;
    if (appearanceChanged) {
      root.setAttribute("data-inkwell-switching", "true");
    }

    root.setAttribute("data-inkwell-theme", theme);
    root.setAttribute("data-inkwell-mode", mode);
    root.setAttribute("data-inkwell-roughness", roughness);
    root.setAttribute("data-inkwell-animated", animatedStrokes ? "true" : "false");

    if (appearanceChanged && typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          root.removeAttribute("data-inkwell-switching");
        });
      });
    } else if (appearanceChanged) {
      root.removeAttribute("data-inkwell-switching");
    }

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [target, theme, mode, roughness, animatedStrokes]);

  const value = React.useMemo<InkwellContextValue>(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      roughness,
      setRoughness,
      roughnessValue: ROUGHNESS_NUMERIC[roughness],
      animatedStrokes,
      setAnimatedStrokes,
      sound,
      setSound,
      playSound,
    }),
    [
      theme,
      setTheme,
      mode,
      setMode,
      toggleMode,
      roughness,
      setRoughness,
      animatedStrokes,
      setAnimatedStrokes,
      sound,
      setSound,
      playSound,
    ],
  );

  if (target === "self") {
    return (
      <InkwellContext.Provider value={value}>
        <div
          data-inkwell-theme={theme}
          data-inkwell-mode={mode}
          data-inkwell-roughness={roughness}
          data-inkwell-animated={animatedStrokes ? "true" : "false"}
          className={cn("ink-paper text-[var(--ink-fg)]", className)}
        >
          {children}
        </div>
      </InkwellContext.Provider>
    );
  }

  return (
    <InkwellContext.Provider value={value}>
      <InkwellSvgDefs />
      {children}
    </InkwellContext.Provider>
  );
}

export function useInkwell(): InkwellContextValue {
  const ctx = React.useContext(InkwellContext);
  if (!ctx) {
    return {
      theme: "ink",
      setTheme: () => {},
      mode: "light",
      setMode: () => {},
      toggleMode: () => {},
      roughness: "hand",
      setRoughness: () => {},
      roughnessValue: ROUGHNESS_NUMERIC.hand,
      animatedStrokes: true,
      setAnimatedStrokes: () => {},
      sound: false,
      setSound: () => {},
      playSound: () => {},
    };
  }
  return ctx;
}
