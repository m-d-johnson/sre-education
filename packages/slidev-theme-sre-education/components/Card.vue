<script setup lang="ts">
import { computed } from 'vue'

// A card for grids of related ideas: a hairline box with a coloured top stripe.
//   <Card title="SLO" icon="i-carbon-target" tone="primary">The target for an SLI.</Card>
//   <Card eyebrow="Step 1" title="Pick a service" />
// icon:  a Carbon icon class (https://icones.js.org/collection/carbon), e.g. i-carbon-time
// tone:  primary (default), accent, ok, warn, danger, muted. Use status tones only for meaning.
const props = defineProps<{
  title?: string
  eyebrow?: string
  icon?: string
  tone?: 'primary' | 'accent' | 'ok' | 'warn' | 'danger' | 'muted'
}>()

const tone = computed(() => props.tone ?? 'primary')
const stripe = computed(() => tone.value === 'muted' ? 'var(--sre-line)' : `var(--sre-${tone.value})`)
const soft = computed(() => tone.value === 'muted' ? 'var(--sre-surface)' : `var(--sre-${tone.value}-soft)`)
// Text in the tone's colour: accent has a darker "-ink" shade for text (see tokens.css).
const ink = computed(() => tone.value === 'muted' ? 'var(--sre-muted)' : tone.value === 'accent' ? 'var(--sre-accent-ink)' : `var(--sre-${tone.value})`)
</script>

<template>
  <div class="sre-card" :style="{ '--stripe': stripe, '--soft': soft, '--tone': ink }">
    <div v-if="eyebrow" class="eyebrow-label">{{ eyebrow }}</div>
    <div v-if="title || icon" class="head">
      <span v-if="icon" class="icon"><span :class="icon" /></span>
      <span v-if="title" class="title">{{ title }}</span>
    </div>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.sre-card {
  @apply px-4 pt-3 pb-3 h-full;
  background: var(--sre-paper);
  border: 1px solid var(--sre-line);
  border-top: 3px solid var(--stripe);
  border-radius: var(--sre-radius);
  box-shadow: var(--sre-shadow);
}
.eyebrow-label {
  @apply text-xs uppercase font-650 mb-1;
  letter-spacing: 0.08em;
  color: var(--tone);
}
.head { @apply flex items-center gap-2 mb-1; }
.icon {
  @apply inline-flex items-center justify-center shrink-0 rounded-md text-base;
  width: 1.75rem;
  height: 1.75rem;
  background: var(--soft);
  color: var(--tone);
}
.title {
  @apply text-lg font-650 leading-snug;
  color: var(--sre-ink);
}
.body {
  @apply text-base leading-normal;
  color: var(--sre-text);
}
.body :deep(p) { @apply my-1; }
.body :deep(ul) { @apply my-1; }
.body :deep(li) { @apply my-0.5; }
</style>
