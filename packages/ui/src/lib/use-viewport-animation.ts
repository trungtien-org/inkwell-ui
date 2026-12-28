import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether an element is visible in the viewport AND whether the user
 * prefers reduced motion. Used by procedural canvases (LivingBotanicalCanvas, etc.)
 * to freeze animations off-screen and honor accessibility preferences.
 */
export function useViewportAnimation(
  ref: RefObject<Element | null>,
  enabled = true,
): { active: boolean; reducedMotion: boolean; inView: boolean } {
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "80px 0px", threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return {
    active: enabled && inView && !reducedMotion,
    reducedMotion,
    inView,
  };
}
