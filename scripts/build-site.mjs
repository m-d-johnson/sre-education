// Assemble the hosted site in site/ (npm run build:site):
//   - every module's own site/ folder (each module builds it first), in site/<module>/;
//   - an index page: the core SRE curriculum by track, then any organisation tracks, then the AI
//     skills by stage;
//   - a page for each AI skill, rendered from its Markdown, in site/skills/<name>/.
// Each module describes itself in its package.json under "sreEducation":
//   { track, order, title, status, sessions, singleRole?, links: [{ label, path, deck? }] }
// SRE_EDUCATION_VERSION (set by CI on main) is shown on the index and written to version.txt.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { byTrackAndOrder, CORE_TRACKS, COURSE_TAGLINE, readJson, readModules, ROOT, THEME_DIR, usage } from './lib.mjs'
import { escape, page, renderedPath, renderMarkdown } from './site-html.mjs'

process.chdir(ROOT)

const OUT = 'site'
const STAGES = {
  'Before': 'Before things go wrong',
  'On call': 'On call and during incidents',
  'After': 'After incidents',
  'Practice': 'Practising for incidents',
  'Ongoing': 'Ongoing practice',
}
const version = process.env.SRE_EDUCATION_VERSION?.trim() ?? ''
if (version && !/^\d{10}$/.test(version))
  usage(`SRE_EDUCATION_VERSION should be yyyymmddnn, not "${version}"`)
const repository = readJson('package.json').repository?.url?.replace(/^git\+/, '').replace(/\.git$/, '')

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT)

// --- Modules -----------------------------------------------------------------------------------

const modules = readModules().filter(({ dir, path }) => {
  const built = existsSync(join(path, 'site'))
  if (built)
    cpSync(join(path, 'site'), join(OUT, dir), { recursive: true })
  else
    console.error(`warn  modules/${dir}: no site/ folder, so it's left out (run its npm run build:site)`)
  return built
})
for (const { dir, meta } of modules) {
  if (!meta.track)
    console.error(`warn  modules/${dir}: no "sreEducation.track" in package.json, so it's listed under "Other"`)
}
const trackOf = module => module.meta.track ?? 'Other'

// PDF copies, if they've been exported (npm run pdf), so the site links to them too.
const hasPdfs = existsSync('pdf')
if (hasPdfs)
  cpSync('pdf', join(OUT, 'pdf'), { recursive: true })
function pdfOf(dir, deck) {
  const pdf = deck && join('pdf', dir, deck.replace(/\.md$/, '.pdf'))
  return pdf && existsSync(pdf)
    ? pdf
    : null
}

function moduleCard({ dir, pkg, meta }) {
  const links = (meta.links ?? [
    { label: 'Open', path: '' },
  ]).map((link) => {
    const pdf = pdfOf(dir, link.deck)
    const pdfLink = pdf
      ? ` <a class="pdf" href="${escape(pdf)}" title="PDF copy">PDF</a>`
      : ''
    return `<div class="link"><a href="${escape(`${dir}/${link.path}`)}">${escape(link.label)}</a>${pdfLink}</div>`
  }).join('')
  const status = meta.status ?? 'placeholder'
  return `<article>
  <header><h4>${escape(meta.title ?? dir)}</h4><span class="tag ${escape(status)}">${escape(status)}</span></header>
  <p>${escape(pkg.description ?? '')}</p>
  <p class="meta">${meta.sessions
    ? `${meta.sessions} × 45 minutes`
    : ''}</p>
  <nav>${links}</nav>
</article>`
}

function trackSections(tracks) {
  return tracks.map((track) => {
    const cards = modules.filter(module => trackOf(module) === track).sort(byTrackAndOrder).map(moduleCard)
    return cards.length
      ? `<div class="cards"><h3>${escape(track)}</h3>\n${cards.join('\n')}\n</div>`
      : ''
  }).join('\n')
}

const ownTracks = [
  ...new Set(modules.map(trackOf).filter(track => !CORE_TRACKS.includes(track))),
].sort()
const curriculum = `<section class="group" id="curriculum">
<h2>The SRE curriculum</h2>
<p>Google's site reliability engineering methodology, in 45-minute sessions.</p>
${trackSections(CORE_TRACKS)}
</section>
${ownTracks.length
  ? `<section class="group" id="beyond-the-core">
<h2>Beyond the SRE core</h2>
<p>Modules this organisation has added, outside the core SRE methodology.</p>
${trackSections(ownTracks)}
</section>`
  : ''}`

// --- AI skills ---------------------------------------------------------------------------------

// The skills index's table: | [name](name/) | version | stage | what it does | "try saying" |
const skillsIndex = readFileSync('skills/README.md', 'utf8')
const cellText = cell => cell.trim().replaceAll('\\|', '|')
const skills = [
  ...skillsIndex.matchAll(/^\| \[([a-z0-9-]+)\]\(\1\/\) \| ([^|]+) \| ([^|]+) \| ((?:[^|\\]|\\.)+) \| ((?:[^|\\]|\\.)+) \|$/gm),
]
  .map(([, name, ver, stage, what, trySaying]) => ({
    name,
    version: cellText(ver),
    stage: cellText(stage),
    what: cellText(what),
    trySaying: cellText(trySaying),
  }))

function skillCard(skill) {
  return `<article>
  <header><h4>${escape(skill.name)}</h4><span class="tag">${escape(skill.version)}</span></header>
  <p>${escape(skill.what)}</p>
  <p class="meta">Try: ${escape(skill.trySaying)}</p>
  <nav><div class="link"><a href="skills/${escape(skill.name)}/">How to use it</a></div></nav>
</article>`
}

const skillsSection = `<section class="group" id="ai-skills">
<h2>AI skills for SRE practice</h2>
<p>Claude Code skills that put the practices into action, with your own data from Datadog and GitHub.
<a href="skills/">How to install and use them</a>.</p>
${Object.entries(STAGES).map(([stage, heading]) => {
  const cards = skills.filter(skill => skill.stage === stage).map(skillCard)
  return cards.length
    ? `<div class="cards"><h3>${escape(heading)}</h3>\n${cards.join('\n')}\n</div>`
    : ''
}).join('\n')}
</section>`

// Where a relative link in a file under skills/ goes: within skills/, to its rendered page;
// outside it, to the repository (if package.json names one); otherwise it's dropped.
function skillLink(from) {
  return (path) => {
    const target = posix.normalize(posix.join(posix.dirname(from), path))
    if (target.startsWith('skills/'))
      return renderedPath(path)
    return repository
      ? `${repository}/blob/main/${target}`
      : null
  }
}

// Render a Markdown file from skills/ into site/. Its "# " title becomes the page's heading.
function renderSkillPage(file, { root, intro = '' }) {
  const text = readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')
  const title = text.match(/^# (.+)$/m)?.[1] ?? file
  const body = renderMarkdown(text.replace(/^# .+\n/m, ''), skillLink(file))
  const out = join(OUT, renderedPath(file))
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, page({
    title: `${title} · ${COURSE_TAGLINE}`,
    heading: title,
    intro,
    root,
    body: `<div class="prose">${body}</div>`,
  }))
}

renderSkillPage('skills/README.md', { root: '..', intro: 'Install them once, then ask Claude Code in plain words.' })
for (const skill of skills) {
  const dir = join('skills', skill.name)
  for (const file of readdirSync(dir, { recursive: true }).filter(name => name.endsWith('.md'))) {
    // The path back to the site's root: skills/<name>/ is two levels down, plus any subfolders.
    const root = Array.from({ length: file.split('/').length + 1 }).fill('..').join('/')
    const intro = file === 'README.md'
      ? `Version ${escape(skill.version)} · <a href="SKILL.html">The skill itself (SKILL.md)</a> · <a href="CHANGELOG.html">Changelog</a> · <a href="SKILL.md" download>Download SKILL.md</a>`
      : ''
    renderSkillPage(join(dir, file), { root, intro })
  }
  cpSync(join(dir, 'SKILL.md'), join(OUT, dir, 'SKILL.md'))
}

// --- Facilitator tools -------------------------------------------------------------------------

// The name wheel, as a page of its own: the same custom element the theme's NameWheel uses.
mkdirSync(join(OUT, 'tools'), { recursive: true })
cpSync(join(THEME_DIR, 'utils', 'name-wheel.js'), join(OUT, 'tools', 'name-wheel.js'))
writeFileSync(join(OUT, 'tools', 'name-wheel.html'), page({
  title: `Name wheel · ${COURSE_TAGLINE}`,
  heading: 'Name wheel',
  intro: 'Spin to choose who goes first, the order of a round, or a scenario to practise.',
  root: '..',
  body: `<div class="prose">
<name-wheel size="380"></name-wheel>
<h2>Using it well</h2>
<ul>
<li><strong>Volunteers only.</strong> Put in the names of people who've offered, or choices rather than people. Anyone can pass.</li>
<li><strong>Choose an order, not a target:</strong> who presents first, who plays the responder in a wheel of misfortune, which scenario to run.</li>
<li><strong>The names stay in this page.</strong> Nothing is stored or sent; closing the page clears them.</li>
</ul>
</div>
<script type="module" src="name-wheel.js"></script>`,
}))

const toolsSection = `<section class="group" id="tools">
<h2>For facilitators</h2>
<div class="cards">
<article>
  <header><h4>Name wheel</h4></header>
  <p>Spin to choose who goes first among volunteers, the order of a round, or a scenario for a wheel of misfortune.</p>
  <nav><div class="link"><a href="tools/name-wheel.html">Open the name wheel</a></div></nav>
</article>
</div>
</section>`

// --- The index page ----------------------------------------------------------------------------

const footer = [
  version && `Version ${escape(version)}`,
  hasPdfs && '<a href="pdf/README.md">All PDF copies</a>',
  'Reference: Google\'s <a href="https://sre.google/sre-book/table-of-contents/">SRE book</a> and <a href="https://sre.google/workbook/table-of-contents/">SRE workbook</a>',
].filter(Boolean).join(' · ')
writeFileSync(join(OUT, 'index.html'), page({
  title: COURSE_TAGLINE,
  heading: 'Reliability, one session at a time',
  intro: 'Talks for every role, following Google\'s SRE methodology, and AI skills to put it into practice. Every session is 45 minutes.',
  body: `${curriculum}\n${skillsSection}\n${toolsSection}`,
  footer,
}))
if (version)
  writeFileSync(join(OUT, 'version.txt'), `${version}\n`)
console.log(`site/index.html: ${modules.length} module(s), ${ownTracks.length} organisation track(s), ${skills.length} skill(s)${version
  ? `, version ${version}`
  : ''}`)
