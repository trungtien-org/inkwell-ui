<div align="center">

# `inkwell-ui`

**Hand-Drawn Ink, Architectural Draft, Cold-Press Watercolor, Vietnamese Đông Hồ Woodblock & Atelier Chalk UI Library for React 19 & Tailwind CSS v4.**

*Thư viện giao diện vẽ tay & minh họa thủ công cho React 19 và Tailwind CSS v4 — một API thống nhất chuyển hóa tức thì qua 5 chất liệu hội họa × Sáng/Tối, tôn vinh giấy điệp Mộc bản Đông Hồ và chuẩn typography tiếng Việt.*

<p>
  <a href="./CHANGELOG.md"><img src="https://img.shields.io/badge/version-v2.4.0-b83324?style=flat-square" alt="Version v2.4.0" /></a>
  <a href="https://github.com/trungtien-org/inkwell-ui/actions/workflows/ci.yml"><img src="https://github.com/trungtien-org/inkwell-ui/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/trungtien-org/inkwell-ui/actions/workflows/pages.yml"><img src="https://github.com/trungtien-org/inkwell-ui/actions/workflows/pages.yml/badge.svg" alt="Deploy Pages" /></a>
  <a href="https://trungtien-org.github.io/inkwell-ui/r/registry.json"><img src="https://img.shields.io/badge/shadcn_registry-114_items-161310?style=flat-square" alt="114 Registry Items" /></a>
  <a href="https://trungtien-org.github.io/inkwell-ui/icons"><img src="https://img.shields.io/badge/hand--drawn_icons-65_SVGs-1c5c58?style=flat-square" alt="65 Hand-Drawn SVG Icons" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-161310?style=flat-square&logo=react&logoColor=61dafb" alt="React 19" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-0f4c5c?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-8b3e2f?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <a href="https://trungtien-org.github.io/inkwell-ui/"><strong>Live Showcase</strong></a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/components">Components</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/blocks">Illustrated Blocks</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/studios">Art Studios</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/templates">App Templates</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/icons">65 Icons</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/skills">8 AI Skills</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/r/registry.json">Registry JSON</a> ·
  <a href="https://trungtien-org.github.io/inkwell-ui/llms.txt">llms.txt</a> ·
  <a href="./docs/competitor-study.md">Competitor Study</a> ·
  <a href="./CHANGELOG.md">Changelog</a>
</p>

</div>

---

Strictly **non-pixel**: zero pixel art, zero stepped corners, zero CRT scanlines. Built on a zero-dependency deterministic Mulberry32 sketchy Bézier engine (`sketch-engine.ts`), SVG watercolor & woodblock filters, zero-asset Web Audio paper foley, `@base-ui/react` accessible primitives, and verified Vietnamese diacritic typography.

## Visual Showcase (`v2.4.0`)

### Hero — Vietnamese Đông Hồ Woodblock (`woodblock` · Light · VI) & Warm Sumi Ink (`ink` · Light · EN)

| Đông Hồ Woodblock (*Giấy Điệp* · VI) | Warm Fountain / Sumi Ink (EN) |
|---|---|
| ![Inkwell UI Hero — Đông Hồ Woodblock Light VI](./docs/screenshots/woodblock-light-vi.png) | ![Inkwell UI Hero — Warm Fountain Ink Light EN](./docs/screenshots/ink-light-en.png) |

### 5 Art Mediums Side-by-Side (`01–05`) & Chalk Light vs. Chalk Dark Separation

![5 Art Mediums 01–05 Side-by-Side](./docs/screenshots/five-mediums-row.png)

![Chalk Light Limestone Plaster vs Chalk Dark Moss Blackboard](./docs/screenshots/chalk-light-vs-dark.png)

### 12 New Hand-Drawn Micro-Components (`v2.4.0` · `/components`)

| Sliding Controls, Stepper, Status & CopyField | BrushRating, SketchSparkline, PigmentMeter & SealHoldConfirm |
|---|---|
| ![12 Hand-Drawn Micro-Components Part 1](./docs/screenshots/micro-controls-1.png) | ![12 Hand-Drawn Micro-Components Part 2](./docs/screenshots/micro-controls-2.png) |

### Sumi Ink Dev Studio (`TemplateSumiDevStudio`) & Interactive Component Docs (`/docs/woodblock-seal`)

| Sumi Dev Studio (`/templates`) | Interactive Component Detail (`/docs/woodblock-seal`) |
|---|---|
| ![TemplateSumiDevStudio — Sumi Dev Studio](./docs/screenshots/sumi-dev-studio.png) | ![Component Detail — /docs/woodblock-seal](./docs/screenshots/docs-woodblock-seal.png) |

---

## 5 Art Mediums × `<InkwellProvider>`

Switch all 114 items across **10 distinct worlds** (`5 mediums × Light/Dark`) with a single prop or nested `<InkwellProvider target="self">` isolation stages (zero CSS cascade leakage):

| # | `theme` | Light Mode (`mode="light"`) | Dark Mode (`mode="dark"`) | Craft Signature |
|---|---|---|---|---|
| `01` | `ink` | Warm Kozo Ivory (`#FBF8F1`) | Warm Sumi Charcoal (`#131110`) | Wobbly dip-pen contours, manga cross-hatch drop shadow, vermilion lacquer accent & `.ink-sumi-rule` |
| `02` | `draft` | Vellum Technical Grid (`#EEF4FA`) | Cyanotype Blueprint (`#0E1A2B`) | 20px drafting grid, crisp 2px T-square corners & 4-corner `+` overshoot guidelines |
| `03` | `watercolor` | Cold-Press Cotton (`#FAF5EC`) | Twilight Pigment Wash (`#141A24`) | Multi-layer translucent pigment blooms & SVG `feTurbulence` edge wash |
| `04` | `woodblock` | Đông Hồ *Giấy Điệp* (`#EFE0BD`) | *Sơn Mài* Lacquerware (`#16100C`) | Brushed scallop-shell parchment, carved double relief border & vermilion `WoodblockSeal` |
| `05` | `chalk` | Sunlit Limestone Plaster (`#F3EFE6`) | Moss-Green Blackboard (`#162921`) | Charcoal & mineral-teal chalk on warm plaster (Light, WCAG AA) vs. dusty pastel chalk on blackboard (Dark) |

Additional `<InkwellProvider>` controls:
- `roughness`: `"subtle"` | `"hand"` (default) | `"expressive"`
- `animatedStrokes`: `true` | `false` (automatically overridden and reflected as `data-inkwell-animated="false"` when `prefers-reduced-motion: reduce` is active)
- `sound`: `true` | `false` (zero-asset Web Audio paper rustle, nib tap & seal stamp)
- `target`: `"root"` (default `<html>`) | `"self"` (isolated container preview stage)

---

## Quick Start (100% Working via `shadcn` Registry)

Every registry item rewrites all internal imports to `@/lib/inkwell/*` and `@/components/ui/inkwell/*` (**0 relative `../` imports**) with 100% full HTTPS URL `registryDependencies`:

```bash
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/sketch-box.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/doodle-annotations.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json
```

Import the generated non-preflight theme stylesheet in `src/index.css`:

```css
@import "tailwindcss";
@import "./styles/inkwell.css";
```

Wrap your React 19 app in `<InkwellProvider>`:

```tsx
import { InkwellProvider } from "@/lib/inkwell/inkwell-provider";
import { SketchBox } from "@/components/ui/inkwell/sketch-box";
import { DoodleCircle, DoodleUnderline } from "@/components/ui/inkwell/doodle-annotations";
import { WoodblockSeal } from "@/components/ui/inkwell/woodblock-seal";

export function App() {
  return (
    <InkwellProvider defaultTheme="woodblock" defaultMode="light" defaultRoughness="hand">
      <SketchBox seed="atelier-welcome" fillStyle="hachure" className="max-w-md space-y-4">
        <h1 className="ink-font-display text-2xl font-bold">
          <DoodleUnderline variant="chalk-double">Inkwell Atelier</DoodleUnderline>
        </h1>
        <p className="text-sm text-[var(--ink-muted)]">
          All <DoodleCircle seed="total">114/114</DoodleCircle> items switch across 5 art mediums.
        </p>
        <WoodblockSeal text={"ĐÔNG\nHỒ"} />
      </SketchBox>
    </InkwellProvider>
  );
}
```

### Package & Tarball Distribution Notice

> **`@trungtien-org/inkwell-ui` (`v2.4.0`)** and **`@trungtien-org/inkwell-ui-cli` (`v2.4.0`)** are currently distributed via **GitHub / local tarball (`npm pack`)** and are **not yet published to `npmjs.org`**. For immediate external installation into any Vite 6 / Next.js / React 19 + Tailwind v4 project, use the live `npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/<slug>.json` commands above.

When consuming `@trungtien-org/inkwell-ui` from a local tarball or monorepo workspace:
- `@trungtien-org/inkwell-ui/theme.css` — tokens & 5 art mediums **without Tailwind preflight** (`6.1 KB` gzip, recommended for Tailwind v4 host apps).
- `@trungtien-org/inkwell-ui/styles.css` — standalone bundle with Tailwind utilities (`15.2 KB` gzip).
- `@trungtien-org/inkwell-ui/icons` — 65 tree-shakeable organic SVG icons.

### Optional Fonts (Full Vietnamese Diacritic Craft)

Inkwell UI never makes automatic network font requests. Add these Google Fonts to `index.html` for authentic handwriting, book serif, and monospace pairings with full Vietnamese diacritics:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Patrick+Hand&family=Shantell+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

---

## Complete Catalog — All 114 Registry Items

Every item below has a live interactive preview across all 5 art mediums × Light/Dark, auto-extracted TypeScript Props API, and one-click `shadcn` install command on the Live Docs site (`113/113` UI + Block items live + `1` base style):

### Base Style & Foundation (`3`)
- [`inkwell-styles`](https://trungtien-org.github.io/inkwell-ui/r/inkwell-styles.json) — Self-contained `--ink-*` tokens & 5 Art Mediums CSS (no preflight)
- [`inkwell-provider`](https://trungtien-org.github.io/inkwell-ui/docs/inkwell-provider) — `<InkwellProvider>`, deterministic Sketch Engine, SVG filters & Web Audio foley
- [`ink-icons`](https://trungtien-org.github.io/inkwell-ui/docs/ink-icons) — 65 hand-drawn organic SVG icons ([browse `/icons`](https://trungtien-org.github.io/inkwell-ui/icons))

### Micro-Controls (`12` — New in `v2.4.0`)
[`segmented-control`](https://trungtien-org.github.io/inkwell-ui/docs/segmented-control) ·
[`number-stepper`](https://trungtien-org.github.io/inkwell-ui/docs/number-stepper) ·
[`status-dot`](https://trungtien-org.github.io/inkwell-ui/docs/status-dot) ·
[`copy-field`](https://trungtien-org.github.io/inkwell-ui/docs/copy-field) ·
[`inline-edit`](https://trungtien-org.github.io/inkwell-ui/docs/inline-edit) ·
[`avatar-group`](https://trungtien-org.github.io/inkwell-ui/docs/avatar-group) ·
[`rating`](https://trungtien-org.github.io/inkwell-ui/docs/rating) ·
[`sparkline`](https://trungtien-org.github.io/inkwell-ui/docs/sparkline) ·
[`meter`](https://trungtien-org.github.io/inkwell-ui/docs/meter) ·
[`hold-to-confirm`](https://trungtien-org.github.io/inkwell-ui/docs/hold-to-confirm) ·
[`color-swatch-picker`](https://trungtien-org.github.io/inkwell-ui/docs/color-swatch-picker) ·
[`empty-state`](https://trungtien-org.github.io/inkwell-ui/docs/empty-state)

### Actions (`3`)
[`button`](https://trungtien-org.github.io/inkwell-ui/docs/button) ·
[`action-button`](https://trungtien-org.github.io/inkwell-ui/docs/action-button) ·
[`toggle-group`](https://trungtien-org.github.io/inkwell-ui/docs/toggle-group)

### Forms & Inputs (`17`)
[`input`](https://trungtien-org.github.io/inkwell-ui/docs/input) ·
[`textarea`](https://trungtien-org.github.io/inkwell-ui/docs/textarea) ·
[`label`](https://trungtien-org.github.io/inkwell-ui/docs/label) ·
[`form-field`](https://trungtien-org.github.io/inkwell-ui/docs/form-field) ·
[`input-group`](https://trungtien-org.github.io/inkwell-ui/docs/input-group) ·
[`checkbox`](https://trungtien-org.github.io/inkwell-ui/docs/checkbox) ·
[`switch`](https://trungtien-org.github.io/inkwell-ui/docs/switch) ·
[`radio-group`](https://trungtien-org.github.io/inkwell-ui/docs/radio-group) ·
[`select`](https://trungtien-org.github.io/inkwell-ui/docs/select) ·
[`combobox`](https://trungtien-org.github.io/inkwell-ui/docs/combobox) ·
[`slider`](https://trungtien-org.github.io/inkwell-ui/docs/slider) ·
[`otp-input`](https://trungtien-org.github.io/inkwell-ui/docs/otp-input) ·
[`secret-field`](https://trungtien-org.github.io/inkwell-ui/docs/secret-field) ·
[`tag-input`](https://trungtien-org.github.io/inkwell-ui/docs/tag-input) ·
[`file-dropzone`](https://trungtien-org.github.io/inkwell-ui/docs/file-dropzone) ·
[`calendar`](https://trungtien-org.github.io/inkwell-ui/docs/calendar) ·
[`date-picker`](https://trungtien-org.github.io/inkwell-ui/docs/date-picker)

### Feedback & Status (`8`)
[`alert`](https://trungtien-org.github.io/inkwell-ui/docs/alert) ·
[`announcement-bar`](https://trungtien-org.github.io/inkwell-ui/docs/announcement-bar) ·
[`badge`](https://trungtien-org.github.io/inkwell-ui/docs/badge) ·
[`progress`](https://trungtien-org.github.io/inkwell-ui/docs/progress) ·
[`skeleton`](https://trungtien-org.github.io/inkwell-ui/docs/skeleton) ·
[`spinner`](https://trungtien-org.github.io/inkwell-ui/docs/spinner) ·
[`toast`](https://trungtien-org.github.io/inkwell-ui/docs/toast) ·
[`animated-number`](https://trungtien-org.github.io/inkwell-ui/docs/animated-number)

### Overlays & Menus (`9`)
[`dialog`](https://trungtien-org.github.io/inkwell-ui/docs/dialog) ·
[`alert-dialog`](https://trungtien-org.github.io/inkwell-ui/docs/alert-dialog) ·
[`drawer`](https://trungtien-org.github.io/inkwell-ui/docs/drawer) ·
[`sheet`](https://trungtien-org.github.io/inkwell-ui/docs/sheet) ·
[`popover`](https://trungtien-org.github.io/inkwell-ui/docs/popover) ·
[`hover-card`](https://trungtien-org.github.io/inkwell-ui/docs/hover-card) ·
[`tooltip`](https://trungtien-org.github.io/inkwell-ui/docs/tooltip) ·
[`dropdown-menu`](https://trungtien-org.github.io/inkwell-ui/docs/dropdown-menu) ·
[`context-menu`](https://trungtien-org.github.io/inkwell-ui/docs/context-menu)

### Layout, Navigation & Display (`15`)
[`card`](https://trungtien-org.github.io/inkwell-ui/docs/card) ·
[`accordion`](https://trungtien-org.github.io/inkwell-ui/docs/accordion) ·
[`collapsible`](https://trungtien-org.github.io/inkwell-ui/docs/collapsible) ·
[`tabs`](https://trungtien-org.github.io/inkwell-ui/docs/tabs) ·
[`breadcrumb`](https://trungtien-org.github.io/inkwell-ui/docs/breadcrumb) ·
[`pagination`](https://trungtien-org.github.io/inkwell-ui/docs/pagination) ·
[`carousel`](https://trungtien-org.github.io/inkwell-ui/docs/carousel) ·
[`resizable`](https://trungtien-org.github.io/inkwell-ui/docs/resizable) ·
[`scroll-area`](https://trungtien-org.github.io/inkwell-ui/docs/scroll-area) ·
[`separator`](https://trungtien-org.github.io/inkwell-ui/docs/separator) ·
[`table`](https://trungtien-org.github.io/inkwell-ui/docs/table) ·
[`layout-primitives`](https://trungtien-org.github.io/inkwell-ui/docs/layout-primitives) ·
[`kbd`](https://trungtien-org.github.io/inkwell-ui/docs/kbd) ·
[`avatar`](https://trungtien-org.github.io/inkwell-ui/docs/avatar) ·
[`code-block`](https://trungtien-org.github.io/inkwell-ui/docs/code-block)

### Signature Hand-Drawn Craft Blocks (`12`)
[`sketch-box`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-box) ·
[`watercolor-wash-card`](https://trungtien-org.github.io/inkwell-ui/docs/watercolor-wash-card) ·
[`woodblock-seal`](https://trungtien-org.github.io/inkwell-ui/docs/woodblock-seal) ·
[`doodle-annotations`](https://trungtien-org.github.io/inkwell-ui/docs/doodle-annotations) ·
[`comic-panel-grid`](https://trungtien-org.github.io/inkwell-ui/docs/comic-panel-grid) ·
[`sketch-chart`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-chart) ·
[`storybook-callout`](https://trungtien-org.github.io/inkwell-ui/docs/storybook-callout) ·
[`illustrated-timeline`](https://trungtien-org.github.io/inkwell-ui/docs/illustrated-timeline) ·
[`flashcard-deck`](https://trungtien-org.github.io/inkwell-ui/docs/flashcard-deck) ·
[`sketch-flowchart`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-flowchart) ·
[`living-botanical-canvas`](https://trungtien-org.github.io/inkwell-ui/docs/living-botanical-canvas) ·
[`ink-command-palette`](https://trungtien-org.github.io/inkwell-ui/docs/ink-command-palette)

### Data & Operations Blocks (`5`)
[`stat-bar`](https://trungtien-org.github.io/inkwell-ui/docs/stat-bar) ·
[`data-table`](https://trungtien-org.github.io/inkwell-ui/docs/data-table) ·
[`kanban-board`](https://trungtien-org.github.io/inkwell-ui/docs/kanban-board) ·
[`uptime-heatmap`](https://trungtien-org.github.io/inkwell-ui/docs/uptime-heatmap) ·
[`leaderboard`](https://trungtien-org.github.io/inkwell-ui/docs/leaderboard)

### AI & Developer Blocks (`6`)
[`ai-agent-card`](https://trungtien-org.github.io/inkwell-ui/docs/ai-agent-card) ·
[`execution-trace`](https://trungtien-org.github.io/inkwell-ui/docs/execution-trace) ·
[`full-chat`](https://trungtien-org.github.io/inkwell-ui/docs/full-chat) ·
[`prompt-library`](https://trungtien-org.github.io/inkwell-ui/docs/prompt-library) ·
[`sketch-terminal`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-terminal) ·
[`notification-center`](https://trungtien-org.github.io/inkwell-ui/docs/notification-center)

### Workspace & Productivity Blocks (`8`)
[`app-shell`](https://trungtien-org.github.io/inkwell-ui/docs/app-shell) ·
[`control-center`](https://trungtien-org.github.io/inkwell-ui/docs/control-center) ·
[`focus-timer`](https://trungtien-org.github.io/inkwell-ui/docs/focus-timer) ·
[`project-checklist`](https://trungtien-org.github.io/inkwell-ui/docs/project-checklist) ·
[`export-panel`](https://trungtien-org.github.io/inkwell-ui/docs/export-panel) ·
[`palette-picker`](https://trungtien-org.github.io/inkwell-ui/docs/palette-picker) ·
[`sketch-audio-player`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-audio-player) ·
[`questionnaire`](https://trungtien-org.github.io/inkwell-ui/docs/questionnaire)

### SaaS, Marketing & Delight Blocks (`9`)
[`pricing-table`](https://trungtien-org.github.io/inkwell-ui/docs/pricing-table) ·
[`marketing-showcase`](https://trungtien-org.github.io/inkwell-ui/docs/marketing-showcase) ·
[`sketch-404`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-404) ·
[`auth-card`](https://trungtien-org.github.io/inkwell-ui/docs/auth-card) ·
[`weather-sketch-card`](https://trungtien-org.github.io/inkwell-ui/docs/weather-sketch-card) ·
[`folder-deck`](https://trungtien-org.github.io/inkwell-ui/docs/folder-deck) ·
[`floating-dock`](https://trungtien-org.github.io/inkwell-ui/docs/floating-dock) ·
[`window-frame`](https://trungtien-org.github.io/inkwell-ui/docs/window-frame) ·
[`scenic-footer`](https://trungtien-org.github.io/inkwell-ui/docs/scenic-footer)

### Interactive Art Studios (`3`)
[`sketch-canvas-studio`](https://trungtien-org.github.io/inkwell-ui/docs/sketch-canvas-studio) ·
[`watercolor-gallery-studio`](https://trungtien-org.github.io/inkwell-ui/docs/watercolor-gallery-studio) ·
[`seal-crafter-studio`](https://trungtien-org.github.io/inkwell-ui/docs/seal-crafter-studio)

### Full-App Interactive Templates (`4`)
[`template-sumi-dev`](https://trungtien-org.github.io/inkwell-ui/docs/template-sumi-dev) ·
[`template-edtech-lesson`](https://trungtien-org.github.io/inkwell-ui/docs/template-edtech-lesson) ·
[`template-travel-journal`](https://trungtien-org.github.io/inkwell-ui/docs/template-travel-journal) ·
[`template-brainstorm-workspace`](https://trungtien-org.github.io/inkwell-ui/docs/template-brainstorm-workspace)

---

## AI-Native Tooling — Standalone CLI, stdio MCP Server, 8 `ink-*` Skills & `llms.txt`

`@trungtien-org/inkwell-ui-cli` bundles all 114 registry JSON items (`115` files with `registry.json`), `llms.txt`, and all 8 modular AI skills inside `packages/cli/dist/assets/` (with remote GitHub Pages fallback), running 100% standalone outside the monorepo:

```bash
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add inkwell-provider sketch-box doodle-annotations woodblock-seal
node packages/cli/dist/index.js diff woodblock-seal
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill install --all
node packages/cli/dist/index.js mcp
```

### 8 Modular AI Skills (`skills/catalog.json`)

| Skill | Focus |
|---|---|
| `inkwell-ui` | Core installation, `<InkwellProvider>` setup & non-pixel composition rules |
| `ink-5-mediums` | Token contracts across all 5 art mediums × Light/Dark (`--ink-*`) |
| `ink-sketch-engine` | Deterministic Mulberry32 geometry (`sketchRect`, `sketchCircleLoop`, `sketchHachureRect`, `sketchUnderline`) |
| `ink-watercolor-craft` | SVG `feTurbulence` + `feDisplacementMap` wet-edge pigment pooling & paper grain |
| `ink-dong-ho-woodblock` | Vietnamese Đông Hồ *giấy điệp*, *sơn mài* lacquerware, mineral pigments & `WoodblockSeal` |
| `ink-bilingual-vietnamese` | Verified Vietnamese diacritic font stacks & EN/VI localization conventions |
| `ink-illustrated-blocks` | Composing studios, `TemplateSumiDevStudio`, flowcharts, timelines & doodle annotations |
| `ink-mcp-registry` | Wiring CLI, `/r/*.json` registry endpoints, `llms.txt`, and stdio MCP tools into agents |

- **LLM Context Guide:** [`https://trungtien-org.github.io/inkwell-ui/llms.txt`](https://trungtien-org.github.io/inkwell-ui/llms.txt)
- **Package READMEs:** [`packages/ui/README.md`](./packages/ui/README.md) · [`packages/cli/README.md`](./packages/cli/README.md)

---

## Accessibility & Sketch Engine Benchmarks

### Accessibility & Craft Compliance
- **Accessible Primitives:** Interactive overlays, tabs, accordions, comboboxes, dialogs, drawers, sliders, and menus are powered by `@base-ui/react` with full keyboard navigation & ARIA roles.
- **WCAG AA Contrast:** Verified across all 10 medium × mode pairs — including **Chalk Light** (`#F3EFE6` limestone plaster / `#1D2824` charcoal chalk) cleanly separated from **Chalk Dark** (`#162921` moss blackboard).
- **Universal Focus & Reduced Motion:** Crisp dashed `--ink-ring` `:focus-visible` outlines, skip-to-content link, `>= 11px` minimum typography ladder, live `<html lang="en|vi">`, and strict `prefers-reduced-motion: reduce` reflection (`data-inkwell-animated="false"`, pausing all SVG draw-ins, hover settles, and botanical canvas animation).
- **Automated UI Quality Audit:** `0` issues (`--strict`) across all 7 checkers (`surface-theming`, `alignment`, `accessibility`, `data-presentation`, `motion-choreography`, `responsive`, `loading-states`) on both `packages/ui/src` and `apps/web/src`.

### Deterministic Sketch Engine Benchmarks (Node 22 · Zero Dependencies)

Measured directly on `packages/ui/src/lib/sketch-engine.ts` (`v2.3.0`):

| Metric / Operation | Measured Result | Notes |
|---|---|---|
| `sketch-engine.ts` source size | **4.6 KB gzip** (`17.0 KB` raw) | 0 runtime dependencies, SSR-safe pure SVG `d` strings |
| `dist/theme.css` (5 mediums × Light/Dark) | **6.1 KB gzip** (`31.9 KB` raw) | Zero Tailwind preflight |
| `sketchRect()` (1,000 double-stroke rounded boxes) | **19.75 ms** (~0.020 ms/op) | Deterministic FNV-1a + Mulberry32 (zero re-render jitter) |
| `sketchCircleLoop()` (1,000 1.12-turn hand loops) | **42.30 ms** (~0.042 ms/op) | Organic spiral entry/tail overlap (`DoodleCircle`) |
| `sketchHachureRect()` (1,000 rotated hachure fills) | **80.53 ms** (~0.081 ms/op) | Scanline clipped diagonal/cross-hatching |
| `sketchUnderline("chalk-double")` (1,000 calls) | **5.55 ms** (~0.006 ms/op) | Twin offset chalk bars |

---

## Local Development & Verification

```bash
npm ci
npm run dev              # Launch bilingual showcase at http://localhost:5174
npm run typecheck        # Type-check packages/ui, packages/cli, apps/web
npm run build            # Build UI (ESM/CJS/DTS/CSS), Registry, CLI assets & Web app
npm test                 # Vitest UI suite + out-of-repo CLI/MCP tests + registry integrity + 100% live coverage
npm run build:registry   # Regenerate 114 /r/*.json, props-manifest.json, sitemap.xml, llms.txt
```

## Contributing

Contributions are welcome! Please preserve the core design invariants documented in [`docs/research-and-manifesto.md`](./docs/research-and-manifesto.md) and [`docs/competitor-study.md`](./docs/competitor-study.md):
- Strictly non-pixel aesthetic (organic SVG/CSS strokes & authentic pigment textures).
- Keep all registry imports rewrite-clean (`npm run verify:registry` must report `0` relative `../` imports).
- Verify all 5 mediums × Light/Dark, Vietnamese diacritics, and `prefers-reduced-motion: reduce`.

---

## Sister Libraries in `trungtien-org`

Part of the **7-library aesthetic UI ecosystem** for React 19, Tailwind CSS v4, and `shadcn` Registry:

| Library | Aesthetic World | 5 Signature Themes / Modes | Live Showcase & Registry |
|---|---|---|---|
| **[`nibble-ui`](https://github.com/trungtien-org/nibble-ui)** | Multi-Era Pixel Art | `pixel-rpg` · `gameboy` · `nes` · `cyber-arcade` · `cozy-farm` | [Live Docs](https://trungtien-org.github.io/nibble-ui/) |
| **[`dial-ui`](https://github.com/trungtien-org/dial-ui)** | Tactile Hardware & Analog Synth | `rams` · `field` · `eurorack` · `avionics` · `oscilloscope` | [Live Docs](https://trungtien-org.github.io/dial-ui/) |
| **[`folio-ui`](https://github.com/trungtien-org/folio-ui)** | Tactile Print, Paper Craft & Editorial | `risograph` · `broadsheet` · `notebook` · `blueprint` · `zine` | [Live Docs](https://trungtien-org.github.io/folio-ui/) |
| **[`inkwell-ui`](https://github.com/trungtien-org/inkwell-ui)** *(this repo)* | Hand-Drawn Ink, Watercolor, Đông Hồ Woodblock & Chalk | `ink` · `draft` · `watercolor` · `woodblock` · `chalk` | [Live Docs](https://trungtien-org.github.io/inkwell-ui/) |
| **[`prism-ui`](https://github.com/trungtien-org/prism-ui)** | Optical Glass & Pointer-Reactive Architectural Materials | `glass` · `frosted` · `crystal` · `acrylic` · `obsidian` | [Live Docs](https://trungtien-org.github.io/prism-ui/) |
| **[`forma-ui`](https://github.com/trungtien-org/forma-ui)** | Swiss Graphic, Bauhaus & Neo-Brutalist Movements | `swiss` · `bauhaus` · `neobrutal` · `tui` · `kinetic` | [Live Docs](https://trungtien-org.github.io/forma-ui/) |
| **[`gov-ui`](https://github.com/trungtien-org/gov-ui)** | Authoritative Public Sector & Higher Education (WCAG AA/AAA) | Institutional & Bilingual Vietnamese Public Portal themes | [Live Docs](https://trungtien-org.github.io/gov-ui/) |

---

## License

[MIT](./LICENSE) © `trungtien-org`
