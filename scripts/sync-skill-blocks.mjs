// Keep the text every skill shares in step (npm run skills:sync; --check only reports).
//
// Each skill is installed on its own (the plugin installs skills/ as it is, and
// npm run skills:install links each folder), so every SKILL.md has to stay complete: shared text
// can't be pulled in when a skill is installed. Instead, each shared block is written once, in
// skills/_shared/<name>.md, and every SKILL.md that uses it marks where it goes:
//
//   <!-- shared:<name> -->
//   …a copy of skills/_shared/<name>.md…
//   <!-- /shared:<name> -->
//
// A region can hold several blocks in a row, named in order: <!-- shared:<one> <two> -->, closed
// by <!-- /shared:<one> <two> -->.
//
// This script rewrites each marked region from its source. Inside a list, indent a marker by two
// spaces so it belongs to the item above and the list isn't split. Text after the closing marker
// (in the same list item, or below it) is the skill's own. A source file's leading HTML comments
// are notes for maintainers and aren't copied.
//
//   npm run skills:sync               rewrite every region that differs from its source
//   npm run skills:sync -- --check    only report them (exit 1), as npm run check:skills does
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { reporter, ROOT, toLf, usage } from './lib.mjs'

export const SHARED_DIR = 'skills/_shared'
const NAMES = '([a-z0-9-]+(?: [a-z0-9-]+)*)'
const OPEN = new RegExp(`^\\s*<!-- shared:${NAMES} -->$`)
const CLOSE = new RegExp(`^\\s*<!-- \\/shared:${NAMES} -->$`)

/** The skill folders: those holding a SKILL.md (so skills/_shared isn't one). */
export function skillNames(dir = 'skills') {
  return readdirSync(dir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')))
    .map(entry => entry.name)
    .sort()
}

/** { name: text } for every block in skills/_shared/, without its leading comments. */
export function readSharedBlocks(dir = SHARED_DIR) {
  if (!existsSync(dir))
    return {}
  const blocks = {}
  for (const file of readdirSync(dir).filter(file => file.endsWith('.md')).sort()) {
    const lines = toLf(readFileSync(join(dir, file), 'utf8')).split('\n')
    while (lines.length && (/^<!--[\s\S]*-->$/.test(lines[0].trim()) || !lines[0].trim()))
      lines.shift()
    while (lines.length && !lines.at(-1).trim())
      lines.pop()
    blocks[file.replace(/\.md$/, '')] = lines.join('\n')
  }
  return blocks
}

/**
 * The text with every marked region replaced by its block: { text, used, problems }, where
 * `used` names the blocks found and `problems` lists [line, message] for markers that don't pair
 * up or name no block.
 */
export function syncText(text, blocks) {
  const lines = toLf(text).split('\n')
  const out = []
  const used = []
  const problems = []
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(OPEN)
    if (!open) {
      const close = lines[i].match(CLOSE)
      if (close)
        problems.push([i + 1, `closes shared:${close[1]}, which isn't open`])
      out.push(lines[i])
      continue
    }
    const name = open[1]
    const names = name.split(' ')
    let end = i + 1
    while (end < lines.length && !OPEN.test(lines[end]) && !CLOSE.test(lines[end]))
      end++
    if (lines[end]?.match(CLOSE)?.[1] !== name) {
      problems.push([i + 1, `shared:${name} has no matching <!-- /shared:${name} --> before the next marker`])
      out.push(lines[i])
      continue
    }
    const missing = names.filter(block => !(block in blocks))
    if (missing.length) {
      for (const block of missing)
        problems.push([i + 1, `shared:${block} has no source: add ${SHARED_DIR}/${block}.md or fix the name`])
      out.push(...lines.slice(i, end + 1))
    }
    else {
      out.push(lines[i], ...names.flatMap(block => blocks[block].split('\n')), lines[end])
      used.push(...names)
    }
    i = end
  }
  return {
    text: out.join('\n'),
    used,
    problems,
  }
}

/**
 * Checks (or, with write, rewrites) every SKILL.md. Reports each file whose regions differ from
 * their sources, markers that don't pair up, and blocks no skill uses.
 */
export function syncSkills({ report, write = false }) {
  const blocks = readSharedBlocks()
  const unused = new Set(Object.keys(blocks))
  const changed = []
  for (const name of skillNames()) {
    const file = join('skills', name, 'SKILL.md')
    const before = toLf(readFileSync(file, 'utf8'))
    const { text, used, problems } = syncText(before, blocks)
    for (const [line, message] of problems)
      report.error(`${file}:${line}`, message)
    used.forEach(block => unused.delete(block))
    if (text === before)
      continue
    changed.push(file)
    if (write)
      writeFileSync(file, text)
    else
      report.error(file, 'a shared block differs from its source in skills/_shared/: edit the source, then run npm run skills:sync')
  }
  for (const block of unused)
    report.warn(join(SHARED_DIR, `${block}.md`), 'no SKILL.md uses this block')
  return changed
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  process.chdir(ROOT)
  const args = process.argv.slice(2)
  if (args.some(arg => arg !== '--check'))
    usage('Usage: node scripts/sync-skill-blocks.mjs [--check]')
  const check = args.includes('--check')
  const report = reporter()
  const changed = syncSkills({ report, write: !check })
  report.done(check
    ? `Shared skill blocks: ${changed.length} file(s) out of step`
    : `Shared skill blocks: ${changed.length} file(s) rewritten`)
}
