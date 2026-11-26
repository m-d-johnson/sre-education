<script setup lang="ts">
// A callout with an example prompt, shown on the how-to steps.
defineProps<{ prompt: string, tool?: string }>()
</script>

<template>
  <div class="mt-4 px-4 py-2 rounded-lg border border-purple-400 bg-purple-500 bg-opacity-10 text-sm">
    <span class="font-bold text-purple-400">🤖 {{ tool ?? 'AI shortcut' }}:</span>
    <span class="italic"> "{{ prompt }}"</span>
  </div>
</template>
