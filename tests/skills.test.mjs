// scripts/sync-skill-blocks.mjs: the text every skill shares, kept in step with skills/_shared/.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { readSharedBlocks, skillNames, syncSkills, syncText } from '../scripts/sync-skill-blocks.mjs'
import { runScript, scratch, writeFiles } from './helpers.mjs'

const BLOCKS = { 'no-secrets': 'Never print a token.', 'read-only': 'Read only.\nNo writes.' }

describe('syncText', () => {
  it('rewrites a marked region from its block', () => {
    const { text, used, problems } = syncText('# Skill\n<!-- shared:no-secrets -->\nold text\n<!-- /shared:no-secrets -->\nOwn text', BLOCKS)
    assert.equal(text, '# Skill\n<!-- shared:no-secrets -->\nNever print a token.\n<!-- /shared:no-secrets -->\nOwn text')
    assert.deepEqual(used, ['no-secrets'])
    assert.deepEqual(problems, [])
  })

  it('fills a region naming several blocks in order, keeping indented markers', () => {
    const { text, used } = syncText('- item\n  <!-- shared:read-only no-secrets -->\n  <!-- /shared:read-only no-secrets -->', BLOCKS)
    assert.equal(text, '- item\n  <!-- shared:read-only no-secrets -->\nRead only.\nNo writes.\nNever print a token.\n  <!-- /shared:read-only no-secrets -->')
    assert.deepEqual(used, ['read-only', 'no-secrets'])
  })

  it('leaves text without markers as it is, converting CRLF', () => {
    assert.deepEqual(syncText('a\r\nb', BLOCKS), { text: 'a\nb', used: [], problems: [] })
  })

  it('reports markers that don\'t pair up, and leaves them alone', () => {
    const unclosed = syncText('<!-- shared:no-secrets -->\nx\n<!-- shared:read-only -->\n<!-- /shared:read-only -->', BLOCKS)
    assert.deepEqual(unclosed.problems, [
      [1, 'shared:no-secrets has no matching <!-- /shared:no-secrets --> before the next marker'],
    ])
    assert.ok(unclosed.text.startsWith('<!-- shared:no-secrets -->\nx\n'))
    assert.deepEqual(unclosed.used, ['read-only'])

    const stray = syncText('text\n<!-- /shared:no-secrets -->', BLOCKS)
    assert.deepEqual(stray.problems, [
      [2, 'closes shared:no-secrets, which isn\'t open'],
    ])

    const mismatched = syncText('<!-- shared:no-secrets -->\n<!-- /shared:read-only -->', BLOCKS)
    assert.equal(mismatched.problems.length, 2)
  })

  it('reports a block with no source, keeping the region unchanged', () => {
    const input = '<!-- shared:missing no-secrets -->\nkept\n<!-- /shared:missing no-secrets -->'
    const { text, used, problems } = syncText(input, BLOCKS)
    assert.equal(text, input)
    assert.deepEqual(used, [])
    assert.deepEqual(problems, [
      [1, 'shared:missing has no source: add skills/_shared/missing.md or fix the name'],
    ])
  })
})

describe('reading the skills', () => {
  it('readSharedBlocks drops leading comments and blank lines, and trailing blank lines', (t) => {
    const dir = writeFiles(scratch(t), {
      'one.md': '<!-- for maintainers -->\n\n<!-- another note -->\nThe block.\n<!-- kept: not leading -->\n\n',
      'two.md': 'Plain.\r\n',
      'ignored.txt': 'not a block',
    })
    assert.deepEqual(readSharedBlocks(dir), { one: 'The block.\n<!-- kept: not leading -->', two: 'Plain.' })
    assert.deepEqual(readSharedBlocks(join(dir, 'missing')), {})
  })

  it('skillNames lists folders with a SKILL.md', (t) => {
    const dir = writeFiles(scratch(t), {
      'b/SKILL.md': '',
      'a/SKILL.md': '',
      '_shared/x.md': '',
      'README.md': '',
    })
    assert.deepEqual(skillNames(dir), ['a', 'b'])
  })
})

describe('syncSkills', () => {
  it('reports out-of-step skills and unused blocks, and rewrites them with write', (t) => {
    const dir = writeFiles(scratch(t), {
      'skills/_shared/used.md': 'Current text.\n',
      'skills/_shared/unused.md': 'Nobody uses this.\n',
      'skills/good/SKILL.md': '<!-- shared:used -->\nCurrent text.\n<!-- /shared:used -->\n',
      'skills/stale/SKILL.md': '<!-- shared:used -->\nOld text.\n<!-- /shared:used -->\n',
      'skills/broken/SKILL.md': '<!-- /shared:used -->\n',
    })
    const cwd = process.cwd()
    process.chdir(dir)
    t.after(() => process.chdir(cwd))
    const findings = []
    const report = {
      error: (where, message) => findings.push(['error', where, message]),
      warn: (where, message) => findings.push(['warn', where, message]),
    }

    assert.deepEqual(syncSkills({ report }), [
      join('skills', 'stale', 'SKILL.md'),
    ])
    assert.deepEqual(findings.map(([level, where]) => `${level} ${where}`), [
      `error ${join('skills', 'broken', 'SKILL.md')}:1`,
      `error ${join('skills', 'stale', 'SKILL.md')}`,
      `warn ${join('skills', '_shared', 'unused.md')}`,
    ])
    assert.match(readFileSync(join(dir, 'skills/stale/SKILL.md'), 'utf8'), /Old text/, 'checking changes nothing')

    syncSkills({ report, write: true })
    assert.match(readFileSync(join(dir, 'skills/stale/SKILL.md'), 'utf8'), /Current text/)
  })

  it('the command checks the repository\'s skills and refuses other arguments', () => {
    const check = runScript('sync-skill-blocks.mjs', ['--check'])
    assert.equal(check.status, 0, check.stderr)
    assert.match(check.stdout, /Shared skill blocks: 0 file\(s\) out of step/)
    assert.equal(runScript('sync-skill-blocks.mjs', ['--write']).status, 2)
  })
})
