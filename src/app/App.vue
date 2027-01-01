<template>
  <div class="shell">
    <header class="topbar">
      <RouterLink class="brand" to="/">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span>{{ env.appTitle }}</span>
      </RouterLink>
      <nav aria-label="Main navigation">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/workspace">Workspace</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </header>
    <main><RouterView /></main>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { env } from '@/shared/config';
</script>
