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
  type InkwellMode,
  type InkwellTheme,
} from "inkwell-ui";
import { COPY, type Locale, type NavTab } from "./i18n";
import { BLOCKS_SHOWCASE_ITEMS } from "./data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "./data/ui-showcase";
import { BlocksSection } from "./sections/BlocksSection";
import { ComponentsSection } from "./sections/ComponentsSection";
import { DocsSection } from "./sections/DocsSection";
import { OverviewSection } from "./sections/OverviewSection";
import { StudiosSection } from "./sections/StudiosSection";
import { TemplatesSection } from "./sections/TemplatesSection";

const TABS: NavTab[] = ["overview", "components", "blocks", "studios", "templates", "docs"];

function readInitialQuery() {
  if (typeof window === "undefined") {
    return {
      theme: "ink" as InkwellTheme,
      mode: "light" as InkwellMode,
      lang: "en" as Locale,
      tab: "overview" as NavTab,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get("theme") as InkwellTheme | null;
  const rawMode = params.get("mode") as InkwellMode | null;
  const rawLang = params.get("lang") as Locale | null;
  const rawTab = params.get("tab") as NavTab | null;

  return {
    theme: rawTheme && INKWELL_THEMES.includes(rawTheme) ? rawTheme : "ink",
    mode: rawMode === "dark" || rawMode === "light" ? rawMode : "light",
    lang: rawLang === "vi" || rawLang === "en" ? rawLang : "en",
    tab: rawTab && TABS.includes(rawTab) ? rawTab : "overview",
  };
}

function ShowcaseShell({
  locale,
  setLocale,
  activeTab,
  setActiveTab,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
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

  const cycleRoughness = () => {
    const idx = INKWELL_ROUGHNESS_LEVELS.indexOf(roughness);
    const next = INKWELL_ROUGHNESS_LEVELS[(idx + 1) % INKWELL_ROUGHNESS_LEVELS.length];
    setRoughness(next);
    playSound("toggle");
  };

  const commandItems = React.useMemo(
    () => [
      ...TABS.map((tab) => ({
        id: `tab-${tab}`,
        label: t.nav[tab],
        group: vi ? "Trang" : "Section",
        onSelect: () => setActiveTab(tab),
      })),
      ...INKWELL_THEMES.map((th) => ({
        id: `theme-${th}`,
        label: vi ? INKWELL_THEME_META[th].nameVi : INKWELL_THEME_META[th].name,
        group: vi ? "Chất liệu" : "Art Medium",
        onSelect: () => setTheme(th),
      })),
      {
        id: "toggle-mode",
        label: mode === "light" ? (vi ? "Chuyển chế độ Tối" : "Switch to Dark Mode") : vi ? "Chuyển chế độ Sáng" : "Switch to Light Mode",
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
        label: vi ? `${item.titleVi} (${item.slug})` : `${item.title} (${item.slug})`,
        group: vi ? "Component UI" : "Base UI",
        onSelect: () => {
          setActiveTab("components");
          window.setTimeout(() => {
            document.getElementById(`item-${item.slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 60);
        },
      })),
      ...BLOCKS_SHOWCASE_ITEMS.map((item) => ({
        id: `block-${item.slug}`,
        label: vi ? `${item.titleVi} (${item.slug})` : `${item.title} (${item.slug})`,
        group: vi ? "Khối Minh Họa" : "Blocks",
        onSelect: () => {
          setActiveTab("blocks");
          window.setTimeout(() => {
            document.getElementById(`item-${item.slug}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 60);
        },
      })),
    ],
    [t.nav, vi, mode, locale, setActiveTab, setTheme, toggleMode, setLocale],
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Sketchbook Top Bar */}
      <header className="sticky top-0 z-40 border-b-[length:var(--ink-stroke-width)] [border-bottom-style:var(--ink-frame-border-style)] border-[var(--ink-border)] bg-[var(--ink-bg)]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand */}
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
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

            {/* Primary Nav */}
            <nav aria-label="Primary" className="order-3 flex w-full items-center gap-0.5 overflow-x-auto pb-0.5 lg:order-2 lg:w-auto lg:pb-0">
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      playSound("page");
                      setActiveTab(tab);
                    }}
                    className={`ink-font-display shrink-0 cursor-pointer px-2.5 py-1.5 text-[13px] font-medium transition-all [border-radius:var(--ink-radius-sm)] ${
                      active
                        ? "border border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)]"
                    }`}
                  >
                    {t.nav[tab]}
                  </button>
                );
              })}
            </nav>

            {/* Utility Controls */}
            <div className="order-2 flex items-center gap-1.5 lg:order-3">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCmdOpen(true)}
                className="hidden sm:inline-flex"
                aria-label="Search"
              >
                <SearchIcon size={14} />
                <Kbd>⌘K</Kbd>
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
                onClick={() => setSound(!sound)}
                aria-label={sound ? "Mute paper foley" : "Enable paper foley"}
                title={sound ? "Sound On" : "Sound Off"}
              >
                {sound ? <VolumeIcon size={16} /> : <SoundOffIcon size={16} />}
              </Button>

              <Button
                size="icon"
                variant="outline"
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
            <div className="flex flex-wrap items-center gap-1.5">
              {INKWELL_THEMES.map((id) => {
                const meta = INKWELL_THEME_META[id];
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTheme(id);
                      playSound();
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-all [border-radius:var(--ink-radius-pill)] ${
                      active
                        ? "border border-[var(--ink-border)] bg-[var(--ink-surface)] text-[var(--ink-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)] font-semibold"
                        : "border border-transparent text-[var(--ink-muted)] hover:border-[var(--ink-border-subtle)] hover:text-[var(--ink-fg)]"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)]"
                      style={{
                        backgroundColor:
                          id === "chalk" ? meta.swatches.paper : meta.swatches.accent,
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
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === "overview" ? (
          <OverviewSection locale={locale} onNavigate={setActiveTab} />
        ) : null}
        {activeTab === "components" ? <ComponentsSection locale={locale} /> : null}
        {activeTab === "blocks" ? <BlocksSection locale={locale} /> : null}
        {activeTab === "studios" ? <StudiosSection locale={locale} /> : null}
        {activeTab === "templates" ? <TemplatesSection locale={locale} /> : null}
        {activeTab === "docs" ? <DocsSection locale={locale} /> : null}
      </main>

      {/* Sketchbook Footer */}
      <footer className="mt-12 border-t-[length:var(--ink-stroke-width)] border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div className="space-y-1">
            <div className="ink-font-display text-base font-bold">inkwell-ui</div>
            <p className="text-xs text-[var(--ink-muted)]">{t.footerNote}</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://github.com/trungtien-org/inkwell-ui"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] hover:text-[var(--ink-accent)] underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href="./r/registry.json"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] hover:text-[var(--ink-accent)] underline underline-offset-4"
            >
              Registry JSON
            </a>
            <a
              href="./llms.txt"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink-muted)] hover:text-[var(--ink-accent)] underline underline-offset-4"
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
        placeholder={vi ? "Tìm trang, chất liệu hội họa..." : "Jump to section or art medium..."}
      />
    </div>
  );
}

export function App() {
  const initial = React.useMemo(() => readInitialQuery(), []);
  const [locale, setLocale] = React.useState<Locale>(initial.lang);
  const [activeTab, setActiveTab] = React.useState<NavTab>(initial.tab);

  return (
    <InkwellProvider defaultTheme={initial.theme} defaultMode={initial.mode}>
      <ToastProvider>
        <ShowcaseShell
          locale={locale}
          setLocale={setLocale}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </ToastProvider>
    </InkwellProvider>
  );
}

export default App;
