<script setup lang="ts">
import { computed } from 'vue'

// A citation of Google's SRE books, the curriculum's reference methodology.
//   <SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />
//   <SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />
// slug is the last part of the chapter's URL on sre.google.
const props = defineProps<{ book: 'sre-book' | 'workbook', ch: string | number, slug: string, title: string }>()

const href = computed(() => `https://sre.google/${props.book}/${props.slug}/`)
const label = computed(() => props.book === 'sre-book'
  ? 'SRE book'
  : 'SRE workbook')
</script>

<template>
  <a class="sre-ref" :href="href" target="_blank" rel="noopener">
    <span class="i-carbon-book book-icon" />
    <span class="book">{{ label }} · ch. {{ ch }}</span>
    <span class="title">{{ title }}</span>
  </a>
</template>

<style scoped>
.sre-ref {
  @apply inline-flex items-center gap-2 text-sm px-3 py-1 mr-2 my-1;
  border-radius: 999px;
  background: var(--sre-primary-soft);
  color: var(--sre-ink) !important;
  text-decoration: none !important;
}
.book-icon { color: var(--sre-primary); }
.book {
  @apply text-xs uppercase font-700;
  letter-spacing: 0.06em;
  color: var(--sre-primary-strong);
}
</style>
