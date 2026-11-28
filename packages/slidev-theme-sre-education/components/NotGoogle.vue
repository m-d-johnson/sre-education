<script setup lang="ts">
import { computed } from 'vue'
import { useDeckSetting } from '../utils/deck'

// A reminder that the organisation isn't Google: its scale, teams and needs differ, so the
// details will too, but the principles carry over. The wording lives here only. The name comes
// from the theme's `organisation` default, so a fork changes it in one place.
//   <NotGoogle />          a callout, on a slide that introduces Google's practices
//   <NotGoogle compact />  one line, on "Further reading" slides next to the Google citations
defineProps<{ compact?: boolean }>()

const setting = useDeckSetting()
const organisation = computed(() => String(setting('organisation') ?? 'Your organisation'))
</script>

<template>
  <p v-if="compact" class="not-google-line">
    <span class="i-carbon-scales mr-1" aria-hidden="true" />
    {{ organisation }} isn't Google: our scale, teams and needs differ, so the details will too.
    The principles are the same.
  </p>
  <Callout v-else kind="note" title="Not Google">
    {{ organisation }} isn't Google. Our scale, our teams and our needs are different, so the
    numbers and the details will differ. <b>The principles are the same,</b> and that's what we
    take from Google's books.
  </Callout>
</template>

<style scoped>
.not-google-line {
  @apply mt-4 text-sm;
  color: var(--sre-muted);
}
</style>
