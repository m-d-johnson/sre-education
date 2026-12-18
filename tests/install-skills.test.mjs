// scripts/install-skills.mjs, run against temporary folders only: HOME is replaced, and project
// installs go into a scratch "repository" with --dir.
import assert from 'node:assert/strict'
import { existsSync, lstatSync, mkdirSync, readlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { ROOT } from '../scripts/lib.mjs'
import { skillNames } from '../scripts/sync-skill-blocks.mjs'
import { runScript, scratch } from './helpers.mjs'

const [FIRST, SECOND] = skillNames(join(ROOT, 'skills'))
const MARKER = '.installed-by-sre-education'

describe('install-skills into another repository', () => {
  it('copies skills with a marker, lists them, and removes only its own', (t) => {
    const repo = scratch(t)
    const install = (...args) => runScript('install-skills.mjs', [
      '--project',
      '--dir',
      repo,
      '--tool',
      'copilot',
      ...args,
    ], {
      env: {
        HOME: scratch(t),
      },
    })
    const skills = join(repo, '.github/skills')

    const result = install(FIRST)
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, new RegExp(`copied {3}${FIRST} `))
    assert.ok(existsSync(join(skills, FIRST, 'SKILL.md')))
    assert.ok(existsSync(join(skills, FIRST, MARKER)))
    assert.ok(!lstatSync(join(skills, FIRST)).isSymbolicLink(), 'a copy, so it can be committed there')
    assert.ok(!existsSync(join(skills, SECOND)), 'only the named skill')

    // Someone else's skill of the same name is left alone.
    mkdirSync(join(skills, SECOND))
    writeFileSync(join(skills, SECOND, 'SKILL.md'), 'theirs')
    assert.match(install(SECOND).stdout, new RegExp(`skipped {2}${SECOND}: .* this script didn't install it`))

    const list = install('--list').stdout
    assert.match(list, new RegExp(`^${FIRST} +\\S+ +installed$`, 'm'))
    assert.match(list, new RegExp(`^${SECOND} +\\S+ +another skill of this name is installed$`, 'm'))
    assert.match(list, /not installed/)

    assert.match(install('--uninstall').stdout, new RegExp(`removed {2}${FIRST}`))
    assert.ok(!existsSync(join(skills, FIRST)))
    assert.ok(existsSync(join(skills, SECOND, 'SKILL.md')), 'never removes what it didn\'t install')
  })
})

describe('install-skills for you', () => {
  it('links skills into the tool\'s folder in HOME, and unlinks them', (t) => {
    const home = scratch(t)
    const run = (...args) => runScript('install-skills.mjs', args, {
      env: { HOME: home },
    })
    const result = run('--tool', 'codex', FIRST)
    assert.equal(result.status, 0, result.stderr)
    const dest = join(home, '.agents/skills', FIRST)
    assert.ok(lstatSync(dest).isSymbolicLink())
    assert.equal(readlinkSync(dest), join(ROOT, 'skills', FIRST))

    // Re-running replaces its own link rather than skipping it.
    assert.match(run('--tool', 'codex', FIRST).stdout, new RegExp(`linked {3}${FIRST}`))
    run('--tool', 'codex', '--uninstall', FIRST)
    assert.ok(!existsSync(dest))
  })
})

describe('install-skills usage', () => {
  it('exits 2 for bad options or unknown skills', (t) => {
    const env = {
      HOME: scratch(t),
    }
    const cases = [
      [
        ['--tool', 'emacs'],
        /--tool takes one of claude, copilot, codex/,
      ],
      [
        ['--tool'],
        /--tool needs a value/,
      ],
      [
        [
          '--dir',
          scratch(t),
        ],
        /--dir goes with --project/,
      ],
      [
        [
          '--project',
          '--dir',
          join(scratch(t), 'missing'),
        ],
        /doesn't exist/,
      ],
      [
        ['--force'],
        /Unknown option --force/,
      ],
      [
        ['no-such-skill'],
        /No skill called no-such-skill/,
      ],
    ]
    for (const [args, message] of cases) {
      const result = runScript('install-skills.mjs', args, { env })
      assert.equal(result.status, 2, args.join(' '))
      assert.match(result.stderr, message)
    }
  })
})
