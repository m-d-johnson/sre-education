<script setup lang="ts">
// A callout with an example prompt for the Ámbar AI skill, shown on the how-to steps.
defineProps<{ prompt: string, tool?: string }>()
</script>

<template>
  <div class="ai-tip">
    <span class="label"><span class="i-carbon-machine-learning-model mr-1" />{{ tool ?? 'AI shortcut' }}</span>
    <span class="prompt">"{{ prompt }}"</span>
  </div>
</template>

<style scoped>
.ai-tip {
  @apply mt-4 px-4 py-2.5 text-sm leading-normal;
  border: 1px solid var(--sre-line);
  border-left: 4px solid var(--sre-primary);
  border-radius: 0 var(--sre-radius) var(--sre-radius) 0;
  background: var(--sre-primary-soft);
  color: var(--sre-text);
}
.label {
  @apply inline-flex items-center text-xs uppercase font-700 mr-2;
  letter-spacing: 0.08em;
  color: var(--sre-primary-strong);
  vertical-align: 0.1em;
}
.prompt { @apply italic; }
</style>
