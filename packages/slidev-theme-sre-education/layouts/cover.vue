<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

// Title slide. Front matter (or the deck's headmatter) can set:
//   module:   the module's name, shown above the title
//   session:  e.g. "Session 1 of 2 · What they are"
//   duration: Slidev's own presenter-timer setting, e.g. "45min": shown as "45 minutes"
const { $frontmatter, $slidev } = useSlideContext()
const pick = (key: string) => computed(() => ($frontmatter as any)?.[key] ?? ($slidev.configs as any)?.[key])
const module = pick('module')
const session = pick('session')
const rawDuration = pick('duration')
const duration = computed(() => {
  const d = rawDuration.value
  if (d == null || d === '')
    return ''
  const m = String(d).match(/^(\d+)\s*min$/)
  return m ? `${m[1]} minutes` : String(d)
})
</script>

<template>
  <div class="slidev-layout cover">
    <div class="kicker">
      <span v-if="module">{{ module }}</span>
      <span v-if="module && session" class="sep">·</span>
      <span v-if="session">{{ session }}</span>
    </div>
    <div class="body">
      <slot />
    </div>
    <div class="foot">
      <span class="brand"><SreLogo :size="28" /> SRE education</span>
      <span v-if="duration">{{ duration }}</span>
    </div>
  </div>
</template>

<style scoped>
.slidev-layout.cover {
  display: grid;
  grid-template-rows: auto 1fr auto;
  background: var(--sre-ink);
  color: var(--sre-paper);
  background-image: radial-gradient(circle at 92% 18%, color-mix(in srgb, var(--sre-primary) 45%, transparent) 0, transparent 38%);
}
html.dark .slidev-layout.cover {
  background-color: #08101d;
  color: #e6e9ef;
}
.kicker {
  @apply text-sm uppercase tracking-widest font-600;
  color: var(--sre-accent);
}
.sep { @apply mx-2 opacity-60; }
.body { @apply my-auto; }
.body :deep(h1) {
  @apply text-6xl font-750 leading-tight mb-4;
  letter-spacing: -0.02em;
}
.body :deep(p) {
  @apply text-lg opacity-75;
  color: inherit;
}
.foot {
  @apply flex justify-between items-center text-sm opacity-80;
}
.brand { @apply flex items-center gap-2 font-650; }
</style>
