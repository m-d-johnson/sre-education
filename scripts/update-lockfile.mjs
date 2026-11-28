// Regenerate package-lock.json safely (npm run lockfile), then install from it.
//
// Running `npm install` on macOS with node_modules present drops other platforms' optional
// packages (such as @rolldown/binding-linux-x64-gnu) from the lockfile, and CI's `npm ci` then
// fails on Linux. So this copies every package.json to an empty folder, resolves the lockfile
// there, checks it lists every platform's binding, copies it back, and runs `npm ci`.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { NPM_OPTIONS, reporter, ROOT } from './lib.mjs'

process.chdir(ROOT)

// Platforms CI and contributors use: the lockfile must name a binding for each.
const PLATFORMS = ['linux-x64-gnu', 'darwin-arm64', 'win32-x64-msvc']

const manifests = [
  'package.json',
  ...['packages', 'modules'].flatMap(dir => readdirSync(dir).map(name => join(dir, name, 'package.json'))),
].filter(file => existsSync(file))

const scratch = mkdtempSync(join(tmpdir(), 'sre-lockfile-'))
const report = reporter()
try {
  for (const file of manifests) {
    mkdirSync(join(scratch, dirname(file)), { recursive: true })
    cpSync(file, join(scratch, file))
  }
  cpSync('package-lock.json', join(scratch, 'package-lock.json'))
  if (existsSync('.npmrc'))
    cpSync('.npmrc', join(scratch, '.npmrc'))
  console.log(`Resolving the lockfile for ${manifests.length} package.json files, without node_modules…`)
  execFileSync('npm', ['install', '--package-lock-only', '--ignore-scripts'], { ...NPM_OPTIONS, cwd: scratch, stdio: 'inherit' })

  const lock = readFileSync(join(scratch, 'package-lock.json'), 'utf8')
  const missing = PLATFORMS.filter(platform => !lock.includes(`"node_modules/@rolldown/binding-${platform}"`))
  if (missing.length) {
    report.error('package-lock.json', `no @rolldown binding for ${missing.join(', ')}: left unchanged`)
  }
  else {
    cpSync(join(scratch, 'package-lock.json'), 'package-lock.json')
    console.log('package-lock.json updated. Installing from it (npm ci)…')
    execFileSync('npm', ['ci'], { ...NPM_OPTIONS, stdio: 'inherit' })
  }
}
finally {
  rmSync(scratch, { recursive: true, force: true })
}
report.done('Lockfile')
