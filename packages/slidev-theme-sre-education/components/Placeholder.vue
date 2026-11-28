<script setup lang="ts">
// Marks content that hasn't been written yet. Put the intended content in the slot, as a list.
// Search the repository for "<Placeholder" to find what's left to write.
defineProps<{ label?: string }>()
</script>

<template>
  <div class="placeholder">
    <div class="label">
      <span class="i-carbon-pen mr-1" />{{ label ?? 'Placeholder: to be written' }}
    </div>
    <div class="content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.placeholder {
  @apply mt-4 px-5 py-3 text-base;
  border: 1.5px dashed var(--sre-warn);
  border-radius: var(--sre-radius);
  background: var(--sre-warn-soft);
  color: var(--sre-text);
}
.label {
  @apply flex items-center text-xs uppercase font-700 mb-1;
  letter-spacing: 0.08em;
  color: var(--sre-warn);
}
.content :deep(ul) { @apply my-0; }
.content :deep(li) { @apply my-0.5; }
.content :deep(li)::before { background: var(--sre-warn); }
</style>
