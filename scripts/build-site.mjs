// Assemble one static site from every module's site/ folder, with an index page that links them.
// Each module builds its own site/ (npm run build:site in its folder) with relative paths, and
// describes itself in its package.json under "sreEducation": { title, links: [{ label, path }] }.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const out = 'site'
rmSync(out, { recursive: true, force: true })
mkdirSync(out)

const escape = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const items = []
for (const dir of readdirSync('modules').sort()) {
  const pkgPath = join('modules', dir, 'package.json')
  const built = join('modules', dir, 'site')
  if (!existsSync(pkgPath) || !existsSync(built))
    continue
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  const meta = pkg.sreEducation ?? { title: dir, links: [{ label: 'Open', path: '' }] }
  cpSync(built, join(out, dir), { recursive: true })
  const links = meta.links
    .map(l => `<a href="${escape(`${dir}/${l.path}`)}">${escape(l.label)}</a>`)
    .join(' · ')
  items.push(`<li><h2>${escape(meta.title)}</h2><p>${escape(pkg.description ?? '')}</p><p>${links}</p></li>`)
  console.log(`site/${dir}/ <- ${built}/`)
}

writeFileSync(join(out, 'index.html'), `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SRE education</title>
<style>
  body { font: 16px/1.5 system-ui, sans-serif; max-width: 44rem; margin: 3rem auto; padding: 0 1rem; color: #1f2328; }
  ul { list-style: none; padding: 0; }
  li { border-top: 1px solid #d0d7de; padding: 1rem 0; }
  h2 { font-size: 1.2rem; margin: 0; }
  p { margin: .3rem 0; }
  a { color: #0969da; }
</style>
</head>
<body>
<h1>SRE education</h1>
<p>Talks, presenter guides and worksheets. Each module is self-contained.</p>
<ul>
${items.join('\n')}
</ul>
</body>
</html>
`)
console.log(`site/index.html lists ${items.length} module(s)`)
