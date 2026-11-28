<script setup lang="ts">
import { computed } from 'vue'

// A bordered card for grids of related ideas.
//   <Card title="SLO" icon="🎯" tone="primary">The target for an SLI.</Card>
// tone: primary (default), accent, ok, warn, danger, muted
const props = defineProps<{ title?: string, icon?: string, tone?: 'primary' | 'accent' | 'ok' | 'warn' | 'danger' | 'muted' }>()
const colour = computed(() => props.tone === 'muted' ? 'var(--sre-line)' : `var(--sre-${props.tone ?? 'primary'})`)
</script>

<template>
  <div class="sre-card" :style="{ '--c': colour }">
    <div v-if="title" class="title"><span v-if="icon" class="mr-1">{{ icon }}</span>{{ title }}</div>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.sre-card {
  @apply px-4 py-3 rounded-lg h-full;
  border: 2px solid var(--c);
  background: color-mix(in srgb, var(--c) 6%, transparent);
}
.title { @apply text-lg font-650 mb-1; }
.body { @apply text-base; }
.body :deep(p) { @apply my-1; }
</style>
