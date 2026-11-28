<script setup lang="ts">
// How the platform and SRE teams commit to working with teams. Shown early in every session.
// The wording lives here only, so it stays identical everywhere. Change it here, with the
// maintainers' agreement: it's a promise, so only promise what the teams can keep.
//   <OurCommitments />          a full box, for a slide of its own or under a statement
//   <OurCommitments compact />  a one-row strip, for the plan slide
defineProps<{ compact?: boolean }>()

const items = [
  { icon: 'i-carbon-rocket', text: 'Keep you shipping fast, and remove friction' },
  { icon: 'i-carbon-idea', text: 'Explain the reasoning behind every standard' },
  { icon: 'i-carbon-chat', text: 'Change a standard that doesn\'t work for you, or explain why not' },
  { icon: 'i-carbon-user-favorite', text: 'You own your service. We\'re here to help' },
]
</script>

<template>
  <div class="commitments" :class="{ compact }">
    <div class="label">
      <span class="i-carbon-partnership mr-1" />How we'll work with you
    </div>
    <div class="items">
      <div v-for="i in items" :key="i.text" class="item">
        <span :class="i.icon" class="icon" />
        <span>{{ i.text }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.commitments {
  @apply mt-6 px-5 py-4 text-left;
  border: 1px solid var(--sre-line);
  border-top: 3px solid var(--sre-accent);
  border-radius: var(--sre-radius);
  background: var(--sre-paper);
  box-shadow: var(--sre-shadow);
  color: var(--sre-text);
}
.label {
  @apply flex items-center text-xs uppercase font-700 mb-3;
  letter-spacing: 0.1em;
  color: var(--sre-accent-ink);
}
.items {
  @apply grid grid-cols-2 gap-x-6 gap-y-2 text-base leading-snug;
}
.item { @apply flex items-start gap-2; }
.icon {
  @apply mt-0.5;
  color: var(--sre-primary);
}

.compact { @apply mt-4 px-4 py-2.5; }
.compact .label { @apply mb-1.5; }
.compact .items { @apply grid-cols-4 gap-x-4 text-sm; }
</style>
