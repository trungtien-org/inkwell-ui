import * as React from "react";
import {
  Button,
  FountainPenIcon,
  GlobeIcon,
  INKWELL_ROUGHNESS_LEVELS,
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

const NAV_ITEMS: { key: NavRouteKey; path: string }[] = [
  { key: "home", path: "/" },
  { key: "components", path: "/components" },
  { key: "blocks", path: "/blocks" },
  { key: "studios", path: "/studios" },
  { key: "templates", path: "/templates" },
  { key: "icons", path: "/icons" },
  { key: "skills", path: "/skills" },
  { key: "docs", path: "/docs" },
  { key: "releases", path: "/releases" },
];

function isNavActive(route: AppRoute, key: NavRouteKey): boolean {
  if (route.name === key) return true;
  if (key === "docs" && route.name === "doc-detail") return true;
  return false;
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
  syncQuery: (prefs: { theme: "ink" | "draft" | "watercolor" | "woodblock" | "chalk"; mode: "light" | "dark"; lang: Locale }) => void;
}) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    roughness,
    setRoughness,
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
    syncQuery({ theme, mode, lang: locale });
  }, [theme, mode, locale, syncQuery]);

  const cycleRoughness = () => {
    const idx = INKWELL_ROUGHNESS_LEVELS.indexOf(roughness);
    const next = INKWELL_ROUGHNESS_LEVELS[(idx + 1) % INKWELL_ROUGHNESS_LEVELS.length];
    setRoughness(next);
    playSound("toggle");
  };

  const openDetail = React.useCallback(
    (slug: string) => {
      playSound("page");
      navigate(`/docs/${slug}`);
    },
    [navigate, playSound],
  );

  const commandItems = React.useMemo(
    () => [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.key}`,
        label: t.nav[item.key],
        group: vi ? "Trang" : "Page",
        onSelect: () => navigate(item.path),
      })),
      ...INKWELL_THEMES.map((th) => ({
        id: `theme-${th}`,
        label: vi ? INKWELL_THEME_META[th].nameVi : INKWELL_THEME_META[th].name,
        group: vi ? "Chất liệu" : "Art Medium",
        onSelect: () => setTheme(th),
      })),
      {
        id: "toggle-mode",
        label:
          mode === "light"
            ? vi
              ? "Chuyển chế độ Tối"
              : "Switch to Dark Mode"
            : vi
              ? "Chuyển chế độ Sáng"
              : "Switch to Light Mode",
        group: vi ? "Giao diện" : "Appearance",
        onSelect: toggleMode,
      },
      {
        id: "toggle-lang",
        label: locale === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English",
        group: "Language",
        onSelect: () => setLocale(locale === "en" ? "vi" : "en"),
      },
      ...UI_SHOWCASE_ITEMS.map((item) => ({
        id: `ui-${item.slug}`,
        label: vi ? `${item.titleVi} (/docs/${item.slug})` : `${item.title} (/docs/${item.slug})`,
        group: vi ? "Component UI" : "Base UI",
        onSelect: () => navigate(`/docs/${item.slug}`),
      })),
      ...BLOCKS_SHOWCASE_ITEMS.map((item) => ({
        id: `block-${item.slug}`,
        label: vi ? `${item.titleVi} (/docs/${item.slug})` : `${item.title} (/docs/${item.slug})`,
        group: vi ? "Khối Minh Họa" : "Blocks",
        onSelect: () => navigate(`/docs/${item.slug}`),
      })),
    ],
    [t.nav, vi, mode, locale, navigate, setTheme, toggleMode, setLocale],
  );

  return (
    <div className="flex min-h-screen flex-col">
      {/* Skip-to-Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border-2 focus:border-[var(--ink-border)] focus:bg-[var(--ink-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)]"
      >
        {t.skipToContent}
      </a>

      {/* Sticky Sketchbook Top Bar */}
      <header className="sticky top-0 z-40 border-b-[length:var(--ink-stroke-width)] [border-bottom-style:var(--ink-frame-border-style)] border-[var(--ink-border)] bg-[var(--ink-bg)]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 xl:flex-nowrap">
            {/* Brand */}
            <button
              type="button"
              onClick={() => {
                playSound("page");
                navigate("/");
              }}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)] shadow-[2px_2px_0_var(--ink-shadow-color)]">
                <FountainPenIcon size={18} />
              </span>
              <div>
                <div className="ink-font-display text-lg font-bold leading-none text-[var(--ink-fg)]">
                  inkwell-ui
                </div>
                <div className="ink-font-hand text-xs text-[var(--ink-muted)]">
                  {t.brandSubtitle}
                </div>
              </div>
            </button>

            {/* Primary Nav with right-edge scroll fade hint on narrow screens */}
            <div className="relative order-3 w-full min-w-0 xl:order-2 xl:w-auto">
              <nav
                aria-label="Primary"
                className="flex items-center gap-0.5 overflow-x-auto pb-1 pr-6 xl:overflow-visible xl:pb-0 xl:pr-0"
              >
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(route, item.key);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-current={active ? "page" : undefined}
                      onClick={() => {
                        playSound("page");
                        navigate(item.path);
                      }}
                      className={`ink-font-display shrink-0 cursor-pointer px-2 py-1 text-xs font-medium transition-[background-color,color,border-color] [border-radius:var(--ink-radius-sm)] ${
                        active
                          ? "border border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)]"
                      }`}
                    >
                      {t.nav[item.key]}
                    </button>
                  );
                })}
              </nav>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-1 w-8 bg-gradient-to-l from-[var(--ink-bg)] to-transparent xl:hidden"
              />
            </div>

            {/* Utility Controls (Search available on Mobile 390px too!) */}
            <div className="order-2 flex items-center gap-1.5 xl:order-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCmdOpen(true)}
                aria-label={vi ? "Mở tìm kiếm nhanh" : "Open quick search"}
                title={vi ? "Tìm kiếm (⌘K)" : "Search (⌘K)"}
              >
                <SearchIcon size={14} />
                <Kbd className="hidden sm:inline-flex">⌘K</Kbd>
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={cycleRoughness}
                title={vi ? "Đổi độ phóng khoáng nét vẽ" : "Cycle stroke roughness"}
                className="hidden md:inline-flex"
              >
                {t.roughnessLabels[roughness]}
              </Button>

              <Button
                size="icon"
                variant="outline"
                aria-pressed={sound}
                onClick={() => setSound(!sound)}
                aria-label={sound ? "Mute paper foley" : "Enable paper foley"}
                title={sound ? "Sound On" : "Sound Off"}
              >
                {sound ? <VolumeIcon size={16} /> : <SoundOffIcon size={16} />}
              </Button>

              <Button
                size="icon"
                variant="outline"
                aria-pressed={mode === "dark"}
                onClick={() => {
                  toggleMode();
                  playSound("toggle");
                }}
                aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
                title={mode === "light" ? "Dark Mode" : "Light Mode"}
              >
                {mode === "light" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
              </Button>

              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setLocale(locale === "en" ? "vi" : "en");
                  playSound("page");
                }}
                aria-label="Toggle language"
              >
                <GlobeIcon size={14} />
                <span>{locale === "en" ? "VI" : "EN"}</span>
              </Button>
            </div>
          </div>

          {/* 5 Art Mediums Quick Switcher Strip */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={vi ? "Chọn chất liệu hội họa" : "Select art medium"}>
              {INKWELL_THEMES.map((id) => {
                const meta = INKWELL_THEME_META[id];
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTheme(id);
                      playSound();
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-[background-color,color,border-color] [border-radius:var(--ink-radius-pill)] ${
                      active
                        ? "border border-[var(--ink-border)] bg-[var(--ink-surface)] font-semibold text-[var(--ink-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)]"
                        : "border border-transparent text-[var(--ink-muted)] hover:border-[var(--ink-border-subtle)] hover:text-[var(--ink-fg)]"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)]"
                      style={{
                        backgroundColor:
                          id === "chalk"
                            ? mode === "dark"
                              ? "#162921"
                              : "#1c5c58"
                            : meta.swatches.accent,
                      }}
                    />
                    <span>{vi ? meta.nameVi : meta.name}</span>
                  </button>
                );
              })}
            </div>
            <span className="ink-font-mono hidden text-[11px] text-[var(--ink-muted)] xl:inline">
              data-inkwell-theme="{theme}" · mode="{mode}"
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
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

      {/* Sketchbook Footer */}
      <footer className="mt-12 border-t-[length:var(--ink-stroke-width)] border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div className="space-y-1">
            <div className="ink-font-display text-base font-bold">inkwell-ui</div>
            <p className="text-xs text-[var(--ink-muted)]">{t.footerNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => navigate("/icons")}
              className="cursor-pointer text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              {t.nav.icons}
            </button>
            <button
              type="button"
              onClick={() => navigate("/skills")}
              className="cursor-pointer text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              {t.nav.skills}
            </button>
            <button
              type="button"
              onClick={() => navigate("/releases")}
              className="cursor-pointer text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              {t.nav.releases}
            </button>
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
              Registry JSON
            </a>
            <a
              href={withBase("/llms.txt")}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
            >
              llms.txt
            </a>
            <WoodblockSeal text={"ĐÔNG\nHỒ"} size={40} />
          </div>
        </div>
      </footer>

      <InkCommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        items={commandItems}
        title={vi ? "Mục Lục Sổ Phác Thảo" : "Sketchbook Quick Index"}
        placeholder={vi ? "Tìm trang, component, chất liệu..." : "Jump to page, component, or art medium..."}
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
