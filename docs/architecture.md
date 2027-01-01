# Architecture

- `src/app/`: root shell, router, application styles.
- `src/pages/<page>/`: public `index.ts`, page UI, domain model and tests. One slice owns a feature until real reuse warrants a shared boundary.
- `src/shared/`: reusable UI/config. Explicit UI-kit exports, no application knowledge. All dependencies point downward.
- Browser-only Vite build. No SSR server, database, account system, AI-provider key or telemetry by default. Add them only when the requirements warrant them; any secret stays server-side.
- The demo is just one in-memory task checklist; remove the slice when starting a real app. Tests prove its behavior and route access.

## Decisions

Native TypeScript 7 uses Vue's content mapper (pinned prerelease, verified script and template diagnostics); if upgrading, test a deliberately incorrect SFC before adopting. Nuxt UI uses explicit imports and component detection; its UI library does not require Nuxt. Keep `@ui-kit` small and public. Vite produces a static site; host it with SPA fallback to index.html for deep links. The application is intentionally backend-agnostic. When adding an API, define observable request/response contracts and validate untrusted input before designing caches or stores.
