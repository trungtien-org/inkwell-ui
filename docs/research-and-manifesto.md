# Inkwell UI — Research & Design Manifesto

> **Inkwell UI** is an open-source React 19 + Tailwind CSS v4 component library devoted to **hand-drawn ink, architectural drafting, cold-press watercolor, East Asian & Vietnamese Đông Hồ woodblock craft, and classroom chalkboard aesthetics** — with zero pixel art, zero external graphics runtime dependencies, and full bilingual English/Vietnamese craftsmanship.

---

## 1. Research Synthesis & Artistic Foundations

Before writing a single component, we studied five real-world traditions of tactile drawing and modern procedural vector interfaces to distill first-principles algorithms and color craft rather than superficial CSS borders.

### 1.1 Deterministic Sketchy Geometry (Rough.js, Excalidraw & Wired Elements)
Human-drawn strokes differ from machine geometry in three measurable ways:
1. **Bowing (Curvature Arc):** A hand moving between two endpoints naturally bows slightly perpendicular to the stroke vector, typically peaking near 45%–75% of the segment length rather than a perfectly symmetric midpoint.
2. **Double-Stroke Overlap:** Illustrators and sketch artists reinforce outlines with a lighter second pass whose endpoints and control points jitter slightly within a bounded radius proportional to `roughness`.
3. **Scanline Hachure Shading:** Shading areas by hand uses parallel angled strokes (`hachureAngle`, `hachureGap`). Rotating the polygon into scanline space, clipping horizontal sweeps against polygon edges, sketching each segment with micro-bowing, and rotating back produces convincing pen hatching in O(N) time.
4. **Deterministic Seeding:** UI components re-render constantly. Using a seeded PRNG (FNV-1a string hash → Mulberry32) guarantees that a given `seed` and bounding box always emit identical SVG path coordinates — completely eliminating "boiling/jitter" during state updates, while preserving organic uniqueness between sibling cards.

### 1.2 Vietnamese Đông Hồ Folk Woodblock Craft (*Tranh Đông Hồ* & *Giấy Điệp*)
Originating in Đông Hồ village (Bắc Ninh, Vietnam) and inscribed on UNESCO's Intangible Cultural Heritage list, Đông Hồ woodblock prints offer a profound alternative to generic Western UI palettes:
- **Scallop-Shell Paper (*Giấy Điệp*):** Handmade inner-bark *dó* paper brushed with crushed marine scallop shells (*sò điệp*) suspended in glutinous rice paste (*hồ nếp*). This produces a warm, luminous parchment (`#F6EED9`) with subtle pearl-mica grain rather than harsh digital white.
- **Mineral & Botanical Pigments:**
  - *Đen lá tre* (Burnt bamboo-leaf charcoal): `#1E1A16` — warm soot black used for the final unifying outline block.
  - *Đỏ sỏi son* (Thiên Thai red ochre / cinnabar vermilion): `#C03221` — bold focal accents and carved personal seals (*triện*).
  - *Vàng hoa hoè* (Pagoda-tree flower ochre): `#D49B27` — warm highlight washes and joyous badges.
  - *Xanh chàm / gỉ đồng* (Indigo leaf & verdigris): `#234E52` — calm secondary accents and botanical foliage.
- **Carved Relief Order (*Mộc Bản*):** Color blocks sit cleanly inside bold, slightly wood-grained outlines stamped last, giving extraordinary visual legibility and contrast even at small UI sizes.

### 1.3 Watercolor Physics & SVG Pigment Edge Bloom
Real watercolor on cold-press cotton paper exhibits three optical signatures:
1. **Organic Edge Displacement:** Water spreads unevenly along paper fibers, simulated via `<feTurbulence type="fractalNoise">` feeding `<feDisplacementMap>`.
2. **Pigment Edge Bloom (Coffee-Ring Effect):** As water evaporates, suspended pigment concentrates along the drying wet boundary. In SVG filter pipelines, blurring the displaced silhouette and applying an alpha-sharpening `<feColorMatrix>` creates a darker translucent rim around soft inner washes.
3. **Layered Wet-on-Dry Glazing:** Soft multi-stop radial washes with `multiply` (Light mode) or `screen` (Dark mode) blending allow multiple pigments to mingle without muddying text contrast.

### 1.4 Studio Ghibli Storybook Warmth & Architectural Drafting
- **Storybook Tactility:** Paper surfaces stay warm (`#FAF6EE`, `#FCF8F0`, `#F5F3EC`) and charcoal inks (`#1C1917`, `#2F2722`) replace stark `#000000`, reducing eye strain while making interactive accents feel invited onto the page.
- **Architectural Vellum (`draft`):** Technical sketching adds subtle **corner overshoots** (lines extending 4–7px past corners), fine drafting-grid backgrounds, and blueprint cobalt annotations.
- **Classroom Slate (`chalk`):** Classic moss-green/slate blackboards (`#1B2721`) paired with powdery pastel chalk strokes (chalk white, butter yellow, dusty rose, sage mint) deliver playful warmth in Dark mode and warm pumice plaster in Light mode.

### 1.5 Verified Vietnamese Typography System
Vietnamese has stacked double diacritics (e.g., *tiếng Việt*, *nghệ thuật*, *đậm nhạt*, *giấy điệp*, *phác thảo*). Many popular English handwriting fonts break Vietnamese tones by falling back to system Arial. We verified five SIL Open Font License Google Fonts with native, well-balanced Vietnamese glyph coverage:
- **Display / Handwritten Headings:** `Shantell Sans` (expressive variable marker/handwriting font with native Vietnamese) & `Patrick Hand` (clean notebook lettering).
- **Editorial / Woodblock Serif:** `Lora` (calligraphic contemporary serif with Vietnamese glyphs contributed by Nhung Nguyen).
- **Primary UI Body:** `Be Vietnam Pro` (engineered specifically for Vietnamese legibility and balanced diacritics).
- **Technical / Drafting Mono:** `JetBrains Mono` (crisp code and architectural coordinates).

---

## 2. Core Principles of Inkwell UI

1. **One Unified API, Five Distinct Art Mediums:** Switching `data-inkwell-theme` between `ink`, `draft`, `watercolor`, `woodblock`, and `chalk` (and `data-inkwell-mode` between `light` and `dark`) transforms every component's border craft, surface texture, shadow geometry, typography pairing, and pigment palette without changing component props.
2. **Organic Yet Accessible:** Every interactive primitive is built on `@base-ui/react` for WAI-ARIA compliance, keyboard navigation, focus management, and high-contrast legibility (>= 4.5:1 body contrast across all 10 theme × mode combinations).
3. **Motion With Respect:** Animated stroke draw-ins (`stroke-dashoffset`) and procedural Canvas botanical scenes automatically freeze when scrolled out of viewport (`IntersectionObserver`) and respect `prefers-reduced-motion: reduce`.
4. **Zero-Asset Tactile Foley Audio:** Optional SSR-safe Web Audio synthesis generates subtle fountain-pen nib scratches, soft brush dabs, woodblock thuds, and chalk taps with zero external MP3/WAV files.
5. **AI-Native Dual Distribution:** Ship simultaneously as a standalone npm package (`inkwell-ui` + `inkwell-ui/styles.css`), a shadcn-compatible Registry JSON (`/r/*.json` + `llms.txt`), a zero-dependency CLI (`@inkwell-ui/cli`) with a built-in stdio MCP server, and modular AI Skills (`skills/ink-*`).
