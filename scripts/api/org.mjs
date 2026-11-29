import { asList } from '../lib.mjs'
// The API's org area: the organisation's departments, teams, people and services, and which SRE
// covers each, from sre-assignments.json. `npm run sre` prints the same answers.
import { directoryCsv, directoryVcard, excalidrawChart, illustrativeNote, mappings, mappingsCsv, mermaidChart } from '../org-views.mjs'
import { collection, document, exportFile } from './registry.mjs'

const list = asList
/** The org area for readSreAssignments()'s result. Also returns `get`, for `npm run sre`. */
export function orgArea(assignments) {
  const { departments, teams, services, people, sres, sreOf, responsibilities } = assignments
  const ref = (collectionName, map, id) => ({ id, name: map.get(id)?.name ?? id, href: `org/${collectionName}/${id}.json` })
  const contact = (person) => {
    const fields = {}
    for (const key of ['title', 'email', 'phone']) {
      if (person?.[key])
        fields[key] = person[key]
    }
    return fields
  }
  const personRef = id => ({
    ...ref('people', people, id),
    ...contact(people.get(id)),
  })
  const departmentOf = teamId => teams.get(teamId)?.department

  const service = (id) => {
    const entry = services.get(id)
    const { sres: ids, from } = sreOf.service(id)
    return {
      id,
      name: entry.name ?? id,
      team: ref('teams', teams, entry.team),
      department: ref('departments', departments, departmentOf(entry.team)),
      sres: ids.map(personRef),
      sreFrom: from,
    }
  }
  const team = (id) => {
    const entry = teams.get(id)
    const { sres: ids, from } = sreOf.team(id)
    return {
      id,
      name: entry.name,
      department: ref('departments', departments, entry.department),
      sres: ids.map(personRef),
      sreFrom: from,
      people: (entry.people ?? []).map(member => personRef(member.id)),
      services: [
        ...services.values(),
      ].filter(s => s.team === id).map(s => ref('services', services, s.id)),
      isSreTeam: id === assignments.sreTeam,
    }
  }
  const department = (id) => {
    const entry = departments.get(id)
    return {
      id,
      name: entry.name,
      ...(entry.channel
        ? { channel: entry.channel }
        : {}),
      sres: list(entry.sre).filter(sre => sres.has(sre)).map(personRef),
      teams: [
        ...teams.values(),
      ].filter(t => t.department === id).map(t => ref('teams', teams, t.id)),
    }
  }
  const personFields = (id) => {
    const entry = people.get(id)
    return {
      id,
      name: entry.name,
      ...contact(entry),
      ...(entry.role
        ? { role: entry.role }
        : {}),
      team: ref('teams', teams, entry.team),
      department: ref('departments', departments, entry.department),
    }
  }
  const person = id => ({
    ...personFields(id),
    isSre: sres.has(id),
    sres: (sreOf.team(people.get(id).team)?.sres ?? []).map(personRef),
  })
  const sre = (id) => {
    const covers = responsibilities(id)
    return {
      ...personFields(id),
      covers: {
        departments: covers.departments.map(d => ref('departments', departments, d)),
        teams: covers.teams.map(t => ref('teams', teams, t)),
        services: covers.services.map(s => ref('services', services, s)),
      },
    }
  }
  // org-views' mappings, with an href on every reference.
  const COLLECTION_OF = {
    sre: ['sres', sres],
    team: ['teams', teams],
    department: ['departments', departments],
    service: ['services', services],
  }
  const mappingsWithLinks = () => Object.fromEntries(Object.entries(mappings(assignments)).map(([key, rows]) => {
    const [fromKind, toKind] = key.split('To').map(word => word.toLowerCase().replace(/s$/, ''))
    const link = (kind, item) => ref(...COLLECTION_OF[kind], item.id)
    return [
      key,
      rows.map(row => ({
        from: link(fromKind, row.from),
        to: row.to.map(item => link(toKind, item)),
        ...(row.via
          ? { via: row.via }
          : {}),
      })),
    ]
  }))
  const byName = (a, b) => a.name.localeCompare(b.name)

  const get = {
    service,
    team,
    department,
    person,
    sre,
  }
  return {
    id: 'org',
    title: 'Organisation and SREs',
    description: 'Departments, their teams and people, the services each team owns, and the SRE who covers each. Departments contain teams and teams contain people; every SRE is in one team, the SRE team. A department names its SRE, and a team can name its own instead; a service\'s SRE is its team\'s. SREs advise and, when a team asks, review work with it: they are never approvers.',
    organisation: assignments.organisation?.name,
    illustrative: assignments.illustrative,
    illustrativeNote: illustrativeNote(assignments),
    get,
    resources: [
      collection({
        name: 'services',
        schema: 'Service',
        title: 'Services',
        description: 'A service, the team that owns it, and its SRE (from the team).',
        idDescription: 'The service\'s id: its name as monitoring knows it (for example, its Datadog service tag).',
        items: () => [
          ...services.keys(),
        ].sort().map(service),
        listOperationId: 'listServices',
        getOperationId: 'getService',
      }),
      collection({
        name: 'teams',
        schema: 'Team',
        title: 'Teams',
        description: 'A team: its department, its SRE, its people and the services it owns.',
        items: () => [
          ...teams.keys(),
        ].map(team),
        listOperationId: 'listTeams',
        getOperationId: 'getTeam',
      }),
      collection({
        name: 'departments',
        schema: 'Department',
        title: 'Departments',
        description: 'A department: its SRE (the default for its teams), where to ask, and its teams.',
        items: () => [
          ...departments.keys(),
        ].map(department),
        listOperationId: 'listDepartments',
        getOperationId: 'getDepartment',
      }),
      collection({
        name: 'people',
        singular: 'person',
        schema: 'Person',
        title: 'People',
        description: 'A person: their title, email and telephone number, their team and department, and the SREs for their team. The list is the directory.',
        items: () => [
          ...people.keys(),
        ].map(person).sort(byName),
        listOperationId: 'listPeople',
        getOperationId: 'getPerson',
      }),
      collection({
        name: 'sres',
        singular: 'SRE',
        schema: 'Sre',
        title: 'SREs',
        description: 'A person in the SRE team, and the departments, teams and services they cover.',
        items: () => [
          ...sres.keys(),
        ].map(sre).sort(byName),
        listOperationId: 'listSres',
        getOperationId: 'getSre',
      }),
      document({
        name: 'mappings',
        schema: 'Mappings',
        title: 'Get the SRE mappings',
        description: 'Six lists: SRE to teams, team to SREs, SRE to departments, department to SREs, SRE to services and service to SREs.',
        value: mappingsWithLinks,
        operationId: 'getOrgMappings',
      }),
      document({
        name: 'source',
        schema: 'OrgSource',
        title: 'Get the source file',
        description: 'sre-assignments.json as it is, for tools that want everything at once.',
        // Its $schema points at the copy of the schema the site publishes.
        value: () => ({ ...assignments.data, $schema: '../../../schemas/sre-assignments.schema.json' }),
        operationId: 'getOrgSource',
      }),
      exportFile({
        file: 'directory.csv',
        contentType: 'text/csv',
        title: 'Directory as CSV',
        description: 'Everyone, for a spreadsheet: id, name, title, team, department, email, phone, sre.',
        render: () => directoryCsv(assignments),
        operationId: 'exportDirectoryCsv',
      }),
      exportFile({
        file: 'directory.vcf',
        contentType: 'text/vcard',
        title: 'Directory as vCards',
        description: 'One vCard 3.0 per person, to import into a contacts app.',
        render: () => directoryVcard(assignments),
        operationId: 'exportDirectoryVcard',
      }),
      exportFile({
        file: 'mappings.csv',
        contentType: 'text/csv',
        title: 'SRE mappings as CSV',
        description: 'The six mappings, one row per pair: mapping, from_id, from_name, to_id, to_name, via.',
        render: () => mappingsCsv(assignments),
        operationId: 'exportMappingsCsv',
      }),
      exportFile({
        file: 'org-chart.mmd',
        contentType: 'text/plain',
        title: 'Organisation chart for Mermaid',
        description: 'A Mermaid flowchart, for Markdown and wikis that render Mermaid, or mermaid.live.',
        render: () => mermaidChart(assignments),
        operationId: 'exportOrgChartMermaid',
      }),
      exportFile({
        file: 'org-chart.excalidraw',
        contentType: 'application/json',
        title: 'Organisation chart for Excalidraw',
        description: 'An Excalidraw file: open it at excalidraw.com, or in an Excalidraw plugin, to edit the chart.',
        render: () => excalidrawChart(assignments),
        operationId: 'exportOrgChartExcalidraw',
      }),
    ],
  }
}
