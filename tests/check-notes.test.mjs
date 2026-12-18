// scripts/check-notes.mjs (every slide has one title and speaker notes) and scripts/module.mjs's
// check command, which runs it over a module's decks.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { ROOT } from '../scripts/lib.mjs'
import { runScript, scratch, writeFiles } from './helpers.mjs'

describe('check-notes', () => {
  it('passes slides with one title and notes', (t) => {
    const dir = writeFiles(scratch(t), { 'deck.md': '---\ntitle: T\n---\n# One\n<!-- notes -->\n---\n# Two\n```\n# code\n```\n<!-- notes -->\n' })
    const result = runScript('check-notes.mjs', [
      join(dir, 'deck.md'),
    ])
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /Speaker notes: 2 slide\(s\) in 1 file\(s\): 0 error\(s\)/)
  })

  it('fails a slide with no title, two titles or no notes, and says where', (t) => {
    const dir = writeFiles(scratch(t), { 'deck.md': '# Fine\n<!-- n -->\n---\nNo title\n<!-- n -->\n---\n# A\n# B\n<!-- n -->\n---\n# No notes\n' })
    const result = runScript('check-notes.mjs', [
      join(dir, 'deck.md'),
    ])
    assert.equal(result.status, 1)
    assert.match(result.stderr, /deck\.md:4: 0 "# " titles/)
    assert.match(result.stderr, /deck\.md:7: 2 "# " titles/)
    assert.match(result.stderr, /deck\.md:11: no speaker notes/)
    assert.match(result.stdout, /3 error\(s\)/)
  })

  it('checks only each file\'s own slides, not ones it imports', (t) => {
    const dir = writeFiles(scratch(t), {
      'bad.md': 'no title, no notes\n',
      'deck.md': '# Own\n<!-- n -->\n---\nsrc: ./bad.md\n---\n',
    })
    assert.equal(runScript('check-notes.mjs', [
      join(dir, 'deck.md'),
    ]).status, 0)
  })

  it('exits 2 without files', () => {
    assert.equal(runScript('check-notes.mjs').status, 2)
  })
})

describe('module.mjs', () => {
  const module = (cwd, args) => spawnSync(process.execPath, [
    join(ROOT, 'scripts/module.mjs'),
    ...args,
  ], { cwd, encoding: 'utf8' })

  it('check runs check-notes over every lower-case deck, not the documents', (t) => {
    const dir = writeFiles(scratch(t), {
      'session-1.md': '# One\n<!-- n -->\n',
      'extra-part.md': '# Part\n<!-- n -->\n',
      'README.md': 'not a deck, no notes\n',
    })
    const ok = module(dir, ['check'])
    assert.equal(ok.status, 0, ok.stderr)
    assert.match(ok.stdout, /2 slide\(s\) in 2 file\(s\)/)

    writeFiles(dir, { 'session-2.md': 'No title\n' })
    assert.equal(module(dir, ['check']).status, 1)
  })

  it('refuses an unknown command, or a session that doesn\'t exist', (t) => {
    const dir = writeFiles(scratch(t), { 'session-1.md': '# One\n<!-- n -->\n' })
    assert.equal(module(dir, ['nope']).status, 2)
    const dev = module(dir, ['dev', '3'])
    assert.equal(dev.status, 2)
    assert.match(dev.stderr, /No session-3\.md here\. Sessions: session-1\.md/)
  })
})
