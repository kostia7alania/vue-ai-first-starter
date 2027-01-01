import assert from 'node:assert/strict';
import test from 'node:test';
import { filterTasks, summarizeTasks, toggleTask } from '../lib.ts';
import { initialTasks } from '../config.ts';

test('filter trims, ignores case, and combines unfinished state', () => {
  assert.deepEqual(
    filterTasks(initialTasks, ' VERIFY ', true).map((x) => x.id),
    ['review'],
  );
  assert.deepEqual(filterTasks(initialTasks, 'describe', true), []);
});

test('toggle does not mutate input', () => {
  const next = toggleTask(initialTasks, 'slice');
  assert.equal(initialTasks[1]?.done, false);
  assert.equal(next[1]?.done, true);
  assert.deepEqual(summarizeTasks(next), { total: 3, done: 2 });
});

test('unknown identifier does not create a new task', () => {
  assert.deepEqual(toggleTask(initialTasks, 'unknown'), initialTasks);
});

test('empty input has explicit zero counts', () => {
  assert.deepEqual(summarizeTasks([]), { total: 0, done: 0 });
});
