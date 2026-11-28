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
  background-color: var(--sre-cover);
  color: var(--sre-on-cover);
  background-image:
    radial-gradient(circle at 88% 16%, color-mix(in srgb, var(--sre-primary) 42%, transparent) 0, transparent 36%),
    radial-gradient(circle at 8% 110%, color-mix(in srgb, var(--sre-accent) 18%, transparent) 0, transparent 30%);
}
.kicker {
  @apply text-xs uppercase font-650;
  letter-spacing: 0.14em;
  color: var(--sre-accent);
}
.sep { @apply mx-2 opacity-60; }
.body { @apply my-auto; max-width: 46rem; }
.body :deep(h1) {
  @apply text-6xl font-750 mb-5;
  color: inherit;
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.body :deep(p) {
  @apply text-xl;
  color: inherit;
  opacity: 0.78;
  line-height: 1.5;
}
.foot {
  @apply flex justify-between items-center text-sm;
  opacity: 0.75;
  border-top: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  padding-top: 0.9rem;
}
.brand { @apply flex items-center gap-2 font-650; }
</style>
