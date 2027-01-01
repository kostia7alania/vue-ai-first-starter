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
    <TaskChecklist />
  </section>
</template>

<script setup lang="ts">
import { UBadge } from '@ui-kit';
import { TaskChecklist } from '../components/task-checklist';
</script>
