<template>
  <section class="landing">
    <div class="hero">
      <div class="hero-copy">
        <p class="eyebrow hero-label">
          <span class="signal"></span> OPEN SOURCE · AI-FIRST FRONTEND
        </p>
        <h1>From a prompt<br>to <span class="accent">production.</span></h1>
        <p class="intro">
          A compact Vue starter for real applications. Give any coding agent a
          clear contract, ship a working feature, and prove it with tests rather
          than promises.
        </p>
        <div class="actions">
          <UButton
            color="primary"
            variant="solid"
            size="lg"
            class="primary-link"
            href="https://github.com/kostia7alania/vue-ai-first-starter/generate"
            external
            icon="i-lucide-arrow-up-right"
            >Use this template</UButton
          >
          <RouterLink class="secondary-link" to="/workspace"
            >Try the live demo
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4"
              aria-hidden="true"
            /></RouterLink
          >
        </div>
        <p class="micro">
          MIT licensed · No API key, AI subscription or backend required
        </p>
      </div>
      <div class="terminal">
        <div class="terminal-bar">
          <span class="dots" aria-hidden="true">● ● ●</span
          ><span>terminal / starter</span><span>01</span>
        </div>
        <div class="terminal-body">
          <p class="terminal-label">01 / BOOTSTRAP</p>
          <p>
            <span class="prompt">$</span> pnpm install --frozen-lockfile
            --ignore-scripts
          </p>
          <p><span class="prompt">$</span> pnpm dev</p>
          <p class="terminal-label">02 / IMPLEMENT</p>
          <p>Read AGENTS.md → define acceptance criteria → build one slice.</p>
          <p class="terminal-label">03 / PROVE</p>
          <p><span class="prompt">$</span> pnpm verify</p>
          <p class="checks">
            <span>✓</span> Types <span>✓</span> Unit <span>✓</span> E2E
            <span>✓</span> Bundle
          </p>
        </div>
      </div>
    </div>

    <div class="stack">
      <span>Vue 3</span><span>Vite 8</span><span>Native TS7</span
      ><span>Nuxt UI 4</span><span>FSD Lite</span><span>Playwright</span>
    </div>

    <section class="explain" aria-labelledby="workflow-title">
      <p class="eyebrow">BUILT FOR AGENTS, NOT TIED TO ONE</p>
      <h2 id="workflow-title">A reliable loop, out of the box.</h2>
      <div class="cards">
        <article>
          <UIcon
            name="i-lucide-clipboard-check"
            class="size-6 text-accent"
            aria-hidden="true"
          />
          <h3>Specify</h3>
          <p>
            AGENTS.md, explicit boundaries and acceptance criteria constrain the
            task before code changes.
          </p>
        </article>
        <article>
          <UIcon
            name="i-lucide-code-xml"
            class="size-6 text-accent"
            aria-hidden="true"
          />
          <h3>Implement</h3>
          <p>
            Typed Vue components, page-owned state and explicit UI imports keep
            the footprint small.
          </p>
        </article>
        <article>
          <UIcon
            name="i-lucide-shield-check"
            class="size-6 text-accent"
            aria-hidden="true"
          />
          <h3>Verify</h3>
          <p>
            One command checks lint, architecture, native TypeScript, unit
            tests, the browser and bundle size.
          </p>
        </article>
      </div>
      <a
        class="guide-link"
        href="https://github.com/kostia7alania/vue-ai-first-starter/blob/main/docs/start.md"
        ><UIcon name="i-lucide-book-open" class="size-4" aria-hidden="true" />
        Product idea → spec → task → verified release</a
      >
    </section>

    <StackPicker />
    <section class="explain" aria-labelledby="chooser-title">
      <p class="eyebrow">CHOOSE THE RIGHT STARTER</p>
      <h2 id="chooser-title">Application or content site?</h2>
      <div class="compare">
        <article class="chosen">
          <span class="tag">THIS TEMPLATE</span>
          <h3>Vue + Vite</h3>
          <p>
            Choose this for authenticated dashboards, tools, data-heavy screens
            and long-lived client state.
          </p>
          <RouterLink to="/workspace">Explore the working app →</RouterLink>
        </article>
        <article>
          <span class="tag">CONTENT-FIRST</span>
          <h3>Astro + optional islands</h3>
          <p>
            Choose Astro for landing pages, docs, blogs and mostly static
            content. Hydrate only the parts that need interaction.
          </p>
          <a href="https://kostia7alania.ru/astro-ai-first-starter/"
            >Try Astro demo →</a
          >
          ·
          <a href="https://github.com/kostia7alania/astro-ai-first-starter"
            >Source ↗</a
          >
        </article>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { UButton, UIcon } from '@ui-kit';
import { StackPicker } from '../components/stack-choice';
import './landing.css';
</script>
