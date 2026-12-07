// Check every session deck against the curriculum's template and house style.
//   node scripts/check-sessions.mjs            every module
//   node scripts/check-sessions.mjs on-call    one module (or several)
//
// Errors (exit 1): a plan over 45 minutes; a missing required slide; a part with no activity;
// "Check yourself" without three questions; emoji, raw Tailwind colours or opacity utilities on
// a slide; a Carbon icon that doesn't exist; an ok, warn or danger card without an icon; an
// <SreRef> to a book we don't cite, or without the chapter, slug or title its link needs.
// Warnings: no prediction or vote in the hook; a part with a lot of activity time; mandate words
// on slides or in notes (which may be fine in context: read them).
// Sessions built from other files with `src:` (the SLO module) are checked through their imports.
import { existsSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { sreRefProblems } from '../packages/slidev-theme-sre-education/utils/books.js'
import { deckSlides, frontmatterOf, notesText, readModules, reporter, ROOT, sessionsOf, slideTitle, visibleText } from './lib.mjs'

process.chdir(ROOT)

const MAX_MINUTES = 45
// More activity time than this in one 10-minute part leaves too little for its content.
const MAX_PART_ACTIVITY_MINUTES = 7
const REQUIRED = [
  'What you\'ll be able to do',
  'The next 45 minutes',
  'Try it this week',
  'Check yourself',
  'Questions?',
]
// Slides shown before "Further reading" and "Questions?" that a 45-minute session can hold.
const MAX_PRESENTED_SLIDES = 20
const MANDATE = /\b(?:must|required|the rule|rules say|enforced?|enforcement|not allowed|mandatory|deadlines? for teams)\b/gi
const RAW_COLOUR = /\b(?:text|bg|border)-(?:red|blue|green|yellow|orange|gray|slate|zinc|neutral|stone|amber|lime|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/
const ICONS = 'node_modules/@iconify-json/carbon/icons.json'

const report = reporter()

function loadIcons() {
  if (!existsSync(ICONS)) {
    const say = process.env.CI ? report.error : report.warn
    say(ICONS, 'not installed, so icon names can\'t be checked: run npm install')
    return null
  }
  const { icons, aliases = {} } = JSON.parse(readFileSync(ICONS, 'utf8'))
  return new Set([
    ...Object.keys(icons),
    ...Object.keys(aliases),
  ])
}

const isSection = slide => /^layout:\s*section\s*$/m.test(slide.frontmatter)

// Minutes in the plan slide's table: the last column of each row that ends in a number.
function planMinutes(slides) {
  const plan = slides.find(slide => slideTitle(slide) === 'The next 45 minutes')
  return plan && [
    ...visibleText(plan).matchAll(/^\|[^|\n]+\|\s*(\d+)\s*\|\s*$/gm),
  ].map(match => Number(match[1]))
}

// Activities per part: Map(part name -> { count, minutes }). A part runs from its section slide
// to the next section slide, or to the wrap-up.
function activitiesByPart(slides) {
  const parts = new Map()
  let part = null
  for (const slide of slides) {
    if (isSection(slide)) {
      part = slide.frontmatter.match(/^part:\s*"?([^"\n]+)"?/m)?.[1] ?? slideTitle(slide)
      parts.set(part, { count: 0, minutes: 0 })
      continue
    }
    if (/^part:\s*(?:Wrap-up|Close)/m.test(slide.frontmatter))
      part = null
    if (!part)
      continue
    for (const [, minutes] of slide.body.matchAll(/<Activity\s[^>]*?\bminutes="(\d+)"/g)) {
      parts.get(part).count++
      parts.get(part).minutes += Number(minutes)
    }
  }
  return parts
}

function checkSession(module, file, icons) {
  const where = relative(ROOT, file)
  const head = frontmatterOf(readFileSync(file, 'utf8'))
  if (head.theme !== 'sre-education')
    report.error(where, 'headmatter needs `theme: sre-education`')
  if (head.duration !== '45min')
    report.error(where, 'headmatter needs `duration: 45min`')
  if (!head.module || !head.session)
    report.error(where, 'headmatter needs `module:` and `session:` for the title page')

  const slides = deckSlides(file)
  const titles = slides.map(slideTitle)
  for (const title of REQUIRED) {
    if (!titles.includes(title))
      report.error(where, `no "${title}" slide`)
  }
  if (!module.meta.singleRole && !titles.includes('What this means for you'))
    report.error(where, 'no "What this means for you" slide (or set "singleRole": true in package.json)')

  const minutes = planMinutes(slides)
  if (minutes && !minutes.length)
    report.error(where, 'the plan slide has no minutes column')
  const total = (minutes ?? []).reduce((sum, m) => sum + m, 0)
  if (total > MAX_MINUTES)
    report.error(where, `the plan adds up to ${total} minutes: the cap is ${MAX_MINUTES}`)

  // The plan table is written by hand, so check the deck's length against it too: the template
  // has 18 slides, 16 before the appendix, and every slide beyond that takes minutes the plan may not show.
  const presented = titles.filter(title => !['Further reading', 'Questions?'].includes(title)).length
  if (presented > MAX_PRESENTED_SLIDES)
    report.warn(where, `${presented} slides before the appendix (the template has 16, 18 in all): check it really fits ${MAX_MINUTES} minutes`)

  if (!slides.slice(0, 5).some(slide => /<Activity\s[^>]*\bkind="(?:predict|room)"/.test(slide.body)))
    report.warn(where, 'no prediction or vote (`<Activity kind="predict">`) in the hook')

  for (const [part, { count, minutes: partMinutes }] of activitiesByPart(slides)) {
    if (!count)
      report.error(where, `"${part}" has no activity`)
    else if (partMinutes > MAX_PART_ACTIVITY_MINUTES && !/workshop|your turn/i.test(part))
      report.warn(where, `"${part}" has ${partMinutes} minutes of activities: check the part still fits`)
  }

  const checkYourself = slides.find(slide => slideTitle(slide) === 'Check yourself')
  const answers = checkYourself
    ? visibleText(checkYourself).match(/\bv-click(?=[\s>="])/g) ?? []
    : []
  if (checkYourself && answers.length < 3)
    report.error(where, '"Check yourself" needs three questions, each answer in a v-click')

  for (const slide of slides)
    checkSlide(slide, where, icons)
}

function checkSlide(slide, session, icons) {
  const at = `${session} (${relative(ROOT, slide.file)}:${slide.line}, "${slideTitle(slide)}")`
  const text = visibleText(slide)
  if (/\p{Extended_Pictographic}/u.test(text))
    report.error(at, 'emoji on a slide: use a Carbon icon')
  if (RAW_COLOUR.test(text))
    report.error(at, 'a raw Tailwind colour: use the theme\'s classes or tokens')
  if (/\bopacity-\d+\b/.test(text))
    report.error(at, '`opacity-*` greys out text below accessible contrast: use text-muted or text-subtle')
  for (const [card, tone] of text.matchAll(/<Card\s[^>]*\btone="(ok|warn|danger)"[^>]*>/g)) {
    if (!/\bicon=/.test(card))
      report.error(at, `a "${tone}" card without an icon: status colours never carry meaning alone`)
  }
  for (const [, name] of text.matchAll(/i-carbon-([a-z0-9-]+)/g)) {
    if (icons && !icons.has(name))
      report.error(at, `no Carbon icon called "${name}"`)
  }
  for (const [tag] of text.matchAll(/<SreRef\s[^>]*>/g)) {
    const attrs = Object.fromEntries([
      ...tag.matchAll(/([\w-]+)="([^"]*)"/g),
    ].map(([, name, value]) => [name, value]))
    for (const problem of sreRefProblems(attrs))
      report.error(at, `<SreRef>: ${problem}`)
  }
  const words = new Set([
    ...`${text}\n${notesText(slide)}`.matchAll(MANDATE),
  ].map(([word]) => word.toLowerCase()))
  if (words.size)
    report.warn(at, `mandate words: ${[...words].join(', ')}. Persuade, don't mandate (fine in a quote or a fact)`)
}

const wanted = process.argv.slice(2)
const modules = readModules().filter(module => !wanted.length || wanted.includes(module.dir))
const icons = loadIcons()
let sessions = 0
for (const module of modules) {
  for (const session of sessionsOf(module.path)) {
    sessions++
    checkSession(module, join(module.path, session), icons)
  }
}
report.done(`Sessions: ${sessions} in ${modules.length} module(s)`)
