<script setup lang="ts">
import { computed } from 'vue'
import { toneVars } from '../utils/tone'

// A highlighted box for a tip, a warning or the key point of a slide. At most one per slide.
//   <Callout kind="warn">Synthetic tests can't run inside the clusters yet.</Callout>
// kind: note (default), tip, warn, key. "warn" is the danger tone (red): a callout warns about a
// risk, while a Card's tone="warn" (yellow) means caution.
const props = defineProps<{ kind?: 'note' | 'tip' | 'warn' | 'key', title?: string }>()

const styles = {
  note: { tone: 'primary', icon: 'i-carbon-information', title: 'Note' },
  tip: { tone: 'ok', icon: 'i-carbon-idea', title: 'Tip' },
  warn: { tone: 'danger', icon: 'i-carbon-warning-alt', title: 'Watch out' },
  key: { tone: 'accent', icon: 'i-carbon-star', title: 'Key point' },
} as const
const s = computed(() => styles[props.kind ?? 'note'])
</script>

<template>
  <div class="callout" :style="toneVars(s.tone)">
    <span class="label"><span :class="s.icon" class="mr-1" />{{ title ?? s.title }}</span>
    <span class="body"><slot /></span>
  </div>
</template>

<style scoped>
.callout {
  @apply mt-4 px-4 py-2.5 text-base leading-normal;
  border-left: 4px solid var(--stripe);
  border-radius: 0 var(--sre-radius) var(--sre-radius) 0;
  background: var(--soft);
  color: var(--sre-text);
}
.label {
  @apply inline-flex items-center text-xs uppercase font-700 mr-2;
  letter-spacing: 0.08em;
  color: var(--ink);
  vertical-align: 0.1em;
}
.body :deep(p) { @apply inline; }
</style>
