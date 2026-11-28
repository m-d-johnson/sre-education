<script setup lang="ts">
import { computed } from 'vue'

// A highlighted box for a tip, a warning or a key point.
//   <Callout kind="warn">Synthetic tests can't run inside the clusters yet.</Callout>
const props = defineProps<{ kind?: 'note' | 'tip' | 'warn' | 'key', title?: string }>()

const styles = {
  note: { colour: 'var(--sre-primary)', icon: 'ℹ', title: 'Note' },
  tip: { colour: 'var(--sre-ok)', icon: '✓', title: 'Tip' },
  warn: { colour: 'var(--sre-danger)', icon: '!', title: 'Watch out' },
  key: { colour: 'var(--sre-accent)', icon: '★', title: 'Key point' },
}
const s = computed(() => styles[props.kind ?? 'note'])
</script>

<template>
  <div class="callout" :style="{ '--c': s.colour }">
    <span class="title">{{ s.icon }} {{ title ?? s.title }}</span>
    <span class="body"><slot /></span>
  </div>
</template>

<style scoped>
.callout {
  @apply mt-4 px-4 py-2 rounded-lg text-base;
  border-left: 5px solid var(--c);
  background: color-mix(in srgb, var(--c) 9%, transparent);
}
.title {
  @apply font-650 mr-2;
  color: var(--c);
}
</style>
