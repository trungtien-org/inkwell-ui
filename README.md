# Inkwell UI (`v2.2.0`)

**Hand-drawn ink, architectural draft, cold-press watercolor, East Asian & Vietnamese Đông Hồ woodblock, and atelier chalk UI library for React 19 & Tailwind CSS v4.**

- **Live Showcase & Docs:** https://trungtien-org.github.io/inkwell-ui/
- **Registry Index JSON:** https://trungtien-org.github.io/inkwell-ui/r/registry.json
- **LLMs Context Guide:** https://trungtien-org.github.io/inkwell-ui/llms.txt
- **Changelog:** [CHANGELOG.md](./CHANGELOG.md)

Strictly **non-pixel**: zero pixel art, zero stepped corners, zero CRT scanlines. Built on deterministic Mulberry32 sketchy Bézier paths, SVG watercolor/woodblock filters, zero-asset Web Audio foley, and verified Vietnamese diacritic typography.

---

## 5 Art Mediums × Light/Dark Modes

| Medium | Light Mode | Dark Mode | Craft Signature |
|---|---|---|---|
| `ink` | Ivory Bristol Paper (`#FDFBF5`) | Carbon Ink Night (`#111114`) | Organic wobbly dip-pen contours & manga cross-hatch drop shadow |
| `draft` | Vellum Technical Grid (`#EEF4FA`) | Cyanotype Blueprint (`#0E1A2B`) | 20px drafting grid, crisp 2px T-square corners & 4-corner `+` overshoots |
| `watercolor` | Cold-Press Cotton (`#FAF5EC`) | Twilight Wash (`#141A24`) | Multi-layer translucent pigment blooms & soft edge wash |
| `woodblock` | Đông Hồ Giấy Điệp (`#EFE0BD`) | Sơn Mài Lacquerware (`#16100C`) | Brushed scallop-shell parchment, carved double border & vermilion seal |
| `chalk` | Sunlit Limestone Plaster (`#F3EFE6`) | Moss-Green Blackboard (`#162921`) | Charcoal & mineral-teal chalk on warm plaster (Light) vs white/pastel chalk dust (Dark) |

![Inkwell UI Overview](./docs/screenshots/ink-light-en.png)

---

## Quick Start (Works Immediately via shadcn Registry)

Every registry item rewrites all internal imports to `@/lib/inkwell/*` and `@/components/ui/inkwell/*` (zero `../` relative imports) with full HTTPS URL `registryDependencies`:

```bash
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/sketch-box.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json
```

Import the generated theme stylesheet in `src/index.css`:

```css
@import "tailwindcss";
@import "./styles/inkwell.css";
```

Wrap your app in `<InkwellProvider>`:

```tsx
import { InkwellProvider } from "@/lib/inkwell/inkwell-provider";
import { SketchBox } from "@/components/ui/inkwell/sketch-box";
import { WoodblockSeal } from "@/components/ui/inkwell/woodblock-seal";

export function App() {
  return (
    <InkwellProvider defaultTheme="woodblock" defaultMode="light">
      <SketchBox seed="welcome" fillStyle="hachure">
        <WoodblockSeal text={"ĐÔNG\nHỒ"} />
      </SketchBox>
    </InkwellProvider>
  );
}
```

### Package & CLI Distribution Note

> `@trungtien-org/inkwell-ui` (`v2.2.0`) and `@trungtien-org/inkwell-ui-cli` (`v2.2.0`) are currently distributed via **GitHub / local tarball (`npm pack`)** and are **not yet published to `npmjs.org`**. For immediate external installation, use the live `npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/<slug>.json` commands above.

When using `@trungtien-org/inkwell-ui` from a local tarball or workspace:
- `@trungtien-org/inkwell-ui/theme.css` — tokens & 5 art mediums **without Tailwind preflight** (recommended when your app already loads Tailwind CSS v4).
- `@trungtien-org/inkwell-ui/styles.css` — standalone bundle with Tailwind utilities.

When using `@trungtien-org/inkwell-ui-cli` standalone (bundles all 102 registry JSON items, `llms.txt`, and 8 AI skills inside `dist/assets/` with remote GitHub Pages fallback):

```bash
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add inkwell-provider sketch-box woodblock-seal
node packages/cli/dist/index.js diff woodblock-seal
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill install --all
node packages/cli/dist/index.js mcp
```

---

## Fonts (Vietnamese & Bilingual Typography)

Inkwell UI never forces external network requests. Add these Google Fonts to your `index.html` for full Vietnamese diacritic fidelity across all 5 art mediums:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Patrick+Hand&family=Shantell+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

---

## What's Inside (`v2.2.0`)

- **102 shadcn-compatible Registry Items** (`1` style + `54` UI primitives/foundation items + `47` illustrated blocks, studios & templates — **101/101 live interactive**).
- **65 Custom Organic SVG Icons** (`INK_ICONS`) with rounded calligraphic strokes and dedicated `/icons` browser.
- **3 Interactive Art Studios**: `SketchCanvasStudio`, `WatercolorGalleryStudio`, `SealCrafterStudio`.
- **4 Full-App Interactive Templates**: `TemplateSumiDevStudio` (Sumi-inspired ink IDE), `TemplateEdTechLesson`, `TemplateTravelJournal`, `TemplateBrainstormWorkspace`.
- **Full SPA Docs Site**: `/`, `/components`, `/blocks`, `/docs`, `/docs/:slug` (auto-extracted TS Props + 5-Medium preview), `/studios`, `/templates`, `/icons`, `/skills`, `/releases`, and `Sketch404`.
- **Built-in stdio MCP Server & 8 Modular AI Skills**: `inkwell-ui`, `ink-5-mediums`, `ink-sketch-engine`, `ink-watercolor-craft`, `ink-dong-ho-woodblock`, `ink-bilingual-vietnamese`, `ink-illustrated-blocks`, `ink-mcp-registry`.

---

## Development & Verification

```bash
npm ci
npm run typecheck
npm run build
npm test
```

## License

[MIT](./LICENSE) © trungtien-org
