// HTML for the site's own pages (the index and the skill pages; the decks are built by Slidev):
// a page shell styled with the theme's tokens, the logo, and Markdown rendering.
import MarkdownIt from 'markdown-it'
import { COURSE, readTokens } from './lib.mjs'

export function escape(text) {
  return String(text).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  })[c])
}

// The same mark as the theme's SreLogo component. Decorative, so hidden from screen readers.
export const LOGO = `<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
<path d="M8.7 31.3 A16 16 0 1 1 31.3 31.3" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
<path d="M27.3 33.9 A16 16 0 0 0 31.3 31.3" fill="none" stroke="var(--sre-accent)" stroke-width="4.5" stroke-linecap="round"/>
<line x1="20" y1="20" x2="29" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
<circle cx="20" cy="20" r="3" fill="currentColor"/></svg>`

// The theme's light-mode colours, as CSS custom properties, so the site can't drift from it.
const TOKENS = Object.entries(readTokens().light).map(([name, value]) => `--sre-${name}: ${value};`).join(' ')

const CSS = `
  :root { ${TOKENS} --radius: 10px; --sre-shadow: 0 1px 2px rgb(15 27 45 / 8%), 0 4px 14px rgb(15 27 45 / 8%); --shadow: 0 1px 2px rgb(15 27 45 / 6%), 0 4px 14px rgb(15 27 45 / 5%); }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.55 "Inter Variable", Inter, system-ui, sans-serif; color: var(--sre-text); background: var(--sre-surface); }
  .top { background-color: var(--sre-cover); color: var(--sre-on-cover); padding: 2.6rem 1.5rem 2.2rem;
         background-image: radial-gradient(circle at 88% 16%, color-mix(in srgb, var(--sre-primary) 45%, transparent) 0, transparent 36%),
                           radial-gradient(circle at 8% 120%, color-mix(in srgb, var(--sre-accent) 18%, transparent) 0, transparent 30%); }
  .top > div, main, footer { max-width: 62rem; margin: 0 auto; }
  .top a { color: var(--sre-on-cover); }
  .brand { display: flex; align-items: center; gap: .6rem; font-weight: 650; }
  .top h1 { font-size: 2.6rem; line-height: 1.1; margin: 1.1rem 0 .5rem; letter-spacing: -.03em; }
  .top p { margin: 0; color: var(--sre-on-cover-muted); max-width: 40rem; font-size: 1.1rem; }
  main { padding: 1.5rem; }
  .group { margin-top: 2.4rem; }
  .group > h2 { font-size: 1.5rem; color: var(--sre-ink); margin: 0 0 .2rem; letter-spacing: -.02em; }
  .group > p { color: var(--sre-muted); margin: 0 0 .4rem; max-width: 44rem; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); gap: 1rem; margin-bottom: 1rem; }
  .cards > h3 { grid-column: 1 / -1; font-size: .75rem; text-transform: uppercase; letter-spacing: .14em; color: var(--sre-primary); margin: 1.4rem 0 .2rem; }
  .cards > h3::after { content: ''; display: block; width: 2rem; height: 3px; margin-top: .5rem; border-radius: 2px; background: var(--sre-accent); }
  article { background: var(--sre-paper); border: 1px solid var(--sre-line); border-top: 3px solid var(--sre-primary); border-radius: var(--radius); box-shadow: var(--shadow); padding: 1rem 1.1rem; display: flex; flex-direction: column; }
  article header { display: flex; justify-content: space-between; align-items: start; gap: .5rem; }
  article h4 { font-size: 1.1rem; margin: 0; color: var(--sre-ink); letter-spacing: -.01em; }
  article h4 a { color: inherit; text-decoration: none; }
  article h4 a:hover { text-decoration: underline; }
  p { margin: .4rem 0; }
  .meta { color: var(--sre-muted); font-size: .85rem; }
  .tag { font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; padding: .15rem .55rem; border-radius: 99px; white-space: nowrap; background: var(--sre-primary-soft); color: var(--sre-primary-strong); }
  .tag.placeholder { background: var(--sre-warn-soft); color: var(--sre-warn); }
  .tag.ready { background: var(--sre-ok-soft); color: var(--sre-ok); }
  .tag.start-here { background: var(--sre-accent-soft); color: var(--sre-accent-ink); }
  .tags { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .3rem; }
  .track-about { grid-column: 1 / -1; margin: 0 0 .2rem; color: var(--sre-muted); max-width: 48rem; }
  nav { display: flex; flex-direction: column; gap: .25rem; margin-top: auto; padding-top: .6rem; border-top: 1px solid var(--sre-line); }
  a { color: var(--sre-primary); text-underline-offset: 3px; }
  nav a, .brand { text-decoration: none; }
  nav a:hover, .brand:hover { text-decoration: underline; }
  a:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; border-radius: 2px; }
  .link { display: flex; justify-content: space-between; gap: .5rem; align-items: baseline; }
  a.pdf { font-size: .7rem; font-weight: 700; letter-spacing: .06em; color: var(--sre-muted); border: 1px solid var(--sre-line); border-radius: 4px; padding: 0 .35rem; text-decoration: none; }
  .prose { background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: var(--radius); padding: 1.5rem 2rem; max-width: 52rem; }
  .prose h1 { color: var(--sre-ink); letter-spacing: -.02em; margin-top: 0; }
  .prose h2 { color: var(--sre-ink); margin-top: 1.8rem; }
  .prose table { border-collapse: collapse; width: 100%; font-size: .92rem; margin: 1rem 0; }
  .prose th, .prose td { border-bottom: 1px solid var(--sre-line); padding: .45rem .6rem; text-align: left; vertical-align: top; }
  .prose th { color: var(--sre-muted); font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; }
  .prose code { background: var(--sre-surface); padding: .1rem .3rem; border-radius: 4px; font-size: .9em; }
  .prose pre { background: var(--sre-surface); padding: .8rem 1rem; border-radius: 8px; overflow-x: auto; }
  .prose pre code { padding: 0; }
  .prose blockquote { margin: 1rem 0; padding: .2rem 1rem; border-left: 4px solid var(--sre-primary); background: var(--sre-primary-soft); }
  .audience { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem 1rem; margin-top: .5rem; padding: .9rem 1.1rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: var(--radius); }
  .audience label { font-weight: 650; color: var(--sre-ink); }
  .audience select { font: inherit; padding: .35rem .6rem; border: 1px solid var(--sre-muted); border-radius: 6px; background: var(--sre-paper); color: var(--sre-text); min-height: 2.5rem; }
  .audience select:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; }
  .audience .meta { margin: 0; flex-basis: 100%; }
  .finder { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1rem; margin-top: .6rem; padding: .9rem 1.1rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: var(--radius); max-width: 52rem; }
  .finder label { font-weight: 650; color: var(--sre-ink); }
  .finder input, .finder button { font: inherit; min-height: 2.5rem; border-radius: 6px; padding: .35rem .7rem; }
  .finder input { flex: 1 1 14rem; border: 1px solid var(--sre-muted); background: var(--sre-paper); color: var(--sre-text); }
  .finder button { border: 0; background: var(--sre-primary); color: var(--sre-on-cover); font-weight: 650; cursor: pointer; }
  .finder input:focus-visible, .finder button:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; }
  .finder .result { flex-basis: 100%; }
  .finder .result:empty { display: none; }
  .finder .result p, .finder .result ul { margin: .3rem 0; }
  .finder code { background: var(--sre-surface); padding: .1rem .3rem; border-radius: 4px; }
  .finder .pick { font: inherit; padding: 0; border: 0; background: none; color: var(--sre-primary); text-decoration: underline; cursor: pointer; }
  .finder .pick:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; }
  .note { margin: 1rem 0 0; padding: .7rem 1rem; border-left: 4px solid var(--sre-primary); background: var(--sre-primary-soft); border-radius: 0 var(--radius) var(--radius) 0; max-width: 52rem; }
  [hidden] { display: none !important; }
  footer { padding: 0 1.5rem 2.5rem; color: var(--sre-muted); font-size: .85rem; }
`

/**
 * A complete page. `root` is the relative path back to the site's root ('' or '../..'), for the
 * header's links.
 */
// Mermaid diagrams in Markdown are drawn in the browser. Without the script (offline), the
// diagram's source shows instead, which still reads as a list of steps.
const MERMAID = `<script type="module">
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs'
mermaid.initialize({ startOnLoad: true, theme: 'neutral' })
</script>`

export function page({ title, heading, intro = '', body, footer = '', root = '' }) {
  const home = root
    ? `${root}/`
    : './'
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>${CSS}</style>
</head>
<body>
<header class="top"><div>
  <a class="brand" href="${home}">${LOGO} ${escape(COURSE)}</a>
  <h1>${escape(heading)}</h1>
  ${intro
    ? `<p>${intro}</p>`
    : ''}
</div></header>
<main>
${body}
</main>
<footer>${footer}</footer>
${body.includes('<pre class="mermaid">')
  ? MERMAID
  : ''}
</body>
</html>
`
}

const slug = text => text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')

/** A Markdown path as the path of its rendered page: README.md is a folder's index.html. */
export const renderedPath = path => path.replace(/(^|\/)README\.md$/, '$1index.html').replace(/\.md$/, '.html')

/**
 * Render Markdown for the site. `link(path)` decides where each relative link goes: it gets the
 * link's path (without any #anchor) and returns the new href, or null to drop the link and keep
 * its text. Headings get ids, so "#install" links work.
 */
export function renderMarkdown(text, link) {
  const md = new MarkdownIt({ html: false, linkify: true })
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, i, ...rest) => tokens[i].info.trim() === 'mermaid'
    ? `<pre class="mermaid">${escape(tokens[i].content)}</pre>\n`
    : fence(tokens, i, ...rest)
  md.core.ruler.push('heading_ids', (state) => {
    state.tokens.forEach((token, i) => {
      if (token.type === 'heading_open')
        token.attrSet('id', slug(state.tokens[i + 1].content))
    })
  })
  md.core.ruler.push('site_links', (state) => {
    for (const inline of state.tokens.filter(token => token.children)) {
      inline.children.forEach((token, i) => {
        const href = token.type === 'link_open' && token.attrGet('href')
        if (!href || /^(?:[a-z]+:|#)/i.test(href))
          return
        const [path, anchor] = href.split('#')
        const target = link(path)
        if (target) {
          token.attrSet('href', anchor
            ? `${target}#${anchor}`
            : target)
          return
        }
        // Drop the link but keep its text: turn the opening and closing tags into empty text.
        const close = inline.children.findIndex((t, j) => j > i && t.type === 'link_close')
        for (const tag of [token, inline.children[close]])
          Object.assign(tag, { type: 'text', tag: '', content: '' })
      })
    }
  })
  return md.render(text)
}
