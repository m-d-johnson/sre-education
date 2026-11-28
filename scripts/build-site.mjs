// Assemble one static site from every module's site/ folder, with an index page that lists the
// curriculum by track. Each module builds its own site/ (npm run build:site in its folder) with
// relative paths, and describes itself in its package.json under "sreEducation":
//   { track, order, title, status, sessions, links: [{ label, path }] }
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const TRACKS = ['Foundations', 'Observe and respond', 'Build and run reliably']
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

const tracks = [...TRACKS, ...new Set(modules.map(m => m.meta.track).filter(t => t && !TRACKS.includes(t)))]
const card = ({ dir, pkg, meta }) => {
  const links = (meta.links ?? [{ label: 'Open', path: '' }])
    .map(l => `<a href="${escape(`${dir}/${l.path}`)}">${escape(l.label)}</a>`).join('')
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

const logo = `<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><path d="M8.7 31.3 A16 16 0 1 1 31.3 31.3" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M27.3 33.9 A16 16 0 0 0 31.3 31.3" fill="none" stroke="#e8890c" stroke-width="4.5" stroke-linecap="round"/><line x1="20" y1="20" x2="29" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="currentColor"/></svg>`

writeFileSync(join(out, 'index.html'), `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SRE education</title>
<style>
  /* The same tokens as the Slidev theme (packages/slidev-theme-sre-education/styles/tokens.css). */
  :root { --ink: #13203a; --muted: #5b6577; --paper: #fff; --surface: #f3f5f9; --line: #d9dee7;
          --primary: #0b6e6e; --primary-soft: #e2f1f0; --accent: #e8890c; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 "Inter Variable", Inter, system-ui, sans-serif; color: var(--ink); background: var(--surface); }
  .top { background: var(--ink); color: #fff; padding: 2.5rem 1.5rem 2rem;
         background-image: radial-gradient(circle at 90% 20%, rgba(11,110,110,.55) 0, transparent 40%); }
  .top div { max-width: 60rem; margin: 0 auto; }
  .brand { display: flex; align-items: center; gap: .6rem; font-weight: 650; }
  h1 { font-size: 2.4rem; margin: 1rem 0 .3rem; letter-spacing: -.02em; }
  .top p { margin: 0; opacity: .8; max-width: 40rem; }
  main { max-width: 60rem; margin: 0 auto; padding: 1.5rem; }
  h2 { font-size: .8rem; text-transform: uppercase; letter-spacing: .12em; color: var(--primary); margin: 1.8rem 0 .6rem; }
  section { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 1rem; }
  section h2 { grid-column: 1 / -1; }
  article { background: var(--paper); border: 1px solid var(--line); border-top: 4px solid var(--primary); border-radius: 8px; padding: 1rem 1.1rem; }
  article header { display: flex; justify-content: space-between; align-items: start; gap: .5rem; }
  h3 { font-size: 1.1rem; margin: 0; }
  p { margin: .4rem 0; }
  .meta { color: var(--muted); font-size: .85rem; }
  .status { font-size: .7rem; text-transform: uppercase; letter-spacing: .08em; padding: .1rem .5rem; border-radius: 99px; white-space: nowrap; }
  .status.placeholder { background: #fdf0dc; color: #8a5200; }
  .status.draft { background: var(--primary-soft); color: var(--primary); }
  .status.ready { background: #dff3e7; color: #1d6b40; }
  nav { display: flex; flex-direction: column; gap: .2rem; margin-top: .5rem; }
  a { color: var(--primary); text-decoration: none; }
  a:hover { text-decoration: underline; }
  footer { max-width: 60rem; margin: 0 auto; padding: 0 1.5rem 2rem; color: var(--muted); font-size: .85rem; }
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
<footer>Reference: Google's <a href="https://sre.google/sre-book/table-of-contents/">SRE book</a> and <a href="https://sre.google/workbook/table-of-contents/">SRE workbook</a>.</footer>
</body>
</html>
`)
console.log(`site/index.html lists ${modules.length} module(s)`)
