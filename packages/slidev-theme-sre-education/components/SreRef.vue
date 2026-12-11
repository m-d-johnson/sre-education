<script setup lang="ts">
import { computed } from 'vue'
import { bookRef } from '../utils/books.js'

// A citation of one of Google's books, the curriculum's references (utils/books.js lists them).
//   <SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />
//   <SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />
//   <SreRef book="bsrs" ch="8" title="Design for Resilience" />
//   <SreRef book="swe-book" ch="24" title="Continuous Delivery" />
//   <SreRef book="sre-book-2e" ch="20" title="How SRE Supports AI" />
// For the SRE book and workbook, slug is the last part of the chapter's URL on sre.google; the
// other two books are addressed by chapter number, so they need no slug.
const props = defineProps<{ book: 'sre-book' | 'workbook' | 'bsrs' | 'swe-book' | 'sre-book-2e', ch: string | number, slug?: string, title: string }>()

const cite = computed(() => bookRef(props))
</script>

<template>
  <a class="sre-ref" :title="cite?.name" :href="cite?.href" target="_blank" rel="noopener">
    <span class="i-carbon-book book-icon" />
    <span class="book">{{ cite?.short ?? book }} · ch. {{ ch }}</span>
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
