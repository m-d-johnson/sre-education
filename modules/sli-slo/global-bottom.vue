<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'

// Footer on every slide: which part of the talk we're in, the slide number, and a progress bar
// split into the talk's parts. A part starts at any slide with `part:` in its front matter, so
// this works unchanged for the 60-minute version.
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
const hidden = computed(() =>
  ['cover', 'end'].includes(currentSlideRoute.value.meta.slide?.frontmatter.layout))
</script>

<template>
  <footer v-if="!hidden" class="absolute bottom-0 left-0 right-0">
    <div class="flex justify-between px-4 pb-1 text-xs opacity-50">
      <span>{{ current?.name }}</span>
      <span>{{ currentPage }} / {{ total }}</span>
    </div>
    <div class="flex gap-1 h-1">
      <div
        v-for="p in parts" :key="p.no"
        class="bg-gray-500 bg-opacity-30" :style="{ flexGrow: p.size }"
      >
        <div class="h-full bg-blue-500" :style="{ width: `${p.done * 100}%` }" />
      </div>
    </div>
  </footer>
</template>
