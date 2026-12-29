# Competitor Study & Craft Distillation (`inkwell-ui` v2.3.0)

> **Date:** 2026-12-29 · **Wave:** 5 (`v2.3.0`)
> **Methodology:** Direct browser screenshot inspection (headless Playwright Chromium at `1440×900`, inspected visually PNG by PNG) + public repository & documentation inspection. **Zero third-party code or copyrighted assets were copied** — every enhancement in `inkwell-ui` is written from scratch using our deterministic SVG/CSS engine.

---

## 1. Inspected References & Firsthand Observations

| Project | Source Inspected | Visual & UX Strengths Observed Directly | Gaps vs. `inkwell-ui` |
|---|---|---|---|
| **doodle-kit** (`zkerkeb/doodle-kit`) | Live web demo (`?theme=cahier`, `?theme=ardoise`, `?theme=croquis`) captured via Playwright & inspected visually | - **Medium-native emphasis marks:** `Cahier` circles active tabs in a red hand-drawn pen loop and underlines headings with a wavy red stroke; `Ardoise` (chalkboard) uses **double horizontal chalk underlines** and dusty dark slate grain with pastel yellow/coral/mint chalk borders; `Croquis` uses **translucent highlighter swipes**, double-pass graphite outlines, and diagonal graphite hatching shadows.<br>- Immediate playful micro-interactions and sound toggle right above the fold. | - React Native / Expo focus (smaller component set).<br>- Single polarity per look (no Light + Dark pair for every medium; no Chalk Light plaster mode).<br>- No shadcn Registry JSON, CLI, MCP server, or bilingual Vietnamese craft. |
| **Looseleaf** (`kevintngo.github.io/looseleaf`) | Live web demo (Hero & `/components` catalog) captured via Playwright & inspected visually | - **Refined restraint & legibility:** Clean, slightly organic pen outlines that never hurt form readability; subtle paper grain and crisp low-offset ink shadows.<br>- **Hand-circled data highlights & soft yellow title highlighters:** Circling peak bar values (`71` + `"launch day!"` margin ink note) and placing a gentle highlighter band behind section titles feels authentically human.<br>- Clear 3-column docs navigation with binder-clip sidebar and category pills. | - Single light-only desk-paper theme (no Dark mode, no multi-medium switch).<br>- No East Asian / Vietnamese Đông Hồ woodblock or Sumi ink studio craft.<br>- No interactive art studios or stdio MCP server. |
| **Sumi Classic** (`yotam1001/t3code-sumi-classic`) | GitHub repo `README.md`, `sumi/theme.css` palette structure, and `media/screenshot.png` inspected visually | - **Surimono quietude for developers:** Warm aged ivory/kozo paper (`#E7DDC8` / `#F3ECE0`) paired with **warm sumi-black ink** (never cool blue-grey).<br>- **Disciplined vermilion lacquer accents:** Used sparingly for active thread markers, vertical quote/code accent bars, a **vermilion-to-gold hairline rule** under section headings, and a tactile vermilion seal action button.<br>- **Semantic mineral pigments** for file/work states (vermilion, indigo, pine, ochre) and **indigo-cloth contrast slips** for prompts.<br>- Strictly pauses ambient motion under `prefers-reduced-motion`. | - Desktop theme patcher for a single app (T3 Code), not a reusable React 19 / Tailwind v4 component library or shadcn registry. |
| **Sketchbook UI Kit** (`kibbitz.itch.io/sketchbook-ui-kit`) | Public v1.2 feature spec (note: `kibbitz.itch.io` timed out on headless Playwright from this host; no anti-bot gate bypassed) | - Signature subtle **"line boil" micro-liveliness** on interactive states, playful comic panels, and sketchbook margin doodle marks. | - Static bitmap/9-slice game-engine asset pack (Unity/Godot PNG & Aseprite), not accessible HTML/ARIA web components. |
| **Rough.js** (`roughjs.com`) | Architecture & bundle comparison against `packages/ui/src/lib/sketch-engine.ts` | - Proven procedural double-stroke bowing, hachure scanline fills, and variable jitter feel. | - Adds external runtime dependency (~18–25 KB min) and canvas/DOM wrapper overhead. Our zero-dependency `sketch-engine.ts` (~4 KB gzip) produces deterministic SSR-safe SVG `d` strings via FNV-1a + Mulberry32. |

---

## 2. High-Impact Upgrades Distilled into `inkwell-ui` v2.3.0

1. **Richer Organic Hand-Drawn Strokes & Emphasis Marks (`sketch-engine.ts` + `doodle-annotations.tsx` + `sketch-box.tsx`):**
   - Added deterministic **`sketchCircleLoop()`** to `sketch-engine.ts` and exported the new **`DoodleCircle`** component — an organic 1.12-turn hand-circled loop with natural pen tail overlap (distilled from `doodle-kit`'s active pen loop and `Looseleaf`'s circled peak annotations).
   - Extended `sketchUnderline()` and **`DoodleUnderline`** with **`"chalk-double"`** (offset twin chalk strokes inspired by `doodle-kit` Ardoise) and **`"highlighter"`** (soft angled organic brush sweep inspired by `doodle-kit` Croquis & `Looseleaf`), plus refined natural wrist start/end asymmetry in `buildSingleLine()`.
   - Added subtle tactile hover/focus stroke settle on `SketchBox` (secondary ghost pass deepens smoothly on `:hover` / `:focus-within`) and `DoodleUnderline` / `DoodleCircle` — **100% disabled under `prefers-reduced-motion: reduce` and `data-inkwell-animated="false"`**.

2. **Sumi-e Calm Tonal Depth for `Ink` Theme & `TemplateSumiDevStudio` (`ink.css` + `template-sumi-dev.tsx`):**
   - Warmed `ink` theme paper & sumi-black ink tokens (eliminating cool grey undertones in both Light and Dark modes while keeping WCAG AAA contrast and signature manga cross-hatching drop shadows).
   - Added `.ink-sumi-rule` hairline accent utility (`vermilion -> subtle ink fade`) in `tokens.css`.
   - Elevated **`TemplateSumiDevStudio`** with a handscroll-inspired file sidebar (short vermilion active-file bar + mineral-pigment git status markers), toned-paper code canvas with a crisp left ink/vermilion brush edge, an interactive **Sumi Review Prompt slip**, a **`DoodleCircle`-circled verification badge**, and a tactile vermilion-seal verify action.

3. **Uncompromising Brand Differentiation Preserved:**
   - **Vietnamese Đông Hồ Woodblock (`woodblock`)** remains our unmistakable signature medium (*giấy điệp* parchment Light + *sơn mài* lacquerware Dark + carved vermilion `WoodblockSeal`).
   - **Chalk Light vs. Chalk Dark** separation preserved (`#F3EFE6` sunlit warm limestone plaster vs. `#162921` classic moss-green classroom blackboard).
   - **Zero pixel art**, **0 Knowns UI checker issues**, **100% real shadcn Registry compatibility** (`0 ../` imports), and **100% live interactive showcase coverage**.
