<script setup lang="ts">
import { computed } from 'vue'

// A short in-session activity: something the room does, not just hears.
//   <Activity minutes="2" kind="pairs">Which of these does your team still do?</Activity>
// kind: pairs (talk to a neighbour), solo (think or write alone), room (the whole room),
//       predict (commit to an answer before the reveal). Keep activities to 1–4 minutes.

const props = defineProps<{ minutes?: number | string, kind?: 'pairs' | 'solo' | 'room' | 'predict', title?: string }>()

const kinds = {
  pairs: { icon: 'i-carbon-chat', label: 'In pairs' },
  solo: { icon: 'i-carbon-pen', label: 'On your own' },
  room: { icon: 'i-carbon-group', label: 'Whole room' },
  predict: { icon: 'i-carbon-idea', label: 'Predict first' },
} as const
const k = computed(() => kinds[props.kind ?? 'pairs'])
</script>

<template>
  <div class="activity">
    <div class="label">
      <span :class="k.icon" class="mr-1" />{{ title ?? k.label }}
      <span v-if="minutes" class="time"><span class="i-carbon-timer mr-1" />{{ minutes }} min</span>
    </div>
    <div class="body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.activity {
  @apply mt-4 px-4 py-2.5 text-base leading-normal;
  border: 1px solid var(--sre-line);
  border-left: 4px solid var(--sre-primary-strong);
  border-radius: 0 var(--sre-radius) var(--sre-radius) 0;
  background: var(--sre-primary-soft);
  color: var(--sre-text);
}
.label {
  @apply flex items-center text-xs uppercase font-700 mb-1;
  letter-spacing: 0.08em;
  color: var(--sre-primary-strong);
}
.time { @apply ml-auto inline-flex items-center; color: var(--sre-muted); }
.body :deep(p) { @apply my-0.5; }
</style>
