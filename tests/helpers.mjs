// Shared fixtures for the unit tests (npm test). Everything is synthetic: invented people, teams and
// services, written to temporary folders that each test removes.
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { readSreAssignments, ROOT } from '../scripts/lib.mjs'

/** A temporary folder for one test, removed when the test ends. */
export function scratch(t, prefix = 'sre-test-') {
  const dir = mkdtempSync(join(tmpdir(), prefix))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return dir
}

/** Writes `files` ({ 'a/b.md': 'text' }) under `dir`. */
export function writeFiles(dir, files) {
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true })
    writeFileSync(join(dir, path), text)
  }
  return dir
}

/**
 * A small organisation: two departments, an SRE team of two, a team that names its own SRE, a team
 * that inherits its department's, and three services.
 */
export const ORG = {
  organisation: { name: 'Example Co', illustrative: true },
  sreTeam: 'sre',
  departments: [
    {
      id: 'platform',
      name: 'Platform',
      sre: 'ana',
      channel: '#sre-platform',
    },
    {
      id: 'shop',
      name: 'Shop',
      sre: ['ana', 'ben'],
    },
  ],
  teams: [
    {
      id: 'sre',
      name: 'SRE',
      department: 'platform',
      people: [
        {
          id: 'ana',
          name: 'Ana Silva',
          title: 'SRE lead',
          email: 'ana@example.test',
        },
        { id: 'ben', name: 'Ben Okoro', phone: '+44 1632 960 001' },
      ],
    },
    {
      id: 'checkout',
      name: 'Checkout',
      department: 'shop',
      sre: 'ben',
      people: [
        {
          id: 'cat',
          name: 'Cat Jones',
          role: 'engineering manager',
          title: 'Manager',
        },
        {
          id: 'dev',
          name: 'Dev Patel',
          title: 'Engineer',
          email: 'dev@example.test',
          phone: '+44 1632 960 002',
        },
      ],
    },
    {
      id: 'search',
      name: 'Search',
      department: 'shop',
      people: [
        { id: 'eve', name: 'Eve' },
      ],
    },
  ],
  services: [
    { id: 'cart-api', name: 'Cart API', team: 'checkout' },
    { id: 'search-api', name: 'Search API', team: 'search' },
    { id: 'ci', name: 'CI', team: 'sre' },
  ],
}

/** readSreAssignments() of `data` (ORG by default), from a temporary file. */
export function assignments(t, data = ORG) {
  const file = join(scratch(t), 'assignments.json')
  writeFileSync(file, JSON.stringify(data))
  return readSreAssignments(file)
}

/** Runs a script in scripts/ (of `root`, the repository by default) with node: { status, stdout, stderr }. */
export function runScript(script, args = [], { root = ROOT, ...options } = {}) {
  const result = spawnSync(process.execPath, [
    join(root, 'scripts', script),
    ...args,
  ], {
    encoding: 'utf8',
    cwd: root,
    ...options,
    env: {
      ...process.env,
      ...options.env,
    },
  })
  return { status: result.status, stdout: result.stdout, stderr: result.stderr }
}

/**
 * A copy of the parts of the repository a script needs (`paths`, relative to the root), with
 * node_modules linked in, so a script that writes into the repository can run there instead.
 * Returns the copy's root; run its scripts with runScript(…, { root }).
 */
export function sandbox(t, paths) {
  const root = scratch(t, 'sre-sandbox-')
  for (const path of ['scripts', 'packages/slidev-theme-sre-education/package.json', ...paths])
    cpSync(join(ROOT, path), join(root, path), { recursive: true })
  symlinkSync(join(ROOT, 'node_modules'), join(root, 'node_modules'), 'dir')
  return root
}
