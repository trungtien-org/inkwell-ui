---
name: inkwell-ui
description: Use when building hand-drawn, illustrated, watercolor, woodblock, or sketchbook React 19 UIs with Inkwell UI and Tailwind CSS v4.
---

# Inkwell UI — Core Craft Guide

Inkwell UI is a **strictly non-pixel** hand-drawn component library for React 19 and Tailwind CSS v4.

## Quick Setup
```tsx
import { InkwellProvider, SketchBox, Button, WoodblockSeal } from "inkwell-ui";
import "inkwell-ui/styles.css";

export function App() {
  return (
    <InkwellProvider defaultTheme="ink" defaultMode="light" defaultRoughness="hand">
      <SketchBox seed="hero-card" fillStyle="hachure">
        <WoodblockSeal text={"MỰC\nTÀU"} />
        <Button variant="primary">Begin Sketching</Button>
      </SketchBox>
    </InkwellProvider>
  );
}
```

## Non-Negotiable Rules
1. Never introduce pixel-art stepped borders, scanlines, or chiptune audio.
2. Wrap the app (or scoped preview stage via `target="self"`) in `<InkwellProvider>`.
3. Always provide deterministic `seed` strings to `SketchBox`, `Separator`, and `SketchFlowchart` nodes to prevent re-render jitter.
4. Respect `prefers-reduced-motion` — `LivingBotanicalCanvas` and `.ink-animate-draw` handle this automatically.
