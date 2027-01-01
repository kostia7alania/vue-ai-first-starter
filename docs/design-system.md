# Design system

A portable baseline, not a mandatory aesthetic.

- **Dark-first:** semantic Nuxt UI/Tailwind tokens in `src/shared/styles/theme.css`. Favor clear text, one accent, dense or spacious layout depending on content. Choose typography deliberately; use system fonts until an actual font benefits the product.
- **Visual language:** let the product's real purpose determine primary visual, hierarchy and composition. Avoid generic gradients, decorative cards, false metrics, stock bento grids, and meaningless motion. Use Lucide consistently (local icon collection). Icons are not labels; icon-only actions need accessible names.
- **Surfaces:** opaque content; frosted glass only floating navigation/overlays; solid fallback for reduced transparency/contrast. Status uses label/icon as well as color, and essential control/focus borders need contrast.
- **Motion:** native anchor scrolling, 180 ms restrained transitions, no wheel/touch hijacking; preserve scroll position, control dimensions and keyboard focus. Disable nonessential motion for reduced-motion. Avoid animations that delay interaction.
- **Layout:** responsive from 320 CSS px through 2560, keyboard and 200% zoom. No page-level horizontal scroll except legitimate contained data regions. Preserve context when opening details; avoid shifting buttons during loading.
- **Accessibility:** WCAG 2.2 AA target. Text contrast 4.5:1 (large 3:1); meaningful non-text/UI boundaries 3:1; target size 24 CSS px except standard exceptions, aim 44 px touch. Test empty/loading/error/success, visible focus and reduced motion.
- **Performance:** keep Astro content static; Vue/Nuxt UI only when complexity warrants it, hydrate only the island that needs interaction. No animation library by default. Field CWV goals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75. Label lab and field evidence separately.
- **Proof:** screenshots and keyboard flows at representative sizes; review actual rendered output rather than asserting design quality. Use stable environment for visual regression; update a baseline only after intentional visual review.

References: [Nuxt UI theme](https://ui.nuxt.com/docs/getting-started/theme/css-variables), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Core Web Vitals](https://web.dev/articles/vitals), [Apple materials](https://developer.apple.com/design/human-interface-guidelines/materials) (inspiration), [Astro view transitions](https://docs.astro.build/en/guides/view-transitions/).
