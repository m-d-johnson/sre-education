// Assemble the hosted site in site/ (npm run build:site):
//   - every module's own site/ folder (each module builds it first), in site/<module>/;
//   - an index page: the core SRE curriculum by track, then any organisation tracks, then the AI
//     skills by stage;
//   - a page for each AI skill, rendered from its Markdown, in site/skills/<name>/;
//   - the API in site/api/v1/ (scripts/api/), its docs page at site/api/, the "Who's who" page
//     (scripts/org-page.mjs), and a lookup tool on the index;
//   - llms.txt, a guide to the site for language models.
// Each module describes itself in its package.json under "sreEducation":
//   { track, order, title, status, sessions, singleRole?, links: [{ label, path, deck? }] }
// SRE_EDUCATION_VERSION (set by CI on main) is shown on the index and written to version.txt.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { BOOKS } from '../packages/slidev-theme-sre-education/utils/books.js'
import { apiAreas } from './api/areas.mjs'
import { API_BASE, API_VERSION, buildApi } from './api/registry.mjs'
import { byTrackAndOrder, componentText, CORE_TRACKS, COURSE, COURSE_TAGLINE, isFundamental, ORGANISATION, readAudiences, readJson, readModules, readSkillsIndex, ROOT, SKILL_STAGES, THEME_DIR, trackInfo, usage, withoutComments } from './lib.mjs'
import { publishForLanguageModels } from './llms.mjs'
import { orgPageBody } from './org-page.mjs'
import { illustrativeNote } from './org-views.mjs'
import { escape, page, renderedPath, renderMarkdown } from './site-html.mjs'
import { checkSiteLinks } from './site-links.mjs'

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
  const startHere = isFundamental({ meta })
    ? '<span class="tag start-here">Start here</span>'
    : ''
  return `<article${rolesAttr(moduleRoles)}>
  <header><h4><a href="${escape(dir)}/">${escape(meta.title ?? dir)}</a></h4><span class="tags">${startHere}<span class="tag ${escape(status)}">${escape(status)}</span></span></header>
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
    const about = trackInfo(track)?.description
    return cards.length
      ? `<div class="cards"><h3>${escape(track)}</h3>\n${about
        ? `<p class="track-about">${escape(about)}</p>\n`
        : ''}${cards.join('\n')}\n</div>`
      : ''
  }).join('\n')
}

const ownTracks = [
  ...new Set(modules.map(trackOf).filter(track => !CORE_TRACKS.includes(track))),
].sort()
const curriculum = `<section class="group" id="curriculum">
<h2>The SRE curriculum</h2>
<p>Google's site reliability engineering methodology, in 45-minute sessions. Start with the fundamentals, the basics everything else builds on; take the other tracks as your team needs them.</p>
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
<p>AI skills (for Claude Code, GitHub Copilot, Codex and ChatGPT) that put the practices into action, with your own data from Datadog and GitHub.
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
  // Without front matter or comments (the skills' shared-block markers would show as text).
  const text = withoutComments(readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, ''))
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
renderSkillPage('skills/IDEAS.md', { root: '..' })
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
for (const file of ['name-wheel.js', 'random-index.js', 'wheel-geometry.js'])
  cpSync(join(THEME_DIR, 'utils', file), join(OUT, 'tools', file))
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

// The JSON Schemas, for anyone (or any tool) validating what the API and sre-assignments.json hold.
cpSync('schemas', join(OUT, 'schemas'), { recursive: true })

// --- The API, its docs, the "Who's who" page and the lookup tool --------------------------------

const siteUrl = readJson(join(THEME_DIR, 'package.json')).slidev.defaults.siteUrl ?? ''
const { assignments, areas } = apiAreas({ modules })
// Broken data (a bad id, a reference to nothing) fails the build rather than publishing gaps.
for (const problem of assignments.problems)
  console.error(`ERROR sre-assignments: ${problem}`)
if (assignments.problems.length)
  process.exitCode = 1
const api = buildApi({
  out: OUT,
  areas,
  release: version || null,
  siteUrl,
  title: `${COURSE} API`,
})
const orgName = assignments.organisation?.name ?? ORGANISATION
const fictional = illustrativeNote(assignments)
const fictionalNotice = fictional
  ? `<p class="note"><strong>Illustrative data.</strong> ${escape(fictional.replace(/^Illustrative data: /, ''))}</p>`
  : ''
// The docs page lives at api/ (one level above v1/), so its links point into v1/.
writeFileSync(join(OUT, 'api', 'index.html'), page({
  title: `API · ${COURSE_TAGLINE}`,
  heading: `${COURSE} API`,
  intro: `Who covers what, who works where, and the curriculum itself, as JSON for people, scripts and AI tools. <a href="${API_VERSION}/openapi.json">OpenAPI description</a> · <a href="${API_VERSION}/index.json">Index</a> · <a href="${API_VERSION}/README.md">This page as Markdown</a>`,
  root: '..',
  body: `<div class="prose">${renderMarkdown(api.markdown.replace(/^# .+\n/m, ''), path => path.startsWith('../')
    ? path.slice(3)
    : `${API_VERSION}/${path}`)}</div>`,
}))

// The "Who's who" page: the directory by department and team, the chart, who covers what, downloads.
mkdirSync(join(OUT, 'org'), { recursive: true })
writeFileSync(join(OUT, 'org', 'index.html'), page({
  title: `${orgName}: who's who · ${COURSE_TAGLINE}`,
  heading: `${orgName}: who's who`,
  intro: 'Everyone by department and team, with their SRE and how to reach them. Also as <a href="../api/">an API</a>, and from <code>npm run org</code>.',
  root: '..',
  body: orgPageBody(assignments),
}))

// Hidden until the script runs: it reads the API, so without JavaScript the links stand in.
const sreFinder = `<section class="group" id="find-your-sre">
<h2>Find your SRE</h2>
<p>Each department has an SRE, from the SRE team, who can advise your team and, when you ask, review your work with you. Type a service, a team, a department or a person.
See <a href="org/">who's who</a> (the organisation chart and directory), or use the <a href="api/">API for scripts and AI tools</a>.</p>
${fictionalNotice}
<form class="finder" hidden>
<label for="sre-query">Service, team, department or person</label>
<input id="sre-query" list="sre-ids" autocomplete="off" spellcheck="false" placeholder="${escape([
  ...assignments.services.keys(),
].sort()[0] ?? 'a-service')}">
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
// Every answer is { data, meta }; this returns data, or null for a 404.
const get = path => fetch('${API_BASE}/org/' + path).then(response => response.ok ? response.json() : null).then(answer => answer && answer.data)
const kinds = [['services', 'service'], ['teams', 'team'], ['departments', 'department'], ['people', 'person']]
const lists = await Promise.all(kinds.map(([kind]) => get(kind + '.json'))).catch(() => null)
if (lists && lists.every(Boolean)) {
  const ids = Object.fromEntries(kinds.map(([kind], i) => [kind, new Set(lists[i].map(item => item.id))]))
  const anySre = lists[3].some(person => person.isSre)
  document.getElementById('sre-ids').innerHTML = kinds.flatMap(([kind, label], i) => lists[i].map(item => '<option value="' + esc(item.id) + '">' + label + ': ' + esc(item.name) + '</option>')).join('')
  const contact = p => [p.email && '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a>', p.phone && '<a href="tel:' + esc(p.phone.replace(/\\s/g, '')) + '">' + esc(p.phone) + '</a>'].filter(Boolean).join(' · ')
  const people = list => list.length
    ? list.map(p => '<strong>' + esc(p.name) + '</strong>' + (contact(p) ? ' (' + contact(p) + ')' : '')).join(' and ')
    : 'nobody listed yet'
  const names = refs => refs.length ? esc(refs.map(ref => ref.name).join(', ')) : 'none'
  const via = answer => answer.sreFrom === 'team' ? 'named by the team' : "the department's SRE" + (answer.sres.length > 1 ? 's' : '')
  const s = list => list.length > 1 ? 's' : ''
  // Find by id or by name (any case); ids are unique across kinds, so an id finds one thing.
  const all = kinds.flatMap(([kind], i) => lists[i].map(item => ({ kind, id: item.id, name: item.name })))
  const norm = text => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036F]/g, '').trim()
  const resolve = (query) => {
    const q = norm(query)
    const exact = all.filter(item => item.id === q || norm(item.name) === q)
    return { exact, close: exact.length ? [] : all.filter(item => norm(item.name).includes(q) || item.id.includes(q)).slice(0, 6) }
  }
  const show = async (query) => {
    if (!query.trim()) { result.textContent = ''; return }
    const { exact, close } = resolve(query)
    if (!exact.length) {
      result.innerHTML = !anySre
        ? 'No SREs are listed yet.'
        : close.length
          ? 'Did you mean ' + close.map(item => '<button type="button" class="pick" data-id="' + esc(item.id) + '">' + esc(item.name) + '</button>').join(', ') + '?'
          : 'Nothing called <code>' + esc(query.trim()) + "</code> is listed. Check the spelling, or ask in your department's channel."
      for (const button of result.querySelectorAll('.pick'))
        button.addEventListener('click', () => { input.value = button.dataset.id; show(button.dataset.id) })
      return
    }
    const { kind, id } = exact[0]
    let a
    try {
      a = await get(kind + '/' + encodeURIComponent(id) + '.json')
    }
    catch { a = null }
    if (!a) { result.textContent = 'That lookup failed. Try again, or use the API.'; return }
    if (kind === 'services')
      result.innerHTML = '<p>The SRE' + s(a.sres) + ' for <code>' + esc(id) + '</code>: ' + people(a.sres) + ', ' + via(a) + '.</p><p class="meta">From its team, ' + esc(a.team.name) + ', in the ' + esc(a.department.name) + ' department.</p>'
    else if (kind === 'teams')
      result.innerHTML = '<p>The SRE' + s(a.sres) + ' for the ' + esc(a.name) + ' team: ' + people(a.sres) + ', ' + via(a) + '.</p><p class="meta">Department: ' + esc(a.department.name) + '. People: ' + names(a.people) + '. Services: ' + names(a.services) + '.</p>'
    else if (kind === 'departments')
      result.innerHTML = '<p>The SRE' + s(a.sres) + ' for the ' + esc(a.name) + ' department: ' + people(a.sres) + '.</p><p class="meta">Teams: ' + names(a.teams) + '.</p>'
    else if (a.isSre) {
      const sre = await get('sres/' + encodeURIComponent(id) + '.json').catch(() => null)
      if (!sre) { result.textContent = 'That lookup failed. Try again, or use the API.'; return }
      result.innerHTML = '<p>' + people([a]) + (a.title ? ', ' + esc(a.title) : '') + ', is the SRE for:</p><ul><li>Departments: ' + names(sre.covers.departments) + '</li><li>Teams: ' + names(sre.covers.teams) + '</li><li>Services: ' + names(sre.covers.services) + '</li></ul>'
    }
    else
      result.innerHTML = '<p>' + people([a]) + (a.title ? ', ' + esc(a.title) : '') + '.</p><p class="meta">In the ' + esc(a.team.name) + ' team, ' + esc(a.department.name) + ' department. Their SRE' + s(a.sres) + ': ' + people(a.sres) + '.</p>'
    const url = new URL(location.href)
    url.searchParams.set('sre', id)
    history.replaceState(null, '', url)
  }
  form.addEventListener('submit', (event) => { event.preventDefault(); show(input.value) })
  form.hidden = false
  const wanted = new URL(location.href).searchParams.get('sre')
  if (wanted) { input.value = wanted; show(wanted) }
  else if (!anySre) result.textContent = 'No SREs are listed yet.'
}
</script>`

const toolsSection = `<section class="group" id="tools">
<h2>Tools</h2>
<div class="cards"><h3>For teams and facilitators</h3>
<article>
  <header><h4>Who's who</h4></header>
  <p>The organisation chart, a directory with emails and telephone numbers, and which SRE covers each team, department and service.</p>
  <nav aria-label="Who's who"><div class="link"><a href="org/">Open who's who</a></div></nav>
</article>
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

// The NotGoogle callout's own words, from the component, as the decks show it.
const notGoogle = `<p class="note">${escape(componentText().notGoogle.full)}</p>`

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
      ? \`Showing \${count('#curriculum .link[data-roles]:not([hidden]), #beyond-the-core .link[data-roles]:not([hidden])')} sessions and \${count('#ai-skills article:not([hidden])')} skills for \${label}.\`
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
  '<a href="org/">Who\'s who</a>',
  '<a href="api/">API</a>',
  '<a href="llms.txt">llms.txt</a>',
  `References: Google's ${Object.values(BOOKS).map(book => `<a href="${book.toc}">${escape(book.name)}</a>`).join(', ')}`,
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
// For language models: Markdown copies of the pages, llms.txt and llms-full.txt.
publishForLanguageModels({
  out: OUT,
  modules,
  skills,
  audiences,
  assignments,
  apiMarkdown: api.markdown,
  siteUrl,
  repository,
  tagline: COURSE_TAGLINE,
})
// Every link in the pages written here, the Markdown copies and llms.txt must resolve.
const brokenLinks = checkSiteLinks(OUT, siteUrl)
for (const { file, link } of brokenLinks)
  console.error(`ERROR site/${file}: ${link} doesn't lead to a file the site publishes`)
if (brokenLinks.length)
  process.exitCode = 1
console.log(`site/index.html: ${modules.length} module(s), ${ownTracks.length} organisation track(s), ${skills.length} skill(s)${version
  ? `, version ${version}`
  : ''}`)
