import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Regression guard: a green checker must actually inspect both SFC blocks.
const dir = mkdtempSync(join(process.cwd(), '.native-typecheck-probe-'));
try {
  writeFileSync(
    join(dir, 'Probe.vue'),
    `<template><div>{{ value.nonexistentProperty }}</div></template>\n<script setup lang="ts">\nconst value: number = 'wrong';\n</script>\n`,
  );
  writeFileSync(
    join(dir, 'tsconfig.json'),
    JSON.stringify({ extends: '../tsconfig.json', include: ['Probe.vue'] }),
  );
  const result = spawnSync(
    process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm',
    [
      'exec',
      'tsc',
      '-p',
      join(dir, 'tsconfig.json'),
      '--noEmit',
      '--runExternalCode',
    ],
    {
      encoding: 'utf8',
      shell: process.platform === 'win32',
      timeout: 30_000,
    },
  );
  const diagnostics = `${result.stdout ?? ''}\n${result.stderr ?? ''}`;
  if (
    result.status !== 0 &&
    diagnostics.includes('Probe.vue') &&
    diagnostics.includes('TS2322') &&
    diagnostics.includes('TS2339')
  ) {
    console.log('Native Vue/TS7 mapper detects script and template errors.');
  } else {
    console.error(
      'Native mapper regression: expected both Vue diagnostics.',
      diagnostics,
    );
    process.exitCode = 1;
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
