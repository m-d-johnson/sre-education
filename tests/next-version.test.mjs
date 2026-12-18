// scripts/next-version.mjs: the release number, yyyymmddnn.
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { nextVersion, versionDay } from '../scripts/next-version.mjs'
import { runScript } from './helpers.mjs'

describe('nextVersion', () => {
  it('starts each day at 01', () => {
    assert.equal(nextVersion('', '20261128'), '2026112801')
    assert.equal(nextVersion('2026112705\n', '20261128'), '2026112801')
  })

  it('reads plain tags, refs and git ls-remote lines, and peeled tags', () => {
    const tags = [
      '2026112801',
      'refs/tags/2026112803',
      'abc123\trefs/tags/2026112802',
      'def456\trefs/tags/2026112804^{}',
      '',
    ].join('\n')
    assert.equal(nextVersion(tags, '20261128'), '2026112805')
  })

  it('ignores anything that isn\'t a ten-digit version', () => {
    assert.equal(nextVersion('v1.2.3\n202611289\n20261128011\nrefs/tags/latest', '20261128'), '2026112801')
  })

  it('takes the highest number, not the count', () => {
    assert.equal(nextVersion('2026112801\n2026112809', '20261128'), '2026112810')
  })

  it('refuses a hundredth release in a day', () => {
    assert.equal(nextVersion('2026112898', '20261128'), '2026112899')
    assert.equal(nextVersion('2026112899', '20261128'), null)
  })

  it('versionDay is the UTC date', () => {
    assert.equal(versionDay(new Date('2026-11-28T23:59:59-05:00')), '20261129')
  })
})

describe('the next-version command', () => {
  it('reads tags from standard input and prints the next version', () => {
    const result = runScript('next-version.mjs', ['--date', '2026-11-28'], { input: 'x\trefs/tags/2026112801\n' })
    assert.equal(result.status, 0)
    assert.equal(result.stdout, '2026112802\n')
  })

  it('exits 1 when the day is full', () => {
    const result = runScript('next-version.mjs', ['--date', '2026-11-28'], { input: '2026112899\n' })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /More than 99 releases on 20261128/)
  })

  it('exits 2 for a missing or bad date', () => {
    assert.equal(runScript('next-version.mjs', ['--date'], { input: '' }).status, 2)
    const bad = runScript('next-version.mjs', ['--date', 'tomorrow'], { input: '' })
    assert.equal(bad.status, 2)
    assert.match(bad.stderr, /Not a date: tomorrow/)
  })
})
