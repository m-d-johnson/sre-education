// Check that every slide in a deck has exactly one `# ` title and ends with speaker notes.
//   node scripts/check-notes.mjs <deck.md>...
// Only each file's own slides are checked: slides it imports with `src:` are checked in their own
// file. Run by every module's `npm run check` (through scripts/module.mjs).
import { relative } from 'node:path'
import { deckSlides, reporter, ROOT, slideTitles, usage } from './lib.mjs'

const files = process.argv.slice(2)
if (!files.length)
  usage('Usage: node scripts/check-notes.mjs <deck.md>...')

const report = reporter()
let total = 0
for (const file of files) {
  const own = deckSlides(file).filter(slide => slide.file === file)
  total += own.length
  for (const slide of own) {
    const where = `${relative(ROOT, file)}:${slide.line}`
    const titles = slideTitles(slide).length
    if (titles !== 1)
      report.error(where, `${titles} "# " titles: every slide needs exactly one`)
    if (!slide.body.trimEnd().endsWith('-->'))
      report.error(where, 'no speaker notes: end the slide with an HTML comment')
  }
}
report.done(`Speaker notes: ${total} slide(s) in ${files.length} file(s)`)
