# Vue AI-first Starter

A lean Vue/Vite frontend template for developers working with coding agents. It is a real, runnable application—not a prompt pack or an AI runtime.

**Native TypeScript 7** · **Vue 3** · **Vite 8** · **Nuxt UI 4 (no Nuxt server)** · **FSD Lite** · **pnpm** · **Biome/Steiger** · **Playwright**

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
  app/              # composition, router, styles
  pages/
    home/           # sample feature: model, tests, UI, public index
    about/          # second route
  shared/
    config/         # typed public app settings
    ui/             # explicit Nuxt UI imports
```

The example checklist uses only local state; reload resets it. Replace it with your own vertical slice. No AI key, cloud service, remote API, database, analytics or credentials are required. `VITE_*` is public browser configuration. For deployment serve `dist/` with history fallback to `index.html`.

## Engineering defaults

- Tight feedback loops, explicit component imports, strict TS7 and real browser behavior.
- Frozen lockfile and pinned dependency versions, no unreviewed build scripts.
- Small page-owned code, no speculative global store or server.
- Agent-independent repository instructions, focused optional skill, and spec/review template.
- [Rationale and upstream practices](docs/practices.md).

MIT licensed.
