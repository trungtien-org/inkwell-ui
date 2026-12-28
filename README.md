# Inkwell UI

**Hand-Drawn Ink, Architectural Draft, Cold-Press Watercolor, Vietnamese Đông Hồ Woodblock & Chalkboard UI Library for React 19 & Tailwind CSS v4.**

> Strictly **non-pixel**. Crafted with deterministic sketchy SVG paths, SVG pigment edge-bloom filters, procedural living canvases, zero-asset paper foley audio, and native Vietnamese diacritic typography.

- **Live Bilingual (EN / VI) Showcase & Studios:** https://trungtien-org.github.io/inkwell-ui/
- **shadcn Registry Index:** https://trungtien-org.github.io/inkwell-ui/r/registry.json
- **LLMs Context Guide:** https://trungtien-org.github.io/inkwell-ui/llms.txt
- **Research & Design Manifesto:** [`docs/research-and-manifesto.md`](docs/research-and-manifesto.md)

---

## Visual Showcase

### Fountain Ink (Light) & Đông Hồ Woodblock (Vietnamese · Light & Dark)

![Inkwell UI — Fountain Ink Light](docs/screenshots/overview-ink-light.png)

![Inkwell UI — Đông Hồ Woodblock Vietnamese Light](docs/screenshots/overview-woodblock-vi.png)

![Inkwell UI — Đông Hồ Woodblock Vietnamese Dark](docs/screenshots/overview-woodblock-dark.png)

### Watercolor Wash, Atelier Chalkboard, Illustrated Blocks & Interactive Studios

![Inkwell UI — Watercolor Wash Light](docs/screenshots/overview-watercolor-light.png)

![Inkwell UI — Atelier Chalkboard Dark](docs/screenshots/overview-chalk-dark.png)

![Inkwell UI — Signature Illustrated Blocks](docs/screenshots/blocks-watercolor.png)

![Inkwell UI — Interactive Studios (Sketch, Watercolor Canvas & Seal Crafter)](docs/screenshots/studios-woodblock.png)

![Inkwell UI — Bilingual EdTech Lesson & Quiz Template](docs/screenshots/templates-edtech.png)

---

## 5 Tactile Art Mediums × Light / Dark

Switch the entire interface (or an isolated preview stage via `<InkwellProvider target="self">`) using `data-inkwell-theme` and `data-inkwell-mode`:

| Medium | `data-inkwell-theme` | Craft & Inspiration |
|---|---|---|
| **Fountain Ink** | `ink` | Iron-gall dip-pen double strokes, warm cotton paper, diagonal cross-hatching |
| **Architect Draft** | `draft` | 2B graphite on drafting vellum / cyanotype blueprint with `+` corner overshoots |
| **Watercolor Wash** | `watercolor` | Cold-press paper, translucent botanical washes & SVG `feTurbulence` pigment edge bloom |
| **Đông Hồ Woodblock** | `woodblock` | Vietnamese *giấy điệp* parchment, bamboo-ash outlines, Thiên Thai vermilion, pagoda-tree ochre & indigo |
| **Atelier Chalk** | `chalk` | Moss-green classroom slate (Dark) & warm limestone plaster (Light) with dusty pastel chalk |

---

## Quick Start (Dual Distribution)

### 1. Standalone npm package
```bash
npm install inkwell-ui
```

```tsx
import {
  InkwellProvider,
  SketchBox,
  WatercolorWashCard,
  WoodblockSeal,
  Button,
} from "inkwell-ui";
import "inkwell-ui/styles.css";

export function App() {
  return (
    <InkwellProvider defaultTheme="woodblock" defaultMode="light" defaultRoughness="hand">
      <SketchBox seed="hero-card" fillStyle="hachure">
        <WatercolorWashCard palette="dongho" title="Sổ Ký Họa">
          <WoodblockSeal text={"ĐÔNG\nHỒ"} />
          <Button variant="primary">Begin Sketching</Button>
        </WatercolorWashCard>
      </SketchBox>
    </InkwellProvider>
  );
}
```

### 2. CLI & shadcn-Compatible Registry JSON
```bash
npx @inkwell-ui/cli init
npx @inkwell-ui/cli add inkwell-provider sketch-box watercolor-wash-card woodblock-seal
npx @inkwell-ui/cli skill install --all
```

Or directly via `shadcn`:
```bash
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/sketch-flowchart.json
```

### 3. Built-in stdio MCP Server for AI Agents
```json
{
  "mcpServers": {
    "inkwell-ui": {
      "command": "npx",
      "args": ["-y", "@inkwell-ui/cli", "mcp"]
    }
  }
}
```

Exposed MCP tools: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `generate_sketch_spec`, `get_illustration_guide`, `list_skills`, `get_skill`.

---

## What's Inside (101 Registry Items · 100% Live Interactive Showcase)

- **Deterministic Sketch Engine (`packages/ui/src/lib/sketch-engine.ts`):** Mulberry32 seeded Bézier bowing, double-stroke overlaps, architectural corner overshoots, scanline hachure shading, wavy/brush underlines, and curved flowchart arrows — zero jitter on React re-renders.
- **52 Accessible Base UI Components (`@base-ui/react` + organic primitives):** `Button`, `InkRippleButton`, `ActionButton`, `HoldButton`, `AnimatedNumber`, `Countdown`, `AnnouncementBar`, `Card`, `Badge`, `Input`, `Textarea`, `Label`, `FormField`, `PasswordInput`, `SearchInput`, `NumberInput`, `InputGroup`, `OtpInput`, `SecretField`, `TagInput`, `FileDropzone`, `Calendar`, `DatePicker`, `Carousel`, `Combobox`, `ContextMenu`, `Menubar`, `HoverCard`, `Drawer`, `Resizable`, `ScrollArea`, `Table`, `Layout & Marker Primitives`, `Checkbox`, `Switch`, `RadioGroup`, `Select`, `Slider`, `Tabs`, `Dialog`, `AlertDialog`, `Popover`, `Tooltip`, `DropdownMenu`, `Accordion`, `Collapsible`, `Progress`, `Avatar`, `Alert`, `Separator`, `Kbd`, `Skeleton`, `Spinner`, `Toast`, `ToggleGroup`, `Breadcrumb`, `Pagination`, `Sheet`, `CodeBlock`.
- **65 Custom Hand-Drawn SVG Icons (`inkwell-ui/icons`):** Calligraphic round-cap icons including `FountainPenIcon`, `BrushIcon`, `SealStampIcon`, `LotusIcon`, `BambooIcon`, `ScrollIcon`, `CompassIcon`, `SketchbookIcon`, weather, media, and full UI controls.
- **46 Illustrated Blocks, App Suites, Studios & Full-App Templates:**
  - **Signature Craft:** `SketchBox` / `HandDrawnFrame`, `WatercolorWashCard`, `WoodblockSeal`, `DoodleUnderline`, `HighlighterMark`, `MarginNote`, `ComicPanelGrid` & `SpeechBubble`, `SketchFlowchart`, `LivingBotanicalCanvas` (auto-pauses off-screen & respects `prefers-reduced-motion`), `FlashcardDeck`, `IllustratedTimeline`, `SketchChart` (Bar / Line / Area), `StorybookCallout`, `InkCommandPalette`.
  - **Data & Ops:** `DataTable`, `KanbanBoard`, `UptimeHeatmap`, `StatBar`, `Leaderboard`.
  - **AI & Developer:** `AiAgentCard`, `ExecutionTrace`, `FullChat`, `PromptLibrary`, `SketchTerminal`, `NotificationCenter`.
  - **Workspace & Productivity:** `AppShell`, `ControlCenter`, `FocusTimer`, `ProjectChecklist`, `ExportPanel`, `PalettePicker`, `SketchAudioPlayer`, `Questionnaire`.
  - **SaaS, Marketing & Delight:** `PricingTable`, `AuthCard`, `MarketingShowcase`, `Sketch404`, `WeatherSketchCard`, `FolderDeck`, `FloatingDock`, `WindowFrame`, `ScenicFooter`.
  - **3 Interactive Studios:** `SketchCanvasStudio`, `WatercolorGalleryStudio`, `SealCrafterStudio`.
  - **3 Full-App Interactive Templates:** `TemplateEdTechLesson`, `TemplateTravelJournal`, `TemplateBrainstormWorkspace`.
- **8 Modular AI Skills (`skills/`):** `inkwell-ui`, `ink-5-mediums`, `ink-sketch-engine`, `ink-watercolor-craft`, `ink-dong-ho-woodblock`, `ink-bilingual-vietnamese`, `ink-illustrated-blocks`, `ink-mcp-registry`.

---

## Development

```bash
npm install
npm run dev            # Run bilingual showcase locally
npm run typecheck      # Strict TypeScript check across all workspaces
npm test               # Vitest UI tests + Node CLI/MCP tests + 100% live showcase coverage check
npm run build          # Build packages/ui, packages/cli, registry, and apps/web
npm run build:registry # Regenerate apps/web/public/r/*.json, llms.txt & verify 100% coverage
npm run verify:coverage # Verify 100% of registry:ui & registry:block items are live in apps/web
```

## License

MIT © [trungtien-org](https://github.com/trungtien-org)
