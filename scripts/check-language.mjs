// Check the material for gendered, ableist and otherwise non-inclusive language.
//   node scripts/check-language.mjs
// Errors (exit 1): terms with a clear, better alternative. Warnings: terms that depend on
// context (a pronoun may refer to a named person). For a genuine exception, such as a direct
// quotation, put `language-check: ignore` on the same line (in an HTML comment on slides).
// The rules are in AGENTS.md, "Respectful, inclusive language".
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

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
]

const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'site', 'dist', '.git', 'pdf'].includes(name) || name.startsWith('dist-'))
      continue
    const p = join(dir, name)
    if (statSync(p).isDirectory())
      walk(p)
    else if (/\.(md|vue)$/.test(name))
      files.push(p)
  }
}
for (const d of ['modules', 'packages', 'skills', '.claude/skills'])
  existsSync(d) && walk(d)
for (const f of readdirSync('.'))
  /\.md$/.test(f) && files.push(f)

const compile = list => list.map(([p, s]) => [new RegExp(`\\b(?:${p})\\b`, 'gi'), s])
const errs = compile(ERRORS)
const warns = compile(WARNINGS)
let errors = 0
let warnings = 0
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n')
  let inCode = false
  lines.forEach((line, i) => {
    if (line.startsWith('```'))
      inCode = !inCode
    if (inCode || line.includes('language-check: ignore'))
      return
    // Ignore URLs and code spans: identifiers and links aren't prose.
    const text = line.replace(/https?:\/\/\S+/g, '').replace(/`[^`]*`/g, '')
    for (const [re, suggestion] of errs) {
      for (const m of text.matchAll(re)) {
        console.log(`ERROR ${f}:${i + 1}: "${m[0]}". Try: ${suggestion}`)
        errors++
      }
    }
    for (const [re, advice] of warns) {
      for (const m of text.matchAll(re)) {
        console.log(`warn  ${f}:${i + 1}: "${m[0]}". ${advice}`)
        warnings++
      }
    }
  })
}
console.log(`Language: ${files.length} files, ${errors} error(s), ${warnings} warning(s).`)
process.exit(errors ? 1 : 0)
