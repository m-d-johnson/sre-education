<script setup lang="ts">
import { onMounted, ref } from 'vue'
import '../utils/name-wheel.js'

// A spinning wheel that picks one name or choice from a list (see utils/name-wheel.js).
// Use it for volunteers, an order, or a scenario: never to call on someone who hasn't offered.
const props = withDefaults(defineProps<{
  /** Starting entries, separated by "|". People can edit them on the slide. */
  entries?: string
  /** The wheel's diameter in pixels. */
  size?: number
}>(), { entries: '', size: 340 })

const host = ref<HTMLElement>()
onMounted(() => {
  // Created here rather than in the template, so Vue doesn't treat it as an unknown component.
  const wheel = document.createElement('name-wheel')
  wheel.setAttribute('entries', props.entries)
  wheel.setAttribute('size', String(props.size))
  host.value?.append(wheel)
})
</script>

<template>
  <div ref="host" class="text-left" />
</template>
