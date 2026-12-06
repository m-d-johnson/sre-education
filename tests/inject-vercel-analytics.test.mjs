// scripts/inject-vercel-analytics.mjs: Vercel Web Analytics, added to a copy of the built site.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { ANALYTICS_SRC, injectAnalytics, withAnalytics } from '../scripts/inject-vercel-analytics.mjs'
import { runScript, scratch, writeFiles } from './helpers.mjs'

describe('withAnalytics', () => {
  it('adds the script before </head>', () => {
    const out = withAnalytics('<html><head><title>x</title></head><body></body></html>')
    assert.equal(out, `<html><head><title>x</title><script defer src="${ANALYTICS_SRC}"></script></head><body></body></html>`)
  })

  it('leaves a page that has it, or has no head, alone', () => {
    const once = withAnalytics('<head></head>')
    assert.equal(withAnalytics(once), once)
    assert.equal(withAnalytics('<p>fragment</p>'), '<p>fragment</p>')
  })
})

describe('injectAnalytics', () => {
  it('changes .html pages at every depth and nothing else', (t) => {
    const dir = writeFiles(scratch(t), {
      'index.html': '<head></head>',
      'sre-foundations/session-1/index.html': '<head></head>',
      'index.html.md': '<head></head>',
      'api/v1/index.json': '{}',
    })
    assert.equal(injectAnalytics(dir), 2)
    assert.ok(readFileSync(join(dir, 'sre-foundations/session-1/index.html'), 'utf8').includes(ANALYTICS_SRC))
    assert.equal(readFileSync(join(dir, 'index.html.md'), 'utf8'), '<head></head>')
    assert.equal(injectAnalytics(dir), 0)
  })

  it('runs as a command, and needs a folder', (t) => {
    const dir = writeFiles(scratch(t), { 'index.html': '<head></head>' })
    const ok = runScript('inject-vercel-analytics.mjs', [dir])
    assert.equal(ok.status, 0)
    assert.match(ok.stdout, /added to 1 page/)
    assert.equal(runScript('inject-vercel-analytics.mjs', []).status, 2)
  })
})
