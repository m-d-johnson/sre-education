// Views of sre-assignments.json, for `npm run org`, the API (scripts/api/org.mjs) and the site:
//   mappings   SRE -> teams and team -> SREs, and the same for departments and services
//   directory  everyone's name, title, team, department, email and telephone
//   charts     the organisation as a Mermaid flowchart or an Excalidraw drawing
// Each takes what readSreAssignments() returns. Output is deterministic, so a rebuild with the
// same data gives the same files.
import { asList, personEntry, plural } from './lib.mjs'

const byName = (a, b) => a.name.localeCompare(b.name)
const list = asList
/** A note to put at the top of anything made from fictional data. */
export function illustrativeNote(assignments) {
  return assignments.illustrative
    ? `Illustrative data: ${assignments.organisation?.name ?? 'this organisation'} is fictional. Every person, team, service, email address and telephone number is made up.`
    : ''
}

// --- Mappings ---------------------------------------------------------------------------------------

/**
 * Six lists, each a list of { from: { id, name }, to: [{ id, name }], via? }:
 * sreToTeams, teamToSres, sreToDepartments, departmentToSres, sreToServices, serviceToSres.
 * A service's SRE comes from its team (`via` says whether the team or its department named them).
 */
export function mappings(assignments) {
  const { departments, teams, services, sres, sreOf, responsibilities } = assignments
  const named = (map, id) => ({ id, name: map.get(id)?.name ?? id })
  const sreList = [
    ...sres.keys(),
  ].map(id => named(sres, id)).sort(byName)
  const sresOf = ids => ids.map(id => named(sres, id))
  return {
    sreToTeams: sreList.map(sre => ({
      from: sre,
      to: responsibilities(sre.id).teams.map(id => named(teams, id)),
    })),
    teamToSres: [
      ...teams.keys(),
    ].map((id) => {
      const { sres: ids, from } = sreOf.team(id)
      return {
        from: named(teams, id),
        to: sresOf(ids),
        via: from,
      }
    }),
    sreToDepartments: sreList.map(sre => ({
      from: sre,
      to: responsibilities(sre.id).departments.map(id => named(departments, id)),
    })),
    departmentToSres: [
      ...departments.values(),
    ].map(department => ({
      from: named(departments, department.id),
      to: sresOf(list(department.sre).filter(id => sres.has(id))),
    })),
    sreToServices: sreList.map(sre => ({
      from: sre,
      to: responsibilities(sre.id).services.map(id => named(services, id)),
    })),
    serviceToSres: [
      ...services.values(),
    ].map(service => ({
      from: named(services, service.id),
      to: sresOf(sreOf.service(service.id).sres),
      via: `team ${service.team}`,
    })),
  }
}

export const MAPPING_TITLES = {
  sreToTeams: ['SRE', 'Teams'],
  teamToSres: ['Team', 'SREs'],
  sreToDepartments: ['SRE', 'Departments'],
  departmentToSres: ['Department', 'SREs'],
  sreToServices: ['SRE', 'Services'],
  serviceToSres: ['Service', 'SREs'],
}

/** A value as a Markdown table cell: backslash first, so an escaped pipe can't be rebuilt from it. */
export const cell = text => String(text ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\n/g, ' ')
function names(items) {
  return items.length
    ? items.map(item => item.name).join(', ')
    : '(none)'
}

export function mappingsMarkdown(assignments) {
  const lists = mappings(assignments)
  const note = illustrativeNote(assignments)
  return `# SRE mappings: ${assignments.organisation?.name ?? 'the organisation'}

${note
  ? `> ${note}\n\n`
  : ''}A service's SRE is its team's: the team's own SRE if it names one, otherwise its department's.

${Object.entries(MAPPING_TITLES).map(([key, [from, to]]) => `## ${from} → ${to}

| ${from} | ${to} |${key === 'teamToSres' || key === 'serviceToSres'
  ? ' Via |'
  : ''}
| --- | --- |${key === 'teamToSres' || key === 'serviceToSres'
  ? ' --- |'
  : ''}
${lists[key].map(row => `| ${cell(row.from.name)} | ${cell(names(row.to))} |${row.via
  ? ` ${cell(row.via)} |`
  : ''}`).join('\n')}
`).join('\n')}`
}

function csvField(value) {
  const text = String(value ?? '')
  // A field a spreadsheet would read as a formula (=, +, -, @, tab, return) gets a leading
  // apostrophe, as OWASP advises against CSV injection: "+44 1632…" stays a telephone number.
  if (/^[=+\-@\t\r]/.test(text))
    return csvField(`'${text}`)
  return /[",\n]/.test(text)
    ? `"${text.replace(/"/g, '""')}"`
    : text
}
const csv = rows => `${rows.map(row => row.map(csvField).join(',')).join('\r\n')}\r\n`

/** One row per pair: mapping, from_id, from_name, to_id, to_name, via. */
export function mappingsCsv(assignments) {
  const lists = mappings(assignments)
  const rows = [
    [
      'mapping',
      'from_id',
      'from_name',
      'to_id',
      'to_name',
      'via',
    ],
  ]
  for (const [key, entries] of Object.entries(lists)) {
    for (const entry of entries) {
      for (const to of entry.to.length
        ? entry.to
        : [
            { id: '', name: '' },
          ]) {
        rows.push([
          key,
          entry.from.id,
          entry.from.name,
          to.id,
          to.name,
          entry.via ?? '',
        ])
      }
    }
  }
  return csv(rows)
}

// --- Directory --------------------------------------------------------------------------------------

/** Everyone, by department, team and name: { id, name, title, team, teamName, department, departmentName, email, phone, contact, isSre }. */
export function directory(assignments) {
  const { departments, teams, people, sres } = assignments
  return [
    ...people.values(),
  ].map(person => ({
    ...personEntry(people, person.id),
    team: person.team,
    teamName: teams.get(person.team)?.name ?? person.team,
    department: person.department,
    departmentName: departments.get(person.department)?.name ?? person.department,
    isSre: sres.has(person.id),
  })).sort((a, b) => a.departmentName.localeCompare(b.departmentName) || a.teamName.localeCompare(b.teamName) || byName(a, b))
}

/** Whether someone manages their team, from their role or title. */
export const isManager = person => /manager|head of/i.test(`${person.role ?? ''} ${person.title ?? ''}`)

/** Managers and leads first, then by name: how a team's people read best. */
const leads = person => isManager(person) || /\blead\b/i.test(person.title ?? '')
export const byRoleThenName = (a, b) => Number(leads(b)) - Number(leads(a)) || byName(a, b)

const count = plural
/** The directory as Markdown, grouped by department and then team, each with its SRE. */
export function directoryMarkdown(assignments) {
  const { departments, teams, services, sres, sreOf } = assignments
  const note = illustrativeNote(assignments)
  const everyone = directory(assignments)
  const sreNames = ids => ids.length
    ? ids.map(id => sres.get(id)?.name ?? id).join(' and ')
    : 'none listed'
  const link = (text, href) => href
    ? `[${text}](${href})`
    : text
  const sections = [
    ...departments.values(),
  ].map((department) => {
    const departmentTeams = [
      ...teams.values(),
    ].filter(team => team.department === department.id)
    const head = `## ${department.name}

SRE: ${sreNames(list(department.sre).filter(id => sres.has(id)))}${department.channel
  ? ` · Ask in \`${department.channel}\``
  : ''} · ${count(departmentTeams.length, 'team')}, ${count(everyone.filter(p => p.department === department.id).length, 'person', 'people')}`
    const teamBlocks = departmentTeams.map((team) => {
      const { sres: ids, from } = sreOf.team(team.id)
      const members = everyone.filter(p => p.team === team.id).sort(byRoleThenName)
      const teamServices = [
        ...services.values(),
      ].filter(service => service.team === team.id).map(service => `\`${service.id}\``)
      return `### ${team.name}

${team.id === assignments.sreTeam
  ? 'The SRE team: every SRE is here.'
  : `SRE: ${sreNames(ids)}${from === 'team'
    ? ' (the team\'s own)'
    : ''}`}${teamServices.length
  ? ` · Services: ${teamServices.join(', ')}`
  : ''}

| Name | Title | Email | Telephone |
| --- | --- | --- | --- |
${members.map(p => `| ${cell(p.name)}${[isManager(p) && 'manager', p.isSre && 'SRE'].filter(Boolean).map(tag => ` (${tag})`).join('')} | ${cell(p.title)} | ${p.email
  ? link(cell(p.email), `mailto:${p.email}`)
  : ''} | ${p.phone
  ? link(cell(p.phone), `tel:${p.phone.replace(/\s/g, '')}`)
  : ''} |`).join('\n')}`
    }).join('\n\n')
    return `${head}\n\n${teamBlocks}`
  }).join('\n\n')
  return `# Directory: ${assignments.organisation?.name ?? 'the organisation'}

${note
  ? `> ${note}\n\n`
  : ''}${everyone.length} people in ${teams.size} teams and ${departments.size} departments, by department and team.

${sections}
`
}

export function directoryCsv(assignments) {
  return csv([
    [
      'id',
      'name',
      'title',
      'team',
      'department',
      'email',
      'phone',
      'sre',
    ],
    ...directory(assignments).map(p => [
      p.id,
      p.name,
      p.title,
      p.teamName,
      p.departmentName,
      p.email,
      p.phone,
      p.isSre
        ? 'yes'
        : 'no',
    ]),
  ])
}

/** vCard 3.0 cards, one per person, to import into a contacts app. */
export function directoryVcard(assignments) {
  const escape = text => String(text ?? '').replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n')
  const organisation = assignments.organisation?.name ?? ''
  return directory(assignments).map((p) => {
    const parts = p.name.split(' ')
    const family = parts.length > 1
      ? parts.at(-1)
      : ''
    const given = parts.length > 1
      ? parts.slice(0, -1).join(' ')
      : p.name
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${escape(p.name)}`,
      `N:${escape(family)};${escape(given)};;;`,
      `ORG:${[organisation, p.departmentName, p.teamName].map(escape).join(';')}`,
      p.title && `TITLE:${escape(p.title)}`,
      p.email && `EMAIL;TYPE=INTERNET,WORK:${p.email}`,
      p.phone && `TEL;TYPE=WORK,VOICE:${p.phone}`,
      assignments.illustrative && 'NOTE:Fictional: illustrative data',
      'END:VCARD',
    ].filter(Boolean).join('\r\n')
  }).join('\r\n').concat('\r\n')
}

// --- Charts -----------------------------------------------------------------------------------------

/** The chart's content: departments, each with its SREs and teams, each team with its SREs and people. */
function chartModel(assignments, { people: withPeople = true, services: withServices = false } = {}) {
  const { departments, teams, services, sres, sreOf, people } = assignments
  const sreName = id => sres.get(id)?.name ?? id
  return [
    ...departments.values(),
  ].map(department => ({
    id: department.id,
    name: department.name,
    sres: list(department.sre).filter(id => sres.has(id)).map(sreName),
    teams: [
      ...teams.values(),
    ].filter(team => team.department === department.id).map((team) => {
      const { sres: ids, from } = sreOf.team(team.id)
      return {
        id: team.id,
        name: team.name,
        isSreTeam: team.id === assignments.sreTeam,
        sres: from === 'team'
          ? ids.map(sreName)
          : [],
        people: withPeople
          ? (team.people ?? []).map(member => people.get(member.id)).map(member => member.title
              ? `${member.name}, ${member.title}`
              : member.name)
          : [],
        services: withServices
          ? [
              ...services.values(),
            ].filter(service => service.team === team.id).map(service => service.id)
          : [],
      }
    }),
  }))
}

function mermaidText(text) {
  return String(text).replace(/"/g, '#quot;').replace(/[<>]/g, c => c === '<'
    ? '#lt;'
    : '#gt;')
}
const mermaidId = (prefix, id) => `${prefix}_${id.replace(/-/g, '_')}`

/**
 * A Mermaid flowchart: the organisation, its departments (each naming its SREs) and their teams
 * (each with its own SREs, if it names any, and its people). Options: people, services.
 */
export function mermaidChart(assignments, options = {}) {
  const model = chartModel(assignments, options)
  const organisation = assignments.organisation?.name ?? 'Organisation'
  const lines = [
    'flowchart TD',
    `  accTitle: ${mermaidText(organisation)} organisation chart`,
    `  accDescr: ${model.length} departments and their teams, with the SRE each department and team has${assignments.illustrative
      ? '. Illustrative: the organisation is fictional'
      : ''}`,
    `  org["${mermaidText(organisation)}${assignments.illustrative
      ? '<br/><i>illustrative data</i>'
      : ''}"]`,
  ]
  for (const department of model) {
    const id = mermaidId('d', department.id)
    const sre = department.sres.length
      ? ` · SRE: ${department.sres.join(', ')}`
      : ''
    lines.push(`  subgraph ${id}["${mermaidText(department.name + sre)}"]`, '    direction TB')
    department.teams.forEach((team, i) => {
      const label = [
        `<b>${mermaidText(team.name)}</b>`,
        ...team.sres.map(name => `SRE: ${mermaidText(name)}`),
        ...team.people.map(mermaidText),
        ...(team.services.length
          ? [`<i>${mermaidText(team.services.join(', '))}</i>`]
          : []),
      ].join('<br/>')
      lines.push(`    ${mermaidId('t', team.id)}["${label}"]`)
      if (i > 0)
        lines.push(`    ${mermaidId('t', department.teams[i - 1].id)} ~~~ ${mermaidId('t', team.id)}`)
    })
    lines.push('  end', `  org --> ${id}`)
  }
  for (const department of model) {
    for (const team of department.teams.filter(team => team.isSreTeam))
      lines.push(`  style ${mermaidId('t', team.id)} stroke-width:3px`)
  }
  return `${lines.join('\n')}\n`
}

// A small, stable hash, for Excalidraw's ids and seeds.
function hash(text) {
  let h = 2166136261
  for (const c of text)
    h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0
  return h
}

/**
 * An Excalidraw drawing (open it at excalidraw.com, or in the VS Code or Obsidian plugins): the
 * organisation at the top, a column per department, and its teams stacked below, joined by arrows.
 */
export function excalidrawChart(assignments, options = {}) {
  const model = chartModel(assignments, options)
  const FONT = 16
  const LINE = FONT * 1.25
  const WIDTH = 280
  const GAP = 40
  const PAD = 12
  const elements = []
  const base = (id, type, x, y, width, height, extra = {}) => ({
    id,
    type,
    x,
    y,
    width,
    height,
    angle: 0,
    strokeColor: '#1e1e1e',
    backgroundColor: 'transparent',
    fillStyle: 'solid',
    strokeWidth: 1,
    strokeStyle: 'solid',
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    roundness: null,
    seed: hash(`${id}seed`),
    version: 1,
    versionNonce: hash(`${id}nonce`),
    isDeleted: false,
    boundElements: [],
    updated: 1,
    link: null,
    locked: false,
    ...extra,
  })
  const box = (id, x, y, lines, background, strokeWidth = 1) => {
    const height = Math.max(lines.length, 1) * LINE + PAD * 2
    const textId = `${id}__text`
    const rect = base(id, 'rectangle', x, y, WIDTH, height, {
      backgroundColor: background,
      strokeWidth,
      roundness: { type: 3 },
      boundElements: [
        { type: 'text', id: textId },
      ],
    })
    const text = lines.join('\n')
    elements.push(rect, base(textId, 'text', x + PAD, y + PAD, WIDTH - PAD * 2, lines.length * LINE, {
      text,
      originalText: text,
      fontSize: FONT,
      fontFamily: 2,
      textAlign: 'center',
      verticalAlign: 'middle',
      containerId: id,
      lineHeight: 1.25,
      autoResize: true,
    }))
    return rect
  }
  const arrow = (from, to) => {
    const id = `arrow-${from.id}-${to.id}`
    const start = [from.x + from.width / 2, from.y + from.height]
    const end = [to.x + to.width / 2, to.y]
    from.boundElements.push({ type: 'arrow', id })
    to.boundElements.push({ type: 'arrow', id })
    elements.push(base(id, 'arrow', start[0], start[1], end[0] - start[0], end[1] - start[1], {
      points: [
        [0, 0],
        [end[0] - start[0], end[1] - start[1]],
      ],
      lastCommittedPoint: null,
      startBinding: { elementId: from.id, focus: 0, gap: 1 },
      endBinding: { elementId: to.id, focus: 0, gap: 1 },
      startArrowhead: null,
      endArrowhead: 'arrow',
      roundness: { type: 2 },
    }))
  }
  // Wrap long lines so they fit the box (about 0.55 em per character in Helvetica).
  const perLine = Math.floor((WIDTH - PAD * 2) / (FONT * 0.55))
  const wrap = text => text.length <= perLine
    ? [text]
    : text.split(' ').reduce((lines, word) => {
        const last = lines.at(-1)
        if (last && `${last} ${word}`.length <= perLine)
          lines[lines.length - 1] = `${last} ${word}`
        else
          lines.push(word)
        return lines
      }, [])

  const organisation = assignments.organisation?.name ?? 'Organisation'
  const totalWidth = model.length * WIDTH + (model.length - 1) * GAP
  const root = box('org', totalWidth / 2 - WIDTH / 2, 0, [
    organisation,
    ...(assignments.illustrative
      ? ['(illustrative data)']
      : []),
  ], '#e9ecef', 2)
  const top = root.height + GAP * 2
  model.forEach((department, i) => {
    const x = i * (WIDTH + GAP)
    const first = elements.length
    const departmentBox = box(`department-${department.id}`, x, top, [
      ...wrap(department.name),
      ...(department.sres.length
        ? wrap(`SRE: ${department.sres.join(', ')}`)
        : []),
    ], '#a5d8ff', 2)
    arrow(root, departmentBox)
    let y = top + departmentBox.height + GAP / 2
    for (const team of department.teams) {
      const teamBox = box(`team-${team.id}`, x, y, [
        ...wrap(team.name),
        ...team.sres.flatMap(name => wrap(`SRE: ${name}`)),
        ...(team.people.length
          ? [
              '',
              ...team.people.flatMap(wrap),
            ]
          : []),
        ...(team.services.length
          ? [
              '',
              ...wrap(team.services.join(', ')),
            ]
          : []),
      ], team.isSreTeam
        ? '#ffec99'
        : '#ffffff', team.isSreTeam
        ? 2
        : 1)
      y += teamBox.height + GAP / 2
    }
    // A panel behind the department and its teams, drawn first so it sits underneath.
    elements.splice(first, 0, base(`column-${department.id}`, 'rectangle', x - PAD, top - PAD, WIDTH + PAD * 2, y - top + PAD / 2, {
      backgroundColor: '#e7f5ff',
      strokeColor: '#a5d8ff',
      roundness: { type: 3 },
    }))
  })
  return `${JSON.stringify({
    type: 'excalidraw',
    version: 2,
    source: 'sre-education npm run org',
    elements,
    appState: { viewBackgroundColor: '#ffffff', gridSize: null },
    files: {},
  }, null, 2)}\n`
}
