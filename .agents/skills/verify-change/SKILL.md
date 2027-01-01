---
name: verify-change
description: Verify a code, UI or release change against acceptance criteria using independent evidence and risk-appropriate tests.
---

1. Identify acceptance IDs, actual diff, ownership and risk. Review data/security/privacy, accessibility, performance and compatibility where relevant. Do not trust an implementation summary alone.
2. Run relevant unit and browser tests; exercise loading/error/empty/keyboard and representative viewports when relevant. Run pnpm verify for behavior changes, including build, lint/type/architecture checks, bundle budgets and actual browser behavior.
3. Capture relevant before/after screenshots for visible changes and inspect them. For packaged targets check the actual artifact and metadata, not only the source. Check base path, links and direct reload on the intended host. No blind baseline updates, disabled gates or invented evidence.
4. Use an independent reviewer for material changes when possible: send spec, isolated diff and test evidence, not original conclusions. Read findings, resolve real blockers or list what remains. Review lockfile changes and dependency license notices.
5. Final record: changed scope, exact test commands/outcomes, unverified gaps and rollback if deployed. Do not claim CI or deployment without verifying them. Release only with user/maintainer authorization.
