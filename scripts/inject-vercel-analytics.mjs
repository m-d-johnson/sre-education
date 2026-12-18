// Add Vercel's browser scripts to the pages of a built site, in place:
//   --web-analytics   Web Analytics (page views and visitors)
//   --speed-insights  Speed Insights (real-user load times)
//
// Usage: node scripts/inject-vercel-analytics.mjs <folder> [--web-analytics] [--speed-insights]
//
// CI runs this on the copy of site/ that it uploads to Vercel, each flag only when its repository
// variable is "true" (VERCEL_ANALYTICS, VERCEL_SPEED_INSIGHTS; .github/workflows/build.yml). The
// site that `npm run build:site` writes, the release's zip, the Docker image and every fork stay
// free of them: the scripts' addresses, /_vercel/insights/script.js and
// /_vercel/speed-insights/script.js, exist only on Vercel, for a project that has the feature
// switched on, and neither sets cookies.
//
// It puts the tags before the first </head> of each .html page (not the .md copies), and leaves a
// page that already has a tag alone, so running it twice changes nothing.
// Exit codes: 0 done, 2 usage.
//
// It imports nothing from this repository: the publish job fetches only this file (a sparse
// checkout), not the repository or its node_modules.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

export const ANALYTICS_SRC = '/_vercel/insights/script.js'
export const SPEED_INSIGHTS_SRC = '/_vercel/speed-insights/script.js'

const TAGS = {
  webAnalytics: [ANALYTICS_SRC, `<script defer src="${ANALYTICS_SRC}"></script>`],
  // Vercel's snippet for a plain HTML page: the queue function first, then the script.
  speedInsights: [SPEED_INSIGHTS_SRC, `<script>window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)}</script><script defer src="${SPEED_INSIGHTS_SRC}"></script>`],
}

/**
 * `html` with the chosen tags ({ webAnalytics, speedInsights }) before </head>. A tag the page
 * already has is skipped; a page with no </head> is returned unchanged.
 */
export function withVercelScripts(html, options) {
  const at = html.indexOf('</head>')
  if (at === -1)
    return html
  const tags = Object.entries(TAGS)
    .filter(([name, [src]]) => options[name] && !html.includes(src))
    .map(([, [, tag]]) => tag)
    .join('')
  return `${html.slice(0, at)}${tags}${html.slice(at)}`
}

/** Adds the tags to every .html page under `dir`; returns how many pages changed. */
export function injectScripts(dir, options) {
  let changed = 0
  for (const entry of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.html'))
      continue
    const path = join(entry.parentPath, entry.name)
    const before = readFileSync(path, 'utf8')
    const after = withVercelScripts(before, options)
    if (after !== before) {
      writeFileSync(path, after)
      changed++
    }
  }
  return changed
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const [dir, ...flags] = process.argv.slice(2)
  const known = ['--web-analytics', '--speed-insights']
  if (!dir || !flags.length || flags.some(flag => !known.includes(flag))) {
    console.error(`Usage: node scripts/inject-vercel-analytics.mjs <folder> ${known.join(' ')}\n(at least one flag)`)
    process.exit(2)
  }
  const changed = injectScripts(dir, {
    webAnalytics: flags.includes('--web-analytics'),
    speedInsights: flags.includes('--speed-insights'),
  })
  console.log(`Vercel scripts (${flags.join(' ')}) added to ${changed} page(s) in ${dir}`)
}
