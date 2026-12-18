// scripts/inject-vercel-analytics.mjs: Vercel's browser scripts, added to a copy of the built site.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { ANALYTICS_SRC, injectScripts, SPEED_INSIGHTS_SRC, withVercelScripts } from '../scripts/inject-vercel-analytics.mjs'
import { runScript, scratch, writeFiles } from './helpers.mjs'

const both = { webAnalytics: true, speedInsights: true }

describe('withVercelScripts', () => {
  it('adds Web Analytics before </head>', () => {
    const out = withVercelScripts('<html><head><title>x</title></head><body></body></html>', { webAnalytics: true })
    assert.equal(out, `<html><head><title>x</title><script defer src="${ANALYTICS_SRC}"></script></head><body></body></html>`)
  })

  it('adds only the scripts asked for', () => {
    const speed = withVercelScripts('<head></head>', { speedInsights: true })
    assert.ok(speed.includes(SPEED_INSIGHTS_SRC) && !speed.includes(ANALYTICS_SRC))
    assert.ok(speed.includes('window.si=window.si'))
    const both2 = withVercelScripts('<head></head>', both)
    assert.ok(both2.includes(ANALYTICS_SRC) && both2.includes(SPEED_INSIGHTS_SRC))
    assert.equal(withVercelScripts('<head></head>', {}), '<head></head>')
  })

  it('skips a tag the page has, so a later run can add the other', () => {
    const once = withVercelScripts('<head></head>', both)
    assert.equal(withVercelScripts(once, both), once)
    const analyticsOnly = withVercelScripts('<head></head>', { webAnalytics: true })
    const later = withVercelScripts(analyticsOnly, both)
    assert.equal(later.split(ANALYTICS_SRC).length, 2)
    assert.ok(later.includes(SPEED_INSIGHTS_SRC))
  })

  it('leaves a page with no head alone', () => {
    assert.equal(withVercelScripts('<p>fragment</p>', both), '<p>fragment</p>')
  })
})

describe('injectScripts', () => {
  it('changes .html pages at every depth and nothing else', (t) => {
    const dir = writeFiles(scratch(t), {
      'index.html': '<head></head>',
      'sre-foundations/session-1/index.html': '<head></head>',
      'index.html.md': '<head></head>',
      'api/v1/index.json': '{}',
    })
    assert.equal(injectScripts(dir, both), 2)
    assert.ok(readFileSync(join(dir, 'sre-foundations/session-1/index.html'), 'utf8').includes(SPEED_INSIGHTS_SRC))
    assert.equal(readFileSync(join(dir, 'index.html.md'), 'utf8'), '<head></head>')
    assert.equal(injectScripts(dir, both), 0)
  })

  it('runs as a command, and needs a folder and a flag', (t) => {
    const dir = writeFiles(scratch(t), { 'index.html': '<head></head>' })
    const ok = runScript('inject-vercel-analytics.mjs', [dir, '--web-analytics', '--speed-insights'])
    assert.equal(ok.status, 0)
    assert.match(ok.stdout, /added to 1 page/)
    assert.equal(runScript('inject-vercel-analytics.mjs', []).status, 2)
    assert.equal(runScript('inject-vercel-analytics.mjs', [dir]).status, 2)
    assert.equal(runScript('inject-vercel-analytics.mjs', [dir, '--nope']).status, 2)
  })
})
