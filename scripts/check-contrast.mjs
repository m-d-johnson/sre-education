// Check the theme's colours (styles/tokens.css) for accessibility, in light and dark mode:
//   - WCAG 2.2 AA contrast: text needs 4.5:1 against every background it's used on; colours used
//     only for fills, borders and bars (accent) need 3:1 (WCAG 1.4.11).
//   - Colour blindness: status colours must stay distinguishable under simulated protanopia,
//     deuteranopia and tritanopia (Machado et al., 2009, full severity), measured as CIE76 ΔE.
//     Colour still never carries meaning alone: status colours always come with an icon or word.
//   node scripts/check-contrast.mjs
import { readTokens, reporter } from './lib.mjs'

const TEXT = [
  'ink',
  'text',
  'muted',
  'subtle',
  'primary',
  'primary-strong',
  'accent-ink',
  'ok',
  'warn',
  'danger',
]
const BACKGROUNDS = [
  'paper',
  'surface',
  'primary-soft',
  'accent-soft',
  'ok-soft',
  'warn-soft',
  'danger-soft',
]
// [foreground, background, minimum contrast ratio]
const CONTRAST = [
  ...TEXT.flatMap(fg => BACKGROUNDS.map(bg => [fg, bg, 4.5])),
  ['accent', 'paper', 3],
  ['accent', 'surface', 3],
  ['on-primary', 'primary', 4.5],
  ['on-primary', 'primary-strong', 4.5],
  ['on-section', 'section-from', 4.5],
  ['on-section', 'section-to', 4.5],
  ['on-cover', 'cover', 4.5],
  ['on-cover-muted', 'cover', 4.5],
  ['accent-on-cover', 'cover', 4.5],
]
// [colour, colour, minimum ΔE]: status colours clearly apart; structure and status a little apart.
const DISTINCT = [
  ['ok', 'danger', 15],
  ['warn', 'danger', 15],
  ['ok', 'warn', 15],
  ['primary', 'ok', 10],
  ['accent', 'warn', 10],
  ['primary', 'danger', 10],
]
// Machado et al. (2009) simulation matrices, applied to linear RGB.
const COLOUR_BLINDNESS = {
  'normal vision': null,
  'protanopia': [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  'deuteranopia': [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.011820, 0.042940, 0.968881],
  ],
  'tritanopia': [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.303900],
  ],
}

/** sRGB hex to linear RGB, each channel 0 to 1. */
function linear(hex) {
  return [1, 3, 5]
    .map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.04045
      ? c / 12.92
      : ((c + 0.055) / 1.055) ** 2.4)
}

function luminance(hex) {
  const [r, g, b] = linear(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [
    luminance(a),
    luminance(b),
  ].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

/** Linear RGB to CIE Lab (D65). */
function lab([r, g, b]) {
  const f = t => t > 0.008856
    ? Math.cbrt(t)
    : 7.787 * t + 16 / 116
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047)
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b)
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}

function simulate(hex, matrix) {
  const rgb = linear(hex)
  if (!matrix)
    return rgb
  return matrix.map(row => Math.min(1, Math.max(0, row[0] * rgb[0] + row[1] * rgb[1] + row[2] * rgb[2])))
}

function deltaE(a, b, matrix) {
  const labA = lab(simulate(a, matrix))
  const labB = lab(simulate(b, matrix))
  return Math.hypot(labA[0] - labB[0], labA[1] - labB[1], labA[2] - labB[2])
}

const report = reporter()
const { light, dark, problems } = readTokens()
for (const problem of problems)
  report.error('tokens.css', `${problem}: colours must be six-digit hex, so they can be checked`)

for (const [mode, tokens] of [
  ['light', light],
  ['dark', dark],
]) {
  const missing = (name) => {
    if (tokens[name])
      return false
    report.error(`${mode} mode`, `no --sre-${name} token`)
    return true
  }
  for (const [fg, bg, min] of CONTRAST) {
    if (missing(fg) || missing(bg))
      continue
    const ratio = contrast(tokens[fg], tokens[bg])
    if (ratio < min)
      report.error(`${mode} mode`, `--sre-${fg} on --sre-${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1`)
  }
  for (const [a, b, min] of DISTINCT) {
    if (missing(a) || missing(b))
      continue
    for (const [vision, matrix] of Object.entries(COLOUR_BLINDNESS)) {
      const difference = deltaE(tokens[a], tokens[b], matrix)
      if (difference < min)
        report.error(`${mode} mode`, `--sre-${a} and --sre-${b} are too alike with ${vision} (ΔE ${difference.toFixed(1)}, needs ${min})`)
    }
  }
}
report.done(`Theme colours: ${CONTRAST.length + DISTINCT.length} checks in each of light and dark mode`)
