import assert from 'node:assert/strict';
import { test } from 'node:test';
import { recommend } from '../lib.ts';

test('content uses Astro', () => {
  assert.equal(recommend('content')?.title, 'Astro');
});
test('application uses Vue', () => {
  assert.equal(recommend('application')?.title, 'Vue + Vite');
});
test('hybrid uses a Vue island', () => {
  assert.equal(recommend('hybrid')?.title, 'Astro + Vue');
});
test('unknown input is rejected', () => {
  assert.equal(recommend('__proto__'), undefined);
});
