<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { renderSVG } from 'uqr'
import { computed } from 'vue'
import { useDeckSetting } from '../utils/deck'

// A QR code that opens this slide on a phone, from the published site. It shows only when
// `qrCodes` is true and `siteUrl` is set (the theme's defaults, or a deck's headmatter), so an
// organisation where phones aren't used in sessions can turn every one off in one place.
const props = defineProps<{
  /** The deck's path on the site, such as "on-call/session-1". */
  deck: string
  /** What scanning it opens, in a few words. */
  label?: string
}>()

const setting = useDeckSetting()
const { $page } = useSlideContext()

const url = computed(() => {
  const site = String(setting('siteUrl') ?? '').replace(/\/+$/, '')
  return setting('qrCodes') === true && site
    ? `${site}/${props.deck}/#/${$page.value}`
    : ''
})
const svg = computed(() => url.value
  ? renderSVG(url.value, { border: 1 })
  : '')
const caption = computed(() => props.label ?? 'Open this slide on your phone')
</script>

<template>
  <div v-if="url" class="sre-qr">
    <!-- nosemgrep: sre-education.v-html (the SVG is drawn by uqr from our own site address, never from deck text) -->
    <div class="sre-qr-code" role="img" :aria-label="`QR code: ${caption}`" v-html="svg" />
    <a :href="url" class="sre-qr-caption">{{ caption }}</a>
  </div>
</template>

<style scoped>
.sre-qr {
  position: absolute;
  right: 3.5rem;
  bottom: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  width: 8rem;
}
/* Always dark on white, in dark mode too, so every phone camera can read it. */
.sre-qr-code {
  width: 7rem;
  padding: 0.25rem;
  border-radius: 6px;
  background: #fff;
}
.sre-qr-code :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}
.sre-qr-code :deep(svg) :is(path, rect)[fill='white'] {
  fill: #fff;
}
.sre-qr-code :deep(svg) :is(path, rect)[fill='black'] {
  fill: #000;
}
.sre-qr-caption {
  font-size: 0.75rem;
  line-height: 1.2;
  text-align: center;
  color: var(--sre-muted);
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
