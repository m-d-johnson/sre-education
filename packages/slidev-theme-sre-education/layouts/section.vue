<template>
  <!-- Section divider: full primary colour, left-aligned. Use "# Part 1" and "## Title". -->
  <div class="slidev-layout section">
    <div class="my-auto">
      <slot />
    </div>
    <SreLogo class="mark" :size="220" />
  </div>
</template>

<style scoped>
.slidev-layout.section {
  display: grid;
  position: relative;
  overflow: hidden;
  background: var(--sre-primary);
  color: var(--sre-on-primary);
}
.slidev-layout.section :deep(h1) {
  @apply text-xl uppercase tracking-widest font-650 mb-2;
  color: inherit;
  opacity: 0.85;
}
.slidev-layout.section :deep(h2) {
  @apply text-6xl font-750 leading-tight;
  letter-spacing: -0.02em;
}
.slidev-layout.section :deep(p) { @apply text-xl mt-4 opacity-85; color: inherit; }
.mark {
  position: absolute;
  right: -30px;
  bottom: -40px;
  opacity: 0.14;
}
</style>
