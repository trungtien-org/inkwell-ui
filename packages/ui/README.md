# `@trungtien-org/inkwell-ui` (`v2.4.0`)

**Hand-drawn fountain ink, architectural draft, cold-press watercolor, East Asian & Vietnamese Đông Hồ woodblock, and atelier chalk UI library for React 19 & Tailwind CSS v4.**

Strictly **non-pixel** — built on deterministic Mulberry32 sketchy Bézier paths (`sketch-engine.ts`, 0 dependencies), SVG watercolor/woodblock filters, zero-asset Web Audio foley, and verified Vietnamese diacritic typography.

> **Distribution Notice (`v2.4.0`):** `@trungtien-org/inkwell-ui` is currently distributed via the live **shadcn-compatible Registry** (recommended — works immediately) and GitHub / local tarball (`npm pack`). It is **not yet published to `npmjs.org`**.

---

## Quick Start via shadcn Registry (Works Immediately)

Every item rewrites all internal imports to `@/lib/inkwell/*` and `@/components/ui/inkwell/*` (`0` relative `../` imports) with full HTTPS URL `registryDependencies`:

```bash
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/sketch-box.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/doodle-annotations.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/woodblock-seal.json
```

Import the generated theme stylesheet in your `src/index.css`:

```css
@import "tailwindcss";
@import "./styles/inkwell.css";
```

---

## Package Exports (Local Tarball / Monorepo)

| Entrypoint | Description |
|---|---|
| `@trungtien-org/inkwell-ui` | `<InkwellProvider>`, deterministic Sketch Engine (`sketchRect`, `sketchLine`, `sketchEllipse`, `sketchCircleLoop`, `sketchHachureRect`, `sketchUnderline`, `sketchArrow`), Web Audio foley, 66 UI primitives (including 12 v2.4 micro-controls), 47 illustrated blocks, studios & templates |
| `@trungtien-org/inkwell-ui/icons` | 65 custom hand-drawn organic SVG icons (`INK_ICONS`, `InkIcon`, named `*Icon` exports) |
| `@trungtien-org/inkwell-ui/theme.css` | All `--ink-*` design tokens & 5 art mediums × Light/Dark **without Tailwind preflight** (recommended when your host app already imports Tailwind CSS v4 — ~6.1 KB gzip) |
| `@trungtien-org/inkwell-ui/styles.css` | Standalone compiled bundle including Tailwind CSS v4 utilities (~15.2 KB gzip) |

## Usage

```tsx
import { InkwellProvider, SketchBox, DoodleCircle, WoodblockSeal } from "@trungtien-org/inkwell-ui";
import "@trungtien-org/inkwell-ui/theme.css";

export function App() {
  return (
    <InkwellProvider defaultTheme="woodblock" defaultMode="light" defaultRoughness="hand">
      <SketchBox seed="atelier" fillStyle="hachure">
        <DoodleCircle seed="count">114/114</DoodleCircle>
        <WoodblockSeal text={"ĐÔNG\nHỒ"} />
      </SketchBox>
    </InkwellProvider>
  );
}
```

## Links

- **Live Showcase & Interactive Docs:** https://trungtien-org.github.io/inkwell-ui/
- **Registry Index JSON:** https://trungtien-org.github.io/inkwell-ui/r/registry.json
- **LLMs Guide:** https://trungtien-org.github.io/inkwell-ui/llms.txt
- **License:** [MIT](./LICENSE) © trungtien-org
