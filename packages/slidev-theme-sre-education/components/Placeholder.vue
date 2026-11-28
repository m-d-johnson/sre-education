<script setup lang="ts">
// Marks content that hasn't been written yet. Put the intended content in the slot, as a list.
// Search the repository for "<Placeholder" to find what's left to write.
defineProps<{ label?: string }>()
</script>

<template>
  <div class="placeholder">
    <div class="label">✎ {{ label ?? 'Placeholder: to be written' }}</div>
    <div class="content"><slot /></div>
  </div>
</template>

<style scoped>
.placeholder {
  @apply mt-4 px-5 py-3 rounded-lg text-base;
  border: 2px dashed var(--sre-accent);
  background: color-mix(in srgb, var(--sre-accent) 7%, transparent);
}
.label {
  @apply text-xs uppercase tracking-widest font-650 mb-1;
  color: var(--sre-warn);
}
.content :deep(ul) { @apply my-0; }
.content :deep(li) { @apply my-0.5; }
</style>
