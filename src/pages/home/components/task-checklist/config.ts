import type { Task } from './types';

export const initialTasks: readonly Task[] = [
  { id: 'scope', title: 'Describe observable behavior', done: true },
  { id: 'slice', title: 'Implement the smallest working slice', done: false },
  { id: 'review', title: 'Verify before declaring done', done: false },
];
