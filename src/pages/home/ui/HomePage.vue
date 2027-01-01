<template>
  <section class="workspace">
    <header class="page-heading">
      <div>
        <p class="eyebrow">DEVELOPMENT WORKSPACE</p>
        <h1>Start small. Ship with proof.</h1>
        <p class="muted">
          An example feature, built with the same boundaries as your next
          project.
        </p>
      </div>
      <UBadge color="success" variant="soft">Local demo</UBadge>
    </header>
    <UCard class="progress-card">
      <div class="progress-body">
        <div>
          <p class="muted">Example checklist</p>
          <strong class="metric"
            >{{ summary.done }} / {{ summary.total }}</strong
          >
        </div>
        <svg
          viewBox="0 0 124 12"
          role="img"
          :aria-label="`${summary.done} of ${summary.total} complete`"
        >
          <title>Task completion progress</title>
          <rect width="124" height="12" rx="6" fill="#263d40" />
          <rect
            :width="summary.total ? (124 * summary.done) / summary.total : 0"
            height="12"
            rx="6"
            fill="#5ee4ab"
          />
        </svg>
      </div>
    </UCard>
    <UCard>
      <template #header>
        <h2>Tasks</h2>
      </template>
      <div class="toolbar">
        <UInput
          v-model="query"
          aria-label="Search tasks"
          placeholder="Search tasks"
        />
        <label class="filter"
          ><input v-model="openOnly" type="checkbox"> Open only</label
        >
      </div>
      <ul class="task-list">
        <li v-for="task in visibleTasks" :key="task.id">
          <div>
            <span
              class="task-state"
              :class="{ done: task.done }"
              aria-hidden="true"
              >{{
                task.done ? '✓' : '○'
              }}</span
            ><span>{{ task.title }}</span>
          </div>
          <UButton
            :aria-pressed="task.done"
            :aria-label="`${task.done ? 'Reopen' : 'Complete'} ${task.title}`"
            :color="task.done ? 'neutral' : 'primary'"
            variant="outline"
            @click="onToggle(task.id)"
            >{{
              task.done ? 'Reopen' : 'Complete'
            }}</UButton
          >
        </li>
      </ul>
      <p v-if="visibleTasks.length === 0" class="empty" role="status">
        No tasks match these filters.
      </p>
    </UCard>
    <p class="muted small">
      This example uses local state only. Reload restores the three seed tasks.
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { UBadge, UButton, UCard, UInput } from '@ui-kit';
import {
  filterTasks,
  initialTasks,
  summarizeTasks,
  toggleTask,
} from '../model';

const tasks = ref([...initialTasks]);
const query = ref('');
const openOnly = ref(false);
const visibleTasks = computed(() =>
  filterTasks(tasks.value, query.value, openOnly.value),
);
const summary = computed(() => summarizeTasks(tasks.value));
const onToggle = (id: string) => {
  tasks.value = toggleTask(tasks.value, id);
};
</script>
