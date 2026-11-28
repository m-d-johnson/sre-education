// Install the AI skills in skills/ for Claude Code, by linking them (so `git pull` updates them).
//
//   npm run skills:install                         every skill, for you (~/.claude/skills)
//   npm run skills:install -- --project            for this repository only (.claude/skills)
//   npm run skills:install -- wheel-of-misfortune  one skill (or several, by name)
//   npm run skills:install -- --list               list the skills and whether they're installed
//   npm run skills:install -- --uninstall          remove what this script installed
//
// It never touches a skill folder it didn't install. Where links aren't possible (some Windows
// set-ups), it copies, and marks each copy so it can update or remove it later.
import { execFileSync } from 'node:child_process'
import { appendFileSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { ROOT, usage } from './lib.mjs'

const FLAGS = ['--project', '--list', '--uninstall']
const MARKER = '.installed-by-sre-education'

const args = process.argv.slice(2)
const flags = new Set(args.filter(arg => arg.startsWith('--')))
const unknownFlags = [...flags].filter(flag => !FLAGS.includes(flag))
if (unknownFlags.length)
  usage(`Unknown option ${unknownFlags.join(', ')}. Options: ${FLAGS.join(', ')}`)

const source = join(ROOT, 'skills')
const target = flags.has('--project')
  ? join(ROOT, '.claude/skills')
  : join(homedir(), '.claude/skills')
const all = readdirSync(source, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort()
const names = args.filter(arg => !arg.startsWith('--'))
const unknownNames = names.filter(name => !all.includes(name))
if (unknownNames.length)
  usage(`No skill called ${unknownNames.join(', ')}. Available: ${all.join(', ')}`)

const versionOf = name => readFileSync(join(source, name, 'SKILL.md'), 'utf8').match(/^version:\s*"?([^"\s]+)/m)?.[1] ?? '?'
function isInside(path, folder) {
  const rel = relative(folder, path)
  return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel)
}
// Installed by this script: a link into skills/, or a copy carrying the marker file.
function installedByUs(path) {
  if (!existsSync(path) && !isLink(path))
    return false
  if (isLink(path))
    return isInside(resolve(target, readlinkSync(path)), source)
  return existsSync(join(path, MARKER))
}
function isLink(path) {
  try {
    return lstatSync(path).isSymbolicLink()
  }
  catch {
    return false
  }
}

// Keep project installs out of git: they point at skills/, which is already committed.
function excludeFromGit(name) {
  let exclude
  try {
    exclude = execFileSync('git', ['rev-parse', '--git-path', 'info/exclude'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  }
  catch {
    return // Not a git checkout: there's nothing to keep the links out of.
  }
  const path = resolve(ROOT, exclude)
  const line = `.claude/skills/${name}`
  const current = existsSync(path)
    ? readFileSync(path, 'utf8')
    : ''
  if (!current.split('\n').includes(line)) {
    mkdirSync(join(path, '..'), { recursive: true })
    appendFileSync(path, `${current && !current.endsWith('\n')
      ? '\n'
      : ''}${line}\n`)
  }
}

function install(name) {
  const dest = join(target, name)
  const ours = installedByUs(dest)
  if ((existsSync(dest) || isLink(dest)) && !ours) {
    console.log(`skipped  ${name}: ${dest} exists, and this script didn't install it`)
    return
  }
  if (ours)
    rmSync(dest, { recursive: true, force: true })
  try {
    symlinkSync(join(source, name), dest, 'dir')
    console.log(`linked   ${name} ${versionOf(name)}`)
  }
  catch {
    cpSync(join(source, name), dest, { recursive: true })
    writeFileSync(join(dest, MARKER), 'Installed by npm run skills:install. Re-run it after updating.\n')
    console.log(`copied   ${name} ${versionOf(name)} (links aren't available here: re-run after updating)`)
  }
  if (flags.has('--project'))
    excludeFromGit(name)
}

function uninstall(name) {
  const dest = join(target, name)
  if (installedByUs(dest)) {
    rmSync(dest, { recursive: true, force: true })
    console.log(`removed  ${name}`)
  }
}

const chosen = names.length ? names : all
if (flags.has('--list')) {
  for (const name of all) {
    const dest = join(target, name)
    const state = installedByUs(dest)
      ? 'installed'
      : existsSync(dest)
        ? 'another skill of this name is installed'
        : 'not installed'
    console.log(`${name.padEnd(30)} ${versionOf(name).padEnd(8)} ${state}`)
  }
  console.log(`\nSkills folder: ${target}`)
}
else if (flags.has('--uninstall')) {
  chosen.forEach(uninstall)
}
else {
  mkdirSync(target, { recursive: true })
  chosen.forEach(install)
  console.log(`\nDone. Start a new Claude Code session to pick them up. Skills are in ${target}.`)
}
