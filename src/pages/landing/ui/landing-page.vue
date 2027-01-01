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
          <RouterLink class="primary-link" to="/workspace"
            >Try the live demo
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4"
              aria-hidden="true"
            /></RouterLink
          >
          <a
            class="secondary-link"
            href="https://github.com/kostia7alania/vue-ai-first-starter/generate"
            >Use this template <span aria-hidden="true">→</span></a
          >
        </div>
        <p class="micro">
          MIT licensed · No API key, AI subscription or backend required
        </p>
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
          <p>
            Built from {{ env.buildSha || 'your local checkout' }}. No private
            metadata or runtime service.
          </p>
        </details>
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
    <footer class="landing-footer">
      <span>Vue AI-first Starter · MIT</span
      ><a href="https://github.com/kostia7alania/vue-ai-first-starter"
        >Source on GitHub ↗</a
      >
    </footer>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { env } from '@/shared/config';
import { UIcon } from '@ui-kit';
</script>

<style scoped>
.landing {
  padding: clamp(44px, 7vw, 88px) 0 20px;
}
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: clamp(24px, 5vw, 56px);
  align-items: center;
}
.hero-label {
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.12em;
  font-weight: 700;
}
.signal {
  background: #5ee4ab;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  box-shadow: 0 0 12px #5ee4ab;
}
.hero h1 {
  font-size: clamp(39px, 6.2vw, 76px);
  letter-spacing: -0.068em;
  line-height: 1.02;
  font-weight: 830;
  margin: 20px 0;
}
.accent {
  color: #78e7b6;
}
.intro {
  max-width: 44ch;
  color: #b0c7c1;
  font-size: clamp(16px, 2vw, 19px);
  line-height: 1.65;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 25px 0 15px;
}
.actions a {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding: 12px 17px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 750;
  transition: background 150ms;
}
.primary-link {
  background: #70e4ae;
  color: #102822;
}
.primary-link:hover {
  background: #a3f4ce;
}
.secondary-link {
  color: #e4f1ec;
  border: 1px solid #42635e;
}
.secondary-link:hover {
  background: #233b36;
}
.micro {
  color: #9bb9b3;
  font-size: 12px;
}
.terminal {
  min-width: 0;
  border: 1px solid #33544a;
  border-radius: 14px;
  background: #0b1817;
  box-shadow: 0 18px 58px #07121099;
}
.terminal-bar {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 15px;
  color: #9db9b2;
  border-bottom: 1px solid #2c453e;
  font:
    11px ui-monospace,
    monospace;
}
.dots {
  color: #6bb299;
  letter-spacing: 2px;
}
.terminal-body {
  padding: clamp(17px, 3vw, 28px);
  font:
    12px / 1.75 ui-monospace,
    monospace;
  color: #c3dcd4;
  overflow-wrap: anywhere;
}
.terminal-body p {
  margin: 5px 0;
}
.terminal-body .terminal-label {
  color: #76ad99;
  font-size: 10px;
  letter-spacing: 0.08em;
  margin-top: 17px;
}
.terminal-body .terminal-label:first-child {
  margin-top: 0;
}
.prompt,
.checks :where(span) {
  color: #70e4ae;
}
.checks {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding-top: 9px;
}
.stack {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px 23px;
  padding: 22px 0;
  margin: 54px 0 62px;
  border-block: 1px solid #304b4c;
  font-size: 13px;
  color: #a8c3bc;
  font-weight: 650;
}
.explain {
  margin: 0 0 47px;
}
.explain h2 {
  font-size: clamp(24px, 3vw, 32px);
  letter-spacing: -0.04em;
  margin: 8px 0 18px;
}
.cards,
.compare {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.compare {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
article {
  border: 1px solid #304b4c;
  background: #142725;
  border-radius: 12px;
  padding: 22px;
}
article h3 {
  font-size: 18px;
  font-weight: 700;
  margin: 11px 0 7px;
}
article :where(p) {
  color: #a8c3bc;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
}
.ordinal,
.tag {
  font:
    11px ui-monospace,
    monospace;
  color: #7fe1b7;
}
.chosen {
  border-color: #4c9b7d;
  background: #19342e;
}
.compare a {
  display: inline-block;
  margin-top: 16px;
  color: #8ae8bf;
  font-size: 13px;
  font-weight: 650;
}
.landing-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 0;
  border-top: 1px solid #304b4c;
  color: #9bb9b3;
  font-size: 12px;
}
@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
  }
  .cards,
  .compare {
    grid-template-columns: 1fr;
  }
  .stack {
    margin-block: 34px;
    justify-content: flex-start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .actions a {
    transition: none;
  }
}

.build-badge {
  margin-top: 12px;
  font-size: 12px;
  color: var(--ui-text-muted);
}
.build-badge summary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  color: var(--ui-text);
}
.build-badge p {
  margin-top: 8px;
}
.guide-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--starter-accent);
  margin-top: 16px;
  font-weight: 650;
}
.guide-link:hover {
  color: var(--starter-accent-strong);
}
</style>
