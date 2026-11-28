<template>
  <!-- Section divider: full primary colour, left-aligned. Use "# Part 1" (small) and "## Title". -->
  <div class="slidev-layout section">
    <div class="my-auto">
      <slot />
    </div>
    <SreLogo class="mark" :size="240" />
  </div>
</template>

<style scoped>
.slidev-layout.section {
  display: grid;
  position: relative;
  overflow: hidden;
  background-color: var(--sre-primary-strong);
  background-image: linear-gradient(135deg, var(--sre-primary-strong) 0%, var(--sre-primary) 100%);
  color: var(--sre-on-primary);
}
html.dark .slidev-layout.section {
  background-image: linear-gradient(135deg, #0b4f4c 0%, #0e6d69 100%);
  color: #ffffff;
}
.slidev-layout.section :deep(h1) {
  @apply text-sm uppercase font-700 mb-3;
  letter-spacing: 0.16em;
  color: inherit;
  opacity: 0.8;
}
.slidev-layout.section :deep(h1)::after {
  content: '';
  display: block;
  width: 2.5rem;
  height: 3px;
  margin-top: 0.7rem;
  border-radius: 2px;
  background: var(--sre-accent);
}
.slidev-layout.section :deep(h2) {
  @apply text-6xl font-750;
  color: inherit;
  line-height: 1.05;
  letter-spacing: -0.03em;
  max-width: 44rem;
}
.slidev-layout.section :deep(p) { @apply text-xl mt-4; color: inherit; opacity: 0.85; }
.mark {
  position: absolute;
  right: -36px;
  bottom: -48px;
  opacity: 0.12;
}
</style>
