import * as React from "react";
import { INKWELL_THEMES, type InkwellMode, type InkwellTheme } from "inkwell-ui";
import type { Locale } from "../i18n";

export type AppRoute =
  | { name: "home" }
  | { name: "components" }
  | { name: "blocks" }
  | { name: "docs" }
  | { name: "doc-detail"; slug: string }
  | { name: "studios" }
  | { name: "templates" }
  | { name: "icons" }
  | { name: "skills" }
  | { name: "releases" }
  | { name: "not-found"; pathname: string };

const SPA_REDIRECT_KEY = "inkwell:spa-redirect";

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || "/";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

export function withBase(routePath: string): string {
  const base = getBasePath();
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
  if (!base || base === "/") return normalized;
  return normalized === "/" ? `${base}/` : `${base}${normalized}`;
}

export function stripBase(pathname: string): string {
  const base = getBasePath();
  if (base && base !== "/" && pathname.startsWith(base)) {
    const rest = pathname.slice(base.length);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

export function restoreSpaRedirect(): void {
  if (typeof window === "undefined") return;
  try {
    const saved = window.sessionStorage.getItem(SPA_REDIRECT_KEY);
    if (saved) {
      window.sessionStorage.removeItem(SPA_REDIRECT_KEY);
      if (saved.startsWith("/")) {
        window.history.replaceState(null, "", saved);
      }
    }
  } catch {
    // ignore storage restrictions
  }
}

export function parseRoute(pathname: string, search = ""): AppRoute {
  const clean = stripBase(pathname).replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);

  // Backward compatibility for legacy ?tab=... query links on root path
  if (clean === "/") {
    const tab = params.get("tab");
    if (tab === "components") return { name: "components" };
    if (tab === "blocks") return { name: "blocks" };
    if (tab === "studios") return { name: "studios" };
    if (tab === "templates") return { name: "templates" };
    if (tab === "docs") return { name: "docs" };
    if (tab === "icons") return { name: "icons" };
    if (tab === "skills") return { name: "skills" };
    if (tab === "releases") return { name: "releases" };
    return { name: "home" };
  }

  if (clean === "/components") return { name: "components" };
  if (clean === "/blocks") return { name: "blocks" };
  if (clean === "/docs") return { name: "docs" };
  if (clean.startsWith("/docs/")) {
    const slug = decodeURIComponent(clean.slice("/docs/".length)).split("/")[0];
    if (slug) return { name: "doc-detail", slug };
  }
  if (clean === "/studios") return { name: "studios" };
  if (clean === "/templates") return { name: "templates" };
  if (clean === "/icons") return { name: "icons" };
  if (clean === "/skills") return { name: "skills" };
  if (clean === "/releases") return { name: "releases" };

  return { name: "not-found", pathname: clean };
}

export function readInitialPreferences(): {
  theme: InkwellTheme;
  mode: InkwellMode;
  lang: Locale;
} {
  if (typeof window === "undefined") {
    return { theme: "ink", mode: "light", lang: "en" };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme") as InkwellTheme | null;
  const rawMode = params.get("mode") as InkwellMode | null;
  const rawLang = params.get("lang") as Locale | null;

  return {
    theme: rawTheme && INKWELL_THEMES.includes(rawTheme) ? rawTheme : "ink",
    mode: rawMode === "dark" || rawMode === "light" ? rawMode : "light",
    lang: rawLang === "vi" || rawLang === "en" ? rawLang : "en",
  };
}

export function buildUrl(
  routePath: string,
  prefs?: { theme?: InkwellTheme; mode?: InkwellMode; lang?: Locale },
): string {
  const baseUrl = withBase(routePath);
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  params.delete("tab");
  if (prefs?.theme) params.set("theme", prefs.theme);
  if (prefs?.mode) params.set("mode", prefs.mode);
  if (prefs?.lang) params.set("lang", prefs.lang);
  const qs = params.toString();
  return qs ? `${baseUrl}?${qs}` : baseUrl;
}

export function useRouter() {
  const [route, setRoute] = React.useState<AppRoute>(() => {
    if (typeof window === "undefined") return { name: "home" };
    restoreSpaRedirect();
    return parseRoute(window.location.pathname, window.location.search);
  });

  React.useEffect(() => {
    const onPop = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = React.useCallback(
    (
      routePath: string,
      opts?: { replace?: boolean; prefs?: { theme?: InkwellTheme; mode?: InkwellMode; lang?: Locale } },
    ) => {
      if (typeof window === "undefined") return;
      const nextUrl = buildUrl(routePath, opts?.prefs);
      if (opts?.replace) {
        window.history.replaceState(null, "", nextUrl);
      } else {
        window.history.pushState(null, "", nextUrl);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setRoute(parseRoute(window.location.pathname, window.location.search));
    },
    [],
  );

  const syncQuery = React.useCallback(
    (prefs: { theme: InkwellTheme; mode: InkwellMode; lang: Locale }) => {
      if (typeof window === "undefined") return;
      const currentPath = stripBase(window.location.pathname);
      const nextUrl = buildUrl(currentPath, prefs);
      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (nextUrl !== currentFull) {
        window.history.replaceState(null, "", nextUrl);
      }
    },
    [],
  );

  return { route, navigate, syncQuery };
}
