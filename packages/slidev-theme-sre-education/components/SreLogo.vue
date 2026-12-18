<script setup lang="ts">
// The SRE education mark: a reliability gauge whose last segment is the error budget.
defineProps<{ size?: number }>()
</script>

<template>
  <svg :width="size ?? 40" :height="size ?? 40" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M8.7 31.3 A16 16 0 1 1 31.3 31.3" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" opacity="0.9" />
    <path d="M27.3 33.9 A16 16 0 0 0 31.3 31.3" fill="none" stroke="var(--sre-accent)" stroke-width="4.5" stroke-linecap="round" />
    <line x1="20" y1="20" x2="29" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    <circle cx="20" cy="20" r="3" fill="currentColor" />
  </svg>
</template>
