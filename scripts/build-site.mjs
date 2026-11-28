// Assemble one static site from every module's site/ folder, with an index page that lists the
// curriculum by track. Each module builds its own site/ (npm run build:site in its folder) with
// relative paths, and describes itself in its package.json under "sreEducation":
//   { track, order, title, status, sessions, links: [{ label, path }] }
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The release version (yyyymmddnn), which CI sets on main. Local and pull-request builds have none.
const version = process.env.SRE_EDUCATION_VERSION?.trim() || ''
if (version && !/^\d{10}$/.test(version))
  throw new Error(`SRE_EDUCATION_VERSION should be yyyymmddnn, not "${version}"`)

const TRACKS = ['Foundations', 'Observe and respond', 'Build and run reliably', 'For specific roles']
const out = 'site'
rmSync(out, { recursive: true, force: true })
mkdirSync(out)

const escape = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const modules = []
for (const dir of readdirSync('modules').sort()) {
  const pkgPath = join('modules', dir, 'package.json')
  const built = join('modules', dir, 'site')
  if (!existsSync(pkgPath) || !existsSync(built))
    continue
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  const meta = pkg.sreEducation ?? {}
  cpSync(built, join(out, dir), { recursive: true })
  modules.push({ dir, pkg, meta })
  console.log(`site/${dir}/ <- ${built}/`)
}

// The PDF copies (npm run pdf), so the hosted site links to them too.
const hasPdfs = existsSync('pdf')
if (hasPdfs)
  cpSync('pdf', join(out, 'pdf'), { recursive: true })
const pdfFor = (dir, deck) => deck && existsSync(join('pdf', dir, deck.replace(/\.md$/, '.pdf')))
  ? `pdf/${dir}/${deck.replace(/\.md$/, '.pdf')}`
  : null

const tracks = [...TRACKS, ...new Set(modules.map(m => m.meta.track).filter(t => t && !TRACKS.includes(t)))]
const card = ({ dir, pkg, meta }) => {
  const links = (meta.links ?? [{ label: 'Open', path: '' }])
    .map((l) => {
      const pdf = pdfFor(dir, l.deck)
      const pdfLink = pdf ? ` <a class="pdf" href="${escape(pdf)}" title="PDF copy">PDF</a>` : ''
      return `<div class="link"><a href="${escape(`${dir}/${l.path}`)}">${escape(l.label)}</a>${pdfLink}</div>`
    }).join('')
  const status = meta.status ?? 'placeholder'
  const sessions = meta.sessions ? `${meta.sessions} × 45 minutes` : ''
  return `<article>
  <header><h3>${escape(meta.title ?? dir)}</h3><span class="status ${escape(status)}">${escape(status)}</span></header>
  <p>${escape(pkg.description ?? '')}</p>
  <p class="meta">${escape(sessions)}</p>
  <nav>${links}</nav>
</article>`
}
const sections = tracks.map((t) => {
  const mods = modules.filter(m => (m.meta.track ?? 'Other') === t).sort((a, b) => (a.meta.order ?? 99) - (b.meta.order ?? 99))
  return mods.length ? `<section><h2>${escape(t)}</h2>\n${mods.map(card).join('\n')}\n</section>` : ''
}).join('\n')

const logo = `<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><path d="M8.7 31.3 A16 16 0 1 1 31.3 31.3" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M27.3 33.9 A16 16 0 0 0 31.3 31.3" fill="none" stroke="#d9822b" stroke-width="4.5" stroke-linecap="round"/><line x1="20" y1="20" x2="29" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="currentColor"/></svg>`

writeFileSync(join(out, 'index.html'), `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SRE education</title>
<style>
  /* The same tokens and card style as the Slidev theme (packages/slidev-theme-sre-education).
     Keep the colours in step with its tokens.css: they meet WCAG AA contrast. */
  :root { --ink: #0f1b2d; --text: #243042; --muted: #5a6578; --paper: #fff; --surface: #f5f7fa; --line: #e2e6ec;
          --primary: #0d7776; --primary-strong: #0a5e5d; --primary-soft: #e5f2f1; --accent: #cd7925;
          --ok: #27784c; --ok-soft: #e6f4ec; --warn: #926019; --warn-soft: #fbf3e0;
          --radius: 10px; --shadow: 0 1px 2px rgb(15 27 45 / 6%), 0 4px 14px rgb(15 27 45 / 5%); }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.55 "Inter Variable", Inter, system-ui, sans-serif; color: var(--text); background: var(--surface); }
  .top { background-color: var(--ink); color: #fff; padding: 2.6rem 1.5rem 2.2rem;
         background-image: radial-gradient(circle at 88% 16%, rgb(14 124 123 / 45%) 0, transparent 36%),
                           radial-gradient(circle at 8% 120%, rgb(217 130 43 / 18%) 0, transparent 30%); }
  .top div { max-width: 62rem; margin: 0 auto; }
  .brand { display: flex; align-items: center; gap: .6rem; font-weight: 650; opacity: .85; }
  h1 { font-size: 2.6rem; line-height: 1.1; margin: 1.1rem 0 .5rem; letter-spacing: -.03em; color: #fff; }
  .top p { margin: 0; opacity: .78; max-width: 40rem; font-size: 1.1rem; }
  main { max-width: 62rem; margin: 0 auto; padding: 1.5rem; }
  section { display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); gap: 1rem; margin-bottom: 1rem; }
  h2 { grid-column: 1 / -1; font-size: .75rem; text-transform: uppercase; letter-spacing: .14em; color: var(--primary); margin: 1.6rem 0 .2rem; }
  h2::after { content: ''; display: block; width: 2rem; height: 3px; margin-top: .5rem; border-radius: 2px; background: var(--accent); }
  article { background: var(--paper); border: 1px solid var(--line); border-top: 3px solid var(--primary); border-radius: var(--radius); box-shadow: var(--shadow); padding: 1rem 1.1rem; display: flex; flex-direction: column; }
  article header { display: flex; justify-content: space-between; align-items: start; gap: .5rem; }
  h3 { font-size: 1.1rem; margin: 0; color: var(--ink); letter-spacing: -.01em; }
  p { margin: .4rem 0; }
  .meta { color: var(--muted); font-size: .85rem; }
  .status { font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; padding: .15rem .55rem; border-radius: 99px; white-space: nowrap; }
  .status.placeholder { background: var(--warn-soft); color: var(--warn); }
  .status.draft { background: var(--primary-soft); color: var(--primary-strong); }
  .status.ready { background: var(--ok-soft); color: var(--ok); }
  nav { display: flex; flex-direction: column; gap: .25rem; margin-top: auto; padding-top: .6rem; border-top: 1px solid var(--line); }
  a { color: var(--primary); text-decoration: none; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }
  a:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; border-radius: 2px; }
  footer a, p a { text-decoration: underline; text-underline-offset: 3px; }
  .link { display: flex; justify-content: space-between; gap: .5rem; align-items: baseline; }
  a.pdf { font-size: .7rem; font-weight: 700; letter-spacing: .06em; color: var(--muted); border: 1px solid var(--line); border-radius: 4px; padding: 0 .35rem; }
  a.pdf:hover { color: var(--primary); border-color: var(--primary); text-decoration: none; }
  footer { max-width: 62rem; margin: 0 auto; padding: 0 1.5rem 2.5rem; color: var(--muted); font-size: .85rem; }
</style>
</head>
<body>
<div class="top"><div>
  <span class="brand">${logo} SRE education</span>
  <h1>Reliability, one session at a time</h1>
  <p>Talks for engineers and engineering managers, following Google's SRE methodology. Every session is 45 minutes.</p>
</div></div>
<main>
${sections}
</main>
<footer>${version ? `Version ${escape(version)} · ` : ''}${hasPdfs ? '<a href="pdf/README.md">All PDF copies</a> · ' : ''}Reference: Google's <a href="https://sre.google/sre-book/table-of-contents/">SRE book</a> and <a href="https://sre.google/workbook/table-of-contents/">SRE workbook</a>.</footer>
</body>
</html>
`)
if (version)
  writeFileSync(join(out, 'version.txt'), `${version}\n`)
console.log(`site/index.html lists ${modules.length} module(s)${version ? `, version ${version}` : ''}`)
