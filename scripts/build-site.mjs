// Assemble the hosted site in site/ (npm run build:site):
//   - every module's own site/ folder (each module builds it first), in site/<module>/;
//   - an index page: the core SRE curriculum by track, then any organisation tracks, then the AI
//     skills by stage;
//   - a page for each AI skill, rendered from its Markdown, in site/skills/<name>/;
//   - the SRE assignments API in site/api/ (scripts/sre-api.mjs), its docs page, and a lookup tool
//     on the index;
//   - llms.txt, a guide to the site for language models.
// Each module describes itself in its package.json under "sreEducation":
//   { track, order, title, status, sessions, singleRole?, links: [{ label, path, deck? }] }
// SRE_EDUCATION_VERSION (set by CI on main) is shown on the index and written to version.txt.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { byTrackAndOrder, CORE_TRACKS, COURSE, COURSE_TAGLINE, ORGANISATION, readAudiences, readJson, readModules, readSkillsIndex, ROOT, SKILL_STAGES, THEME_DIR, usage } from './lib.mjs'
import { escape, page, renderedPath, renderMarkdown } from './site-html.mjs'
import { buildSreApi, llmsTxt } from './sre-api.mjs'

process.chdir(ROOT)

const OUT = 'site'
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

// Who each session and skill is for, so the index can filter by role. Material that no role
// lists (an organisation's own modules, until they're added to audiences.json) shows for everyone.
const audiences = readAudiences()
function rolesAttr(roles) {
  return roles.length
    ? ` data-roles="${escape(roles.join(' '))}"`
    : ''
}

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
    // Sessions are tagged with their roles; other links (a worksheet) follow their module's card.
    const roles = link.path.startsWith('session-')
      ? audiences.rolesOf('sessions', `${dir}/${link.path.replace(/\/$/, '')}`)
      : []
    return `<div class="link"${rolesAttr(roles)}><a href="${escape(`${dir}/${link.path}`)}">${escape(link.label)}</a>${pdfLink}</div>`
  }).join('')
  const moduleRoles = [
    ...new Set((meta.links ?? [])
      .flatMap(link => audiences.rolesOf('sessions', `${dir}/${link.path.replace(/\/$/, '')}`))),
  ]
  const status = meta.status ?? 'placeholder'
  return `<article${rolesAttr(moduleRoles)}>
  <header><h4>${escape(meta.title ?? dir)}</h4><span class="tag ${escape(status)}">${escape(status)}</span></header>
  <p>${escape(pkg.description ?? '')}</p>
  <p class="meta">${meta.sessions
    ? `${meta.sessions} × 45 minutes`
    : ''}</p>
  <nav aria-label="${escape(meta.title ?? dir)}: sessions">${links}</nav>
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

const skills = readSkillsIndex(readFileSync('skills/README.md', 'utf8')).rows

function skillCard(skill) {
  return `<article${rolesAttr(audiences.rolesOf('skills', skill.name))}>
  <header><h4>${escape(skill.name)}</h4><span class="tag">${escape(skill.version)}</span></header>
  <p>${escape(skill.what)}</p>
  <p class="meta">Try: ${escape(skill.trySaying)}</p>
  <nav aria-label="${escape(skill.name)}"><div class="link"><a href="skills/${escape(skill.name)}/">How to use it</a></div></nav>
</article>`
}

const skillsSection = `<section class="group" id="ai-skills">
<h2>AI skills for SRE practice</h2>
<p>Claude Code skills that put the practices into action, with your own data from Datadog and GitHub.
<a href="skills/">How to install and use them</a>.</p>
${Object.entries(SKILL_STAGES).map(([stage, heading]) => {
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
  // Other files a skill ships (a scope file, a sample config) are served as they are.
  for (const file of readdirSync(dir, { recursive: true }).filter(name => /\.(?:ya?ml|json|txt)$/.test(name)))
    cpSync(join(dir, file), join(OUT, dir, file))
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

// --- SRE assignments: the API, its docs and the lookup tool ------------------------------------

const siteUrl = readJson(join(THEME_DIR, 'package.json')).slidev.defaults.siteUrl ?? ''
const api = buildSreApi(OUT, {
  siteUrl,
  version,
  course: COURSE,
  organisation: ORGANISATION,
})
writeFileSync(join(OUT, 'api', 'index.html'), page({
  title: `SRE assignments API · ${COURSE_TAGLINE}`,
  heading: 'SRE assignments API',
  intro: 'Which SRE each service and team has, as JSON, for people, scripts and AI tools. <a href="openapi.json">OpenAPI description</a> · <a href="README.md">This page as Markdown</a>',
  root: '..',
  body: `<div class="prose">${renderMarkdown(api.markdown.replace(/^# .+\n/m, ''), path => path)}</div>`,
}))

// Hidden until the script runs: it reads the API, so without JavaScript the docs link stands in.
const sreFinder = `<section class="group" id="find-your-sre">
<h2>Find your SRE</h2>
<p>Each department has an SRE, from the SRE team, who can advise your team and, when you ask, review your work with you. Type a service, a team, a department or an SRE.
Also as an <a href="api/">API for scripts and AI tools</a>.</p>
<form class="finder" hidden>
<label for="sre-query">Service, team, department or SRE</label>
<input id="sre-query" list="sre-ids" autocomplete="off" spellcheck="false" placeholder="${escape(api.ids.services[0] ?? 'quote-api')}">
<datalist id="sre-ids"></datalist>
<button type="submit">Find</button>
<div id="sre-result" class="result" aria-live="polite"></div>
</form>
</section>`

const SRE_FINDER_SCRIPT = `<script type="module">
const form = document.querySelector('.finder')
const input = document.getElementById('sre-query')
const result = document.getElementById('sre-result')
const esc = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const get = path => fetch('api/sre/' + path).then(response => response.ok ? response.json() : null)
const map = await get('map.json').catch(() => null)
if (map) {
  const kinds = [['services', 'service'], ['teams', 'team'], ['departments', 'department'], ['sres', 'SRE']]
  document.getElementById('sre-ids').innerHTML = kinds.flatMap(([kind, label]) => Object.keys(map[kind]).map(id => '<option value="' + esc(id) + '">' + label + '</option>')).join('')
  const people = list => list.length
    ? list.map(sre => '<strong>' + esc(sre.name ?? sre.id) + '</strong>' + (sre.contact ? ' (' + esc(sre.contact) + ')' : '')).join(' and ')
    : 'nobody listed yet'
  const via = { service: 'named by the service itself', team: 'named by the team', department: "the department's SRE" }
  const list = items => items.length ? esc(items.join(', ')) : 'none'
  const show = async (query) => {
    const id = query.trim().toLowerCase()
    if (!id) { result.textContent = ''; return }
    const kind = kinds.find(([key]) => id in map[key])?.[0]
    if (!kind) {
      result.innerHTML = Object.keys(map.sres).length
        ? 'Nothing called <code>' + esc(id) + "</code> is listed. Check the spelling, or ask in your department's channel."
        : 'No SREs are listed yet.'
      return
    }
    const answer = await get(kind + '/' + encodeURIComponent(id) + '.json')
    if (!answer) { result.textContent = 'That lookup failed. Try again, or use the API.'; return }
    if (kind === 'services')
      result.innerHTML = '<p>The SRE for <code>' + esc(id) + '</code>: ' + people(answer.sres) + ', ' + via[answer.from] + '.</p><p class="meta">Owned by the ' + esc(answer.team) + ' team, in the ' + esc(answer.department) + ' department.</p>'
    else if (kind === 'teams')
      result.innerHTML = '<p>The SRE for the <code>' + esc(id) + '</code> team: ' + people(answer.sres) + ', ' + via[answer.from] + '.</p><p class="meta">Department: ' + esc(answer.department) + '. Services: ' + list(answer.services) + '.</p>'
    else if (kind === 'departments')
      result.innerHTML = '<p>The SRE for the <code>' + esc(id) + '</code> department: ' + people(answer.sres) + '.</p><p class="meta">Teams: ' + list(answer.teams) + '.</p>'
    else
      result.innerHTML = '<p>' + people([answer.sre]) + ' is the SRE for:</p><ul><li>Departments: ' + list(answer.departments) + '</li><li>Teams: ' + list(answer.teams) + '</li><li>Services: ' + list(answer.services) + '</li></ul>'
    const url = new URL(location.href)
    url.searchParams.set('sre', id)
    history.replaceState(null, '', url)
  }
  form.addEventListener('submit', (event) => { event.preventDefault(); show(input.value) })
  form.hidden = false
  const wanted = new URL(location.href).searchParams.get('sre')
  if (wanted) { input.value = wanted; show(wanted) }
  else if (!Object.keys(map.sres).length) result.textContent = 'No SREs are listed yet.'
}
</script>`

const toolsSection = `<section class="group" id="tools">
<h2>For facilitators</h2>
<div class="cards"><h3>Tools</h3>
<article>
  <header><h4>Name wheel</h4></header>
  <p>Spin to choose who goes first among volunteers, the order of a round, or a scenario for a wheel of misfortune.</p>
  <nav aria-label="Name wheel"><div class="link"><a href="tools/name-wheel.html">Open the name wheel</a></div></nav>
</article>
</div>
</section>`

// --- Filtering by role ---------------------------------------------------------------------------

// Hidden until the script runs, so without JavaScript the page simply shows everything.
const roleFilter = `<div class="audience" hidden>
<label for="role">Show what's for</label>
<select id="role">
<option value="">Everyone: show everything</option>
${audiences.roles.map(role => `<option value="${escape(role.id)}">${escape(role.label)}</option>`).join('\n')}
</select>
<p id="role-status" class="meta" aria-live="polite"></p>
</div>`

const notGoogle = `<p class="note">${escape(ORGANISATION)} isn't Google. Our scale, our teams and our needs are different, so the numbers and the details will differ. The principles are the same, and they're what we take from Google's books.</p>`

const ROLE_FILTER_SCRIPT = `<script>
(() => {
  const box = document.querySelector('.audience')
  const select = document.getElementById('role')
  const status = document.getElementById('role-status')
  const tagged = [...document.querySelectorAll('[data-roles]')]
  const show = (role) => {
    for (const el of tagged)
      el.hidden = Boolean(role) && !el.dataset.roles.split(' ').includes(role)
    // Hide a track or stage heading, and a whole section, when nothing in it is left.
    for (const group of document.querySelectorAll('.cards'))
      group.hidden = ![...group.querySelectorAll('article')].some(card => !card.hidden)
    for (const section of document.querySelectorAll('section.group')) {
      const cards = [...section.querySelectorAll('article')]
      if (cards.length)
        section.hidden = !cards.some(card => !card.hidden)
    }
    const count = selector => document.querySelectorAll(selector).length
    const label = select.selectedOptions[0].textContent
    status.textContent = role
      ? \`Showing \${count('#curriculum .link[data-roles]:not([hidden])')} sessions and \${count('#ai-skills article:not([hidden])')} skills for \${label}.\`
      : 'Showing everything.'
    const url = new URL(location.href)
    if (role) url.searchParams.set('for', role)
    else url.searchParams.delete('for')
    history.replaceState(null, '', url)
  }
  const wanted = new URL(location.href).searchParams.get('for')
  if (wanted && [...select.options].some(option => option.value === wanted))
    select.value = wanted
  select.addEventListener('change', () => show(select.value))
  box.hidden = false
  show(select.value)
})()
</script>`

// --- The index page ----------------------------------------------------------------------------

const footer = [
  version && `Version ${escape(version)}`,
  hasPdfs && '<a href="pdf/README.md">All PDF copies</a>',
  '<a href="api/">SRE assignments API</a>',
  '<a href="llms.txt">llms.txt</a>',
  'Reference: Google\'s <a href="https://sre.google/sre-book/table-of-contents/">SRE book</a> and <a href="https://sre.google/workbook/table-of-contents/">SRE workbook</a>',
].filter(Boolean).join(' · ')
writeFileSync(join(OUT, 'index.html'), page({
  title: COURSE_TAGLINE,
  heading: 'Reliability, one session at a time',
  intro: 'Talks for every role, following Google\'s SRE methodology, and AI skills to put it into practice. Every session is 45 minutes.',
  body: `${roleFilter}\n${notGoogle}\n${sreFinder}\n${curriculum}\n${skillsSection}\n${toolsSection}\n${ROLE_FILTER_SCRIPT}\n${SRE_FINDER_SCRIPT}`,
  footer,
}))
if (version)
  writeFileSync(join(OUT, 'version.txt'), `${version}\n`)
writeFileSync(join(OUT, 'llms.txt'), llmsTxt({
  course: COURSE,
  tagline: COURSE_TAGLINE,
  organisation: ORGANISATION,
  modules: modules.filter(module => module.meta.track).sort(byTrackAndOrder),
  skills,
  api,
}))
console.log(`site/index.html: ${modules.length} module(s), ${ownTracks.length} organisation track(s), ${skills.length} skill(s)${version
  ? `, version ${version}`
  : ''}`)
