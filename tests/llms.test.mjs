// scripts/deck-markdown.mjs and scripts/llms.mjs: the Markdown copies for language models.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { deckMarkdown, slideMarkdown } from '../scripts/deck-markdown.mjs'
import { componentText, ROOT } from '../scripts/lib.mjs'
import { publishForLanguageModels, rewriteLinks } from '../scripts/llms.mjs'
import { assignments, scratch, writeFiles } from './helpers.mjs'

describe('slideMarkdown', () => {
  it('moves headings down a level, so the slide title is ##', () => {
    assert.equal(slideMarkdown('# Title\n\n## Part'), '## Title\n\n### Part')
  })

  it('turns inline HTML into Markdown', () => {
    assert.equal(
      slideMarkdown('<b>bold</b> <em>it</em> <code>x</code> <a href="https://example.test">link</a>'),
      '**bold** *it* `x` [link](https://example.test)',
    )
    assert.equal(slideMarkdown('<ul><li>one</li><li>two</li></ul>'), '- one\n- two')
  })

  it('writes the theme\'s components out as text', () => {
    assert.equal(slideMarkdown('<Callout kind="tip">Do <b>this</b></Callout>'), '> **Tip:** Do **this**')
    assert.equal(slideMarkdown('<Callout title="Own title">x</Callout>'), '> **Own title:** x')
    assert.equal(slideMarkdown('<Card title="T">Body\ntext</Card>'), '- **T**: Body text')
    assert.equal(slideMarkdown('<Card>Only body</Card>'), '- Only body')
    assert.equal(slideMarkdown('<Placeholder label="Your data">fill in</Placeholder>'), '> **Your data** fill in')
    assert.equal(slideMarkdown('<Placeholder />'), '> **To add**')
    assert.equal(slideMarkdown('<NameWheel />'), '*(A name wheel, to choose among volunteers.)*')
    assert.equal(
      slideMarkdown('<SreRef book="workbook" ch="2" title="SLOs" slug="implementing-slos" />'),
      '[SRE workbook, chapter 2: SLOs](https://sre.google/workbook/implementing-slos/)',
    )
    assert.equal(slideMarkdown('<SreRef ch="4" title="SLOs" book="sre-book" slug="service-level-objectives" />').split(',')[0], '[SRE book')
    assert.equal(
      slideMarkdown('<SreRef book="bsrs" ch="8" title="Design for Resilience" />'),
      '[Building Secure and Reliable Systems, chapter 8: Design for Resilience](https://google.github.io/building-secure-and-reliable-systems/raw/ch08.html)',
    )
    assert.equal(
      slideMarkdown('<SreRef book="swe-book" ch="24" title="Continuous Delivery" />'),
      '[Software Engineering at Google, chapter 24: Continuous Delivery](https://abseil.io/resources/swe-book/html/ch24.html)',
    )
    assert.equal(slideMarkdown('<SreRef book="unknown" ch="1" title="Only the title" />'), 'Only the title')
  })

  it('uses the components\' own words for commitments and the NotGoogle line', () => {
    const words = componentText()
    assert.ok(slideMarkdown('<OurCommitments />').includes(words.commitments[0]))
    assert.equal(slideMarkdown('<NotGoogle compact />'), `*${words.notGoogle.compact}*`)
    assert.equal(slideMarkdown('<NotGoogle />'), `*${words.notGoogle.full}*`)
  })

  it('nests components, innermost first', () => {
    const md = slideMarkdown('<Card title="Outer"><Callout kind="key">inner</Callout></Card>')
    assert.ok(md.startsWith('- **Outer**: '), md)
    assert.ok(md.includes('**Key point:** inner'), md)
    assert.doesNotMatch(md, /<\/?(?:Card|Callout)/)
  })

  it('drops Slidev layout markup and code-block options, keeping the code', () => {
    const md = slideMarkdown('<div v-click>\n\nShown\n\n</div>\n\n::right::\n\n```ts {2|3}\nconst a = 1\n```')
    assert.equal(md, 'Shown\n\n```ts\nconst a = 1\n```')
  })
})

describe('deckMarkdown', () => {
  it('writes a session as numbered slides with speaker notes and absolute links', (t) => {
    const dir = writeFiles(scratch(t), {
      'session-1.md': [
        '---',
        'title: Error budgets',
        'session: Session 1',
        'duration: 45min',
        '---',
        '# What a budget is',
        'See [the worksheet](worksheet.md) and [elsewhere](https://example.test).',
        '<!--',
        '[click] Say this first.',
        '',
        '',
        '',
        'Then this.',
        '-->',
        '---',
        'No title here',
        '',
      ].join('\n'),
    })
    const md = deckMarkdown(join(dir, 'session-1.md'), {
      module: 'SLIs and SLOs',
      session: 'Fallback label',
      roles: ['Engineers', 'Managers'],
      deckUrl: 'https://site.example.test/sli-slo/session-1/',
    })
    assert.match(md, /^# Error budgets\n\n\*\*SLIs and SLOs\*\* · Session 1 · 45 minutes · For: Engineers, Managers\n/)
    assert.match(md, /the session's 2 slides/)
    assert.match(md, /## 1\. What a budget is/)
    assert.match(md, /\[the worksheet\]\(https:\/\/site\.example\.test\/sli-slo\/session-1\/worksheet\.md\)/)
    assert.match(md, /\[elsewhere\]\(https:\/\/example\.test\)/)
    assert.match(md, /\*\*Speaker notes\*\*\n\n> Say this first\.\n>\n> Then this\./)
    assert.match(md, /---\n\n## 2\.\n\nNo title here/)
  })

  it('falls back to the session label and keeps relative links without a deck address', (t) => {
    const dir = writeFiles(scratch(t), { 'deck.md': '# Only\n[x](y.md)\n<!-- n -->\n' })
    const md = deckMarkdown(join(dir, 'deck.md'), { module: 'M', session: 'Session 9', deckUrl: 'm/session-9/' })
    assert.match(md, /^# Session 9\n\n\*\*M\*\* · Session 9\n/)
    assert.match(md, /\[x\]\(y\.md\)/)
  })
})

describe('rewriteLinks', () => {
  it('points published files at their site copies and the rest at the repository', (t) => {
    const out = writeFiles(scratch(t), {
      'on-call/session-1/index.html.md': '',
      'on-call/presenter-guide.md': '',
    })
    const text = rewriteLinks([
      '[deck](session-1.md)',
      '[other](../incident-response/README.md#top)',
      '[same folder](presenter-guide.md)',
      '[abs](/root.md) [ext](https://example.test/a.md)',
      '~~~',
      '[in code](session-1.md)',
      '~~~',
    ].join('\n'), {
      repoFile: 'modules/on-call/README.md',
      sitePath: 'on-call/index.html.md',
      out,
      repository: 'https://github.com/example/repo',
    })
    assert.equal(text, [
      '[deck](session-1/index.html.md)',
      '[other](https://github.com/example/repo/blob/main/modules/incident-response/README.md#top)',
      '[same folder](presenter-guide.md)',
      '[abs](/root.md) [ext](https://example.test/a.md)',
      '~~~',
      '[in code](session-1.md)',
      '~~~',
    ].join('\n'))
  })

  it('leaves unpublished links alone when there is no repository', (t) => {
    const out = scratch(t)
    assert.equal(rewriteLinks('[x](../x.md)', { repoFile: 'skills/a/README.md', sitePath: 'skills/a/README.md', out }), '[x](../x.md)')
  })
})

describe('publishForLanguageModels', () => {
  it('writes llms.txt, llms-full.txt and a Markdown copy of every page', (t) => {
    const out = scratch(t)
    const moduleDir = writeFiles(scratch(t), {
      'session-1.md': '# Why on-call\nText of the slide.\n<!-- The notes. -->\n',
      'PRESENTER-GUIDE.md': '# Guide\n[Session](session-1.md) and [missing](nowhere.md)\n',
    })
    const modules = [
      {
        dir: 'demo-module',
        path: moduleDir,
        pkg: { description: 'A module for the tests.' },
        meta: {
          title: 'Demo module',
          track: 'Fundamentals',
          status: 'ready',
          links: [
            { path: 'session-1/', label: 'Session 1: Why' },
            { path: 'session-2/', label: 'Session 2: Not written yet' },
            { path: 'worksheet.md', label: 'Worksheet' },
          ],
        },
      },
    ]
    const audiences = {
      roles: [
        { id: 'eng', label: 'Engineers' },
      ],
      rolesOf: (kind, key) => kind === 'sessions' && key === 'demo-module/session-1'
        ? ['eng']
        : [],
    }
    const { llms, fullText } = publishForLanguageModels({
      out,
      modules,
      skills: [],
      audiences,
      assignments: assignments(t),
      apiMarkdown: '# API\n[org](org/teams.json) [up](../../llms.txt) [web](https://example.test)\n',
      siteUrl: 'https://site.example.test/',
      repository: 'https://github.com/example/repo',
      tagline: 'A test course',
    })

    const read = path => readFileSync(join(out, path), 'utf8')
    assert.equal(read('llms.txt'), llms)
    assert.equal(read('llms-full.txt'), fullText)
    assert.match(llms, /## Curriculum: Fundamentals \(start here\)\n\nThe basics[^\n]+\n\n- \[Demo module\]\(https:\/\/site\.example\.test\/demo-module\/index\.html\.md\): A module for the tests\. 2 × 45 minutes, ready\./)
    assert.match(llms, /\[Demo module, session 1: Why\]\(https:\/\/site\.example\.test\/demo-module\/session-1\/index\.html\.md\): for Engineers/)
    assert.doesNotMatch(llms, /session 2/, 'a session without a deck has no copy to link')
    assert.match(llms, /Illustrative data: Example Co is fictional/)
    assert.match(llms, /\[Demo module: presenter guide\]/)
    assert.match(fullText, /## 1\. Why on-call[\s\S]*> The notes\./)

    const overview = read('demo-module/index.html.md')
    assert.match(overview, /- \*\*Session 1: Why\*\*: \[slides\]\(session-1\/\) · \[text and speaker notes\]\(session-1\/index\.html\.md\)\. For: Engineers/)
    assert.match(overview, /## Also\n\n- \[Worksheet\]\(worksheet\.md\)/)
    assert.match(overview, /\[Presenter guide\]\(presenter-guide\.md\)/)
    assert.match(read('demo-module/index.html'), /<h1>Demo module<\/h1>/)

    assert.equal(read('demo-module/presenter-guide.md'), '# Guide\n[Session](session-1/index.html.md) and [missing](https://github.com/example/repo/blob/main/modules/demo-module/nowhere.md)\n')
    assert.match(read('org/index.html.md'), /^# Who's who\n/)
    assert.match(read('org/index.html.md'), /### Platform/)
    assert.equal(read('api/index.html.md'), '# API\n[org](v1/org/teams.json) [up](../llms.txt) [web](https://example.test)\n')
    assert.ok(existsSync(join(out, 'skills/README.md')) && existsSync(join(out, 'skills/index.html.md')), 'the skills index is copied')
    assert.ok(!existsSync(join(out, 'skills/_shared')), 'the shared blocks\' sources aren\'t published')
    assert.equal(process.cwd(), ROOT)
  })
})
