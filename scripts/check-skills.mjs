// Validate the AI skills in skills/ (npm run check:skills, part of npm run check).
//
// Every skill is a folder, skills/<name>/, with:
//   SKILL.md      what Claude loads. Front matter: name (the folder's name), description (what it
//                 does and when to use it), version (semver). Body: the sections in REQUIRED.
//   README.md     for people: what it's for, how to use it, what it needs, limits.
//   CHANGELOG.md  newest first; its first "## x.y.z" entry matches the version.
// skills/README.md lists every skill with its current version.
// Markdown formatting is checked separately by markdownlint (npm run lint:skills).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = 'skills'
const REQUIRED = ['## When to use it', '## What it needs', '## Ground rules', '## Steps', '## Output', '## Before you hand it over']
const KEYS = new Set(['name', 'description', 'version'])
const SEMVER = /^\d+\.\d+\.\d+$/

let errors = 0
const fail = (where, msg) => {
  console.log(`ERROR ${where}: ${msg}`)
  errors++
}

if (!existsSync(ROOT)) {
  console.log('No skills/ folder.')
  process.exit(0)
}
const index = existsSync(join(ROOT, 'README.md')) ? readFileSync(join(ROOT, 'README.md'), 'utf8') : ''
if (!index)
  fail('skills/README.md', 'missing: it\'s the index of every skill')

const skills = readdirSync(ROOT).filter(n => statSync(join(ROOT, n)).isDirectory()).sort()
for (const name of skills) {
  const dir = join(ROOT, name)
  for (const f of ['SKILL.md', 'README.md', 'CHANGELOG.md']) {
    if (!existsSync(join(dir, f)))
      fail(dir, `missing ${f}`)
  }
  if (!existsSync(join(dir, 'SKILL.md')))
    continue
  const text = readFileSync(join(dir, 'SKILL.md'), 'utf8')
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!fm) {
    fail(`${dir}/SKILL.md`, 'no front matter')
    continue
  }
  const meta = Object.fromEntries(fm[1].split('\n').filter(l => /^\w/.test(l)).map((l) => {
    const i = l.indexOf(':')
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()]
  }))
  for (const k of Object.keys(meta)) {
    if (!KEYS.has(k))
      fail(`${dir}/SKILL.md`, `unknown front matter key "${k}" (allowed: ${[...KEYS].join(', ')})`)
  }
  if (meta.name !== name)
    fail(`${dir}/SKILL.md`, `name "${meta.name}" should match its folder, "${name}"`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name))
    fail(dir, 'folder names are lower-case words joined by hyphens')
  const desc = meta.description ?? ''
  if (desc.length < 80 || desc.length > 1024)
    fail(`${dir}/SKILL.md`, `description is ${desc.length} characters: say what it does and when to use it, in 80 to 1024`)
  if (!/\buse (it )?(when|for)\b/i.test(desc))
    fail(`${dir}/SKILL.md`, 'description should say when to use it ("Use when…")')
  if (!SEMVER.test(meta.version ?? ''))
    fail(`${dir}/SKILL.md`, `version "${meta.version}" isn't semver (x.y.z)`)

  const body = text.slice(fm[0].length)
  if ((body.match(/^# /gm) ?? []).length !== 1)
    fail(`${dir}/SKILL.md`, 'needs exactly one "# " title')
  let last = -1
  for (const h of REQUIRED) {
    const at = body.indexOf(`\n${h}\n`)
    if (at < 0)
      fail(`${dir}/SKILL.md`, `missing section "${h}"`)
    else if (at < last)
      fail(`${dir}/SKILL.md`, `section "${h}" is out of order (expected: ${REQUIRED.join(', ')})`)
    last = Math.max(last, at)
  }

  for (const f of readdirSync(dir, { recursive: true }).filter(f => String(f).endsWith('.md'))) {
    const content = readFileSync(join(dir, String(f)), 'utf8')
    if (/\p{Extended_Pictographic}/u.test(content))
      fail(`${dir}/${f}`, 'emoji: use words (screen readers and the house style)')
    for (const [, ref] of content.matchAll(/`([a-z]+(?:-[a-z]+)+)`/g)) {
      if (/-(drafter|reviewer|planner|mapper|advisor|digest|writer|copilot|analyst|finder|designer|coach|prep)$|^wheel-of-misfortune$/.test(ref) && !skills.includes(ref))
        fail(`${dir}/${f}`, `mentions a skill that doesn't exist: ${ref}`)
    }
  }
  if (!index.includes(`| \`${name}\` |`))
    fail('skills/README.md', `"Which skill do I need?" doesn't mention ${name}`)

  if (existsSync(join(dir, 'CHANGELOG.md'))) {
    const top = readFileSync(join(dir, 'CHANGELOG.md'), 'utf8').match(/^## (\S+)/m)?.[1]
    if (top !== meta.version)
      fail(`${dir}/CHANGELOG.md`, `newest entry is ${top}, but SKILL.md says ${meta.version}`)
  }
  if (existsSync(join(dir, 'README.md')) && !/^## (How to use it|Usage)/m.test(readFileSync(join(dir, 'README.md'), 'utf8')))
    fail(`${dir}/README.md`, 'needs a "## How to use it" section')
  const row = index.split('\n').find(l => l.includes(`](${name}/)`))
  if (!row)
    fail('skills/README.md', `doesn't list ${name}`)
  else if (!row.includes(`| ${meta.version} |`))
    fail('skills/README.md', `lists ${name} with a different version from ${meta.version}`)
}
for (const line of index.split('\n')) {
  const listed = line.match(/\]\(([a-z0-9-]+)\/\)/)?.[1]
  if (listed && !skills.includes(listed))
    fail('skills/README.md', `lists ${listed}, which has no folder`)
}
console.log(`Skills: ${skills.length} checked, ${errors} error(s).`)
process.exit(errors ? 1 : 0)
