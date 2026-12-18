// Semantic utility classes for decks, so they never need raw colours. See the theme README.
export default () => ({
  shortcuts: {
    'text-ink': 'text-[var(--sre-ink)]',
    'text-muted': 'text-[var(--sre-muted)]',
    'text-subtle': 'text-[var(--sre-subtle)]',
    'text-primary-strong': 'text-[var(--sre-primary-strong)]',
    'text-accent': 'text-[var(--sre-accent-ink)]',
    'text-ok': 'text-[var(--sre-ok)]',
    'text-warn': 'text-[var(--sre-warn)]',
    'text-danger': 'text-[var(--sre-danger)]',
    'bg-surface': 'bg-[var(--sre-surface)]',
    // A small uppercase label above a heading or inside a box.
    'eyebrow': 'text-xs uppercase tracking-widest font-650 text-[var(--sre-primary)]',
    // A larger opening sentence under a title.
    'lead': 'text-xl leading-snug text-[var(--sre-ink)]',
  },
})
