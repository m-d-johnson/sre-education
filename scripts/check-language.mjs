// Check the material for gendered, ableist and otherwise non-inclusive language.
//   node scripts/check-language.mjs
// Errors (exit 1): terms with a clear, better alternative. Warnings: terms that depend on
// context (a pronoun may refer to a named person). For a genuine exception, such as a direct
// quotation, put `language-check: ignore` on the same line (in an HTML comment on slides).
// The rules are in AGENTS.md, "Respectful, inclusive language".
import { readdirSync, readFileSync } from 'node:fs'
import { isFence, reporter, ROOT, walk } from './lib.mjs'

process.chdir(ROOT)

// [pattern, suggestion]. Patterns are case-insensitive, matched on word boundaries.
const ERRORS = [
  ['guys', 'everyone, folks, team'],
  ['man-?hours?|manpower|manned|man the', 'person-hours, people, staff, staffed'],
  ['chairman|chairmen', 'chair'],
  ['mankind', 'people, humanity'],
  ['middleman', 'intermediary'],
  ['craftsman(ship)?', 'craft, skill'],
  ['master/slave|slaves?', 'primary/replica, leader/follower'],
  ['game master', 'facilitator'],
  ['white-?list(ed|ing|s)?', 'allowlist'],
  ['black-?list(ed|ing|s)?', 'denylist, blocklist'],
  ['sanity[- ]check(s|ed|ing)?', 'check, double-check, safety check'],
  ['insane(ly)?|crazy|psycho|lunatic', 'surprising, extreme, wild'],
  ['dumb', 'simple, basic'],
  ['lame', 'weak, poor'],
  ['crippl(e|ed|es|ing)', 'slow down, break, limit'],
  ['retard(ed)?', 'delay, slow'],
  ['OCD', 'thorough, meticulous'],
  ['tribal knowledge', 'undocumented knowledge'],
  ['grandfather(ed|ing)?( in)?', 'legacy, exempt'],
  ['ninja|rock ?star|guru', 'expert, specialist'],
  ['first-class citizens?', 'fully supported'],
  ['native speakers?', 'fluent speakers'],
  ['he/she|s/he|his/her|him/her', 'they, their, them'],
]
const WARNINGS = [
  ['he|she|him|his|her|hers|himself|herself', 'Generic "he" or "she"? Use "they". (Fine for a named person.)'],
  ['(?<!colou?r[- ])blind(ly)?|blind spot|tone-deaf|deaf to', 'Ableist metaphor? Try "can\'t see", "unaware of", "gap". ("Colour-blind" is fine.)'],
  ['dummy', '"placeholder" or "sample"'],
  ['hero(es|ic|ics)?', 'Fine when the point is that heroics are unsustainable; otherwise "expert".'],
  // Predictions and claims nobody has observed (AGENTS.md, "Don't write like a machine").
  ['in most rooms|most rooms (pick|split|guess|say)|usually gets a laugh|most people (guess|pick|vote|are surprised)|expect (many|most) (pairs|people)|(many|most) pairs will', 'A prediction about the room? Say what to do instead: "If most pick B, …".'],
  ['research (shows|finds|found)|most organisations find', 'Name the source, or say only what it supports.'],
]

const isProse = name => /\.(?:md|vue)$/.test(name)
const files = [
  ...[
    'modules',
    'packages',
    'skills',
    'templates',
    '.claude/skills',
  ].flatMap(dir => walk(dir, isProse)),
  ...readdirSync('.').filter(name => name.endsWith('.md')),
]

// Each term matches as a whole word, in any case.
function compile(list) {
  return list.map(([pattern, advice]) => [
    new RegExp(`\\b(?:${pattern})\\b`, 'gi'),
    advice,
  ])
}
const errorTerms = compile(ERRORS)
const warningTerms = compile(WARNINGS)

const report = reporter()
for (const file of files) {
  let inCode = false
  readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
    if (isFence(line))
      inCode = !inCode
    if (inCode || line.includes('language-check: ignore'))
      return
    // URLs and code spans are identifiers, not prose.
    const prose = line.replace(/https?:\/\/\S+/g, '').replace(/`[^`]*`/g, '')
    const where = `${file}:${index + 1}`
    for (const [pattern, suggestion] of errorTerms) {
      for (const [term] of prose.matchAll(pattern))
        report.error(where, `"${term}". Try: ${suggestion}`)
    }
    for (const [pattern, advice] of warningTerms) {
      for (const [term] of prose.matchAll(pattern))
        report.warn(where, `"${term}". ${advice}`)
    }
  })
}
report.done(`Language: ${files.length} files`)
