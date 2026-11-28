<script setup lang="ts">
import { computed } from 'vue'

// A citation of Google's SRE books, the curriculum's reference methodology.
//   <SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />
//   <SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />
// slug is the last part of the chapter's URL on sre.google.
const props = defineProps<{ book: 'sre-book' | 'workbook', ch: string | number, slug: string, title: string }>()

const href = computed(() => `https://sre.google/${props.book}/${props.slug}/`)
const label = computed(() => props.book === 'sre-book' ? 'SRE book' : 'SRE workbook')
</script>

<template>
  <a class="sre-ref" :href="href" target="_blank" rel="noopener">
    <span class="book">{{ label }} · ch. {{ ch }}</span>
    <span class="title">{{ title }}</span>
  </a>
</template>

<style scoped>
.sre-ref {
  @apply inline-flex items-center gap-2 text-sm rounded-full px-3 py-0.5 mr-2 my-1;
  background: var(--sre-primary-soft);
  color: var(--sre-ink) !important;
  border: none !important;
}
.book {
  @apply text-xs uppercase tracking-wider font-650;
  color: var(--sre-primary);
}
</style>
