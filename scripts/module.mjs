// Run a module's decks: every module's package.json scripts call this, from the module's folder.
//   node ../../scripts/module.mjs dev [n]   live preview of session n (default 1)
//   node ../../scripts/module.mjs build     every session, into dist/session-<n>/
//   node ../../scripts/module.mjs site      every session, into site/session-<n>/, with relative
//                                           paths, plus the module's public/ files
//   node ../../scripts/module.mjs check     titles and speaker notes in every deck file
// A module's sessions are its session-<n>.md files. Its deck files are every lower-case .md file
// in its folder (upper-case files, like README.md, are documents).
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { NPM_OPTIONS, sessionsOf, usage } from './lib.mjs'

const moduleDir = process.cwd()
const [command, arg] = process.argv.slice(2)

const sessions = sessionsOf(moduleDir)
const decks = readdirSync(moduleDir).filter(file => /^[a-z0-9-]+\.md$/.test(file)).sort()

// Run a command; if it fails, exit with its exit code (its own output already says why).
function run(command, args) {
  try {
    execFileSync(command, args, { ...NPM_OPTIONS, cwd: moduleDir, stdio: 'inherit' })
  }
  catch (error) {
    process.exit(error.status ?? 1)
  }
}
const slidev = (...args) => run('npx', ['slidev', ...args])
const outName = session => session.replace(/\.md$/, '')

switch (command) {
  case 'dev': {
    const session = `session-${arg ?? 1}.md`
    if (!sessions.includes(session))
      usage(`No ${session} here. Sessions: ${sessions.join(', ')}`)
    // In a container, listen on every interface so the published port reaches the preview, and
    // don't try to open a browser (compose.yaml publishes the port on the host only).
    if (process.env.SRE_EDUCATION_IN_CONTAINER)
      slidev(session, '--remote', '--port', process.env.PORT ?? '3030')
    else
      slidev(session, '--open')
    break
  }
  case 'build':
    for (const session of sessions)
      slidev('build', session, '--out', join('dist', outName(session)))
    break
  case 'site':
    rmSync(join(moduleDir, 'site'), { recursive: true, force: true })
    for (const session of sessions)
      slidev('build', session, '--base', './', '--out', join('site', outName(session)))
    if (existsSync(join(moduleDir, 'public')))
      cpSync(join(moduleDir, 'public'), join(moduleDir, 'site'), { recursive: true })
    break
  case 'check':
    run('node', [
      join(import.meta.dirname, 'check-notes.mjs'),
      ...decks.map(deck => join(moduleDir, deck)),
    ])
    break
  default:
    usage('Usage: node ../../scripts/module.mjs dev [n] | build | site | check')
}
