---
name: verify-change
description: Validate a nontrivial frontend change or independently review a diff before completion.
---

1. Read the acceptance criteria and the actual diff. Identify likely behavior, data, access, and performance regressions before relying on an implementation summary.
2. Check relevant model tests and at least one user-visible scenario. Exercise empty/error/loading and keyboard/responsive states when affected.
3. Run `pnpm check`; for behavior changes, run `pnpm verify` with Chromium installed. Compare the bundle budget. Do not disable checks to obtain green output.
4. Report concrete findings with source locations and reproduction steps. Separate verified observations from assumptions. A reviewer should be read-only until asked to fix a finding.
5. Record the exact successful and failed commands; unresolved findings and untested environments remain explicit. Do not claim CI or deployment without checking the actual result.
