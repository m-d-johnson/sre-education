// Check the converters and the data rules against small crafted inputs (npm run check): the cases
// that broke before, so they can't quietly break again. Each case says what it guards.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { lint } from 'markdownlint-cli2/markdownlint/promise'
import jsoncParse from 'markdownlint-cli2/parsers/jsonc'
import { randomIndex } from '../packages/slidev-theme-sre-education/utils/random-index.js'
import { slideMarkdown } from './deck-markdown.mjs'
import { readSreAssignments, removeAll, reporter, ROOT, visibleText } from './lib.mjs'
import { rewriteLinks } from './llms.mjs'
import { moduleFiles, wrapMarkdown } from './module-template.mjs'
import { cell, directoryCsv } from './org-views.mjs'

process.chdir(ROOT)
const report = reporter()
let cases = 0
function expect(ok, what) {
  cases++
  if (!ok)
    report.error('fixtures', what)
}

// --- Tags and comments that reappear when one is removed ---------------------------------------------

expect(!slideMarkdown('# T\n<<foo>script>alert(1)<</foo>/script>').includes('<script'), 'deck-markdown: removing a tag must not leave a new one behind (<<foo>script>)')
expect(!slideMarkdown('# T\n<script>x()</script >text').includes('x()'), 'deck-markdown: a script element is dropped even when its closing tag has a space')
expect(!slideMarkdown('# T\n<script>x()</script foo="1">text').includes('x()'), 'deck-markdown: a script element is dropped even when its closing tag has attributes')
const stray = slideMarkdown('# T\nif x <y or <script then')
expect(!/<[a-z]/i.test(stray) && stray.includes('&lt;y') && stray.includes('&lt;script'), `deck-markdown: text that still starts like a tag is shown as text, got ${JSON.stringify(stray)}`)
expect(slideMarkdown('# T\n```text\nburn_rate("<slo_id>")\n```').includes('burn_rate("<slo_id>")'), 'deck-markdown: a code block keeps its angle brackets')
expect(slideMarkdown('# T\n<STYLE>p{}</STYLE>kept').includes('kept') && !slideMarkdown('# T\n<STYLE>p{}</STYLE>kept').includes('p{}'), 'deck-markdown: style elements are dropped whatever their case')
expect(visibleText({ body: 'a<!<!-- x -->-- y -->b' }) === 'ab', 'lib: visibleText removes comments that a removed comment would have rebuilt')
expect(visibleText({ body: 'a<!-- x --!>b' }) === 'ab', 'lib: visibleText removes a comment closed with --!>')
expect(removeAll('<<a>b>c', /<[a-z]+>/g) === 'c', 'lib: removeAll repeats until nothing is left to remove')

expect(cell('a\\|b') === 'a\\\\\\|b' && cell('x|y\nz') === 'x\\|y z', `org-views: a backslash is escaped before a pipe, so a cell can't be broken open, got ${JSON.stringify(cell('a\\|b'))}`)

// --- A fair random choice ------------------------------------------------------------------------------

// n = 3 doesn't divide 2^32, so 2^32 - 1 is the one value that would favour index 0: it's redrawn.
const draws = [4294967295, 7]
let drawn = 0
const index = randomIndex(3, {
  getRandomValues(buffer) { buffer[0] = draws[drawn++] },
})
expect(index === 1 && drawn === 2, `random-index: a value from the uneven top of the range is redrawn, got index ${index} after ${drawn} draw(s)`)
const spread = [0, 0, 0]
for (let value = 0; value < 3 * 1000; value++) {
  spread[randomIndex(3, {
    getRandomValues(buffer) { buffer[0] = value },
  })]++
}
expect(spread.every(count => count === 1000), `random-index: equal inputs give equal counts, got ${spread}`)
expect(randomIndex(1, {
  getRandomValues(buffer) { buffer[0] = 4294967295 },
}) === 0, 'random-index: one choice is always index 0')

// --- Deck to Markdown -----------------------------------------------------------------------------

const md = slideMarkdown
expect(md('# T\n<Card title="Cost">costs $5, $$ and $& here</Card>').includes('costs $5, $$ and $& here'), 'deck-markdown: "$" patterns in a component must survive (and "$&" once made the build loop forever)')
expect(md('# T\n<div>\n\n```python\nx = f(\n    1,\n    2)\n```\n\n</div>').includes('x = f(\n    1,\n    2)'), 'deck-markdown: code keeps its own indentation')
expect(md('# T\n  ```yaml\n  a:\n    b: 1\n  ```').includes('a:\n  b: 1'), 'deck-markdown: an indented code block loses only the indentation every line shares')
expect(md('# T\n```html\n<script>x()</script>\n```').includes('<script>x()</script>'), 'deck-markdown: HTML inside a code block is kept')
expect(md('# T\n```python\n# a comment\n```').includes('\n# a comment'), 'deck-markdown: a comment in code isn\'t turned into a heading')
const unknown = md('# T\n<Unknown foo="a > b" />\n<Other x="1">inner text</Other>')
expect(!/<\/?[A-Z]/.test(unknown) && unknown.includes('inner text') && !unknown.includes('b" />'), `deck-markdown: unknown components drop their tags and keep their text, got ${JSON.stringify(unknown)}`)
expect(md('# T\n<Card eyebrow="1" title="Respond" />').includes('**1 · Respond**'), 'deck-markdown: a self-closing Card keeps its title')
expect(md('# T\n<Activity minutes="2" kind="pairs">Talk</Activity>').includes('Activity (in pairs, 2 minutes)'), 'deck-markdown: an Activity says how and how long')

// --- A new module's documentation ---------------------------------------------------------------

// npm run lint:md checks modules/*/[A-Z]*.md, so a module from npm run new-module must pass it
// whatever the title, track and description: they're wrapped to 100 characters.
const { config: markdownConfig } = jsoncParse(readFileSync('.markdownlint-cli2.jsonc', 'utf8'))
const docs = ['README.md', 'PRESENTER-GUIDE.md', 'AGENTS.md']
async function lintModule(what, options) {
  const files = moduleFiles({
    name: 'fixture-module',
    title: 'Fixture',
    track: 'Fundamentals',
    sessions: 1,
    ...options,
  })
  const strings = Object.fromEntries(docs.map(file => [file, files[file]]))
  const results = await lint({ strings, config: markdownConfig })
  const problems = docs.flatMap(file => results[file].map(r => `${file}:${r.lineNumber} ${r.ruleNames[0]}`))
  expect(problems.length === 0, `new-module: ${what} passes npm run lint:md, got ${problems.join(', ')}`)
}
await lintModule('the default module')
await lintModule('a module with a long title, track and description', {
  title: 'A deliberately long module title that is about seventy-four characters',
  track: 'Secure coding and cloud platform engineering for every product team',
  description: `${'A one-sentence description that runs well past the line length the documentation lint allows, '.repeat(3)}- with a dash, #1 and 2. in it.`,
  sessions: 3,
})
await lintModule('a single-role module in an organisation track', { track: 'Our organisation', singleRole: true })
const prose = 'Words '.repeat(40).trim()
expect(wrapMarkdown(`- ${prose}`).split('\n').slice(1).every(line => line.startsWith('  Words')), 'new-module: a wrapped list item keeps its indentation')
expect(wrapMarkdown(`> ${prose}`).split('\n').every(line => line.startsWith('> ')), 'new-module: a wrapped quote keeps its marker on every line')
const markers = wrapMarkdown(`${'x '.repeat(49)}- # > 1. | <b> \`\`\` ${prose}`)
expect(markers.split('\n').slice(1).every(line => /^[a-z]/i.test(line)), `new-module: wrapping never starts a line with a Markdown marker, got ${JSON.stringify(markers)}`)
expect(markers.replaceAll('\n', ' ') === `${'x '.repeat(49)}- # > 1. | <b> \`\`\` ${prose}`, 'new-module: wrapping only turns spaces into line breaks')
const fenced = `\`\`\`text\n${'y '.repeat(60)}\n\`\`\`\n| ${'z '.repeat(60)}|`
expect(wrapMarkdown(fenced) === fenced, 'new-module: code blocks and tables aren\'t wrapped')

// --- SRE assignments --------------------------------------------------------------------------------

const scratch = mkdtempSync(join(tmpdir(), 'sre-fixtures-'))
function assignments(data) {
  const file = join(scratch, `case-${cases}.json`)
  writeFileSync(file, JSON.stringify({
    sreTeam: 'sre',
    departments: [
      { id: 'd', name: 'D', sre: 'ana' },
    ],
    services: [],
    ...data,
  }))
  return readSreAssignments(file)
}
const base = [
  {
    id: 'sre',
    name: 'SRE',
    department: 'd',
    people: [
      { id: 'ana', name: 'Ana' },
    ],
  },
]
try {
  expect(assignments({ teams: base }).problems.length === 0, 'assignments: a minimal valid file has no problems')
  expect(assignments({
    teams: [
      ...base,
      { id: '../../x', name: 'X', department: 'd' },
    ],
  }).problems.some(p => p.includes('isn\'t a valid id')), 'assignments: an id that could escape the API\'s folder is refused')
  expect(!assignments({
    teams: [
      ...base,
      { id: '../../x', name: 'X', department: 'd' },
    ],
  }).teams.has('../../x'), 'assignments: an invalid id isn\'t indexed (so nothing is written for it)')
  expect(assignments({
    teams: base,
    services: [
      { id: 'sre', team: 'sre' },
    ],
  }).problems.some(p => p.includes('also used by')), 'assignments: the same id for a team and a service is refused')
  const empty = assignments({
    teams: [
      ...base,
      { id: 'new-team', name: 'New team', department: 'd' },
    ],
  })
  expect(empty.problems.length === 0 && empty.sreOf.team('new-team').sres[0] === 'ana', 'assignments: a team with no people yet is valid and still has its department\'s SRE')
  expect(assignments({
    teams: base,
    services: [
      { id: 's', team: 'sre', sre: 'ana' },
    ],
  }).problems.some(p => p.includes('comes from its team')), 'assignments: a service can\'t name its own SRE')

  // --- Exports ---------------------------------------------------------------------------------------

  const csv = directoryCsv(assignments({
    teams: [
      {
        ...base[0],
        people: [
          { id: 'ana', name: '=HYPERLINK("x")', phone: '+44 1632 960 000' },
        ],
      },
    ],
  }))
  expect(csv.includes('"\'=HYPERLINK(""x"")"') && csv.includes('\'+44 1632 960 000'), `exports: CSV fields that start like a formula are neutralised, got ${JSON.stringify(csv.split('\r\n')[1])}`)

  // --- Links in Markdown copies ------------------------------------------------------------------------

  const out = join(scratch, 'site')
  mkdirSync(join(out, 'skills', 'a'), { recursive: true })
  writeFileSync(join(out, 'skills', 'a', 'CHANGELOG.md'), '')
  const rewritten = rewriteLinks('[c](CHANGELOG.md) [r](../../AGENTS.md#x) [e](https://e.org) [h](#top)\n```\n[k](kept.md)\n```', {
    repoFile: 'skills/a/README.md',
    sitePath: 'skills/a/index.html.md',
    out,
    repository: 'https://github.com/o/r',
  })
  expect(rewritten.includes('[c](CHANGELOG.md)'), 'links: a published file keeps its relative link')
  expect(rewritten.includes('[r](https://github.com/o/r/blob/main/AGENTS.md#x)'), 'links: an unpublished file links to the repository, anchor kept')
  expect(rewritten.includes('[e](https://e.org)') && rewritten.includes('[h](#top)') && rewritten.includes('[k](kept.md)'), 'links: external links, anchors and code are left alone')
}
finally {
  rmSync(scratch, { recursive: true, force: true })
}

report.done(`Fixtures: ${cases} cases`)
