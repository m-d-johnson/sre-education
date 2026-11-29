// Show what's left to customise in a fork of this curriculum (npm run fork:status).
// Each line matches a part of FORKING.md. It only counts and reports: it never fails or changes
// anything, because some of what it counts (Datadog, Pulumi) may be right for your organisation.
import { existsSync, readFileSync } from 'node:fs'
import { COURSE, gitFiles, readJson, ROOT, THEME_DIR } from './lib.mjs'

process.chdir(ROOT)

const themeDefaults = readJson(`${THEME_DIR}/package.json`).slidev.defaults

const SEARCHED = /\.(?:md|vue|mjs|ts|json|jsonc|yml|css)$/
const NOT_SEARCHED = ['FORKING.md', 'scripts/fork-status.mjs', 'package-lock.json']
const tracked = gitFiles()
  .filter(file => SEARCHED.test(file) && !NOT_SEARCHED.includes(file))
const text = new Map(tracked.map(file => [
  file,
  readFileSync(file, 'utf8'),
]))

function count(pattern, only = () => true) {
  let matches = 0
  let files = 0
  for (const [file, content] of text) {
    if (!only(file))
      continue
    const found = content.match(pattern)?.length ?? 0
    matches += found
    files += found ? 1 : 0
  }
  return { matches, files }
}
const inDecks = file => file.startsWith('modules/')

const checks = [
  [
    '2',
    'The name "Acme"',
    count(/\bAcme\b/g),
  ],
  ['2', 'Course name still "SRE education"', COURSE === 'SRE education'],
  ['2', 'Site address (siteUrl) still the example\'s', themeDefaults.siteUrl === 'https://sre-education.vercel.app'],
  [
    '8',
    'Skills still installed from m-d-johnson/sre-education',
    count(/m-d-johnson\/sre-education/g),
  ],
  [
    '4',
    'TODO (maintainers) gaps in the decks',
    count(/TODO \(maintainers\)/g, inDecks),
  ],
  [
    '4',
    '<Placeholder> boxes in the decks',
    count(/<Placeholder\b/g, inDecks),
  ],
  [
    '4',
    'Datadog mentions (check they fit)',
    count(/\bDatadog\b/g),
  ],
  [
    '4',
    'Pulumi mentions (check they fit)',
    count(/\bPulumi\b/g),
  ],
  [
    '4',
    'AI skill and Backstage mentions',
    count(/\bAI skill\b|\bBackstage\b/g),
  ],
  [
    '4',
    'Department SRE mentions (check your model)',
    count(/\bdepartment(?:'s)? SREs?\b/gi),
  ],
  [
    '4',
    'No SREs in sre-assignments.json\'s SRE team',
    (() => {
      const { sreTeam, teams = [] } = readJson('sre-assignments.json')
      return !teams.find(team => team.id === sreTeam)?.people?.length
    })(),
  ],
  [
    '4',
    'Skills still looking up SREs at sre-education.vercel.app',
    count(/sre-education\.vercel\.app/g, file => file.startsWith('skills/')),
  ],
  [
    '5',
    'Insurance examples (quote-api, renewals, comparison sites)',
    count(/\bquote-api\b|\bcomparison sites?\b|\brenewals?\b/g),
  ],
  [
    '7',
    'Acme\'s homelab runner comment in CI',
    /homelab/.test(text.get('.github/workflows/build.yml') ?? ''),
  ],
  ['1', 'No LICENSE file', !existsSync('LICENSE') && !existsSync('LICENSE.md')],
]

console.log('Left to customise (see FORKING.md, by section):\n')
for (const [section, label, result] of checks) {
  const detail = typeof result === 'boolean'
    ? (result ? 'yes' : 'done')
    : (result.matches
        ? `${result.matches} in ${result.files} file(s)`
        : 'none')
  console.log(`  ${section}  ${label.padEnd(48)} ${detail}`)
}
console.log('\nSome of these may be right for you (Datadog, Pulumi): check, then leave them.')
