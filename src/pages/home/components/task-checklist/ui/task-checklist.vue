<template>
  <div class="checklist">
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
        <div class="task-heading">
          <h2>Tasks</h2>
          <UPopover>
            <UButton
              icon="i-lucide-info"
              color="neutral"
              variant="ghost"
              aria-label="How the demo works"
            />
            <template #content>
              <div class="help-card">
                <h3>How the demo works</h3>
                <p>
                  This checklist is local and resets on reload. Search and
                  filter tasks, complete them, or restore the seed state. No
                  account or backend needed.
                </p>
              </div>
            </template>
          </UPopover>
        </div>
      </template>
      <div class="toolbar">
        <UInput
          icon="i-lucide-search"
          v-model="query"
          aria-label="Search tasks"
          placeholder="Search tasks"
        />
        <label class="filter"
          ><input v-model="openOnly" type="checkbox"> Open only</label
        >
        <UButton
          icon="i-lucide-rotate-ccw"
          color="neutral"
          variant="ghost"
          @click="resetDemo"
          >Reset demo</UButton
        >
      </div>
      <ul class="task-list">
        <li v-for="task in visibleTasks" :key="task.id">
          <div>
            <UIcon
              :name="task.done ? 'i-lucide-circle-check' : 'i-lucide-circle'"
              class="task-state size-5"
              :class="{ done: task.done }"
              aria-hidden="true"
            /><span>{{ task.title }}</span>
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
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { UButton, UCard, UIcon, UInput, UPopover } from '@ui-kit';
import { filterTasks, summarizeTasks, toggleTask } from '../lib';
import { initialTasks } from '../config';

const tasks = ref([...initialTasks]);
const query = ref('');
const openOnly = ref(false);
const visibleTasks = computed(() =>
  filterTasks(tasks.value, query.value, openOnly.value),
);
const summary = computed(() => summarizeTasks(tasks.value));
const resetDemo = () => {
  tasks.value = [...initialTasks];
  query.value = '';
  openOnly.value = false;
};
const onToggle = (id: string) => {
  tasks.value = toggleTask(tasks.value, id);
};
</script>

<style scoped>
.checklist {
  display: grid;
  gap: 18px;
}

.task-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.help-card {
  max-width: min(280px, 80vw);
  padding: 16px;
  color: var(--ui-text);
}
.help-card h3 {
  font-weight: 700;
  margin-block-end: 6px;
}
.help-card p {
  color: var(--ui-text-muted);
  font-size: 13px;
  line-height: 1.55;
}
</style>
