// The colour roles a component can take (see the theme README, "Colour").
export type Tone = 'primary' | 'accent' | 'ok' | 'warn' | 'danger' | 'muted'

/**
 * CSS custom properties for a tone: --stripe (borders and stripes), --soft (tinted backgrounds)
 * and --ink (text and icons). Accent text uses --sre-accent-ink: plain accent is too light for
 * text on a light background.
 */
export function toneVars(tone: Tone): Record<string, string> {
  if (tone === 'muted')
    return { '--stripe': 'var(--sre-line)', '--soft': 'var(--sre-surface)', '--ink': 'var(--sre-muted)' }
  return {
    '--stripe': `var(--sre-${tone})`,
    '--soft': `var(--sre-${tone}-soft)`,
    '--ink': tone === 'accent'
      ? 'var(--sre-accent-ink)'
      : `var(--sre-${tone})`,
  }
}
