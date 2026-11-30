// Export every session deck to PDF, into pdf/<module>/session-<n>.pdf (npm run pdf).
//
//   node scripts/export-pdfs.mjs            modules whose inputs changed since the last export
//   node scripts/export-pdfs.mjs --all      every module
//   node scripts/export-pdfs.mjs sli-slo    one module (or several), changed or not
//
// PDFs are off in CI unless EXPORT_PDFS is "true"; CI then exports --all into the run's artifacts
// and the release. They're never committed (pdf/ is in .gitignore). Locally, pdf/manifest.json
// remembers each module's input hash (its tracked files, the theme, the Slidev version and the
// export options), so a second run only re-exports what changed. pdf/README.md lists every PDF.
// Needs Chromium for Playwright: npx playwright install chromium
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { byTrackAndOrder, frontmatterOf, gitFiles, NPM_OPTIONS, readJson, readModules, ROOT, sessionsOf, THEME_DIR, usage } from './lib.mjs'

process.chdir(ROOT)

const OUT = 'pdf'
const MANIFEST = join(OUT, 'manifest.json')
// Changing these re-exports every PDF.
const EXPORT_ARGS = ['--with-toc', '--timeout', '120000']

const args = process.argv.slice(2)
const all = args.includes('--all')
const only = args.filter(arg => !arg.startsWith('--'))
const unknown = only.filter(name => !existsSync(join('modules', name, 'package.json')))
if (unknown.length)
  usage(`No module named ${unknown.join(', ')}. Module names are the folders in modules/.`)

/** Files git tracks under a folder, so local exports and untracked files don't change the hash. */
const trackedFiles = dir => gitFiles(dir)

function hashOf(files, extra) {
  const hash = createHash('sha256')
  for (const file of files) {
    hash.update(file)
    hash.update('\0')
    hash.update(readFileSync(file))
    hash.update('\0')
  }
  hash.update(extra)
  return hash.digest('hex').slice(0, 16)
}

const pdfOf = (module, session) => join(OUT, module, session.replace(/\.md$/, '.pdf'))
const slidevVersion = readJson('node_modules/@slidev/cli/package.json').version
const shared = hashOf(trackedFiles(THEME_DIR), `${slidevVersion} ${EXPORT_ARGS.join(' ')}`)
let manifest = { modules: {} }
try {
  manifest = readJson(MANIFEST)
}
catch (error) {
  if (error.code !== 'ENOENT')
    throw error
}
mkdirSync(OUT, { recursive: true })

const modules = readModules()
let exported = 0
for (const { dir, path } of modules) {
  const sessions = sessionsOf(path)
  const hash = hashOf(trackedFiles(path), shared)
  const missing = sessions.some(session => !existsSync(pdfOf(dir, session)))
  const changed = manifest.modules[dir]?.hash !== hash || missing
  if (!(all || only.includes(dir) || (!only.length && changed)))
    continue

  rmSync(join(OUT, dir), { recursive: true, force: true })
  mkdirSync(join(OUT, dir), { recursive: true })
  for (const session of sessions) {
    const pdf = pdfOf(dir, session)
    console.log(`exporting modules/${dir}/${session} -> ${pdf}`)
    execFileSync('npx', [
      'slidev',
      'export',
      session,
      '--output',
      join(ROOT, pdf),
      ...EXPORT_ARGS,
    ], {
      ...NPM_OPTIONS,
      cwd: path,
      stdio: ['ignore', 'ignore', 'inherit'],
    })
    exported++
  }
  manifest.modules[dir] = { hash, sessions }
}

// Forget modules that no longer exist.
for (const dir of Object.keys(manifest.modules)) {
  if (!modules.some(module => module.dir === dir)) {
    delete manifest.modules[dir]
    rmSync(join(OUT, dir), { recursive: true, force: true })
  }
}
writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)

// The index of every PDF, by track and order.
const rows = []
for (const { dir, path, meta } of [...modules].sort(byTrackAndOrder)) {
  for (const session of manifest.modules[dir]?.sessions ?? []) {
    const pdf = pdfOf(dir, session)
    if (!existsSync(pdf))
      continue
    const label = frontmatterOf(readFileSync(join(path, session), 'utf8')).session ?? session
    const size = `${(statSync(pdf).size / 1024 / 1024).toFixed(1)} MB`
    rows.push(`| ${meta.track ?? ''} | ${meta.title ?? dir} | [${label}](${dir}/${session.replace(/\.md$/, '.pdf')}) | ${meta.status ?? ''} | ${size} |`)
  }
}
writeFileSync(join(OUT, 'README.md'), `# PDF copies of every session

Exported from the decks in \`modules/\` by \`npm run pdf\`. Each slide is shown with all its content
revealed; speaker notes aren't included. Don't edit these: change the deck and export again.

| Track | Module | Session | Status | Size |
| --- | --- | --- | --- | --- |
${rows.join('\n')}
`)
console.log(exported
  ? `Exported ${exported} session(s).`
  : 'All PDFs are up to date.')
