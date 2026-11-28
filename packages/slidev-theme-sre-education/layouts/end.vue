<template>
  <!-- Closing slide, usually "# Questions?". Matches the cover. -->
  <div class="slidev-layout end">
    <div class="my-auto text-center">
      <slot />
    </div>
    <div class="brand"><SreLogo :size="28" /> SRE education</div>
  </div>
</template>

<style scoped>
.slidev-layout.end {
  display: grid;
  grid-template-rows: 1fr auto;
  background: var(--sre-ink);
  color: var(--sre-paper);
}
html.dark .slidev-layout.end { background: #08101d; color: #e6e9ef; }
.slidev-layout.end :deep(h1) {
  @apply text-6xl font-750;
  letter-spacing: -0.02em;
}
.slidev-layout.end :deep(p) { @apply text-xl opacity-75; color: inherit; }
.brand {
  @apply flex items-center justify-center gap-2 text-sm font-650 opacity-80;
}
</style>
