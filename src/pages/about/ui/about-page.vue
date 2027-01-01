<template>
  <section class="workspace">
    <header class="page-heading">
      <div>
        <h1>About this starter</h1>
        <p class="muted">
          A small app with an executable engineering contract.
        </p>
      </div>
    </header>
    <UCard
      ><h2>Architecture</h2>
      <ul class="about-list">
        <li>Application shell and routing in app.</li>
        <li>Page-specific behavior in pages.</li>
        <li>Shared UI and config only when reusable.</li>
        <li>Types, tests and build checked before publication.</li>
      </ul></UCard
    >
    <UCard>
      <h2>Help center</h2>
      <p class="muted mb-4">
        Keep a content-first knowledge base alongside a stateful product app.
      </p>
      <UButton
        icon="i-lucide-book-open"
        href="https://kostia7alania.ru/astro-ai-first-starter/guide/"
        external
        >Explore the help center</UButton
      >
    </UCard>
  </section>
</template>
<script setup lang="ts">
import { UButton, UCard } from '@ui-kit';
</script>
