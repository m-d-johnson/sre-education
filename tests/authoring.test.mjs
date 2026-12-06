// The scripts that add to the repository: npm run new-module and add-skill-to-index.mjs. Each runs
// in a sandbox copy of the files it needs, so the repository itself is never changed.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { readSkillsIndex, ROOT } from '../scripts/lib.mjs'
import { runScript, sandbox, writeFiles } from './helpers.mjs'

const FIRST_MODULE = readdirSync(join(ROOT, 'modules')).sort()[0]

describe('new-module', () => {
  const repo = t => sandbox(t, ['templates/module', `modules/${FIRST_MODULE}/package.json`])

  it('creates a placeholder module that copies an existing module\'s dependencies', (t) => {
    const root = repo(t)
    const result = runScript('new-module.mjs', [
      'secure-coding',
      '--title',
      'Secure coding',
      '--track',
      'Our organisation',
      '--sessions',
      '2',
      '--single-role',
    ], { root })
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /Created modules\/secure-coding\/ with 2 session\(s\) in the "Our organisation" track \(an organisation track\)/)

    const dir = join(root, 'modules/secure-coding')
    for (const file of [
      'README.md',
      'PRESENTER-GUIDE.md',
      'AGENTS.md',
      'session-1.md',
      'session-2.md',
      'package.json',
    ])
      assert.ok(existsSync(join(dir, file)), file)
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    const reference = JSON.parse(readFileSync(join(ROOT, 'modules', FIRST_MODULE, 'package.json'), 'utf8'))
    assert.deepEqual(pkg.dependencies, reference.dependencies)
    assert.deepEqual(pkg.engines, reference.engines)
    assert.equal(pkg.description, 'Secure coding.')
    assert.deepEqual(pkg.sreEducation, {
      track: 'Our organisation',
      order: 1,
      title: 'Secure coding',
      status: 'placeholder',
      sessions: 2,
      singleRole: true,
      links: [
        { label: 'Session 1', path: 'session-1/', deck: 'session-1.md' },
        { label: 'Session 2', path: 'session-2/', deck: 'session-2.md' },
      ],
    })
    assert.equal(pkg.scripts['dev:2'], 'node ../../scripts/module.mjs dev 2')
  })

  it('orders a module after the others in its track', (t) => {
    const root = repo(t)
    const track = JSON.parse(readFileSync(join(root, 'modules', FIRST_MODULE, 'package.json'), 'utf8')).sreEducation.track
    assert.equal(runScript('new-module.mjs', [
      'next-one',
      '--title',
      'Next',
      '--track',
      track,
    ], { root }).status, 0)
    const pkg = JSON.parse(readFileSync(join(root, 'modules/next-one/package.json'), 'utf8'))
    const reference = JSON.parse(readFileSync(join(root, 'modules', FIRST_MODULE, 'package.json'), 'utf8'))
    assert.equal(pkg.sreEducation.order, (reference.sreEducation.order ?? 0) + 1)
  })

  it('refuses bad names, counts and options without writing anything', (t) => {
    const root = repo(t)
    const cases = [
      [
        ['x'],
        /Usage: npm run new-module/,
      ],
      [
        ['Bad_Name', '--title', 'T'],
        /isn't a valid name/,
      ],
      [
        [
          'ok',
          '--title',
          'T',
          '--sessions',
          '9',
        ],
        /--sessions takes a whole number from 1 to 8/,
      ],
      [
        [
          'ok',
          '--title',
          'T',
          '--sessions',
          '1.5',
        ],
        /--sessions takes a whole number/,
      ],
      [
        ['skills', '--title', 'T'],
        /reserved for the site's own pages/,
      ],
      [
        [FIRST_MODULE, '--title', 'T'],
        /already exists/,
      ],
      [
        ['ok', '--title'],
        /--title needs a value/,
      ],
      [
        [
          'ok',
          '--title',
          'T',
          '--colour',
          'red',
        ],
        /Unknown option --colour/,
      ],
    ]
    for (const [args, message] of cases) {
      const result = runScript('new-module.mjs', args, { root })
      assert.equal(result.status, 2, args.join(' '))
      assert.match(result.stderr, message)
    }
    assert.deepEqual(readdirSync(join(root, 'modules')), [FIRST_MODULE])
  })
})

describe('add-skill-to-index', () => {
  const INDEX = [
    '# Skills',
    '',
    '| Skill | Version | Stage | What it does | Try saying |',
    '| --- | --- | --- | --- | --- |',
    '| [alpha](alpha/) | 1.0.0 | Before | Old text | "Old" |',
    '',
    'After the table.',
    '',
  ].join('\n')
  const repo = (t) => {
    const root = sandbox(t, [])
    writeFiles(root, {
      'skills/README.md': INDEX,
      'skills/alpha/SKILL.md': '---\nname: alpha\nmetadata:\n  version: 1.1.0\n---\n# Alpha\n',
      'skills/beta/SKILL.md': '---\nname: beta\nmetadata:\n  version: 0.1.0\n---\n# Beta\n',
      'skills/unversioned/SKILL.md': '---\nname: unversioned\n---\n',
    })
    return root
  }

  it('adds a new row at the end of the table, with the version from SKILL.md', (t) => {
    const root = repo(t)
    const result = runScript('add-skill-to-index.mjs', [
      'beta',
      'After',
      'Reviews a | b',
      'Review it',
    ], { root })
    assert.equal(result.status, 0, result.stderr)
    assert.equal(result.stdout, 'Added beta 0.1.0 in skills/README.md\n')
    const text = readFileSync(join(root, 'skills/README.md'), 'utf8')
    assert.match(text, /\| "Old" \|\n\| \[beta\]\(beta\/\) \| 0\.1\.0 \| After \| Reviews a \\\| b \| "Review it" \|\n\nAfter the table\./)
    assert.deepEqual(readSkillsIndex(text).broken, [])
  })

  it('updates an existing row in place', (t) => {
    const root = repo(t)
    const result = runScript('add-skill-to-index.mjs', ['alpha', 'On call', 'New text', 'New'], { root })
    assert.equal(result.stdout, 'Updated alpha 1.1.0 in skills/README.md\n')
    const { rows } = readSkillsIndex(readFileSync(join(root, 'skills/README.md'), 'utf8'))
    assert.deepEqual(rows, [
      {
        name: 'alpha',
        version: '1.1.0',
        stage: 'On call',
        what: 'New text',
        trySaying: '"New"',
      },
    ])
  })

  it('refuses a bad stage, a missing skill, a skill without a version, or a missing table', (t) => {
    const root = repo(t)
    const cases = [
      [
        ['beta', 'Sometime', 'x', 'y'],
        /Usage: node scripts\/add-skill-to-index\.mjs <name> <Get started\|Before/,
      ],
      [
        ['beta', 'After', 'x'],
        /Usage/,
      ],
      [
        ['gamma', 'After', 'x', 'y'],
        /No skills\/gamma\/SKILL\.md: write the skill first/,
      ],
      [
        ['unversioned', 'After', 'x', 'y'],
        /has no metadata\.version/,
      ],
    ]
    for (const [args, message] of cases) {
      const result = runScript('add-skill-to-index.mjs', args, { root })
      assert.equal(result.status, 2, args.join(' '))
      assert.match(result.stderr, message)
    }
    assert.equal(readFileSync(join(root, 'skills/README.md'), 'utf8'), INDEX)

    writeFileSync(join(root, 'skills/README.md'), '# No table here\n')
    assert.match(runScript('add-skill-to-index.mjs', ['beta', 'After', 'x', 'y'], { root }).stderr, /Couldn't find the skills table/)
  })
})
