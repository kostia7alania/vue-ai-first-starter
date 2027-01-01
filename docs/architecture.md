# Architecture

- `src/app/`: root shell, router, application styles.
- `src/pages/<page>/`: the smallest ownership boundary for page-specific UI, state, API and behavior. Keep `ui/`, `test/` and flat `api.ts`, `config.ts`, `lib.ts`, `model.ts`, `types.ts` where needed. `lib.ts` stays pure; `model.ts` owns state when required.
- `components/<name>/` is a page-local module convention: substantial UI with its own `ui/`, `test/`, public `index.ts` and optional flat supporting files. Example: the checklist inside the home page. It is not a standard FSD segment.
- Test ownership follows production ownership: unit/component tests and their fixtures in the owning module's `test/`; cross-page e2e in `app/test/`. Do not move code into another layer merely to test it. The layout gate checks this convention.
- FSD layer order is app → pages → widgets → features → entities → shared. Only introduce the intermediate layers when needed: cross-page composite UI can become a widget, repeated user actions a feature, stable reused business concepts an entity, and domain-agnostic primitives shared. Two actual consumers are a signal, not an automatic promotion. No speculative layers or empty folders.
- `src/shared/`: reusable UI/config. Explicit UI-kit exports, no application knowledge. All dependencies point downward.
- Browser-only Vite build. No SSR server, database, account system, AI-provider key or telemetry by default. Add them only when the requirements warrant them; any secret stays server-side.
- The landing page introduces the public starter; the demo is one in-memory task checklist; remove the slice when starting a real app. Tests prove its behavior and route access.

## Decisions

Native TypeScript 7 uses Vue's content mapper (pinned prerelease, verified script and template diagnostics); if upgrading, test a deliberately incorrect SFC before adopting. Nuxt UI uses explicit imports and component detection; its UI library does not require Nuxt. Keep `@ui-kit` small and public. Vite produces a static site; host it with SPA fallback to index.html for deep links. GitHub Pages builds additionally enable hash routing to support reload without server fallback. The application is intentionally backend-agnostic. When adding an API, define observable request/response contracts and validate untrusted input before designing caches or stores.
