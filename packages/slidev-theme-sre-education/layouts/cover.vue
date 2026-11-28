<script setup lang="ts">
import { computed } from 'vue'
import { useDeckSetting } from '../utils/deck'

// Title slide. It shows three levels, from the course down to this session:
//
//   SRE EDUCATION      A course in site reliab…    ← the course (`course`, `courseTagline`)
//   MODULE · Service level objectives              ← the module (headmatter `module`)
//   <the slide's # title>                          ← the session or presentation
//   <the paragraph under it>                       ← one-line summary
//   Session 1 of 2                    45 minutes   ← headmatter `session`, and Slidev's `duration`
//
// Values come from the slide's front matter, or the deck's headmatter. The course and its tagline
// are set once, for every deck, in the theme's package.json (`slidev.defaults`).
const setting = useDeckSetting()
const course = computed(() => setting('course'))
const tagline = computed(() => setting('courseTagline'))
const module = computed(() => setting('module'))
const session = computed(() => setting('session'))
// Slidev's duration ("45min") as words ("45 minutes").
const duration = computed(() => {
  const value = setting('duration')
  if (value == null || value === '')
    return ''
  const minutes = String(value).match(/^(\d+)\s*min$/)
  return minutes
    ? `${minutes[1]} minutes`
    : String(value)
})
</script>

<template>
  <div class="slidev-layout cover">
    <header class="course">
      <SreLogo :size="30" />
      <span class="course-name">{{ course }}</span>
      <span class="tagline">{{ tagline }}</span>
    </header>

    <div class="body">
      <div v-if="module" class="module">
        <span class="module-label">Module</span>
        <span class="module-name">{{ module }}</span>
      </div>
      <slot />
    </div>

    <footer class="meta">
      <span v-if="session" class="item"><span class="i-carbon-presentation-file" />{{ session }}</span>
      <!-- An empty span keeps the duration on the right when there's no session. -->
      <span v-else />
      <span v-if="duration" class="item"><span class="i-carbon-time" />{{ duration }}</span>
    </footer>
  </div>
</template>

<style scoped>
.slidev-layout.cover {
  display: grid;
  grid-template-rows: auto 1fr auto;
  background-color: var(--sre-cover);
  color: var(--sre-on-cover);
  background-image:
    radial-gradient(circle at 88% 16%, color-mix(in srgb, var(--sre-primary) 42%, transparent) 0, transparent 36%),
    radial-gradient(circle at 8% 110%, color-mix(in srgb, var(--sre-accent) 18%, transparent) 0, transparent 30%);
}

/* The course: the brand, top left. */
.course {
  @apply flex items-center gap-3;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent);
}
.course-name {
  @apply text-sm uppercase font-700;
  letter-spacing: 0.18em;
}
.tagline {
  @apply ml-auto text-sm;
  color: var(--sre-on-cover-muted);
}

/* The module, then the session title. */
.body { @apply my-auto; max-width: 48rem; }
.module {
  @apply flex items-baseline gap-3 mb-4;
}
.module-label {
  @apply text-xs uppercase font-700;
  letter-spacing: 0.16em;
  color: var(--sre-accent-on-cover);
}
.module-name {
  @apply text-2xl font-650;
  letter-spacing: -0.01em;
  color: color-mix(in srgb, var(--sre-primary) 45%, var(--sre-on-cover));
}
.body :deep(h1) {
  @apply text-6xl font-750 mb-5;
  color: inherit;
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.body :deep(p) {
  @apply text-xl;
  color: var(--sre-on-cover-muted);
  line-height: 1.5;
}

/* The session and its length. */
.meta {
  @apply flex justify-between items-center text-sm font-600;
  padding-top: 0.9rem;
  border-top: 1px solid color-mix(in srgb, currentColor 16%, transparent);
  color: var(--sre-on-cover-muted);
}
.item { @apply inline-flex items-center gap-2; }
</style>
