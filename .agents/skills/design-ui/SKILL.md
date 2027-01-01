---
name: design-ui
description: Design or revise user-facing pages, components, landing sites and dashboards; verify layout, accessibility, motion and visual quality.
---

Read docs/design-system.md and inspect the actual UI/reference. Identify the real audience, page job, prominent action and meaningful states. Choose one visual motif tied to this product. Reuse Nuxt UI and semantic Tailwind tokens, only introduce a new pattern for an actual need. Dark-first; opaque content, glass only when appropriate on floating navigation. Prefer real content/working actions to decorative metrics, generic bento grids or gratuitous gradients.

Use meaningful icons with labels or accessible names. Hover/focus reinforce only actual affordances; include keyboard and touch flows. Reserve icon/loading/skeleton space, preserve list context and avoid shifting layout. Support reflow 320–2560, 200% zoom, accessible focus and reduced motion. Honor contrast and target size (see design system). Keep transitions short, native scrolling and back/forward restoration. Astro stays static by default; Vue islands for complex localized behavior only.

Run real browser checks at narrow, normal and wide sizes, inspect screenshots, verify keyboard and interactions, record changes/evidence. If a reference pattern is outdated, read official docs first. Report limitations rather than inventing visual or performance success.
