// Install the AI skills in skills/ for Claude Code, GitHub Copilot or Codex. For you, it links them
// (so `git pull` updates them); into another repository, it copies them, so they can be committed.
//
//   npm run skills:install                              every skill, for you, for Claude Code
//   npm run skills:install -- --tool copilot            for you, for Copilot (~/.copilot/skills)
//   npm run skills:install -- --tool codex              for you, for Codex (~/.agents/skills)
//   npm run skills:install -- --project                 for this repository only
//   npm run skills:install -- --project --dir ../booking-api --tool copilot
//                                                       into another repository (.github/skills)
//   npm run skills:install -- wheel-of-misfortune       one skill (or several, by name)
//   npm run skills:install -- --list                    the skills, and whether they're installed
//   npm run skills:install -- --uninstall               remove what this script installed
//
// Where each tool looks:   for you              in a repository
//   claude (the default)   ~/.claude/skills     .claude/skills
//   copilot                ~/.copilot/skills    .github/skills
//   codex                  ~/.agents/skills     .agents/skills
//
// It never touches a skill folder it didn't install. Where links aren't possible (some Windows
// set-ups), it copies, and marks each copy so it can update or remove it later. Claude Code and
// Copilot in VS Code can also install the skills as a plugin: see skills/README.md.
import { execFileSync } from 'node:child_process'
import { appendFileSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { frontmatterOf, ROOT, skillVersion, usage } from './lib.mjs'

const FLAGS = ['--project', '--list', '--uninstall']
const OPTIONS = ['--tool', '--dir']
const MARKER = '.installed-by-sre-education'
// Where each tool reads skills: for the user, and inside a repository.
const TOOLS = {
  claude: { user: '.claude/skills', project: '.claude/skills', name: 'Claude Code' },
  copilot: { user: '.copilot/skills', project: '.github/skills', name: 'GitHub Copilot' },
  codex: { user: '.agents/skills', project: '.agents/skills', name: 'Codex' },
}

const args = process.argv.slice(2)
const flags = new Set()
const options = {}
const names = []
for (let i = 0; i < args.length; i++) {
  const arg = args[i]
  if (OPTIONS.includes(arg)) {
    if (!args[i + 1] || args[i + 1].startsWith('--'))
      usage(`${arg} needs a value.`)
    options[arg.slice(2)] = args[++i]
  }
  else if (FLAGS.includes(arg)) {
    flags.add(arg)
  }
  else if (arg.startsWith('--')) {
    usage(`Unknown option ${arg}. Options: ${[
      ...FLAGS,
      ...OPTIONS,
    ].join(', ')}`)
  }
  else {
    names.push(arg)
  }
}
const tool = TOOLS[options.tool ?? 'claude']
if (!tool)
  usage(`--tool takes one of ${Object.keys(TOOLS).join(', ')}.`)
if (options.dir && !flags.has('--project'))
  usage('--dir goes with --project: it names the repository to install into.')
const projectRoot = resolve(options.dir ?? ROOT)
if (options.dir && !existsSync(projectRoot))
  usage(`${projectRoot} doesn't exist.`)
// Into another repository, copy rather than link, so the skills can be committed there.
const copyOnly = flags.has('--project') && projectRoot !== ROOT

const source = join(ROOT, 'skills')
const target = flags.has('--project')
  ? join(projectRoot, tool.project)
  : join(homedir(), tool.user)
// A skill is a folder with a SKILL.md, so skills/_shared (the blocks they share) isn't installed.
const all = readdirSync(source, { withFileTypes: true }).filter(entry => entry.isDirectory() && existsSync(join(source, entry.name, 'SKILL.md'))).map(entry => entry.name).sort()
const unknownNames = names.filter(name => !all.includes(name))
if (unknownNames.length)
  usage(`No skill called ${unknownNames.join(', ')}. Available: ${all.join(', ')}`)

const versionOf = name => skillVersion(frontmatterOf(readFileSync(join(source, name, 'SKILL.md'), 'utf8'))) || '?'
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
  let current = ''
  try {
    current = readFileSync(path, 'utf8')
  }
  catch (error) {
    if (error.code !== 'ENOENT')
      throw error
  }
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
    if (copyOnly)
      throw new Error('copy into another repository')
    symlinkSync(join(source, name), dest, 'dir')
    console.log(`linked   ${name} ${versionOf(name)}`)
  }
  catch {
    cpSync(join(source, name), dest, { recursive: true })
    writeFileSync(join(dest, MARKER), 'Installed by npm run skills:install. Re-run it after updating.\n')
    console.log(`copied   ${name} ${versionOf(name)}${copyOnly ? '' : ' (links aren\'t available here: re-run after updating)'}`)
  }
  if (flags.has('--project') && !copyOnly)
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
  console.log(`\nDone. Start a new ${tool.name} session to pick them up. Skills are in ${target}.${copyOnly ? ' They\'re copies: commit them in that repository, and re-run this to update them.' : ''}`)
}
