// Validate the AI skills in skills/ (npm run check:skills, part of npm run check).
//
// Every skill is a folder, skills/<name>/, with:
//   SKILL.md      what Claude loads. Front matter: name (the folder's name), description (what it
//                 does, and "Use when…"), version (semver). Body: the sections in SECTIONS, in order.
//   README.md     for people, with a "## How to use it" section.
//   CHANGELOG.md  newest first; its first "## x.y.z" entry matches the version.
// Every SKILL.md also covers the practices every skill shares (PRACTICES): read-only on every
// tool, no secrets, a reachability check, reading the code, ranked next steps, Mermaid diagrams,
// other connected tools, documentation, and further reading.
// skills/README.md lists every skill, with its version, in the main table and in "Which skill do I
// need?". Markdown formatting is checked separately (npm run lint:skills).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { frontmatterOf, reporter, ROOT, walk } from './lib.mjs'

process.chdir(ROOT)

const SECTIONS = [
  '## When to use it',
  '## What it needs',
  '## Ground rules',
  '## Steps',
  '## Output',
  '## Before you hand it over',
]
// What every skill does, and a pattern that shows its SKILL.md says so.
const PRACTICES = [
  ['stay read-only on every connected tool', /Read-only, everywhere/],
  ['keep secrets and personal data out', /No secrets or personal data/],
  ['check which servers it can reach first', /First, check what you can reach/],
  ['read the code and configuration, not only logs and metrics', /Read the code, not only the telemetry/],
  ['make suggestions ranked next steps', /Suggestions are next steps/],
  ['draw diagrams in Mermaid', /\bMermaid\b/],
  ['use the other MCP servers and skills connected', /other MCP servers and skills/i],
  ['check the documentation', /Check the documentation/],
  ['point to further reading in the curriculum', /Further reading/],
]
const KEYS = ['name', 'description', 'version']
const SEMVER = /^\d+\.\d+\.\d+$/
const INDEX = 'skills/README.md'

const report = reporter()
const skills = readdirSync('skills', { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort()

if (!existsSync(INDEX)) {
  report.error(INDEX, 'missing: it\'s the index of every skill')
  report.done('Skills')
  process.exit()
}
// The index's main table: { name: version }, and the names in "Which skill do I need?".
const index = readFileSync(INDEX, 'utf8')
const listed = Object.fromEntries([
  ...index.matchAll(/^\| \[([a-z0-9-]+)\]\(\1\/\) \| ([^|]+?) \|/gm),
].map(([, name, version]) => [name, version]))
const chooser = new Set([
  ...index.matchAll(/^\|[^\n]*\| `([a-z0-9-]+)` \|$/gm),
].map(([, name]) => name))

// A backticked name ending in the last word of an existing skill's name ("-drafter", "-coach")
// is treated as a skill reference, so a mistyped or removed skill is caught.
const skillEndings = new Set(skills.map(name => name.split('-').at(-1)))
const looksLikeSkill = name => name.includes('-') && skillEndings.has(name.split('-').at(-1))

function checkSkill(name) {
  const dir = join('skills', name)
  for (const file of ['SKILL.md', 'README.md', 'CHANGELOG.md']) {
    if (!existsSync(join(dir, file)))
      report.error(dir, `missing ${file}`)
  }
  if (!existsSync(join(dir, 'SKILL.md')))
    return

  const where = join(dir, 'SKILL.md')
  const text = readFileSync(where, 'utf8')
  const meta = frontmatterOf(text)
  for (const key of Object.keys(meta)) {
    if (!KEYS.includes(key))
      report.error(where, `unknown front matter key "${key}" (allowed: ${KEYS.join(', ')})`)
  }
  if (meta.name !== name)
    report.error(where, `name "${meta.name}" should match its folder, "${name}"`)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name))
    report.error(dir, 'folder names are lower-case words joined by hyphens')
  const description = String(meta.description ?? '')
  if (description.length < 80 || description.length > 1024)
    report.error(where, `description is ${description.length} characters: say what it does and when to use it, in 80 to 1024`)
  if (!/\buse (?:it )?(?:when|for)\b/i.test(description))
    report.error(where, 'description should say when to use it ("Use when…")')
  const version = String(meta.version ?? '')
  if (!SEMVER.test(version))
    report.error(where, `version "${version}" isn't semver (x.y.z)`)

  const body = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  if ((body.match(/^# /gm) ?? []).length !== 1)
    report.error(where, 'needs exactly one "# " title')
  const positions = SECTIONS.map(section => body.indexOf(`\n${section}\n`))
  SECTIONS.forEach((section, i) => {
    if (positions[i] < 0)
      report.error(where, `missing section "${section}"`)
    else if (positions.slice(0, i).some(earlier => earlier > positions[i]))
      report.error(where, `section "${section}" is out of order (expected: ${SECTIONS.join(', ')})`)
  })

  for (const [practice, pattern] of PRACTICES) {
    if (!pattern.test(body))
      report.error(where, `doesn't say how it will ${practice} (see "What every skill promises" in ${INDEX})`)
  }

  const changelog = join(dir, 'CHANGELOG.md')
  const newest = existsSync(changelog) && readFileSync(changelog, 'utf8').match(/^## (\S+)/m)?.[1]
  if (existsSync(changelog) && newest !== version)
    report.error(changelog, `newest entry is ${newest}, but SKILL.md says ${version}`)
  const readme = join(dir, 'README.md')
  if (existsSync(readme) && !/^## How to use it$/m.test(readFileSync(readme, 'utf8')))
    report.error(readme, 'needs a "## How to use it" section')

  if (!(name in listed))
    report.error(INDEX, `doesn't list ${name}`)
  else if (listed[name] !== version)
    report.error(INDEX, `lists ${name} as ${listed[name]}, but SKILL.md says ${version}`)
  if (!chooser.has(name))
    report.error(INDEX, `"Which skill do I need?" doesn't mention ${name}`)

  for (const file of walk(dir, file => file.endsWith('.md'))) {
    const content = readFileSync(file, 'utf8')
    if (/\p{Extended_Pictographic}/u.test(content))
      report.error(file, 'emoji: use words (screen readers and the house style)')
    for (const [, reference] of content.matchAll(/`([a-z]+(?:-[a-z]+)+)`/g)) {
      if (looksLikeSkill(reference) && !skills.includes(reference))
        report.error(file, `mentions a skill that doesn't exist: ${reference}`)
    }
  }
}

skills.forEach(checkSkill)
for (const name of Object.keys(listed)) {
  if (!skills.includes(name))
    report.error(INDEX, `lists ${name}, which has no folder`)
}
report.done(`Skills: ${skills.length} checked`)
