// Export every deck to PDF, into pdf/<module>/<deck>.pdf, for reading and reference alongside
// the hosted site. Only modules whose inputs changed are re-exported, so unchanged PDFs never
// churn in git.
//
//   node scripts/export-pdfs.mjs            export modules whose inputs changed
//   node scripts/export-pdfs.mjs --all      export everything
//   node scripts/export-pdfs.mjs sli-slo    export one module (or several), changed or not
//
// A module's inputs are its own files, the shared theme, the Slidev version and the export options.
// pdf/manifest.json records the hash of those inputs for each module, and pdf/README.md lists
// every PDF. Needs Chromium for Playwright: npx playwright install chromium
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const OUT = join(ROOT, 'pdf')
const MANIFEST = join(OUT, 'manifest.json')
const SKIP = new Set(['node_modules', 'dist', 'site', '.DS_Store', '.slidev'])
// Changing these re-exports every PDF.
const EXPORT_ARGS = ['--with-toc', '--timeout', '120000']
const TRACKS = ['Foundations', 'Observe and respond', 'Build and run reliably', 'For specific roles']

const args = process.argv.slice(2)
const all = args.includes('--all')
const only = args.filter(a => !a.startsWith('--'))

function files(dir) {
  const out = []
  for (const name of readdirSync(dir).sort()) {
    if (SKIP.has(name) || name.startsWith('dist-'))
      continue
    const p = join(dir, name)
    if (statSync(p).isDirectory())
      out.push(...files(p))
    else
      out.push(p)
  }
  return out
}

function hashOf(paths, extra) {
  const h = createHash('sha256')
  for (const p of paths) {
    h.update(relative(ROOT, p))
    h.update(readFileSync(p))
  }
  h.update(extra)
  return h.digest('hex').slice(0, 16)
}

// A deck is a top-level Markdown file in a module whose headmatter sets a theme.
function decksOf(dir) {
  return readdirSync(dir).filter(f => f.endsWith('.md')).sort().filter((f) => {
    const text = readFileSync(join(dir, f), 'utf8')
    return text.startsWith('---') && /^theme:/m.test(text.split(/^---$/m)[1] ?? '')
  })
}

function headmatter(path, key) {
  const head = readFileSync(path, 'utf8').split(/^---$/m)[1] ?? ''
  const m = head.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))
  return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''
}

const slidevVersion = JSON.parse(readFileSync(join(ROOT, 'node_modules/@slidev/cli/package.json'), 'utf8')).version
const shared = hashOf(
  files(join(ROOT, 'packages/slidev-theme-sre-education')),
  `${slidevVersion} ${EXPORT_ARGS.join(' ')}`,
)
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { modules: {} }
mkdirSync(OUT, { recursive: true })

const modules = readdirSync(join(ROOT, 'modules')).sort().filter(d => existsSync(join(ROOT, 'modules', d, 'package.json')))
let exported = 0
for (const name of modules) {
  const dir = join(ROOT, 'modules', name)
  const decks = decksOf(dir)
  const hash = hashOf(files(dir), shared)
  const known = manifest.modules[name]
  const changed = !known || known.hash !== hash || decks.some(d => !existsSync(join(OUT, name, d.replace(/\.md$/, '.pdf'))))
  if (!(all || only.includes(name) || (only.length === 0 && changed)))
    continue

  rmSync(join(OUT, name), { recursive: true, force: true })
  mkdirSync(join(OUT, name), { recursive: true })
  for (const deck of decks) {
    const pdf = join(OUT, name, deck.replace(/\.md$/, '.pdf'))
    console.log(`exporting modules/${name}/${deck} -> ${relative(ROOT, pdf)}`)
    execFileSync('npx', ['slidev', 'export', deck, '--output', pdf, ...EXPORT_ARGS], {
      cwd: dir,
      stdio: ['ignore', 'ignore', 'inherit'],
    })
    exported++
  }
  manifest.modules[name] = { hash, decks }
}

// Forget modules that no longer exist.
for (const name of Object.keys(manifest.modules)) {
  if (!modules.includes(name)) {
    delete manifest.modules[name]
    rmSync(join(OUT, name), { recursive: true, force: true })
  }
}
writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)

// The index of every PDF.
const rows = []
const metaOf = name => JSON.parse(readFileSync(join(ROOT, 'modules', name, 'package.json'), 'utf8')).sreEducation ?? {}
const rank = (m) => {
  const t = TRACKS.indexOf(m.track)
  return (t < 0 ? TRACKS.length : t) * 1000 + (m.order ?? 999)
}
for (const name of [...modules].sort((a, b) => rank(metaOf(a)) - rank(metaOf(b)))) {
  const meta = metaOf(name)
  for (const deck of manifest.modules[name]?.decks ?? []) {
    const pdf = join(OUT, name, deck.replace(/\.md$/, '.pdf'))
    if (!existsSync(pdf))
      continue
    const src = join(ROOT, 'modules', name, deck)
    // The session line, plus the deck's own title unless the session line already names it.
    const session = headmatter(src, 'session')
    const title = headmatter(src, 'title').split(': ').slice(1).join(': ') || headmatter(src, 'title')
    const label = session.includes(' · ') ? session : [session, title].filter(Boolean).join(' · ')
    const size = `${(statSync(pdf).size / 1024 / 1024).toFixed(1)} MB`
    rows.push(`| ${meta.track ?? ''} | ${meta.title ?? name} | [${label}](${name}/${deck.replace(/\.md$/, '.pdf')}) | ${meta.status ?? ''} | ${size} |`)
  }
}
writeFileSync(join(OUT, 'README.md'), `# PDF copies of every deck

Generated by CI from the decks in \`modules/\`, for reading and reference alongside the hosted
site. Each slide is shown with all its content revealed; speaker notes aren't included. Don't
edit these files: change the deck, and CI regenerates the PDFs of any module whose sources, theme
or Slidev version changed (\`npm run pdf\` does the same locally).

Modules with status \`placeholder\` are outlines: their PDFs show the dashed placeholder boxes.

| Track | Module | Deck | Status | Size |
|---|---|---|---|---|
${rows.join('\n')}
`)
console.log(exported ? `exported ${exported} deck(s)` : 'all PDFs up to date')
