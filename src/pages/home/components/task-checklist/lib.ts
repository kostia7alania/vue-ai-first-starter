import type { Task } from './types';

export const filterTasks = (
  tasks: readonly Task[],
  query: string,
  openOnly: boolean,
): Task[] => {
  const needle = query.trim().toLowerCase();
  return tasks.filter(
    (task) =>
      (!openOnly || !task.done) && task.title.toLowerCase().includes(needle),
  );
};

export const toggleTask = (tasks: readonly Task[], id: string): Task[] =>
  tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));

export const summarizeTasks = (tasks: readonly Task[]) => ({
  total: tasks.length,
  done: tasks.filter((task) => task.done).length,
});
