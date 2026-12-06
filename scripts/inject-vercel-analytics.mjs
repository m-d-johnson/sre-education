// Add Vercel Web Analytics to the pages of a built site, in place.
//
// Usage: node scripts/inject-vercel-analytics.mjs <folder>
//
// CI runs this on the copy of site/ that it uploads to Vercel, and only when the repository
// variable VERCEL_ANALYTICS is "true" (.github/workflows/build.yml). The site that `npm run
// build:site` writes, the release's zip, the Docker image and every fork stay free of it: the
// script's address, /_vercel/insights/script.js, exists only on Vercel, for a project that has
// Web Analytics switched on, and it sets no cookies.
//
// It puts one script tag before the first </head> of each .html page (not the .md copies), and
// leaves a page that already has it alone, so running it twice changes nothing.
// Exit codes: 0 done, 2 usage.
//
// It imports nothing from this repository: the publish job fetches only this file (a sparse
// checkout), not the repository or its node_modules.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

export const ANALYTICS_SRC = '/_vercel/insights/script.js'
const TAG = `<script defer src="${ANALYTICS_SRC}"></script>`

/** `html` with the analytics tag before </head>; unchanged if it has the tag or no </head>. */
export function withAnalytics(html) {
  if (html.includes(ANALYTICS_SRC))
    return html
  const at = html.indexOf('</head>')
  return at === -1
    ? html
    : `${html.slice(0, at)}${TAG}${html.slice(at)}`
}

/** Adds the tag to every .html page under `dir`; returns how many pages changed. */
export function injectAnalytics(dir) {
  let changed = 0
  for (const entry of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.html'))
      continue
    const path = join(entry.parentPath, entry.name)
    const before = readFileSync(path, 'utf8')
    const after = withAnalytics(before)
    if (after !== before) {
      writeFileSync(path, after)
      changed++
    }
  }
  return changed
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const dir = process.argv[2]
  if (!dir || process.argv.length > 3) {
    console.error('Usage: node scripts/inject-vercel-analytics.mjs <folder>')
    process.exit(2)
  }
  console.log(`Vercel Web Analytics added to ${injectAnalytics(dir)} page(s) in ${dir}`)
}
