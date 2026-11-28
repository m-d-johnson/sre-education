// Check every session deck against the curriculum's template and house style.
//   node scripts/check-sessions.mjs            every module
//   node scripts/check-sessions.mjs on-call    one module (or several)
//
// Errors (exit 1): a session's plan adds up to more than 45 minutes; a required slide is missing;
// a part has no activity; "Check yourself" doesn't have three questions; emoji, raw Tailwind
// colours or opacity utilities on a slide; a Carbon icon that doesn't exist; an ok, warn or
// danger card without an icon (colour alone mustn't carry meaning).
// Warnings: no prediction or vote in the hook; a part's activities take over 7 minutes; mandate
// words ("must", "enforce"…) on slides or in notes, which may be fine in context: read them.
//
// Sessions that are built from other files with `src:` (the SLO module) are checked through the
// files they import, so their own start and end files count.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const MAX_MINUTES = 45
const SINGLE_ROLE = new Set(['reliability-for-leaders', 'practising-sre'])
const REQUIRED = ['What you\'ll be able to do', 'The next 45 minutes', 'Try it this week', 'Check yourself', 'Questions?']
const MANDATE = /\b(must|required|the rule|enforced?|enforcement|not allowed|mandatory)\b/gi

const icons = (() => {
  const p = 'node_modules/@iconify-json/carbon/icons.json'
  if (!existsSync(p))
    return null
  const d = JSON.parse(readFileSync(p, 'utf8'))
  return new Set([...Object.keys(d.icons), ...Object.keys(d.aliases ?? {})])
})()

// Split a deck into slides: [{ frontmatter, body, file, line }], following `src:` imports.
// A piece between `---` lines is front matter if it has YAML keys and no speaker notes (every
// slide in this repository has notes); anything else is a slide.
function slidesOf(file, seen = new Set()) {
  if (seen.has(file))
    return []
  seen = new Set(seen).add(file)
  const lines = readFileSync(file, 'utf8').split('\n')
  const pieces = []
  let cur = { start: 1, lines: [] }
  let inCode = false
  lines.forEach((l, n) => {
    if (l.startsWith('```'))
      inCode = !inCode
    if (!inCode && l === '---') {
      pieces.push(cur)
      cur = { start: n + 2, lines: [] }
    }
    else {
      cur.lines.push(l)
    }
  })
  pieces.push(cur)
  const isFrontmatter = (p) => {
    const body = p.lines.join('\n')
    const content = p.lines.filter(l => l.trim())
    return content.length > 0 && !body.includes('<!--')
      && content.every(l => /^[a-zA-Z][\w-]*:/.test(l) || /^#[^#]/.test(l) || /^\s/.test(l))
      && content.some(l => /^[a-zA-Z][\w-]*:/.test(l))
  }
  const out = []
  let fm = null
  const flush = () => {
    const src = fm?.match(/^src:\s*(\S+)/m)?.[1]
    if (src) {
      const [path, range] = src.split('#')
      const imported = slidesOf(join(dirname(file), path), seen)
      out.push(...(range ? pick(imported, range) : imported))
    }
    fm = null
  }
  for (const p of pieces) {
    const body = p.lines.join('\n')
    if (!body.trim())
      continue
    if (isFrontmatter(p)) {
      flush()
      fm = body
      continue
    }
    if (fm?.match(/^src:/m))
      flush()
    out.push({ frontmatter: fm ?? '', body, file, line: p.start })
    fm = null
  }
  flush()
  return out
}
function pick(slides, range) {
  const wanted = []
  for (const part of range.split(',')) {
    const [a, b] = part.split('-').map(Number)
    for (let n = a; n <= (b || a); n++) wanted.push(n)
  }
  return [...new Set(wanted)].sort((x, y) => x - y).map(n => slides[n - 1]).filter(Boolean)
}
const titleOf = s => s.body.match(/^# (.+)$/m)?.[1]?.trim() ?? ''
const visible = s => s.body.replace(/<!--[\s\S]*?-->/g, '')
const notes = s => (s.body.match(/<!--([\s\S]*?)-->/g) ?? []).join('\n')

let errors = 0
let warnings = 0
const report = (kind, where, msg) => {
  console.log(`${kind === 'error' ? 'ERROR' : 'warn '} ${where}: ${msg}`)
  kind === 'error' ? errors++ : warnings++
}

const wanted = process.argv.slice(2)
const modules = readdirSync('modules').filter(m => existsSync(join('modules', m, 'package.json')))
  .filter(m => !wanted.length || wanted.includes(m))
let sessions = 0
for (const m of modules) {
  const decks = readdirSync(join('modules', m)).filter(f => /^session-\d+\.md$/.test(f)).sort()
  for (const deck of decks) {
    sessions++
    const where = `${m}/${deck}`
    const head = readFileSync(join('modules', m, deck), 'utf8').split('\n---\n')[0]
    if (!/^theme: sre-education$/m.test(head))
      report('error', where, 'headmatter needs `theme: sre-education`')
    if (!/^duration: 45min$/m.test(head))
      report('error', where, 'headmatter needs `duration: 45min`')
    if (!/^module: /m.test(head) || !/^session: /m.test(head))
      report('error', where, 'headmatter needs `module:` and `session:` for the title page')

    const slides = slidesOf(join('modules', m, deck))
    const titles = slides.map(titleOf)
    for (const r of REQUIRED) {
      if (!titles.includes(r))
        report('error', where, `no "${r}" slide`)
    }
    if (!SINGLE_ROLE.has(m) && !titles.includes('What this means for you'))
      report('error', where, 'no "What this means for you" slide (one line per role)')

    // The plan: the minutes column must add up to 45 or less.
    const plan = slides.find(s => titleOf(s) === 'The next 45 minutes')
    if (plan) {
      const minutes = [...visible(plan).matchAll(/^\|[^|\n]+\|\s*(\d+)\s*\|\s*$/gm)].map(x => Number(x[1]))
      const total = minutes.reduce((a, b) => a + b, 0)
      if (!minutes.length)
        report('error', where, 'the plan slide has no minutes column')
      else if (total > MAX_MINUTES)
        report('error', where, `the plan adds up to ${total} minutes: the cap is ${MAX_MINUTES}`)
    }

    // The hook: a prediction or a vote in the first five slides.
    if (!slides.slice(0, 5).some(s => /<Activity[^>]*kind="(predict|room)"/.test(s.body)))
      report('warn', where, 'no prediction or vote (`<Activity kind="predict">`) in the hook')

    // Every part has an activity; activities in a part fit its time.
    let part = null
    const parts = new Map()
    for (const s of slides) {
      if (/layout: section/.test(s.frontmatter))
        part = s.frontmatter.match(/part:\s*"?([^"\n]+)"?/)?.[1] ?? titleOf(s)
      else if (/^part:\s*(Wrap-up|Close)/m.test(s.frontmatter))
        part = null
      if (part && !/layout: section/.test(s.frontmatter)) {
        const acts = [...s.body.matchAll(/<Activity[^>]*?minutes="(\d+)"/g)].map(x => Number(x[1]))
        const p = parts.get(part) ?? { count: 0, minutes: 0 }
        p.count += acts.length
        p.minutes += acts.reduce((a, b) => a + b, 0)
        parts.set(part, p)
      }
    }
    for (const [name, p] of parts) {
      if (!p.count)
        report('error', where, `"${name}" has no activity`)
      else if (p.minutes > 7 && !/workshop|your turn/i.test(name))
        report('warn', where, `"${name}" has ${p.minutes} minutes of activities: check the part still fits`)
    }

    const check = slides.find(s => titleOf(s) === 'Check yourself')
    if (check && (check.body.match(/v-click/g) ?? []).length < 3)
      report('error', where, '"Check yourself" needs three questions, each answer in a v-click')

    for (const s of slides) {
      const at = `${where} (${s.file.replace(/^modules\//, '')}:${s.line}, "${titleOf(s)}")`
      const text = visible(s)
      if (/\p{Extended_Pictographic}/u.test(text))
        report('error', at, 'emoji on a slide: use a Carbon icon')
      if (/\b(?:text|bg|border)-(?:red|blue|green|yellow|orange|gray|slate|zinc|neutral|stone|amber|lime|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/.test(text))
        report('error', at, 'a raw Tailwind colour: use the theme\'s classes or tokens')
      if (/\bopacity-\d+\b/.test(text))
        report('error', at, '`opacity-*` greys out text below accessible contrast: use text-muted or text-subtle')
      for (const card of text.matchAll(/<Card\b[^>]*\btone="(ok|warn|danger)"[^>]*>/g)) {
        if (!/\bicon=/.test(card[0]))
          report('error', at, `a "${card[1]}" card without an icon: status colours never carry meaning alone`)
      }
      if (icons) {
        for (const [, name] of text.matchAll(/i-carbon-([a-z0-9-]+)/g)) {
          if (!icons.has(name))
            report('error', at, `no Carbon icon called "${name}"`)
        }
      }
      const words = new Set([...`${text}\n${notes(s)}`.matchAll(MANDATE)].map(x => x[0].toLowerCase()))
      if (words.size)
        report('warn', at, `mandate words: ${[...words].join(', ')}. Persuade, don't mandate (fine if it's a quote or a fact)`)
    }
  }
}
console.log(`${sessions} sessions in ${modules.length} module(s): ${errors} error(s), ${warnings} warning(s).`)
process.exit(errors ? 1 : 0)
