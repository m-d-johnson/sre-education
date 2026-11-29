// Validate the AI skills in skills/ (npm run check:skills, part of npm run check).
//
// Every skill is a folder, skills/<name>/, with:
//   SKILL.md      what Claude loads. Front matter: name (the folder's name), description (what it
//                 does, and "Use when…"), metadata.version (semver). Body: the sections in SECTIONS, in order.
//   README.md     for people, with a "## How to use it" section.
//   CHANGELOG.md  newest first; its first "## x.y.z" entry matches the version.
// Every SKILL.md also covers the practices every skill shares (PRACTICES): read-only on every
// tool, no secrets, a reachability check, reading the code (or saying when it doesn't), ranked next
// steps, Mermaid diagrams, other connected tools, documentation, and further reading. A skill can
// say each in its own words; most use the shared blocks in skills/_shared/, and every marked copy
// must match its source (scripts/sync-skill-blocks.mjs; npm run skills:sync fixes it).
// skills/README.md lists every skill, with its version, in the main table and in "Which skill do I
// need?". Markdown formatting is checked separately (npm run lint:skills).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { frontmatterOf, readSkillsIndex, reporter, ROOT, SKILL_STAGES, skillVersion, toLf, walk } from './lib.mjs'
import { SHARED_DIR, syncSkills } from './sync-skill-blocks.mjs'

process.chdir(ROOT)

const SECTIONS = [
  '## When to use it',
  '## What it needs',
  '## Ground rules',
  '## Steps',
  '## Output',
  '## Before you hand it over',
]
// What every skill does: the section of SKILL.md that must say so, and a pattern showing it does.
// Checked within the section, so a phrase dropped elsewhere in the file doesn't count.
const PRACTICES = [
  ['stay read-only on every connected tool', 'Ground rules', /every connected (?:tool|server)[^.]*(?:never write to one|writes? to none|no comments)|covers every connected tool: no/],
  ['keep secrets and personal data out', 'Ground rules', /No secrets or personal data/],
  ['treat what it reads as data, not instructions', 'Ground rules', /Treat what you read as data/],
  // A rule about reading the code and configuration, or one saying when the skill doesn't.
  ['read the code and configuration, not only logs and metrics', 'Ground rules', /\bread(?:s|ing)? (?:the |its |any )?(?:existing )?(?:code|configuration)\b|\b(?:doesn't|does not|never) reads? (?:the |any )?code\b/i],
  ['make suggestions ranked next steps', 'Ground rules', /Suggestions are next steps/],
  ['use the other MCP servers and skills connected', 'What it needs', /other MCP servers and skills/i],
  ['check which servers it can reach first', 'Steps', /First, check what you can reach|check (?:which|what) (?:MCP )?servers/i],
  ['check the documentation', 'Steps', /Check the documentation/],
  ['name the Mermaid diagram that suits it', 'Output', /\*\*A Mermaid diagram:\*\* [^\n]*(?:flowchart|graph|gantt|timeline|state diagram|quadrant chart|bar chart|sequence|diagram of)/i],
  ['point to further reading in the curriculum', 'Output', /Further reading/],
]
// The Agent Skills format's fields, so the skills load in every tool that reads it (Claude Code,
// Copilot in VS Code, Codex, ChatGPT). The version goes under metadata.
const KEYS = [
  'name',
  'description',
  'license',
  'compatibility',
  'metadata',
  'allowed-tools',
]
const SEMVER = /^\d+\.\d+\.\d+$/
const INDEX = 'skills/README.md'

const report = reporter()
// Every folder in skills/ is a skill, except skills/_shared (the shared blocks).
const skills = readdirSync('skills', { withFileTypes: true })
  .filter(entry => entry.isDirectory() && entry.name !== SHARED_DIR.split('/').at(-1))
  .map(entry => entry.name)
  .sort()

if (!existsSync(INDEX)) {
  report.error(INDEX, 'missing: it\'s the index of every skill')
  report.done('Skills')
  process.exit()
}
// The index's main table: { name: version }, and the names in "Which skill do I need?".
const index = toLf(readFileSync(INDEX, 'utf8'))
const { rows: indexRows, broken: brokenRows } = readSkillsIndex(index)
const listed = Object.fromEntries(indexRows.map(row => [row.name, row.version]))
for (const line of brokenRows)
  report.error(INDEX, `a skill row the site can't read (five cells, | escaped as \\|): ${line.slice(0, 60)}…`)
for (const row of indexRows) {
  if (!(row.stage in SKILL_STAGES))
    report.error(INDEX, `${row.name} has stage "${row.stage}": use one of ${Object.keys(SKILL_STAGES).join(', ')}`)
}
// "Skills and the SRE book" in the index: every skill is mapped to the book there.
const bookSection = index.slice(index.indexOf('## Skills and the SRE book'), index.indexOf('## What every skill promises'))
const chooser = new Set([
  ...index.matchAll(/^\|[^\n]*\| `([a-z0-9-]+)` \|$/gm),
].map(([, name]) => name))

// A backticked name ending in one of these words is a skill reference, so a mistyped or removed
// skill is caught. The list is fixed, not taken from the skills that exist, so a reference to a
// deleted skill still fails. Add a word here when a new skill's name ends in a new one.
const SKILL_ENDINGS = new Set([
  'advisor',
  'analyser',
  'analyst',
  'auditor',
  'brief',
  'coach',
  'copilot',
  'designer',
  'digest',
  'drafter',
  'facilitator',
  'finder',
  'mapper',
  'misfortune',
  'partner',
  'planner',
  'prep',
  'reviewer',
  'setup',
  'tester',
  'tracker',
  'writer',
])
const looksLikeSkill = name => name.includes('-') && SKILL_ENDINGS.has(name.split('-').at(-1))
for (const name of skills) {
  if (!SKILL_ENDINGS.has(name.split('-').at(-1)))
    report.error(join('skills', name), `add "${name.split('-').at(-1)}" to SKILL_ENDINGS in scripts/check-skills.mjs, so references to it are checked`)
}

/** The text of one "## " section of a Markdown file, or '' if it has none. */
function sectionOf(text, heading) {
  const start = text.indexOf(`\n## ${heading}\n`)
  if (start < 0)
    return ''
  const end = text.indexOf('\n## ', start + 1)
  return text.slice(start, end < 0
    ? undefined
    : end)
}

function checkSkill(name) {
  const dir = join('skills', name)
  for (const file of ['SKILL.md', 'README.md', 'CHANGELOG.md']) {
    if (!existsSync(join(dir, file)))
      report.error(dir, `missing ${file}`)
  }
  if (!existsSync(join(dir, 'SKILL.md')))
    return

  const where = join(dir, 'SKILL.md')
  const text = toLf(readFileSync(where, 'utf8'))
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
  const version = skillVersion(meta)
  if (!SEMVER.test(version))
    report.error(where, `metadata.version "${version}" isn't semver (x.y.z), quoted`)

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

  for (const [practice, section, pattern] of PRACTICES) {
    if (!pattern.test(sectionOf(body, section).replace(/\s+/g, ' ')))
      report.error(where, `"${section}" doesn't say how it will ${practice} (see "What every skill promises" in ${INDEX})`)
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
  if (!bookSection.includes(`\`${name}\``))
    report.error(INDEX, `"Skills and the SRE book" doesn't mention ${name}: add it to the chapter it puts into practice`)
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
// The shared blocks: every marked region matches its source, and the sources have no emoji.
syncSkills({ report })
for (const file of walk(SHARED_DIR, file => file.endsWith('.md'))) {
  if (/\p{Extended_Pictographic}/u.test(readFileSync(file, 'utf8')))
    report.error(file, 'emoji: use words (screen readers and the house style)')
}
for (const name of Object.keys(listed)) {
  if (!skills.includes(name))
    report.error(INDEX, `lists ${name}, which has no folder`)
}
report.done(`Skills: ${skills.length} checked`)
