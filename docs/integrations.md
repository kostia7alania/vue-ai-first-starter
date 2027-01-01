# 🔌 Grow only when needed

The starter intentionally has no global store, API client, analytics, Storybook, localization library or feature-flag service. Add a capability when the requirement and ownership justify it.

| Signal | Next step | Evidence before merge |
| --- | --- | --- |
| Real typed API | Generate a client (e.g. Orval) from an authoritative OpenAPI contract; validate untrusted responses at the boundary (e.g. Valibot) | Regenerate in CI, fail on drift; fixture transport tests |
| Server state | Use TanStack Query when cache/invalidation or deduplication becomes real | Loading, empty, error, retry, stale, request cancellation and out-of-order response cases |
| Reusable UI library | Storybook for real shared components | Interactive stories, keyboard, responsive states |
| Second locale | Localized message catalogs and formatting | Key parity, fallback behavior, long text and route tests |
| Package/extension | Separate packaging-specific adapter or template | Validate manifest/artifact contents, permissions and size |
| Multi-team rollout | Feature flags only for actual rollout needs | Both flag states, removal owner/date |
| Release automation | Version generation and changelog once release process warrants it | Build metadata, verified artifact, rollback procedure |

Prefer existing stack tools and trusted, maintained dependencies over infrastructure for hypothetical future needs. Keep optional integrations out of the base bundle. Use synthetic examples only; never copy employer code, credentials, customer data or internal endpoints into a public project.
