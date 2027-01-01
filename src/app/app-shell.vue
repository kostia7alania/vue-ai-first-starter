<template>
  <div class="shell">
    <a class="skip-link" href="#main" @click.prevent="skipToMain"
      >Skip to content</a
    >
    <header class="topbar glass-nav">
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
    <main id="main" ref="main" tabindex="-1">
      <RouterView v-slot="{ Component, route }">
        <component :is="Component" :key="route.path" class="route-page" />
      </RouterView>
    </main>
    <footer class="site-footer">
      <span>Vue AI-first Starter · MIT</span>
      <a href="https://github.com/kostia7alania/vue-ai-first-starter"
        >Source on GitHub ↗</a
      >
      <details class="build-badge">
        <summary>
          <UIcon
            name="i-lucide-calendar-clock"
            aria-hidden="true"
            class="size-4"
          />
          <template v-if="env.buildDate"
            >Built
            <time :datetime="env.buildDate"
              >{{ env.buildDate.slice(0, 16).replace('T', ' ') }} UTC</time
            ></template
          ><template v-else>Local build</template>
        </summary>
        <p>Commit {{ env.buildSha || 'local checkout' }}</p>
      </details>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { env } from '@/shared/config';
import { UIcon } from '@ui-kit';

const route = useRoute();
const main = ref<HTMLElement>();
const skipToMain = () => {
  main.value?.focus({ preventScroll: true });
  main.value?.scrollIntoView({ block: 'start', behavior: 'instant' });
};
watch(
  () => route.path,
  () => main.value?.focus({ preventScroll: true }),
  { flush: 'post' },
);
</script>
