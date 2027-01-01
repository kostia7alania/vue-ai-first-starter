<template>
  <section id="choose" class="chooser" aria-labelledby="choose-title">
    <div>
      <p class="label">Stack decision</p>
      <h2 id="choose-title">What are you building?</h2>
      <p class="muted">
        Try the decision rule. The recommendation updates as you choose.
      </p>
    </div>
    <div class="picker">
      <fieldset>
        <legend class="visually-hidden">Choose your project type</legend>
        <label
          ><input type="radio" v-model="kind" name="kind" value="content">
          <span
            ><strong>Content-first</strong
            ><small class="option-description"
              >Landing, docs, blog, catalogue</small
            ></span
          ></label
        >
        <label
          ><input type="radio" v-model="kind" name="kind" value="application">
          <span
            ><strong>App-first</strong
            ><small class="option-description"
              >Dashboard, editor, internal tool</small
            ></span
          ></label
        >
        <label
          ><input type="radio" v-model="kind" name="kind" value="hybrid">
          <span
            ><strong>Mixed</strong
            ><small class="option-description"
              >Public website with small interactive regions</small
            ></span
          ></label
        >
      </fieldset>
      <div class="recommendation">
        <p class="label">Start with</p>
        <p id="pick-result" class="result" aria-live="polite">
          {{ choice.title }}
        </p>
        <p id="pick-reason">{{ choice.rationale }}</p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { choices, type ProjectKind } from '../lib';
const kind = ref<ProjectKind>('content');
const choice = computed(() => choices[kind.value]);
</script>
