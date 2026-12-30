import * as React from "react";
import {
  FountainPenIcon,
  GlobeIcon,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  InkCommandPalette,
  InkwellProvider,
  Kbd,
  MoonIcon,
  SearchIcon,
  SoundOffIcon,
  SunIcon,
  ToastProvider,
  VolumeIcon,
  WoodblockSeal,
  useInkwell,
  type InkwellTheme,
} from "inkwell-ui";
import { BLOCKS_SHOWCASE_ITEMS } from "./data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "./data/ui-showcase";
import { COPY, type Locale, type NavRouteKey } from "./i18n";
import { readInitialPreferences, useRouter, withBase, type AppRoute } from "./lib/router";
import { ComponentDetailPage } from "./pages/ComponentDetailPage";
import { IconsPage } from "./pages/IconsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ReleasesPage } from "./pages/ReleasesPage";
import { SkillsPage } from "./pages/SkillsPage";
import { BlocksSection } from "./sections/BlocksSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { DocsSection } from "./sections/DocsSection";
import { OverviewSection } from "./sections/OverviewSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";

const PRIMARY_NAV_ITEMS: { key: NavRouteKey; path: string }[] = [
  { key: "home", path: "/" },
  { key: "components", path: "/components" },
  { key: "blocks", path: "/blocks" },
  { key: "studios", path: "/studios" },
  { key: "templates", path: "/templates" },
  { key: "docs", path: "/docs" },
];

const ALL_NAV_ITEMS: { key: NavRouteKey; path: string }[] = [
  ...PRIMARY_NAV_ITEMS,
  { key: "icons", path: "/icons" },
  { key: "skills", path: "/skills" },
  { key: "releases", path: "/releases" },
];

const SHORT_MEDIUM: Record<InkwellTheme, { en: string; vi: string }> = {
  ink: { en: "Ink", vi: "Mực" },
  draft: { en: "Draft", vi: "Phác thảo" },
  watercolor: { en: "Wash", vi: "Màu nước" },
  woodblock: { en: "Woodblock", vi: "Đông Hồ" },
  chalk: { en: "Chalk", vi: "Phấn" },
};

function isNavActive(route: AppRoute, key: NavRouteKey): boolean {
  if (route.name === key) return true;
  if (key === "docs" && (route.name === "doc-detail" || route.name === "icons" || route.name === "skills" || route.name === "releases")) {
    return true;
  }
  return false;
}

function getRouteMeta(route: AppRoute, locale: Locale): { title: string; canonicalPath: string } {
  const vi = locale === "vi";
  switch (route.name) {
    case "components":
      return {
        title: vi ? "Sổ Mẫu Component — Inkwell UI" : "Component Catalog — Inkwell UI",
        canonicalPath: "/components/",
      };
    case "blocks":
      return {
        title: vi ? "Khối Minh Họa & Ứng Dụng — Inkwell UI" : "Illustrated Blocks — Inkwell UI",
        canonicalPath: "/blocks/",
      };
    case "studios":
      return {
        title: vi ? "Xưởng Vẽ Tương Tác — Inkwell UI" : "Art Studios — Inkwell UI",
        canonicalPath: "/studios/",
      };
    case "templates":
      return {
        title: vi ? "Mẫu Ứng Dụng — Inkwell UI" : "Application Templates — Inkwell UI",
        canonicalPath: "/templates/",
      };
    case "icons":
      return {
        title: vi ? "65 Biểu Tượng Vẽ Tay — Inkwell UI" : "65 Hand-Drawn Icons — Inkwell UI",
        canonicalPath: "/icons/",
      };
    case "skills":
      return {
        title: vi ? "Kỹ Năng AI & MCP — Inkwell UI" : "AI Skills & MCP — Inkwell UI",
        canonicalPath: "/skills/",
      };
    case "docs":
      return {
        title: vi ? "Tài Liệu & Cài Đặt — Inkwell UI" : "Documentation & Install — Inkwell UI",
        canonicalPath: "/docs/",
      };
    case "releases":
      return {
        title: vi ? "Lịch Sử Phát Hành — Inkwell UI" : "Releases — Inkwell UI",
        canonicalPath: "/releases/",
      };
    case "doc-detail": {
      const found =
        UI_SHOWCASE_ITEMS.find((i) => i.slug === route.slug) ??
        BLOCKS_SHOWCASE_ITEMS.find((i) => i.slug === route.slug);
      const label =
        route.slug === "inkwell-styles"
          ? vi
            ? "Hệ Thống Token & 5 Chất Liệu"
            : "Theme Styles & Tokens"
          : found
            ? vi
              ? found.titleVi
              : found.title
            : route.slug;
      return {
        title: `${label} — Inkwell UI`,
        canonicalPath: `/docs/${encodeURIComponent(route.slug)}/`,
      };
    }
    case "not-found":
      return {
        title: vi ? "404 · Không tìm thấy trang — Inkwell UI" : "404 · Page Not Found — Inkwell UI",
        canonicalPath: route.pathname,
      };
    case "home":
    default:
      return {
        title: vi
          ? "Inkwell UI — Sổ Ký Họa Giao Diện Vẽ Tay cho React 19"
          : "Inkwell UI — Field Sketchbook UI Library for React 19",
        canonicalPath: "/",
      };
  }
}

function ShowcaseShell({
  locale,
  setLocale,
  route,
  navigate,
  syncQuery,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
  route: AppRoute;
  navigate: (path: string) => void;
  syncQuery: (prefs: { theme: InkwellTheme; mode: "light" | "dark"; lang: Locale }) => void;
}) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    sound,
    setSound,
    playSound,
  } = useInkwell();
  const [cmdOpen, setCmdOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  React.useEffect(() => {
    const { title, canonicalPath } = getRouteMeta(route, locale);
    document.title = title;
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (link) {
      const origin = "https://trungtien-org.github.io";
      const base = withBase(canonicalPath);
      link.href = base.startsWith("/inkwell-ui") ? `${origin}${base}` : `${origin}/inkwell-ui${canonicalPath}`;
    }
  }, [route, locale]);

  React.useEffect(() => {
    syncQuery({ theme, mode, lang: locale });
  }, [theme, mode, locale, syncQuery]);

  const openDetail = React.useCallback(
    (slug: string) => {
      playSound("page");
      navigate(`/docs/${slug}`);
    },
    [navigate, playSound],
  );

  const commandItems = React.useMemo(
    () => [
      ...ALL_NAV_ITEMS.map((item) => ({
        id: `nav-${item.key}`,
        label: t.nav[item.key],
        group: vi ? "Trang" : "Pages",
        onSelect: () => navigate(item.path),
      })),
      ...INKWELL_THEMES.map((th) => ({
        id: `theme-${th}`,
        label: vi ? INKWELL_THEME_META[th].nameVi : INKWELL_THEME_META[th].name,
        group: vi ? "Chất liệu" : "Art Mediums",
        onSelect: () => setTheme(th),
      })),
      {
        id: "toggle-mode",
        label:
          mode === "light"
            ? vi
              ? "Chuyển sang Chế độ Tối"
              : "Switch to Dark Mode"
            : vi
              ? "Chuyển sang Chế độ Sáng"
              : "Switch to Light Mode",
        group: vi ? "Giao diện" : "Appearance",
        onSelect: toggleMode,
      },
      {
        id: "toggle-lang",
        label: locale === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English",
        group: vi ? "Ngôn ngữ" : "Language",
        onSelect: () => setLocale(locale === "en" ? "vi" : "en"),
      },
      {
        id: "style-inkwell-styles",
        label: vi ? "Hệ Thống Token & 5 Chất Liệu (/docs/inkwell-styles)" : "Theme Styles & Tokens (/docs/inkwell-styles)",
        group: vi ? "Nền tảng" : "Styles",
        onSelect: () => navigate("/docs/inkwell-styles"),
      },
      ...UI_SHOWCASE_ITEMS.map((item) => ({
        id: `ui-${item.slug}`,
        label: vi ? `${item.titleVi} — ${item.slug}` : `${item.title} — ${item.slug}`,
        group: vi ? "Sổ Mẫu UI" : "UI Catalog",
        onSelect: () => navigate(`/docs/${item.slug}`),
      })),
      ...BLOCKS_SHOWCASE_ITEMS.map((item) => ({
        id: `block-${item.slug}`,
        label: vi ? `${item.titleVi} — ${item.slug}` : `${item.title} — ${item.slug}`,
        group: vi ? "Khối Minh Họa" : "Blocks",
        onSelect: () => navigate(`/docs/${item.slug}`),
      })),
    ],
    [t.nav, vi, mode, locale, navigate, setTheme, toggleMode, setLocale],
  );

  return (
    <div className="flex min-h-[100svh] min-h-[100dvh] flex-col">
      {/* Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border-2 focus:border-[var(--ink-border)] focus:bg-[var(--ink-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)]"
      >
        {t.skipToContent}
      </a>

      {/* Clean Single-Row Desktop / Compact 2-Row Mobile Header (<= 96px on 390px!) */}
      <header className="sticky top-0 z-40 border-b border-[var(--ink-border-subtle)] bg-[var(--ink-bg)]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-3 py-2 sm:px-6 sm:py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 lg:flex-nowrap">
            {/* Brand */}
            <a
              href={withBase("/")}
              onClick={(e) => {
                e.preventDefault();
                playSound("page");
                navigate("/");
              }}
              className="flex shrink-0 items-center gap-2 text-left no-underline"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)]">
                <FountainPenIcon size={15} aria-hidden="true" />
              </span>
              <span className="ink-font-serif text-base font-bold tracking-tight text-[var(--ink-fg)]">
                inkwell-ui
              </span>
            </a>

            {/* Primary Navigation — 6 clear destinations with right-edge fade hint on narrow screens */}
            <div className="relative order-3 w-full min-w-0 lg:order-2 lg:w-auto">
              <nav
                aria-label={vi ? "Điều hướng chính" : "Primary navigation"}
                className="flex items-center gap-0.5 overflow-x-auto pr-6 pb-0.5 lg:overflow-visible lg:pr-0 lg:pb-0"
              >
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = isNavActive(route, item.key);
                  return (
                    <a
                      key={item.key}
                      href={withBase(item.path)}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        playSound("page");
                        navigate(item.path);
                      }}
                      className={`ink-touch inline-flex min-h-[30px] shrink-0 items-center px-2.5 py-1 text-xs font-medium no-underline transition-colors [border-radius:var(--ink-radius-sm)] sm:text-[13px] ${
                        active
                          ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--ink-surface-alt)] hover:text-[var(--ink-fg)]"
                      }`}
                    >
                      {t.nav[item.key]}
                    </a>
                  );
                })}
              </nav>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 w-7 bg-gradient-to-l from-[var(--ink-bg)] to-transparent lg:hidden"
              />
            </div>

            {/* Compact Utility Controls + Inline 5-Medium Pigment Dots */}
            <div className="order-2 flex shrink-0 items-center gap-1.5 lg:order-3">
              {/* Compact 5-Medium Pigment Dot Switcher (no second header row!) */}
              <div
                role="group"
                aria-label={vi ? "Chọn chất liệu" : "Select art medium"}
                className="hidden items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-1.5 py-1 [border-radius:var(--ink-radius-pill)] sm:inline-flex"
              >
                {INKWELL_THEMES.map((id) => {
                  const meta = INKWELL_THEME_META[id];
                  const active = theme === id;
                  const swatch =
                    id === "chalk"
                      ? mode === "dark"
                        ? "#ffe07d"
                        : "#1c5c58"
                      : id === "ink" && mode === "dark"
                        ? "#f4efe5"
                        : meta.swatches.accent;
                  const label = vi ? meta.nameVi : meta.name;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      aria-label={label}
                      title={label}
                      onClick={() => {
                        setTheme(id);
                        playSound("toggle");
                      }}
                      className={`inline-flex h-5 cursor-pointer items-center gap-1 rounded-full transition-all ${
                        active
                          ? "bg-[var(--ink-surface-alt)] px-2 text-[11px] font-semibold text-[var(--ink-fg)] ring-1 ring-[var(--ink-border)]"
                          : "w-5 justify-center hover:scale-110"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/20"
                        style={{ backgroundColor: swatch }}
                      />
                      {active ? <span className="hidden xl:inline">{SHORT_MEDIUM[id][locale]}</span> : null}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label={vi ? "Tìm nhanh (⌘K)" : "Quick search (⌘K)"}
                title={vi ? "Tìm nhanh (⌘K)" : "Quick search (⌘K)"}
                className="ink-touch inline-flex h-8 cursor-pointer items-center gap-1.5 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2 text-xs text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)]"
              >
                <SearchIcon size={14} aria-hidden="true" />
                <Kbd className="hidden md:inline-flex">⌘K</Kbd>
              </button>

              <button
                type="button"
                aria-pressed={sound}
                onClick={() => setSound(!sound)}
                aria-label={sound ? (vi ? "Tắt âm thanh giấy bút" : "Mute paper foley") : vi ? "Bật âm thanh giấy bút" : "Enable paper foley"}
                title={sound ? (vi ? "Âm thanh: Bật" : "Sound: On") : vi ? "Âm thanh: Tắt" : "Sound: Off"}
                className="hidden h-8 w-8 cursor-pointer items-center justify-center border border-transparent text-[var(--ink-muted)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border-subtle)] hover:text-[var(--ink-fg)] md:inline-flex"
              >
                {sound ? <VolumeIcon size={14} aria-hidden="true" /> : <SoundOffIcon size={14} aria-hidden="true" />}
              </button>

              <button
                type="button"
                aria-pressed={mode === "dark"}
                onClick={() => {
                  toggleMode();
                  playSound("toggle");
                }}
                aria-label={mode === "light" ? (vi ? "Chuyển chế độ Tối" : "Switch to dark mode") : vi ? "Chuyển chế độ Sáng" : "Switch to light mode"}
                title={mode === "light" ? (vi ? "Chế độ Tối" : "Dark mode") : vi ? "Chế độ Sáng" : "Light mode"}
                className="ink-touch inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)]"
              >
                {mode === "light" ? <MoonIcon size={14} aria-hidden="true" /> : <SunIcon size={14} aria-hidden="true" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLocale(locale === "en" ? "vi" : "en");
                  playSound("page");
                }}
                aria-label={locale === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English"}
                className="ink-touch inline-flex h-8 cursor-pointer items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2 text-xs font-semibold text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)]"
              >
                <GlobeIcon size={13} aria-hidden="true" />
                <span>{locale === "en" ? "VI" : "EN"}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {route.name === "home" ? <OverviewSection locale={locale} onNavigate={navigate} /> : null}
        {route.name === "components" ? (
          <ComponentsSection locale={locale} onOpenDetail={openDetail} />
        ) : null}
        {route.name === "blocks" ? (
          <BlocksSection locale={locale} onOpenDetail={openDetail} />
        ) : null}
        {route.name === "studios" ? <StudiosSection locale={locale} /> : null}
        {route.name === "templates" ? <TemplatesSection locale={locale} /> : null}
        {route.name === "icons" ? <IconsPage locale={locale} /> : null}
        {route.name === "skills" ? <SkillsPage locale={locale} /> : null}
        {route.name === "docs" ? <DocsSection locale={locale} onNavigate={navigate} /> : null}
        {route.name === "doc-detail" ? (
          <ComponentDetailPage slug={route.slug} locale={locale} onNavigate={navigate} />
        ) : null}
        {route.name === "releases" ? <ReleasesPage locale={locale} /> : null}
        {route.name === "not-found" ? (
          <NotFoundPage pathname={route.pathname} locale={locale} onNavigate={navigate} />
        ) : null}
      </main>

      {/* Calm Sketchbook Footer */}
      <footer className="mt-14 border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div className="space-y-1">
            <div className="ink-font-serif text-base font-bold text-[var(--ink-fg)]">inkwell-ui</div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--ink-muted)]">{t.footerNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            {(["icons", "skills", "releases", "docs"] as const).map((key) => {
              const path = key === "docs" ? "/docs" : `/${key}`;
              return (
                <a
                  key={key}
                  href={withBase(path)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(path);
                  }}
                  className="text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
                >
                  {t.nav[key]}
                </a>
              );
            })}
            <a
              href="https://github.com/trungtien-org/inkwell-ui"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              GitHub
            </a>
            <a
              href={withBase("/r/registry.json")}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              registry.json
            </a>
            <a
              href={withBase("/llms.txt")}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              llms.txt
            </a>
            <WoodblockSeal text={"ĐÔNG\nHỒ"} size={36} />
          </div>
        </div>
      </footer>

      <InkCommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        items={commandItems}
        title={vi ? "Mục Lục Sổ Ký Họa" : "Sketchbook Quick Index"}
        placeholder={vi ? "Tìm trang, nút bấm, chất liệu..." : "Jump to component, block, or medium..."}
      />
    </div>
  );
}

export function App() {
  const initial = React.useMemo(() => readInitialPreferences(), []);
  const [locale, setLocale] = React.useState<Locale>(initial.lang);
  const { route, navigate, syncQuery } = useRouter();

  return (
    <InkwellProvider defaultTheme={initial.theme} defaultMode={initial.mode}>
      <ToastProvider>
        <ShowcaseShell
          locale={locale}
          setLocale={setLocale}
          route={route}
          navigate={navigate}
          syncQuery={syncQuery}
        />
      </ToastProvider>
    </InkwellProvider>
  );
}

export default App;
