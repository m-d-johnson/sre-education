import { asList, plural } from './lib.mjs'
// The site's "Who's who" page (site/org/), from sre-assignments.json: a directory grouped by
// department and then team, the organisation chart, who covers what, and downloads.
//
// The directory works without JavaScript (everything is shown). With it, a toolbar appears: search
// across names, titles, teams, services, emails and numbers; department filters with live counts;
// copy buttons; and the search kept in the address (?q=, ?dept=) so a filtered view can be shared.
import { byRoleThenName, directory, illustrativeNote, isManager } from './org-views.mjs'
import { escape } from './site-html.mjs'

const list = asList
const initials = name => name.split(/\s+/).filter(Boolean).map(part => part[0]).filter((_, i, all) => i === 0 || i === all.length - 1).join('').toUpperCase()
function sreLinks(people) {
  return people.length
    ? people.map(person => person.email
        ? `<a href="mailto:${escape(person.email)}">${escape(person.name)}</a>`
        : escape(person.name)).join(' and ')
    : '<span class="muted">none listed</span>'
}

function personItem(person, searchText) {
  const badges = [
    isManager(person) && '<span class="badge">Manager</span>',
    person.isSre && '<span class="badge sre">SRE</span>',
  ].filter(Boolean).join(' ')
  const email = person.email
    ? `<span class="contact-line"><a class="email" href="mailto:${escape(person.email)}" title="${escape(person.email)}">${escape(person.email)}</a><button type="button" class="copy" data-copy="${escape(person.email)}" aria-label="Copy ${escape(person.name)}'s email address" hidden>Copy</button></span>`
    : ''
  const phone = person.phone
    ? `<span class="contact-line"><a class="phone" href="tel:${escape(person.phone.replace(/\s/g, ''))}">${escape(person.phone)}</a></span>`
    : ''
  return `<li class="person" id="person-${escape(person.id)}" data-search="${escape(searchText.toLowerCase())}">
  <span class="avatar${person.isSre
    ? ' is-sre'
    : ''}" aria-hidden="true">${escape(initials(person.name))}</span>
  <div class="who">
    <p class="name"><span data-hl>${escape(person.name)}</span>${badges
      ? ` ${badges}`
      : ''}</p>
    ${person.title
      ? `<p class="title" data-hl>${escape(person.title)}</p>`
      : ''}
    <p class="contact">${email}${phone}</p>
  </div>
</li>`
}

/** The directory: departments, each with its SRE and teams; each team with its SRE, people and services. */
function directoryHtml(assignments) {
  const { departments, teams, services, sres, sreOf } = assignments
  const everyone = directory(assignments)
  const sorted = members => [...members].sort(byRoleThenName)
  const sections = [
    ...departments.values(),
  ].map((department) => {
    const departmentTeams = [
      ...teams.values(),
    ].filter(team => team.department === department.id)
    const departmentSres = list(department.sre).filter(id => sres.has(id)).map(id => everyone.find(person => person.id === id))
    const headcount = everyone.filter(person => person.department === department.id).length
    const cards = departmentTeams.map((team) => {
      const { sres: ids, from } = sreOf.team(team.id)
      const teamSres = ids.map(id => everyone.find(person => person.id === id))
      const teamServices = [
        ...services.values(),
      ].filter(service => service.team === team.id)
      const members = sorted(everyone.filter(person => person.team === team.id))
      const context = [
        team.name,
        department.name,
        ...teamServices.flatMap(service => [service.id, service.name ?? '']),
      ].join(' ')
      return `<article class="team${team.id === assignments.sreTeam
        ? ' is-sre-team'
        : ''}" id="team-${escape(team.id)}" data-team="${escape(team.id)}" data-search="${escape(`${context} ${teamSres.map(sre => sre?.name ?? '').join(' ')}`.toLowerCase())}">
  <header>
    <h4 data-hl>${escape(team.name)}</h4>
    <span class="count">${plural(members.length, 'person', 'people')}</span>
  </header>
  ${team.id === assignments.sreTeam
    ? '<p class="team-sre">The SRE team: every SRE is here.</p>'
    : `<p class="team-sre"><span class="label">SRE</span> ${sreLinks(teamSres)}${from === 'team'
      ? ' <span class="muted">(the team\'s own)</span>'
      : ''}</p>`}
  <ul class="people">
${members.map(person => personItem(person, `${person.name} ${person.title ?? ''} ${person.email ?? ''} ${person.phone ?? ''} ${person.phone?.replace(/\s/g, '') ?? ''} ${person.isSre
  ? 'sre'
  : ''} ${context}`)).join('\n')}
  </ul>
  ${teamServices.length
    ? `<p class="services"><span class="label">Services</span> ${teamServices.map(service => `<code title="${escape(service.name ?? '')}">${escape(service.id)}</code>`).join(' ')}</p>`
    : ''}
</article>`
    }).join('\n')
    return `<section class="department" id="dept-${escape(department.id)}" data-dept="${escape(department.id)}" aria-labelledby="dept-${escape(department.id)}__name">
  <header class="department-head">
    <h3 id="dept-${escape(department.id)}__name">${escape(department.name)}</h3>
    <p><span class="label">SRE</span> ${sreLinks(departmentSres)}${department.channel
      ? ` · <span class="label">Ask in</span> <code>${escape(department.channel)}</code>`
      : ''} · <span class="tally">${plural(departmentTeams.length, 'team')}, ${plural(headcount, 'person', 'people')}</span></p>
  </header>
  <div class="teams">
${cards}
  </div>
</section>`
  }).join('\n')

  const chips = [
    `<button type="button" class="chip" data-dept="" aria-pressed="true">All <span class="n">${everyone.length}</span></button>`,
    ...[
      ...departments.values(),
    ].map(department => `<button type="button" class="chip" data-dept="${escape(department.id)}" aria-pressed="false">${escape(department.name)} <span class="n">${everyone.filter(person => person.department === department.id).length}</span></button>`),
  ].join('')

  return `<div class="dir-tools" role="search" hidden>
  <div class="search">
    <label for="who">Search</label>
    <span class="field"><input id="who" type="search" autocomplete="off" spellcheck="false" placeholder="A name, title, team, service, email or number" aria-describedby="who-count"><kbd aria-hidden="true" title="Press / to search">/</kbd></span>
    <p id="who-count" class="count" aria-live="polite"></p>
  </div>
  <div class="chips" role="group" aria-label="Show one department">${chips}</div>
</div>
<div id="dir-empty" class="empty" hidden>
  <p><strong>No one matches.</strong> Try part of a name, a team, a service such as <code>${escape([
    ...services.keys(),
  ][0] ?? 'ticket-api')}</code>, or a department.</p>
  <button type="button" class="reset">Clear the search</button>
</div>
${sections}
<p id="copied" class="sr-only" aria-live="polite"></p>`
}

/**
 * The organisation chart, as HTML that wraps to any width: the organisation, a card per department
 * (with its SREs), and each team as a branch, with its manager, headcount and any SRE of its own.
 * Every department and team links to its place in the directory.
 */
function orgChartHtml(assignments) {
  const { departments, teams, sres } = assignments
  const everyone = directory(assignments)
  const name = assignments.organisation?.name ?? 'The organisation'
  const sreChip = id => `<span class="sre-chip"><span class="avatar sm is-sre" aria-hidden="true">${escape(initials(sres.get(id)?.name ?? id))}</span>${escape(sres.get(id)?.name ?? id)}</span>`
  const cards = [
    ...departments.values(),
  ].map((department) => {
    const departmentTeams = [
      ...teams.values(),
    ].filter(team => team.department === department.id)
    const ids = list(department.sre).filter(id => sres.has(id))
    const headcount = everyone.filter(person => person.department === department.id).length
    const branches = departmentTeams.map((team) => {
      const members = everyone.filter(person => person.team === team.id)
      const manager = members.find(isManager)
      const own = list(team.sre).filter(id => sres.has(id))
      return `<li class="node${team.id === assignments.sreTeam
        ? ' is-sre-team'
        : ''}"><a href="#team-${escape(team.id)}">${escape(team.name)}</a>
<span class="meta">${manager
  ? `${escape(manager.name)} · `
  : ''}${plural(members.length, 'person', 'people')}${team.id === assignments.sreTeam
  ? ' · every SRE'
  : ''}</span>${own.length
  ? `<span class="own">Own SRE: ${own.map(id => escape(sres.get(id).name)).join(' and ')}</span>`
  : ''}</li>`
    }).join('\n')
    return `<li class="dept-card">
<div class="dept-box">
  <a class="dept-name" href="#dept-${escape(department.id)}">${escape(department.name)}</a>
  <span class="meta">${plural(departmentTeams.length, 'team')} · ${plural(headcount, 'person', 'people')}</span>
  <span class="dept-sres"><span class="label">SRE</span> ${ids.length
    ? ids.map(sreChip).join(' ')
    : '<span class="muted">none listed</span>'}</span>
</div>
<ul class="branch" aria-label="${escape(department.name)}: teams">
${branches}
</ul>
</li>`
  }).join('\n')
  return `<figure class="orgchart" aria-labelledby="chart-title">
<div class="root"><strong>${escape(name)}</strong><span class="meta">${plural(departments.size, 'department')} · ${plural(teams.size, 'team')} · ${plural(everyone.length, 'person', 'people')}</span></div>
<ul class="depts">
${cards}
</ul>
</figure>`
}

/**
 * Who covers what: a card per SRE (what they cover, and how to reach them), then every service
 * with its team, department and SRE, in a table you can search.
 */
function coverageHtml(assignments) {
  const { departments, teams, services, sres, sreOf, responsibilities } = assignments
  const everyone = directory(assignments)
  const person = id => everyone.find(entry => entry.id === id)
  const sreNames = ids => ids.length
    ? ids.map(id => person(id)).map(p => p?.email
        ? `<a href="mailto:${escape(p.email)}">${escape(p.name)}</a>`
        : escape(p?.name ?? '')).join(' and ')
    : '<span class="muted">none listed</span>'
  const cards = [
    ...sres.keys(),
  ].map(person).sort(byRoleThenName).map((sre) => {
    const covers = responsibilities(sre.id)
    const teamChips = covers.teams.map((id) => {
      const team = teams.get(id)
      const own = list(team.sre).includes(sre.id)
      return `<a class="pill${own
        ? ' own'
        : ''}" href="#team-${escape(id)}">${escape(team.name)}${own
        ? ' <span class="tag-own">team\'s own</span>'
        : ''}</a>`
    }).join(' ')
    const departmentChips = covers.departments.map((id) => {
      const others = list(departments.get(id).sre).filter(other => other !== sre.id && sres.has(other))
      return `<a class="pill" href="#dept-${escape(id)}">${escape(departments.get(id).name)}${others.length
        ? ` <span class="shared">shared with ${others.map(other => escape(sres.get(other).name)).join(' and ')}</span>`
        : ''}</a>`
    }).join(' ')
    return `<article class="sre-card" id="sre-${escape(sre.id)}">
<header>
  <span class="avatar is-sre" aria-hidden="true">${escape(initials(sre.name))}</span>
  <div class="who">
    <h3>${escape(sre.name)}</h3>
    <p class="title">${escape(sre.title ?? 'SRE')}</p>
    <p class="contact">${sre.email
      ? `<a href="mailto:${escape(sre.email)}" title="${escape(sre.email)}">${escape(sre.email)}</a>`
      : ''}${sre.phone
      ? ` <a class="phone" href="tel:${escape(sre.phone.replace(/\s/g, ''))}">${escape(sre.phone)}</a>`
      : ''}</p>
  </div>
</header>
<p class="load"><strong>${covers.departments.length}</strong> ${covers.departments.length === 1
  ? 'department'
  : 'departments'} · <strong>${covers.teams.length}</strong> ${covers.teams.length === 1
  ? 'team'
  : 'teams'} · <strong>${covers.services.length}</strong> ${covers.services.length === 1
  ? 'service'
  : 'services'}</p>
${covers.departments.length
  ? `<p class="label">Departments</p><p class="pills">${departmentChips}</p>`
  : ''}
${covers.teams.length
  ? `<p class="label">Teams</p><p class="pills">${teamChips}</p>`
  : ''}
${covers.services.length
  ? `<details><summary>${plural(covers.services.length, 'service')}</summary><p class="pills">${covers.services.map(id => `<code>${escape(id)}</code>`).join(' ')}</p></details>`
  : ''}
</article>`
  }).join('\n')

  const rows = [
    ...services.values(),
  ].sort((a, b) => a.id.localeCompare(b.id)).map((service) => {
    const team = teams.get(service.team)
    const department = departments.get(team?.department)
    const { sres: ids, from } = sreOf.service(service.id)
    const search = [
      service.id,
      service.name,
      team?.name,
      department?.name,
      ...ids.map(id => sres.get(id)?.name),
    ].join(' ').toLowerCase()
    return `<tr data-search="${escape(search)}">
<td data-label="Service"><code>${escape(service.id)}</code>${service.name
  ? `<span class="muted"> ${escape(service.name)}</span>`
  : ''}</td>
<td data-label="Team"><a href="#team-${escape(service.team)}">${escape(team?.name ?? service.team)}</a></td>
<td data-label="Department">${escape(department?.name ?? '')}</td>
<td data-label="SRE">${sreNames(ids)}${from === 'team'
  ? ' <span class="tag-own">team\'s own</span>'
  : ''}</td>
</tr>`
  }).join('\n')

  return `<div class="sre-cards">
${cards}
</div>
<h3 class="sub" id="services-title">Every service and its SRE</h3>
<p class="muted">A service's SRE is its team's: the team's own SRE where it names one, otherwise its department's.</p>
<div class="svc-tools" hidden>
  <label for="svc">Find a service</label>
  <input id="svc" type="search" autocomplete="off" spellcheck="false" placeholder="A service, team, department or SRE" aria-describedby="svc-count">
  <span id="svc-count" class="muted" aria-live="polite"></span>
</div>
<table class="svc-table" aria-labelledby="services-title">
<thead><tr><th scope="col">Service</th><th scope="col">Team</th><th scope="col">Department</th><th scope="col">SRE</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>`
}

// Each download: its address relative to this page, what it is, and what it's for.
const EXPORTS = '../api/v1/org/exports'
const DOWNLOADS = [
  [`${EXPORTS}/directory.csv`, 'Directory', 'CSV, for a spreadsheet'],
  [`${EXPORTS}/directory.vcf`, 'Directory', 'vCards, for a contacts app'],
  [`${EXPORTS}/org-chart.mmd`, 'Organisation chart', 'Mermaid, for Markdown and wikis'],
  [`${EXPORTS}/org-chart.excalidraw`, 'Organisation chart', 'Excalidraw, to edit at excalidraw.com'],
  [`${EXPORTS}/mappings.csv`, 'Who covers what', 'CSV'],
  ['../api/v1/org/mappings.json', 'Who covers what', 'JSON, from the API'],
]

const CSS = `
  .page-nav { display: flex; flex-direction: row; flex-wrap: wrap; gap: .4rem; margin: 1rem 0 0; padding-top: 0; border-top: 0; }
  .page-nav a { padding: .35rem .8rem; border-radius: 99px; background: var(--sre-paper); border: 1px solid var(--sre-line); text-decoration: none; font-weight: 600; font-size: .9rem; }
  .page-nav a:hover { border-color: var(--sre-primary); }
  .org > section { margin-top: 2.2rem; }
  .org h2 { font-size: 1.5rem; color: var(--sre-ink); letter-spacing: -.02em; margin: 0 0 .3rem; }
  .org .lead-in { color: var(--sre-muted); margin: 0 0 1rem; max-width: 46rem; }
  .muted { color: var(--sre-muted); }
  .label { font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--sre-muted); margin-right: .2rem; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  /* The toolbar stays in view while the directory scrolls, and each department's heading sticks
     just below it, so you always know where you are. JavaScript sets --tools-h to its height. */
  .dir-tools { position: sticky; top: 0; z-index: 6; display: grid; gap: .55rem; padding: .7rem 1rem .6rem; margin: 0 -1rem 1rem;
               background: var(--sre-surface); border-bottom: 1px solid var(--sre-line); box-shadow: 0 6px 12px -10px rgb(15 27 45 / 35%); }
  .dir-tools .search { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .8rem; }
  .dir-tools label { font-weight: 650; color: var(--sre-ink); }
  .dir-tools .field { position: relative; flex: 1 1 20rem; max-width: 36rem; display: flex; }
  .dir-tools input { flex: 1; font: inherit; min-height: 2.6rem; padding: .45rem 2.4rem .45rem .8rem; border: 1px solid var(--sre-muted); border-radius: 8px; background: var(--sre-paper); color: var(--sre-text); }
  .dir-tools kbd { position: absolute; right: .6rem; top: 50%; transform: translateY(-50%); font: 600 .75rem/1 ui-monospace, monospace; color: var(--sre-muted); border: 1px solid var(--sre-line); border-radius: 4px; padding: .2rem .35rem; }
  .dir-tools input:focus-visible, .chip:focus-visible, .copy:focus-visible, .reset:focus-visible, .org a:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; }
  .dir-tools input:not(:placeholder-shown) + kbd { display: none; }
  .chips { display: flex; gap: .4rem; overflow-x: auto; padding-bottom: .15rem; scrollbar-width: thin; }
  .chip { flex: none; font: inherit; font-size: .85rem; font-weight: 600; min-height: 2.25rem; padding: .25rem .75rem; border-radius: 99px; border: 1px solid var(--sre-line); background: var(--sre-paper); color: var(--sre-text); cursor: pointer; }
  .chip .n { font-weight: 700; color: var(--sre-muted); margin-left: .15rem; }
  .chip[aria-pressed="true"] { background: var(--sre-primary); border-color: var(--sre-primary); color: var(--sre-on-primary); }
  .chip[aria-pressed="true"] .n { color: var(--sre-on-primary); }
  .chip:disabled { opacity: .45; cursor: default; }
  .dir-tools .count { margin: 0; font-size: .85rem; color: var(--sre-muted); }

  .department { margin: 0 0 2rem; scroll-margin-top: var(--tools-h, 0px); }
  .department-head { position: sticky; top: var(--tools-h, 0px); z-index: 5; display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem 1rem; padding: .55rem 0 .5rem; margin-bottom: .9rem; border-bottom: 2px solid var(--sre-primary); background: var(--sre-surface); }
  .department-head h3 { margin: 0; font-size: 1.25rem; color: var(--sre-ink); letter-spacing: -.01em; }
  .department-head p { margin: 0; font-size: .9rem; }
  .department-head code, .services code { background: var(--sre-primary-soft); color: var(--sre-primary-strong); padding: .05rem .4rem; border-radius: 4px; font-size: .8rem; }
  .tally { color: var(--sre-muted); }

  /* Columns pack cards of different heights without gaps; reading order runs down each column. */
  .teams { columns: 21rem; column-gap: 1rem; }
  .team { display: block; break-inside: avoid; margin: 0 0 1rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-top: 3px solid var(--sre-primary); border-radius: var(--radius); box-shadow: var(--shadow); padding: .9rem 1rem .8rem; scroll-margin-top: calc(var(--tools-h, 0px) + 3.5rem); }
  .team.is-sre-team { border-top-color: var(--sre-accent); }
  .team header { display: flex; justify-content: space-between; align-items: baseline; gap: .5rem; }
  .team h4 { margin: 0; font-size: 1.05rem; color: var(--sre-ink); }
  .team .count { font-size: .8rem; color: var(--sre-muted); white-space: nowrap; }
  .team-sre { margin: .3rem 0 .6rem; font-size: .88rem; }
  .people { list-style: none; margin: 0; padding: 0; }
  .person { display: grid; grid-template-columns: 2.4rem 1fr; gap: .7rem; padding: .6rem 0; border-top: 1px solid var(--sre-line); }
  .avatar { width: 2.4rem; height: 2.4rem; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: .85rem; letter-spacing: .02em;
            background: var(--sre-primary-soft); color: var(--sre-primary-strong); }
  .avatar.is-sre { background: var(--sre-accent-soft); color: var(--sre-accent-ink); }
  .who { min-width: 0; }
  .who p { margin: 0; }
  .who .name { font-weight: 650; color: var(--sre-ink); }
  .who .title { font-size: .88rem; color: var(--sre-muted); }
  .badge { display: inline-block; vertical-align: .1em; font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; padding: .1rem .4rem; border-radius: 99px;
           background: var(--sre-surface); color: var(--sre-muted); border: 1px solid var(--sre-line); }
  .badge.sre { background: var(--sre-accent-soft); color: var(--sre-accent-ink); border-color: transparent; }
  .contact { display: flex; flex-direction: column; gap: .05rem; margin-top: .3rem !important; font-size: .88rem; }
  .contact-line { display: flex; align-items: center; gap: .4rem; min-width: 0; }
  .contact a { white-space: nowrap; }
  .contact a.email { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .copy { font: inherit; font-size: .72rem; font-weight: 650; padding: .1rem .45rem; min-height: 1.6rem; border-radius: 5px; border: 1px solid var(--sre-line); background: var(--sre-paper); color: var(--sre-muted); cursor: pointer; flex: none; }
  .copy:hover { color: var(--sre-primary); border-color: var(--sre-primary); }
  .services { margin: .6rem 0 0; padding-top: .55rem; border-top: 1px dashed var(--sre-line); font-size: .85rem; line-height: 1.9; }
  .services code { white-space: nowrap; }
  @media (hover: none) { .dir-tools kbd { display: none; } }
  mark { background: var(--sre-accent-soft); color: inherit; border-radius: 3px; padding: 0 .1em; }
  .empty { padding: 1.5rem; text-align: center; background: var(--sre-paper); border: 1px dashed var(--sre-muted); border-radius: var(--radius); }
  .reset { font: inherit; font-weight: 650; min-height: 2.5rem; padding: .3rem 1rem; border-radius: 6px; border: 0; background: var(--sre-primary); color: var(--sre-on-primary); cursor: pointer; }

  /* The organisation chart: a root, then department cards that wrap, each with a branch of teams. */
  .orgchart { margin: 0; }
  .orgchart .root { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: .2rem .8rem; max-width: 30rem; margin: 0 auto; padding: .8rem 1.2rem;
                    background: var(--sre-cover); color: var(--sre-on-cover); border-radius: var(--radius); text-align: center; position: relative; }
  .orgchart .root .meta { color: var(--sre-on-cover-muted); font-size: .85rem; }
  .depts { list-style: none; padding: 0; margin: 1.2rem 0 0;
           display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 1.4rem 1rem; }
  .dept-card { position: relative; }
  .dept-box { display: grid; gap: .25rem; padding: .75rem .9rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-top: 3px solid var(--sre-primary); border-radius: var(--radius); box-shadow: var(--shadow); }
  .dept-name { font-weight: 700; font-size: 1.05rem; color: var(--sre-ink); text-decoration: none; }
  .dept-name:hover { text-decoration: underline; }
  .meta { color: var(--sre-muted); font-size: .82rem; }
  .dept-sres { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem; font-size: .88rem; }
  .sre-chip { display: inline-flex; align-items: center; gap: .3rem; padding: .1rem .5rem .1rem .15rem; border-radius: 99px; background: var(--sre-accent-soft); color: var(--sre-accent-ink); font-weight: 600; }
  .avatar.sm { width: 1.5rem; height: 1.5rem; font-size: .62rem; }
  .branch { list-style: none; margin: 0 0 0 1.4rem; padding: .5rem 0 0 1rem; border-left: 2px solid var(--sre-line); }
  .branch .node { position: relative; display: grid; padding: .35rem .6rem; margin-bottom: .4rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: 8px; }
  .branch .node::before { content: ''; position: absolute; left: calc(-1rem - 2px); top: 1.05rem; width: 1rem; border-top: 2px solid var(--sre-line); }
  .branch .node:last-child::after { content: ''; position: absolute; left: calc(-1rem - 4px); top: calc(1.05rem + 2px); bottom: -.4rem; width: 4px; background: var(--sre-surface); }
  .branch .node.is-sre-team { border-color: var(--sre-accent); }
  .branch .node a { font-weight: 650; text-decoration: none; }
  .branch .node a:hover { text-decoration: underline; }
  .own, .tag-own { font-size: .72rem; font-weight: 700; color: var(--sre-accent-ink); }
  .tag-own { text-transform: uppercase; letter-spacing: .06em; background: var(--sre-accent-soft); padding: .05rem .35rem; border-radius: 4px; white-space: nowrap; }

  /* Who covers what: SRE cards, then the services table. */
  .sre-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr)); gap: 1rem; align-items: start; }
  .sre-card { display: block; padding: 1rem 1.1rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-top: 3px solid var(--sre-accent); border-radius: var(--radius); box-shadow: var(--shadow); scroll-margin-top: 1rem; }
  .sre-card header { display: grid; grid-template-columns: 2.4rem 1fr; gap: .7rem; align-items: start; }
  .sre-card h3 { margin: 0; font-size: 1.05rem; color: var(--sre-ink); }
  .sre-card .title { margin: 0; color: var(--sre-muted); font-size: .88rem; }
  .sre-card .who { min-width: 0; }
  .sre-card .contact { margin: .2rem 0 0; font-size: .85rem; display: grid; }
  .sre-card .contact a { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .load { margin: .7rem 0 .2rem; padding: .4rem .6rem; background: var(--sre-surface); border-radius: 6px; font-size: .88rem; }
  .sre-card .label { display: block; margin: .6rem 0 .2rem; }
  .pills { margin: 0; display: flex; flex-wrap: wrap; gap: .3rem; }
  .pill { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 0 .35rem; padding: .15rem .6rem; border: 1px solid var(--sre-line); border-radius: 12px; font-size: .85rem; text-decoration: none; color: var(--sre-ink); background: var(--sre-paper); }
  .pill:hover { border-color: var(--sre-primary); }
  .pill .shared { font-size: .75rem; color: var(--sre-muted); }
  .pills code { background: var(--sre-primary-soft); color: var(--sre-primary-strong); padding: .05rem .4rem; border-radius: 4px; font-size: .78rem; white-space: nowrap; }
  .sre-card details { margin-top: .6rem; }
  .sre-card summary { cursor: pointer; font-weight: 650; font-size: .88rem; color: var(--sre-primary); }
  .sre-card details .pills { margin-top: .4rem; }
  .org h3.sub { font-size: 1.15rem; color: var(--sre-ink); margin: 2rem 0 .2rem; }
  .svc-tools { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .8rem; margin: .6rem 0; }
  .svc-tools label { font-weight: 650; color: var(--sre-ink); }
  .svc-tools input { font: inherit; flex: 1 1 18rem; max-width: 28rem; min-height: 2.5rem; padding: .4rem .7rem; border: 1px solid var(--sre-muted); border-radius: 8px; background: var(--sre-paper); color: var(--sre-text); }
  .svc-tools input:focus-visible { outline: 3px solid var(--sre-accent); outline-offset: 2px; }
  .svc-table { border-collapse: collapse; width: 100%; font-size: .9rem; background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: var(--radius); overflow: hidden; }
  .svc-table th, .svc-table td { border-bottom: 1px solid var(--sre-line); padding: .5rem .7rem; text-align: left; vertical-align: top; }
  .svc-table th { color: var(--sre-muted); font-size: .72rem; text-transform: uppercase; letter-spacing: .06em; background: var(--sre-surface); }
  .svc-table code { font-size: .85rem; }
  .svc-table td:first-child .muted { display: block; font-size: .8rem; }
  .svc-table tbody tr:hover { background: var(--sre-surface); }
  .downloads { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: .7rem; }
  .downloads li { background: var(--sre-paper); border: 1px solid var(--sre-line); border-radius: 8px; padding: .7rem .9rem; display: flex; flex-direction: column; gap: .2rem; }
  .downloads a { text-decoration: none; }
  .downloads a span { display: block; color: var(--sre-muted); font-size: .88rem; }
  .downloads code { font-size: .78rem; color: var(--sre-muted); }

  @media (max-width: 40rem) {
    .svc-table thead { display: none; }
    .svc-table, .svc-table tbody, .svc-table tr, .svc-table td { display: block; }
    .svc-table tr { padding: .5rem .2rem; border-bottom: 1px solid var(--sre-line); }
    .svc-table td { border: 0; padding: .1rem .5rem; }
    .svc-table td::before { content: attr(data-label) ': '; font-weight: 650; color: var(--sre-muted); font-size: .78rem; }
    .svc-table td:first-child::before { content: none; }
    .dir-tools { margin: 0 -1.5rem 1rem; padding: .7rem 1.5rem; }
  }
  @media print {
    .dir-tools, .svc-tools, .page-nav, .copy, .empty, #downloads { display: none !important; }
    .department-head { position: static; }
    .team { box-shadow: none; break-inside: avoid; }
    .department { break-inside: auto; }
  }
`

// Runs in the browser. Kept free of template-literal syntax, since it's embedded in one.
const SCRIPT = `
(() => {
  const tools = document.querySelector('.dir-tools')
  const input = document.getElementById('who')
  const count = document.getElementById('who-count')
  const empty = document.getElementById('dir-empty')
  const chips = [...document.querySelectorAll('.chip')]
  const departments = [...document.querySelectorAll('.department')]
  const people = [...document.querySelectorAll('.person')]
  const highlighted = [...document.querySelectorAll('[data-hl]')]
  for (const el of highlighted) el.dataset.text = el.textContent
  const escapeHtml = text => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const escapeRe = text => text.replace(/[.*+?^$()|[\\]\\\\{}]/g, '\\\\$&')
  let dept = ''
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many)

  function highlight(words) {
    const re = words.length ? new RegExp('(' + words.map(escapeRe).join('|') + ')', 'gi') : null
    for (const el of highlighted) {
      const text = el.dataset.text
      // Split the raw text, then escape each piece: matching escaped text would break entities.
      el.innerHTML = re ? text.split(re).map((piece, i) => i % 2 ? '<mark>' + escapeHtml(piece) + '</mark>' : escapeHtml(piece)).join('') : escapeHtml(text)
    }
  }

  function apply() {
    const words = input.value.toLowerCase().split(/\\s+/).filter(Boolean)
    let shownPeople = 0
    let shownTeams = 0
    const byDept = {}
    // A team shows when the search matches the team itself (its name, department, services or SRE),
    // with all its people, or matches some of its people. A team with nobody listed yet still shows.
    for (const team of document.querySelectorAll('.team')) {
      const deptId = team.closest('.department').dataset.dept
      const inDept = !dept || deptId === dept
      const teamMatch = words.every(word => team.dataset.search.includes(word))
      let matched = 0
      for (const person of team.querySelectorAll('.person')) {
        const match = teamMatch || words.every(word => person.dataset.search.includes(word))
        if (match) { matched++; byDept[deptId] = (byDept[deptId] || 0) + 1 }
        person.hidden = !match || !inDept
        if (!person.hidden) shownPeople++
      }
      team.hidden = !inDept || !(teamMatch || matched)
      if (!team.hidden) shownTeams++
    }
    for (const section of departments) section.hidden = !section.querySelector('.team:not([hidden])')
    for (const chip of chips) {
      const n = chip.dataset.dept ? (byDept[chip.dataset.dept] || 0) : Object.values(byDept).reduce((a, b) => a + b, 0)
      chip.querySelector('.n').textContent = n
      chip.setAttribute('aria-pressed', String(chip.dataset.dept === dept))
      chip.disabled = Boolean(chip.dataset.dept) && n === 0 && chip.dataset.dept !== dept
    }
    highlight(words)
    empty.hidden = shownTeams > 0
    const filtered = words.length || dept
    count.textContent = filtered
      ? 'Showing ' + plural(shownPeople, 'person', 'people') + ' in ' + plural(shownTeams, 'team', 'teams') + '.'
      : plural(people.length, 'person', 'people') + ' in ' + plural(shownTeams, 'team', 'teams') + '.'
    const url = new URL(location.href)
    if (input.value.trim()) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q')
    if (dept) url.searchParams.set('dept', dept); else url.searchParams.delete('dept')
    history.replaceState(null, '', url)
  }

  input.addEventListener('input', apply)
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && input.value) { input.value = ''; apply() }
  })
  for (const chip of chips) chip.addEventListener('click', () => { dept = chip.dataset.dept; apply() })
  empty.querySelector('.reset').addEventListener('click', () => { input.value = ''; dept = ''; apply(); input.focus() })
  document.addEventListener('keydown', (event) => {
    const typing = /^(input|textarea|select)$/i.test(event.target.tagName) || event.target.isContentEditable
    if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey) { event.preventDefault(); input.focus() }
  })

  // Copy buttons appear only where the clipboard is available.
  const announce = document.getElementById('copied')
  if (navigator.clipboard) {
    for (const button of document.querySelectorAll('.copy')) {
      button.hidden = false
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy)
          button.textContent = 'Copied'
          announce.textContent = 'Copied ' + button.dataset.copy
          setTimeout(() => { button.textContent = 'Copy' }, 1600)
        } catch { announce.textContent = 'Couldn\\'t copy: select the address instead.' }
      })
    }
  }

  const params = new URL(location.href).searchParams
  input.value = params.get('q') || ''
  const wanted = params.get('dept') || ''
  if (chips.some(chip => chip.dataset.dept === wanted)) dept = wanted
  // A link to a team or department the directory's filter is hiding clears the filter first.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#team-"], a[href^="#dept-"]')
    const target = link && document.querySelector(link.getAttribute('href'))
    if (target && (target.hidden || target.closest('[hidden]'))) { input.value = ''; dept = ''; apply() }
  })

  // The services table's filter.
  const svcTools = document.querySelector('.svc-tools')
  const svcInput = document.getElementById('svc')
  const svcCount = document.getElementById('svc-count')
  const svcRows = [...document.querySelectorAll('.svc-table tbody tr')]
  const filterServices = () => {
    const words = svcInput.value.toLowerCase().split(/\\s+/).filter(Boolean)
    let shown = 0
    for (const row of svcRows) {
      row.hidden = !words.every(word => row.dataset.search.includes(word))
      if (!row.hidden) shown++
    }
    svcCount.textContent = words.length ? shown + ' of ' + svcRows.length + ' services' : svcRows.length + ' services'
  }
  svcInput.addEventListener('input', filterServices)
  svcInput.addEventListener('keydown', (event) => { if (event.key === 'Escape') { svcInput.value = ''; filterServices() } })
  svcTools.hidden = false
  filterServices()

  tools.hidden = false
  const setHeight = () => document.documentElement.style.setProperty('--tools-h', tools.offsetHeight + 'px')
  new ResizeObserver(setHeight).observe(tools)
  setHeight()
  apply()
})()
`

/** The page's body (the page shell comes from site-html.mjs's page()). */
export function orgPageBody(assignments) {
  const note = illustrativeNote(assignments)
  const people = directory(assignments)
  return `<style>${CSS.replace(/\/\*[\s\S]*?\*\//g, '')}</style>
${note
  ? `<p class="note"><strong>Illustrative data.</strong> ${escape(note.replace(/^Illustrative data: /, ''))}</p>`
  : ''}
<nav class="page-nav" aria-label="On this page">
  <a href="#directory">Directory</a><a href="#chart">Organisation chart</a><a href="#mappings">Who covers what</a><a href="#downloads">Downloads</a>
</nav>
<div class="org">
<section id="directory" aria-labelledby="directory-title">
<h2 id="directory-title">Directory</h2>
<p class="lead-in">${plural(people.length, 'person', 'people')} in ${plural(assignments.teams.size, 'team')} and ${plural(assignments.departments.size, 'department')}, by department and team. Each team shows its SRE: someone to ask for advice, or to review work with you.</p>
${directoryHtml(assignments)}
</section>
<section id="chart" aria-labelledby="chart-title">
<h2 id="chart-title">Organisation chart</h2>
<p class="lead-in">Each department names its SRE, and its teams share them unless a team names its own. Select a department or team to see its people. To edit the chart, download it for Excalidraw or Mermaid below.</p>
${orgChartHtml(assignments)}
</section>
<section id="mappings" aria-labelledby="mappings-title">
<h2 id="mappings-title">Who covers what</h2>
<p class="lead-in">What each SRE covers, and how to reach them. SREs advise and, when a team asks, review work with it.</p>
${coverageHtml(assignments)}
</section>
<section id="downloads" aria-labelledby="downloads-title">
<h2 id="downloads-title">Downloads</h2>
<ul class="downloads">${DOWNLOADS.map(([path, what, how]) => `<li><a href="${escape(path)}" download><strong>${escape(what)}</strong> <span>${escape(how)}</span></a><code>${escape(path.split('/').pop())}</code></li>`).join('')}</ul>
<p class="muted">The same files come from <code>npm run org</code> in the curriculum's repository, and from the <a href="../api/">API</a>.</p>
</section>
</div>
<script>${SCRIPT}</script>`
}
