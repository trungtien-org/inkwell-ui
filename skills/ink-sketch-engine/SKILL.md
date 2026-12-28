---
name: ink-sketch-engine
description: Guide for Inkwell UI's zero-dependency deterministic sketchy SVG geometry engine.
---

# Deterministic Sketch Engine

Import pure generators from `inkwell-ui`:
- `sketchLine(x1, y1, x2, y2, { seed, roughness, bowing, doubleStroke, overshoot })`
- `sketchRect(x, y, w, h, { seed, roughness, radius, overshoot })`
- `sketchEllipse(cx, cy, rx, ry, { seed, roughness })`
- `sketchHachureRect(x, y, w, h, { seed, angle, gap, crossHatch })`
- `sketchUnderline(width, height, "wavy" | "double" | "arc" | "brush", { seed })`
- `sketchArrow(x1, y1, x2, y2, { seed, curve, headSize })`

All functions hash `seed` with FNV-1a into Mulberry32 PRNG — identical inputs always emit byte-identical SVG `d` strings.
