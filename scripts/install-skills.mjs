// Install the AI skills in skills/ for Claude Code, by linking them (so a `git pull` updates them).
//
//   npm run skills:install                         every skill, for you (~/.claude/skills)
//   npm run skills:install -- --project            for this repository only (.claude/skills)
//   npm run skills:install -- wheel-of-misfortune  one skill (or several, by name)
//   npm run skills:install -- --list               list the skills and whether they're installed
//   npm run skills:install -- --uninstall          remove the links this script made
//
// It never overwrites a folder it didn't make: if a skill of the same name is already installed
// as a real folder, it says so and leaves it alone. Where links aren't possible, it copies.
import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, statSync, appendFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const args = process.argv.slice(2)
const flags = new Set(args.filter(a => a.startsWith('--')))
const names = args.filter(a => !a.startsWith('--'))
const source = resolve('skills')
const target = flags.has('--project') ? resolve('.claude/skills') : join(homedir(), '.claude', 'skills')

const all = readdirSync(source).filter(n => statSync(join(source, n)).isDirectory()).sort()
const unknown = names.filter(n => !all.includes(n))
if (unknown.length) {
  console.error(`No skill called ${unknown.join(', ')}. Available: ${all.join(', ')}`)
  process.exit(1)
}
const chosen = names.length ? names : all
const versionOf = n => readFileSync(join(source, n, 'SKILL.md'), 'utf8').match(/^version:\s*(\S+)/m)?.[1] ?? '?'
const ours = (p) => {
  try {
    return lstatSync(p).isSymbolicLink() && resolve(target, readlinkSync(p)).startsWith(source)
  }
  catch {
    return false
  }
}

if (flags.has('--list')) {
  for (const n of all)
    console.log(`${n.padEnd(30)} ${versionOf(n).padEnd(8)} ${existsSync(join(target, n)) ? `installed in ${target}` : 'not installed'}`)
  process.exit(0)
}

mkdirSync(target, { recursive: true })
for (const n of chosen) {
  const dest = join(target, n)
  if (flags.has('--uninstall')) {
    if (ours(dest)) {
      rmSync(dest)
      console.log(`removed  ${n}`)
    }
    continue
  }
  if (existsSync(dest) || ours(dest)) {
    if (!ours(dest)) {
      console.log(`skipped  ${n}: ${dest} already exists and wasn't installed by this script`)
      continue
    }
    rmSync(dest)
  }
  try {
    symlinkSync(join(source, n), dest, 'dir')
    console.log(`linked   ${n} ${versionOf(n)}`)
  }
  catch {
    cpSync(join(source, n), dest, { recursive: true })
    console.log(`copied   ${n} ${versionOf(n)} (links aren't available here: re-run after updating)`)
  }
  // Keep project installs out of git: they're links to skills/, which is already committed.
  if (flags.has('--project') && existsSync('.git/info')) {
    const exclude = readFileSync('.git/info/exclude', 'utf8')
    const line = `.claude/skills/${n}`
    if (!exclude.split('\n').includes(line))
      appendFileSync('.git/info/exclude', `${exclude.endsWith('\n') ? '' : '\n'}${line}\n`)
  }
}
if (!flags.has('--uninstall'))
  console.log(`\nDone. Start a new Claude Code session to pick them up. Skills are in ${target}.`)
