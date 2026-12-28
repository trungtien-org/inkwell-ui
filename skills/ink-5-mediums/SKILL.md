---
name: ink-5-mediums
description: Reference for Inkwell UI's 5 hand-drawn art mediums (ink, draft, watercolor, woodblock, chalk) × Light/Dark CSS tokens.
---

# 5 Art Mediums × Light/Dark Tokens

Switch mediums via `data-inkwell-theme` and `data-inkwell-mode`:
- `ink`: Iron-gall fountain pen strokes on archival cotton paper with hatched shadows.
- `draft`: 2B graphite pencil on architectural vellum / cyanotype blueprint with corner overshoots (`+`).
- `watercolor`: Cold-press paper with translucent botanical washes and soft pigment edge bloom.
- `woodblock`: Vietnamese Đông Hồ *giấy điệp* parchment, burnt bamboo-leaf charcoal outlines, Thiên Thai vermilion, and pagoda-tree ochre.
- `chalk`: Warm limestone plaster (Light) and moss-green classroom slate (Dark) with powdery pastel chalk strokes.

Use semantic tokens (`var(--ink-bg)`, `var(--ink-surface)`, `var(--ink-fg)`, `var(--ink-accent)`, `var(--ink-border)`) instead of hardcoded hex colors so every component transforms seamlessly across all 10 combinations.
