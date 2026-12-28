---
name: ink-watercolor-craft
description: How to compose watercolor pigment washes, SVG turbulence edge bloom, and cold-press paper surfaces in Inkwell UI.
---

# Watercolor Craft & SVG Pigment Filters

`<InkwellProvider />` mounts `<InkwellSvgDefs />` with four reusable SVG filters:
- `url(#inkwell-watercolor-edge)`: fractalNoise + displacementMap + alpha-boosted pigment edge bloom.
- `url(#inkwell-ink-bleed)`: subtle iron-gall nib bleed.
- `url(#inkwell-woodblock-carve)`: organic carved stamp ink grain.
- `url(#inkwell-chalk-dust)`: powdery slate chalk edge.

Pair `WatercolorWashCard` (`palette="botanical" | "sunset" | "dongho" | "indigo" | "meadow"`) with `.ink-wash` surfaces for readable, warm translucent color layers.
