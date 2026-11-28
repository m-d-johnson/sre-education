<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'

// Footer on every slide except the cover and end: which part of the talk we're in, the slide
// number, and a progress bar split into the talk's parts. A part starts at any slide with
// `part:` in its front matter, so decks that select slides from another deck work unchanged.
const { slides, currentPage, total, currentSlideRoute } = useNav()

const parts = computed(() => {
  const starts = slides.value
    .filter(s => s.meta.slide?.frontmatter.part)
    .map(s => ({ no: s.no, name: String(s.meta.slide.frontmatter.part) }))
  if (!starts.length || starts[0].no > 1)
    starts.unshift({ no: 1, name: '' })
  return starts.map((p, i) => {
    const end = (starts[i + 1]?.no ?? total.value + 1) - 1
    const size = end - p.no + 1
    const done = Math.max(0, Math.min(currentPage.value - p.no + 1, size))
    return { ...p, size, done: done / size, current: currentPage.value >= p.no && currentPage.value <= end }
  })
})
const current = computed(() => parts.value.find(p => p.current))
const layout = computed(() => currentSlideRoute.value.meta.slide?.frontmatter.layout)
const hidden = computed(() => ['cover', 'end'].includes(layout.value))
</script>

<template>
  <footer v-if="!hidden" class="sre-footer" :class="{ inverse: layout === 'section' }">
    <div class="row">
      <span>{{ current?.name }}</span>
      <span>{{ currentPage }} / {{ total }}</span>
    </div>
    <div class="bar">
      <div v-for="p in parts" :key="p.no" class="seg" :style="{ flexGrow: p.size }">
        <div class="fill" :style="{ width: `${p.done * 100}%` }" />
      </div>
    </div>
  </footer>
</template>

<style scoped>
.sre-footer {
  position: absolute;
  z-index: 10;
  left: 0;
  right: 0;
  bottom: 0;
  color: var(--sre-muted);
}
.sre-footer.inverse { color: var(--sre-on-primary); }
html.dark .sre-footer.inverse { color: #ffffff; }
.row {
  @apply flex justify-between px-4 pb-1 text-xs;
  opacity: 0.8;
}
.bar { @apply flex gap-1 h-1; }
.seg { background: color-mix(in srgb, currentColor 22%, transparent); }
.fill { height: 100%; background: var(--sre-accent); }
</style>
