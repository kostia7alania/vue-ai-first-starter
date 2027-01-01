# Why these defaults

AI-first means the repository has an executable, reviewable contract, not that an AI service is required at runtime.

| Practice | Applied here |
|---|---|
| [AGENTS.md open format](https://agents.md/) | One short project contract; focused skills for repeatable workflows |
| [Codex guidance on prompts and skills](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) | Minimal always-loaded instructions, contextual references, no prescribed giant prompt |
| [Spec Kit](https://github.github.com/spec-kit/index.html) | Lightweight spec, plan and acceptance template; no mandatory external scaffolder |
| [Playwright best practices](https://playwright.dev/docs/best-practices) | User-visible behavior, deterministic fixtures and responsive verification |
| [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) | Read-only CI permissions, pinned actions, no secrets or deployment in pull request checks |
| [pnpm supply-chain protection](https://pnpm.io/supply-chain-security) | Frozen lockfile, exact direct versions, release-age policy and disabled dependency build scripts |

## What not to preload

No LLM API, agent orchestration framework, vector store, authentication provider, BFF, Pinia, query library, database, Storybook, or background worker is mandatory in a generic frontend starter. Add them when a feature actually needs them and validate the cost. This avoids hidden credentials, cold-start bloat, and speculative architecture.

A second agent review is useful for substantial changes, but it must reproduce evidence instead of only agreeing with the author. CI remains deterministic; agent reviews do not grant write permissions or override failed checks. Measure benefit and adjust instructions based on observed misses.

## Validated release notes

At the initial publication, Vue 3.5.49 was released less than 24 hours earlier and pnpm rejected it under the maturity policy. Pin 3.5.48 instead; do not disable the policy for routine upgrades. TypeScript 7.1.2 with the tested Vue mapper alpha.13 is pinned because the mapper is prerelease. `pnpm typecheck:contract` deliberately checks invalid SFC script/template expressions in a temporary directory, asserts both diagnostics, and removes the fixture. The current Steiger dependency tree includes deprecated `tsconfck@3.1.6` with a TypeScript 5 peer warning; FSD checks and native TS7 checks were tested separately and both pass. Dependency scripts remain disabled, including build approvals reported for Vue Router and skills. Review future updates after their release-age gate passes.
