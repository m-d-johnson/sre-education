// Check the theme's colours meet WCAG 2.2 AA contrast, in light and dark mode.
//   node scripts/check-contrast.mjs
// Text colours need 4.5:1 against every background they're used on; colours used only for fills,
// borders and bars (accent) need 3:1 (WCAG 1.4.11). Exits 1 if anything fails.
import { readFileSync } from 'node:fs'

const css = readFileSync('packages/slidev-theme-sre-education/styles/tokens.css', 'utf8')
const block = (selector) => {
  const body = css.split(selector)[1]?.split('\n}')[0] ?? ''
  return Object.fromEntries([...body.matchAll(/--sre-([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map(m => [m[1], m[2]]))
}
const light = block(':root')
const dark = { ...light, ...block('html.dark') }

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const TEXT = ['ink', 'text', 'muted', 'subtle', 'primary', 'primary-strong', 'accent-ink', 'ok', 'warn', 'danger']
const BACKGROUNDS = ['paper', 'surface', 'primary-soft', 'accent-soft', 'ok-soft', 'warn-soft', 'danger-soft']
const checks = [
  ...TEXT.flatMap(fg => BACKGROUNDS.map(bg => [fg, bg, 4.5])),
  ['accent', 'paper', 3], ['accent', 'surface', 3],
  ['on-primary', 'primary', 4.5], ['on-primary', 'primary-strong', 4.5],
  ['on-cover', 'cover', 4.5], ['on-cover-muted', 'cover', 4.5], ['accent-on-cover', 'cover', 4.5],
]

let failures = 0
for (const [mode, tokens] of [['light', light], ['dark', dark]]) {
  for (const [fg, bg, min] of checks) {
    if (!tokens[fg] || !tokens[bg]) {
      console.error(`${mode}: missing token --sre-${tokens[fg] ? bg : fg}`)
      failures++
      continue
    }
    const r = ratio(tokens[fg], tokens[bg])
    if (r < min) {
      console.error(`${mode}: --sre-${fg} on --sre-${bg} is ${r.toFixed(2)}:1, needs ${min}:1`)
      failures++
    }
  }
}
if (failures) {
  console.error(`${failures} colour pair(s) fail WCAG AA contrast. See the theme README, "Accessibility".`)
  process.exit(1)
}
console.log(`Theme colours: all ${checks.length * 2} pairs meet WCAG AA contrast, in light and dark mode.`)
