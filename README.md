# Vue AI-first Starter

A lean Vue/Vite frontend template for developers working with coding agents. It is a real, runnable application—not a prompt pack or an AI runtime.

**Native TypeScript 7** · **Vue 3** · **Vite 8** · **Nuxt UI 4 (no Nuxt server)** · **FSD Lite** · **pnpm** · **Biome/Steiger** · **Playwright**

[Live demo / landing](https://kostia7alania.github.io/vue-ai-first-starter/)

## Quick start

Use the repository's **Use this template** button or clone it. Use Node 26 and the pinned pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Run the deterministic quality gate:

```sh
pnpm check
pnpm exec playwright install chromium
pnpm verify
```

`pnpm check` covers lint, architecture, native Vue/TS7 type checking, unit tests, build and a gzip bundle limit. `pnpm verify` adds isolated browser tests. CI runs both. The Vue content mapper is a pinned prerelease; upgrade it deliberately, not blindly.

## Start a feature with an agent

Give your chosen coding agent a concise outcome and acceptance criteria. It reads [`AGENTS.md`](AGENTS.md), identifies the owning slice, implements a small working change, runs checks and reports evidence. Use [`docs/spec-template.md`](docs/spec-template.md) for substantial features and [`docs/architecture.md`](docs/architecture.md) for structure. Review independently before shipping.

```text
src/
  app/
    test/navigation.e2e.ts          # cross-page behavior
  pages/
    home/
      ui/home-page.vue
      components/task-checklist/   # owned by this page, not a global feature
        ui/task-checklist.vue
        test/lib.test.ts
        test/task-checklist.e2e.ts
        config.ts
        lib.ts
        types.ts
        index.ts
      index.ts
    landing/
      ui/landing-page.vue
      test/landing.e2e.ts
      index.ts
    about/
      ui/about-page.vue
      index.ts
  shared/
    config/
    ui/
```

The example checklist uses only local state; reload resets it. Replace it with your own vertical slice. No AI key, cloud service, remote API, database, analytics or credentials are required. `VITE_*` is public browser configuration. For deployment serve `dist/` with history fallback to `index.html`. GitHub Pages uses a repository-specific base path and hash routing instead, so direct links and refresh work without server rewrites. The included Pages deployment is limited to this original repository; forks and generated templates keep only the quality checks until configured.

## Which starter?

Use this Vue/Vite starter for SPAs, interactive tools and admin dashboards. Prefer the [Astro AI-first starter](https://github.com/kostia7alania/astro-ai-first-starter) for content-heavy public sites, documentation and landing pages with islands for selective interactivity. Start with Astro and Vue islands if only a calculator, search, or a form needs client interactivity. For a substantial stateful app plus a public marketing site, keep Astro for the public site and Vue/Vite for the app; use a shared workspace only when there is genuine shared code to maintain.

## Page-first FSD Lite

Start with the route. Page-only UI, state, API and rules stay in that page. A substantial local component can own its own `components/<name>/ui/`, `test/` and flat supporting files. Everything has a clear owner; there is no global test directory. Move a module to widgets, features, entities or shared only after a real ownership or reuse boundary appears. See [architecture](docs/architecture.md).

## Engineering defaults

- Tight feedback loops, explicit component imports, strict TS7 and real browser behavior.
- Frozen lockfile and pinned dependency versions, no unreviewed build scripts.
- Small page-owned code, no speculative global store or server.
- Agent-independent repository instructions, focused optional skill, and spec/review template.
- [Rationale and upstream practices](docs/practices.md).

MIT licensed.

## Shared front-end conventions

Tailwind 4 and the same dark semantic palette (`src/shared/styles/theme.css`) across both starters. Vue apps use Nuxt UI; Astro renders static HTML by default. Biome enforces kebab-case source filenames, including component files, and TypeScript enforces consistent import casing. Linux CI remains the final gate. For a case-only rename, use two `git mv` operations via a temporary name. Never force `core.ignoreCase`. Linux CI runs the standard [pre-commit check-case-conflict hook](https://github.com/pre-commit/pre-commit-hooks#check-case-conflict) pinned to 6.0.0 through pipx. It detects collisions in file and folder names independently of import checking. No local Python, pipx or Git hook installation is required for the project. Optional if pipx is already present: `git ls-files -z | xargs -0 pipx run --spec pre-commit-hooks==6.0.0 check-case-conflict`. Use `pnpm lint` before committing; the CI gate cannot be bypassed by skipping local hooks.
