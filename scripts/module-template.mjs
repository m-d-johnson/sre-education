// Fill templates/module/ for a new module (used by new-module.mjs, and by check-fixtures.mjs to
// check that what it writes passes npm run lint:md whatever the title, track and description).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { CORE_TRACKS, ROOT } from './lib.mjs'

const TEMPLATE = join(ROOT, 'templates/module')
// The documentation lint (npm run lint:md) expects lines of at most 100 characters.
const LINE_LENGTH = 100

const template = file => readFileSync(join(TEMPLATE, file), 'utf8')
const fill = (text, values) => text.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => values[key] ?? match)
const yamlString = text => text.replaceAll('\\', '\\\\').replaceAll('"', '\\"')

// A word that would change the Markdown if a line started with it (a list marker, a heading, a
// quote, a fence, HTML, a table row, a setext underline): it stays on the line before.
const BLOCK_START = /^(?:[-+*]|\d{1,9}[.)]|#{1,6}|=+|-+|\*+|_+|[>|<].*|`{3}.*|~{3}.*)$/

/** Split one over-long line at spaces, keeping a list item's or a quote's indentation. */
function wrapLine(line, width) {
  const quote = line.match(/^\s*(?:>\s?)+/)
  const item = line.match(/^\s*(?:[-+*]|\d{1,9}[.)])\s+/)
  const lead = quote?.[0] ?? item?.[0] ?? line.match(/^\s*/)[0]
  const next = quote
    ? quote[0]
    : item
      ? ' '.repeat(item[0].length)
      : lead
  const units = []
  for (const word of line.slice(lead.length).split(' ')) {
    if (units.length && (word === '' || units.at(-1).endsWith(' ') || BLOCK_START.test(word)))
      units[units.length - 1] += ` ${word}`
    else
      units.push(word)
  }
  const lines = []
  let current = lead + units[0]
  for (const unit of units.slice(1)) {
    if (current.length + 1 + unit.length <= width) {
      current += ` ${unit}`
    }
    else {
      lines.push(current)
      current = next + unit
    }
  }
  return [...lines, current].join('\n')
}

/**
 * Wrap the prose lines longer than `width` characters at spaces. Headings, tables, HTML and code
 * blocks are left alone (the lint exempts them), and so is every line that already fits.
 */
export function wrapMarkdown(text, width = LINE_LENGTH) {
  let fence = null
  return text.split('\n').map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1]
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length)
        fence = null
      return line
    }
    if (marker) {
      fence = marker
      return line
    }
    if (line.length <= width || /^\s*(?:#{1,6}(?:\s|$)|\||<)/.test(line))
      return line
    return wrapLine(line, width)
  }).join('\n')
}

/**
 * The text files of a new module, by file name: its sessions, README, presenter guide and
 * AGENTS.md. The documentation is wrapped, so a long title, track or description still passes
 * npm run lint:md.
 */
export function moduleFiles({ name, title, track, sessions, description, singleRole }) {
  const values = {
    SLUG: name,
    TITLE: title,
    TITLE_YAML: yamlString(title),
    TRACK: track,
    SESSIONS: String(sessions),
    DESCRIPTION: description || 'One paragraph: what this module is for, and who it\'s for.',
    SESSION_ROWS: Array.from({ length: sessions }, (_, i) => `| ${i + 1} | [Session ${i + 1} title](session-${i + 1}.md) | 45 minutes | To write |`).join('\n'),
    WRAP_UP: singleRole
      ? '---\npart: Wrap-up\n---\n'
      : `${template('what-this-means.md')}---\n`,
    WHAT_THIS_MEANS_STEP: singleRole ? '' : 'what this means for you, ',
    OWN_TRACK_NOTE: CORE_TRACKS.includes(track)
      ? ''
      : ' An organisation track, outside the core SRE methodology: it appears on the site under "Beyond the SRE core".',
  }
  const files = {}
  for (let n = 1; n <= sessions; n++) {
    files[`session-${n}.md`] = fill(template('session.md'), {
      ...values,
      N: String(n),
    })
  }
  for (const file of ['README.md', 'PRESENTER-GUIDE.md', 'AGENTS.md'])
    files[file] = wrapMarkdown(fill(template(file), values))
  return files
}
