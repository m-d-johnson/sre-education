// scripts/site-html.mjs and scripts/site-links.mjs: the site's own pages and the link check.
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { COURSE } from '../scripts/lib.mjs'
import { escape, page, renderedPath, renderMarkdown } from '../scripts/site-html.mjs'
import { checkSiteLinks } from '../scripts/site-links.mjs'
import { scratch, writeFiles } from './helpers.mjs'

describe('escape', () => {
  it('escapes the characters that matter in HTML text and attributes', () => {
    assert.equal(escape('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;')
    assert.equal(escape(42), '42')
  })
})

describe('renderedPath', () => {
  it('turns README.md into index.html and other .md into .html', () => {
    assert.equal(renderedPath('README.md'), 'index.html')
    assert.equal(renderedPath('skills/x/README.md'), 'skills/x/index.html')
    assert.equal(renderedPath('skills/x/CHANGELOG.md'), 'skills/x/CHANGELOG.html')
    assert.equal(renderedPath('NOTREADME.md'), 'NOTREADME.html')
  })
})

describe('renderMarkdown', () => {
  it('gives headings ids for anchor links', () => {
    assert.match(renderMarkdown('## Install it, now!', () => null), /<h2 id="install-it-now">/)
  })

  it('rewrites relative links through link(), keeping anchors', () => {
    const seen = []
    const html = renderMarkdown('[a](docs/a.md#part) [b](b.md)', (path) => {
      seen.push(path)
      return `/x/${path}`
    })
    assert.deepEqual(seen, ['docs/a.md', 'b.md'])
    assert.match(html, /<a href="\/x\/docs\/a.md#part">a<\/a>/)
    assert.match(html, /<a href="\/x\/b.md">b<\/a>/)
  })

  it('drops links link() refuses but keeps their text', () => {
    const html = renderMarkdown('See [the guide](guide.md) here.', () => null)
    assert.match(html, /See the guide here\./)
    assert.doesNotMatch(html, /<a /)
  })

  it('leaves external links and anchors alone', () => {
    const html = renderMarkdown('[e](https://example.test/x) [m](mailto:a@example.test) [h](#top)', () => {
      throw new Error('link() must not be called for these')
    })
    assert.match(html, /href="https:\/\/example.test\/x"/)
    assert.match(html, /href="mailto:a@example.test"/)
    assert.match(html, /href="#top"/)
  })

  it('shows raw HTML as text and turns mermaid blocks into diagrams', () => {
    const html = renderMarkdown('<script>x()</script>\n\n<SCRIPT>y()</SCRIPT>\n\n```mermaid\nA --> B\n```\n\n```js\nlet a = 1\n```', () => null)
    // Every "<" outside the tags the renderer writes itself is escaped, whatever the case.
    assert.match(html, /<p>&lt;script&gt;x\(\)&lt;\/script&gt;<\/p>/)
    assert.match(html, /<p>&lt;SCRIPT&gt;y\(\)&lt;\/SCRIPT&gt;<\/p>/)
    assert.doesNotMatch(html, /<script/i)
    assert.match(html, /<pre class="mermaid">A --&gt; B\n<\/pre>/)
    assert.match(html, /<code class="language-js">/)
  })
})

describe('page', () => {
  it('wraps a body in the site\'s shell, escaping the title and heading', () => {
    const html = page({
      title: 'A <b>title</b>',
      heading: 'Q & A',
      body: '<p>Body</p>',
      root: '../..',
    })
    assert.match(html, /^<!doctype html>/)
    assert.match(html, /<title>A &lt;b&gt;title&lt;\/b&gt;<\/title>/)
    assert.match(html, /<h1>Q &amp; A<\/h1>/)
    assert.match(html, new RegExp(`<a class="brand" href="\\.\\./\\.\\./">[\\s\\S]*${COURSE}</a>`))
    assert.match(html, /--sre-primary: #[0-9a-f]{6};/i, 'the theme\'s colours are inlined')
    assert.doesNotMatch(html, /mermaid/, 'no Mermaid script without a diagram')
    assert.doesNotMatch(html, /<p>undefined<\/p>|<header[^>]*>[\s\S]*<p><\/p>/)
  })

  it('links home with ./ at the root, shows an intro, and loads Mermaid only when needed', () => {
    const html = page({
      title: 't',
      heading: 'h',
      intro: 'Intro <em>text</em>',
      body: '<pre class="mermaid">A</pre>',
    })
    assert.match(html, /href="\.\/"/)
    assert.match(html, /<p>Intro <em>text<\/em><\/p>/)
    assert.match(html, /mermaid\.esm\.min\.mjs/)
  })
})

describe('checkSiteLinks', () => {
  it('finds links that lead nowhere, and accepts ones that resolve', (t) => {
    const out = writeFiles(scratch(t), {
      'index.html': [
        '<a href="skills/">skills</a>',
        '<a href="skills/a/index.html#x">a</a>',
        '<a href="missing.html">missing</a>',
        '<img src="logo.svg">',
        '<a href="https://example.test/elsewhere">external</a>',
        '<a href="//cdn.example.test/x.js">protocol-relative</a>',
        '<a href="#top">anchor</a>',
        '<a href="api/?q=1&amp;r=2">query</a>',
        '<a href="https://site.example.test/skills/a/">own site</a>',
        '<a href="https://site.example.test/gone/">own site, missing</a>',
        '<a href="with%20space.md">encoded</a>',
      ].join('\n'),
      'logo.svg': '<svg/>',
      'skills/index.html': '',
      'skills/a/index.html': '<a href="../../index.html">home</a> <a href="/nope.txt">nope</a>',
      'api/index.json': '{}',
      'with space.md': '[up](index.html) `[code](not-checked.md)`\n```\n[block](nor-this.md)\n```\n[bad](no-such.md)',
      'llms.txt': '[ok](skills/a/index.html) [bad](missing.md)',
      'pdf/README.md': '[ignored](nothing.pdf)',
      'on-call/session-1/index.html': '<a href="assets/x.js">deck output is Slidev\'s own</a>',
      'on-call/session-1/index.html.md': '[deck copy](../../missing-too.md)',
    })
    const broken = checkSiteLinks(out, 'https://site.example.test/')
    assert.deepEqual(broken, [
      { file: 'index.html', link: 'missing.html' },
      { file: 'index.html', link: 'https://site.example.test/gone/' },
      { file: 'llms.txt', link: 'missing.md' },
      { file: 'on-call/session-1/index.html.md', link: '../../missing-too.md' },
      { file: 'skills/a/index.html', link: '/nope.txt' },
      { file: 'with space.md', link: 'no-such.md' },
    ])
  })

  it('treats the site\'s own address as external when no siteUrl is given', (t) => {
    const out = writeFiles(scratch(t), { 'index.html': '<a href="https://site.example.test/gone/">x</a>' })
    assert.deepEqual(checkSiteLinks(out), [])
  })
})
