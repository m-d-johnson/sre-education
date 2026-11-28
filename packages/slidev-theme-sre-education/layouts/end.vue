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
  background-color: var(--sre-cover);
  color: var(--sre-on-cover);
  background-image: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--sre-primary) 30%, transparent) 0, transparent 45%);
}
.slidev-layout.end :deep(h1) {
  @apply text-6xl font-750;
  color: inherit;
  letter-spacing: -0.03em;
}
.slidev-layout.end :deep(h1)::after {
  content: '';
  display: block;
  width: 3rem;
  height: 4px;
  margin: 1.1rem auto 0;
  border-radius: 2px;
  background: var(--sre-accent);
}
.slidev-layout.end :deep(p) { @apply text-lg mt-4; color: inherit; opacity: 0.7; }
.brand {
  @apply flex items-center justify-center gap-2 text-sm font-650;
  opacity: 0.75;
}
</style>
