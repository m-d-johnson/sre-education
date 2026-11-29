// Every link in the pages the site builder writes, and in every Markdown and text copy for language
// models, must lead to a file the site publishes. build-site.mjs runs this at the end and fails
// the build on a broken link. The decks themselves (Slidev's own output) aren't checked here.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, posix, relative } from 'node:path'
import { walk } from './lib.mjs'

// Slidev's builds: a deck's folder, such as on-call/session-1/, except the Markdown copy in it.
const isDeckOutput = path => /^[^/]+\/session-\d+\//.test(path) && !path.endsWith('index.html.md')

function linksIn(path, text) {
  if (path.endsWith('.html')) {
    return [
      ...text.matchAll(/\s(?:href|src)="([^"]+)"/g),
    ].map(match => match[1].replace(/&amp;/g, '&'))
  }
  // Markdown and text: links outside code blocks and code spans.
  const prose = text.replace(/^(```|~~~)[\s\S]+?^\1/gm, '').replace(/`[^`\n]*`/g, '')
  return [
    ...prose.matchAll(/\]\(([^)\s]+)\)/g),
  ].map(match => match[1])
}

/** [{ file, link }] for each link in `out` that doesn't resolve. `siteUrl` links count as local. */
export function checkSiteLinks(out, siteUrl = '') {
  const prefix = siteUrl
    ? `${siteUrl.replace(/\/$/, '')}/`
    : null
  const files = walk(out, name => /\.(?:html|md|txt)$/.test(name))
    .map(file => relative(out, file).split('\\').join('/'))
    .filter(path => !path.startsWith('pdf/') && !isDeckOutput(path))
  const broken = []
  for (const file of files) {
    for (const link of linksIn(file, readFileSync(join(out, file), 'utf8'))) {
      let target = link
      if (prefix && target.startsWith(prefix))
        target = `/${target.slice(prefix.length)}`
      else if (/^(?:[a-z][\w+.-]*:|#|\/\/)/i.test(target))
        continue
      target = decodeURI(target.split(/[?#]/)[0])
      if (!target)
        continue
      const path = target.startsWith('/')
        ? target.slice(1)
        : posix.normalize(posix.join(dirname(file), target))
      const full = join(out, path)
      const found = existsSync(full) && (!statSync(full).isDirectory() || ['index.html', 'index.json'].some(index => existsSync(join(full, index))))
      if (!found)
        broken.push({ file, link })
    }
  }
  return broken
}
