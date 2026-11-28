// Check the theme's colours meet WCAG 2.2 AA contrast, and stay distinguishable with colour
// blindness, in light and dark mode.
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
// Colour blindness: simulate protanopia, deuteranopia and tritanopia (Machado et al., 2009,
// full severity) and measure the difference between colours that must be told apart (CIE76 ΔE
// in Lab). Status colours must stay clearly apart; structure and status, a little apart. Colour
// still never carries meaning alone: status colours always come with an icon or a word.
const CVD = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
}
const linear = hex => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const lab = ([r, g, b]) => {
  const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047)
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b)
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}
const simulate = (hex, m) => {
  const c = linear(hex)
  return m ? m.map(row => Math.min(1, Math.max(0, row[0] * c[0] + row[1] * c[1] + row[2] * c[2]))) : c
}
const deltaE = (a, b, m) => Math.hypot(...lab(simulate(a, m)).map((v, i) => v - lab(simulate(b, m))[i]))
const DISTINCT = [['ok', 'danger', 15], ['warn', 'danger', 15], ['ok', 'warn', 15], ['primary', 'ok', 10], ['accent', 'warn', 10], ['primary', 'danger', 10]]
for (const [mode, tokens] of [['light', light], ['dark', dark]]) {
  for (const [a, b, min] of DISTINCT) {
    for (const [name, m] of [['normal vision', null], ...Object.entries(CVD)]) {
      const d = deltaE(tokens[a], tokens[b], m)
      if (d < min) {
        console.error(`${mode}: --sre-${a} and --sre-${b} are too alike with ${name} (ΔE ${d.toFixed(1)}, needs ${min})`)
        failures++
      }
    }
  }
}

if (failures) {
  console.error(`${failures} colour check(s) fail. See the theme README, "Accessibility".`)
  process.exit(1)
}
console.log(`Theme colours: all ${checks.length * 2} pairs meet WCAG AA contrast, and status colours stay distinct with colour blindness, in light and dark mode.`)
