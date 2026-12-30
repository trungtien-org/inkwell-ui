# Changelog

All notable changes to **Inkwell UI** are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [2.4.0] - 2026-12-30

### Added
- **12 Hand-Crafted Micro-Components (`packages/ui/src/components/`):** `SegmentedControl` (`segmented-control`), `NumberStepper` (`number-stepper`), `InkStatusDot` (`status-dot`), `CopyField` (`copy-field`), `InlineEdit` (`inline-edit`), `AvatarGroup` (`avatar-group`), `BrushRating` (`rating`), `SketchSparkline` (`sparkline`), `PigmentMeter` (`meter`), `SealHoldConfirm` (`hold-to-confirm`), `PigmentSwatchPicker` (`color-swatch-picker` with `PigmentSwatchOption` & `DEFAULT_INKWELL_PIGMENTS`), and `EmptyState` (`empty-state`) — bringing the registry to **114 items** (`113/113` live interactive demos + full Vitest unit tests).
- **CSS Craft & Motion Foundation (`tokens.css`, `themes/*.css`, `InkwellProvider`):** Per-medium motion timing tokens (`--ink-dur-fast/dur/slow/glide`), borderless `.ink-well` recessed surfaces, `.ink-values-scroll`, `.ink-tabular`, `.ink-touch` (`>=44px` coarse pointer targets), `.ink-fold` (`grid-template-rows` disclosures), and 1-frame `[data-inkwell-switching="true"]` transition suppression.

### Changed
- **Accessibility, Responsive & Surface Overhaul:** Crisp `:focus-visible` outlines with background halo across all 10 medium × mode pairs; removed `focus-visible:outline-none` on `Input`/`Textarea`; mobile form controls `>= 16px`; `100svh`/`100dvh` + `overflow-x: clip`; compact single-line mobile sticky header (`<=136px`); Hero `[text-wrap:balance]` + tight `DoodleUnderline` + `CopyField`; `ShowcaseCard` border reduction (`<=2` layers) & smooth `.ink-fold` disclosure; `SegmentedControl` & `EmptyState` integrated across Showcase and `TemplateSumiDevStudio`.
- **Zero-Issue Checkers & Alignment:** Fixed fractional pixels (`1.5px -> 2px` in `tokens.css` & `toggle-group.tsx`), added explicit `width`/`height` on `Avatar`, removed `min-w-[560px]` from `ComponentDetailPage` Props table, and reached **0 issues across 7/7 strict UI checkers** on both `packages/ui/src` and `apps/web/src`.

## [2.3.0] - 2026-12-29

### Added
- **Direct Competitor Study (`docs/competitor-study.md`):** Firsthand visual & architectural analysis of `doodle-kit` (`Cahier`, `Ardoise`, `Croquis`), `Looseleaf`, `t3code-sumi-classic`, `Sketchbook UI Kit`, and `Rough.js` with zero copied third-party code or assets.
- **`sketchCircleLoop()` & `DoodleCircle`:** Deterministic 1.12-turn hand-circled emphasis loop with natural pen tail overlap exported from `sketch-engine.ts` and `doodle-annotations.tsx`.
- **New `DoodleUnderline` variants:** `chalk-double` (twin offset chalkboard strokes) and `highlighter` (soft angled organic brush sweep).
- **`.ink-sumi-rule` utility:** Vermilion-to-subtle-ink hairline section divider inspired by East Asian Sumi print craft.

### Changed
- **Organic Sketch Engine & Tactile Motion:** Refined wrist asymmetry in `buildSingleLine()`, added subtle hover/focus stroke settle on `SketchBox`, `DoodleUnderline`, and `DoodleCircle` — strictly disabled under `prefers-reduced-motion: reduce` and `data-inkwell-animated="false"`.
- **Sumi-e Calm Tonal Depth (`ink.css` & `TemplateSumiDevStudio`):** Warmed `ink` Light (`#FBF8F1` kozo ivory / `#161310` sumi charcoal) and Dark (`#131110` warm sumi night) tokens to eliminate cool grey casts, and upgraded `TemplateSumiDevStudio` with a handscroll file sidebar, vermilion active-file indicator, mineral-pigment status badges, prompt slip, `DoodleCircle` verification badge, and tactile vermilion `Seal & Verify` action.
- **Flagship Documentation Rewrite (`README.md`, `packages/ui/README.md`, `packages/cli/README.md`):** Fresh `v2.3.0` visually verified showcase screenshots (`docs/screenshots/`), complete 102-item catalog linked directly to `/docs/:slug`, AI-Native CLI/MCP/Skills guide, Sketch Engine benchmarks, and Sister Libraries directory across `trungtien-org`.

## [2.2.0] - 2026-12-29

### Added
- **Full SPA Documentation Router** (`apps/web/src/lib/router.ts` + `public/404.html`): shareable URLs with `pushState`/`replaceState` sync for `/`, `/components`, `/blocks`, `/docs`, `/docs/:slug`, `/studios`, `/templates`, `/icons`, `/skills`, `/releases`, and a dedicated `NotFoundPage` powered by `Sketch404`.
- **Component Detail Pages (`/docs/:slug`)**: live interactive preview with local 5-Medium × Light/Dark switcher, auto-extracted TypeScript Props API table (`props-manifest.json`), working `npx shadcn@latest add` command, JSX snippet, accessibility notes, and prev/next pagination.
- **Dedicated `/icons`, `/skills`, and `/releases` pages**: searchable 65-icon gallery with size selector & click-to-copy JSX, interactive 8 AI skills explorer, and release timeline.
- **`TemplateSumiDevStudio` (`template-sumi-dev`)**: Sumi-e ink-wash minimalist IDE & code review studio inspired by Sumi, registered in `/r/template-sumi-dev.json` and live in `/templates` and `/blocks` (total **102 registry items**, 101/101 live).
- **Standalone CLI `diff` command & bundled offline assets**: `packages/cli/dist/assets/` bundles all 102 registry JSON files, `llms.txt`, and 8 AI skills (plus GitHub Pages remote fallback) so CLI & stdio MCP run 100% outside the monorepo.
- **Non-preflight CSS export**: `@trungtien-org/inkwell-ui/theme.css` alongside `styles.css`.
- **SEO & Metadata**: `favicon.svg`, `og.png` (1200×630), OpenGraph/Twitter meta tags, canonical link, `robots.txt`, and auto-generated `sitemap.xml`.
- **Registry Integrity Verifier (`scripts/verify-registry-integrity.mjs`)**: enforces 0 relative `../` imports, 100% full HTTPS URL `registryDependencies`, explicit file `target`s, and inferred npm `dependencies`.

### Changed
- **Package Scope & Version Alignment (`2.2.0`)**: renamed packages to `@trungtien-org/inkwell-ui` and `@trungtien-org/inkwell-ui-cli`, added MIT `LICENSE` to both packages, and synced `2.2.0` across all workspaces, MCP `serverInfo`, `skills/catalog.json`, `llms.txt`, and `README.md`.
- **Working-First Installation Docs**: promoted `npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/<slug>.json` to #1 across Hero, Docs, ComponentDetail, ShowcaseCard, README, and `llms.txt`, with transparent notice that `@trungtien-org/*` packages are currently distributed via GitHub / local tarball (not yet published to `npmjs.org`).
- **Chalk Light vs Chalk Dark Separation**: redesigned `chalk` Light into a sunlit warm limestone plaster wall (`#F3EFE6`) with charcoal & mineral-teal chalk strokes (WCAG AA >= 4.5:1), cleanly distinct from `chalk` Dark (`#162921` moss-green classroom blackboard).
- **Knowns UI Skills Compliance (0 issues)**: resolved all findings across `knu-surface-theming`, `knu-alignment`, `knu-accessibility`, `knu-data-presentation`, and `knu-motion-choreography` on both `packages/ui/src` and `apps/web/src`.
- **Accessibility, Reduced Motion & i18n VI**: added skip-to-content link, `aria-current="page"`, `aria-pressed`, universal `--ink-ring` `:focus-visible` outlines, live `prefers-reduced-motion: reduce` reflection in `InkwellProvider`, minimum `11px` typography ladder, mobile search button, VI `locale`/`labels` support in key blocks, and non-truncating Vietnamese medium card footers.

## [2.1.0] - 2026-12-29

### Changed
- Overhauled all 5 art mediums (`ink`, `draft`, `watercolor`, `woodblock`, `chalk`) with pure CSS custom-property isolation for nested `<InkwellProvider target="self">` stages and native medium vignettes.

## [2.0.0] - 2026-12-28

### Added
- Reached 101 registry items (54 UI + 46 blocks + 1 style), 65 custom organic SVG icons, and 100% live interactive showcase coverage with `verify-showcase-coverage.mjs`.

## [1.0.0] - 2026-12-28

### Added
- Initial release with deterministic Mulberry32 sketch engine, Web Audio paper foley, 3 interactive art studios, 3 full-app templates, CLI, stdio MCP server, and 8 AI skills.
