// The site's SRE assignments API (build-site.mjs calls it): static JSON files under api/sre/, an
// OpenAPI 3.1 description of them, and the API's documentation in Markdown, generated from the
// OpenAPI description so the two can't disagree. Static files, so it works on any host that serves
// the site (Vercel, nginx in Docker), with no server code.
//
//   api/sre/assignments.json        the whole sre-assignments.json, as it is
//   api/sre/map.json                both directions: services, teams and departments to SREs, SREs to theirs
//   api/sre/services/<id>.json      one service's SRE(s)
//   api/sre/teams/<id>.json         one team's SRE(s), people and services
//   api/sre/departments/<id>.json   one department's SRE(s) and teams
//   api/sre/sres/<id>.json          one SRE's departments, teams and services
//   api/openapi.json, openapi.yaml  the OpenAPI description
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { stringify } from 'yaml'
import { readJson, readSreAssignments, ROOT, SRE_ASSIGNMENTS, sreLookups } from './lib.mjs'

const json = value => `${JSON.stringify(value, null, 2)}\n`

/**
 * Writes the API into `out` (the site's folder) and returns { spec, markdown, counts, ids }.
 * `file` is the assignments file to publish (SRE_ASSIGNMENTS_FILE overrides it, to preview the
 * site with the example).
 */
export function buildSreApi(out, { siteUrl, version, course, organisation, file = process.env.SRE_ASSIGNMENTS_FILE || join(ROOT, SRE_ASSIGNMENTS) }) {
  const assignments = readSreAssignments(file)
  const lookups = sreLookups(assignments)
  const dir = join(out, 'api', 'sre')
  for (const kind of [
    'services',
    'teams',
    'departments',
    'sres',
  ])
    mkdirSync(join(dir, kind), { recursive: true })

  writeFileSync(join(dir, 'assignments.json'), json(assignments.data))
  writeFileSync(join(dir, 'map.json'), json(lookups.map()))
  const ids = {
    services: [
      ...assignments.services.keys(),
    ],
    teams: [
      ...assignments.teams.keys(),
    ],
    departments: [
      ...assignments.departments.keys(),
    ],
    sres: [
      ...assignments.sres.keys(),
    ],
  }
  for (const id of ids.services)
    writeFileSync(join(dir, 'services', `${id}.json`), json(lookups.service(id)))
  for (const id of ids.teams)
    writeFileSync(join(dir, 'teams', `${id}.json`), json(lookups.team(id)))
  for (const id of ids.departments)
    writeFileSync(join(dir, 'departments', `${id}.json`), json(lookups.department(id)))
  for (const id of ids.sres)
    writeFileSync(join(dir, 'sres', `${id}.json`), json(lookups.sre(id)))

  const spec = openApi({
    siteUrl,
    version,
    course,
    organisation,
    ids,
  })
  writeFileSync(join(out, 'api', 'openapi.json'), json(spec))
  writeFileSync(join(out, 'api', 'openapi.yaml'), stringify(spec, { lineWidth: 0 }))
  const markdown = apiMarkdown(spec, ids)
  writeFileSync(join(out, 'api', 'README.md'), markdown)
  return {
    spec,
    markdown,
    ids,
    counts: Object.fromEntries(Object.entries(ids).map(([kind, list]) => [kind, list.length])),
  }
}

// --- The OpenAPI description ----------------------------------------------------------------------

/** sre-assignments.schema.json as OpenAPI components: its $defs become schemas of their own. */
function assignmentSchemas() {
  const schema = readJson(join(ROOT, 'sre-assignments.schema.json'))
  const names = { id: 'Id', sreRef: 'SreRef', person: 'Person' }
  const retarget = value => JSON.parse(JSON.stringify(value)
    .replace(/#\/\$defs\/(\w+)/g, (_, name) => `#/components/schemas/${names[name] ?? name}`))
  const { $schema, $id, $defs, ...assignments } = schema
  return {
    ...Object.fromEntries(Object.entries(retarget($defs)).map(([name, def]) => [names[name] ?? name, def])),
    Assignments: retarget(assignments),
  }
}

const sreIdList = {
  type: 'array',
  items: { $ref: '#/components/schemas/Id' },
}
const SCHEMAS = {
  Sre: {
    type: 'object',
    description: 'An SRE: someone teams can ask for advice and, when they ask, a review.',
    required: ['id'],
    properties: {
      id: { $ref: '#/components/schemas/Id' },
      name: { type: 'string' },
      contact: { type: 'string', description: 'How to reach them: a chat handle or channel, or an email address.' },
      notes: { type: 'string' },
    },
  },
  From: {
    type: 'string',
    enum: ['service', 'team', 'department'],
    description: 'Where the SRE comes from: the service\'s own "sre", its team\'s, or its team\'s department\'s.',
  },
  ServiceSre: {
    type: 'object',
    required: [
      'service',
      'team',
      'department',
      'sres',
      'from',
    ],
    properties: {
      service: { $ref: '#/components/schemas/Id' },
      name: {
        type: ['string', 'null'],
      },
      team: { $ref: '#/components/schemas/Id', description: 'The team that owns the service.' },
      department: {
        type: ['string', 'null'],
        description: 'The team\'s department.',
      },
      sres: {
        type: 'array',
        items: { $ref: '#/components/schemas/Sre' },
        description: 'Usually one; more when a department shares its SREs. Empty if none could be resolved.',
      },
      from: { $ref: '#/components/schemas/From' },
    },
  },
  TeamSre: {
    type: 'object',
    required: [
      'team',
      'department',
      'sres',
      'from',
      'people',
      'services',
    ],
    properties: {
      team: { $ref: '#/components/schemas/Id' },
      name: { type: 'string' },
      department: { $ref: '#/components/schemas/Id' },
      sres: {
        type: 'array',
        items: { $ref: '#/components/schemas/Sre' },
      },
      from: {
        type: 'string',
        enum: ['team', 'department'],
      },
      people: { ...sreIdList, description: 'The ids of the team\'s people.' },
      services: { ...sreIdList, description: 'The services the team owns.' },
    },
  },
  DepartmentSre: {
    type: 'object',
    required: ['department', 'name', 'sres', 'teams'],
    properties: {
      department: { $ref: '#/components/schemas/Id' },
      name: { type: 'string' },
      sres: {
        type: 'array',
        items: { $ref: '#/components/schemas/Sre' },
        description: 'The department\'s SREs: the default for its teams and services. Empty if it names none.',
      },
      teams: { ...sreIdList, description: 'The department\'s teams.' },
    },
  },
  Responsibilities: {
    type: 'object',
    required: ['departments', 'teams', 'services'],
    properties: {
      departments: { ...sreIdList, description: 'Departments that name this SRE.' },
      teams: { ...sreIdList, description: 'Teams whose SRE this is, directly or through their department.' },
      services: { ...sreIdList, description: 'Services whose SRE this is, directly, through their team, or through its department.' },
    },
  },
  SreResponsibilities: {
    type: 'object',
    required: [
      'sre',
      'departments',
      'teams',
      'services',
    ],
    allOf: [
      { $ref: '#/components/schemas/Responsibilities' },
    ],
    properties: {
      sre: { $ref: '#/components/schemas/Sre' },
    },
  },
  SreMap: {
    type: 'object',
    required: [
      'services',
      'teams',
      'departments',
      'sres',
    ],
    properties: {
      services: { type: 'object', additionalProperties: sreIdList, description: 'Each service id, with its SREs\' ids.' },
      teams: { type: 'object', additionalProperties: sreIdList, description: 'Each team id, with its SREs\' ids.' },
      departments: { type: 'object', additionalProperties: sreIdList, description: 'Each department id, with its SREs\' ids.' },
      sres: {
        type: 'object',
        additionalProperties: { $ref: '#/components/schemas/Responsibilities' },
        description: 'Each SRE id, with what they\'re responsible for.',
      },
    },
  },
}

function openApi({ siteUrl, version, course, organisation, ids }) {
  const idParameter = (what, list) => ({
    name: 'id',
    in: 'path',
    required: true,
    description: `The ${what}'s id.${list.length
      ? ` Known now: ${list.slice(0, 20).join(', ')}${list.length > 20
        ? ', and more (see /map.json)'
        : ''}.`
      : ' None are listed yet.'}`,
    schema: { $ref: '#/components/schemas/Id' },
  })
  const ok = (schema, description) => ({
    200: {
      description,
      content: {
        'application/json': {
          schema: { $ref: `#/components/schemas/${schema}` },
        },
      },
    },
  })
  const notFound = what => ({
    404: { description: `No ${what} with that id is listed. Don't guess one: say the ${what} isn't listed.` },
  })
  return {
    openapi: '3.1.0',
    info: {
      title: `${organisation} SRE assignments`,
      version: version || 'unreleased',
      summary: 'Which SRE each department, team and service has, and what each SRE is responsible for.',
      description: [
        `Part of ${course}. Departments contain teams, and teams contain people. Every SRE is in one team, the SRE team, in the Infrastructure department. Each department has an SRE from that team who advises its teams and, when a team asks, reviews their work with them. This read-only API answers "who is the SRE for this service or team?" and "what is this SRE responsible for?".`,
        'It is a set of static JSON files, published with the site from `sre-assignments.json`: no authentication, no query parameters, and GET only. Ids are lower case, with digits and hyphens. A service\'s id is its name as monitoring knows it (for example its Datadog `service` tag).',
        'A service\'s SRE is its own, if it names one; otherwise its team\'s; otherwise its team\'s department\'s. `from` says which. An SRE is someone to ask, never an approver.',
        'If an id isn\'t found (404), the service, team or SRE isn\'t listed yet. Say so; never guess a name.',
      ].join('\n\n'),
    },
    servers: [
      ...(siteUrl
        ? [
            { url: `${siteUrl.replace(/\/$/, '')}/api/sre`, description: 'The published site' },
          ]
        : []),
      { url: './sre', description: 'Relative to this description: wherever the site is served' },
    ],
    tags: [
      { name: 'Lookups', description: 'One service, team or SRE.' },
      { name: 'Everything', description: 'The whole map, or the source file.' },
    ],
    paths: {
      '/services/{id}.json': {
        get: {
          operationId: 'getServiceSre',
          tags: ['Lookups'],
          summary: 'Find a service\'s SRE',
          description: 'The SRE (or SREs) for a service, with the team that owns it and the team\'s department.',
          parameters: [
            idParameter('service', ids.services),
          ],
          responses: {
            ...ok('ServiceSre', 'The service\'s SRE.'),
            ...notFound('service'),
          },
        },
      },
      '/teams/{id}.json': {
        get: {
          operationId: 'getTeamSre',
          tags: ['Lookups'],
          summary: 'Find a team\'s SRE',
          description: 'The SRE (or SREs) for a team, its department, and the services it owns.',
          parameters: [
            idParameter('team', ids.teams),
          ],
          responses: {
            ...ok('TeamSre', 'The team\'s SRE.'),
            ...notFound('team'),
          },
        },
      },
      '/departments/{id}.json': {
        get: {
          operationId: 'getDepartmentSre',
          tags: ['Lookups'],
          summary: 'Find a department\'s SRE',
          description: 'The SRE (or SREs) a department names, the default for its teams and services, and its teams.',
          parameters: [
            idParameter('department', ids.departments),
          ],
          responses: {
            ...ok('DepartmentSre', 'The department\'s SRE.'),
            ...notFound('department'),
          },
        },
      },
      '/sres/{id}.json': {
        get: {
          operationId: 'getSreResponsibilities',
          tags: ['Lookups'],
          summary: 'List what an SRE is responsible for',
          description: 'The departments, teams and services an SRE covers, directly or through a department.',
          parameters: [
            idParameter('SRE', ids.sres),
          ],
          responses: {
            ...ok('SreResponsibilities', 'What the SRE is responsible for.'),
            ...notFound('SRE'),
          },
        },
      },
      '/map.json': {
        get: {
          operationId: 'getSreMap',
          tags: ['Everything'],
          summary: 'Get the whole map, both ways',
          description: 'Every service and team with its SREs\' ids, and every SRE with what they\'re responsible for. Also the list of every known id.',
          responses: ok('SreMap', 'The whole map.'),
        },
      },
      '/assignments.json': {
        get: {
          operationId: 'getSreAssignments',
          tags: ['Everything'],
          summary: 'Get the source file',
          description: 'sre-assignments.json as it is: departments, their teams and each team\'s people (with names and contacts), the SRE team, and services.',
          responses: ok('Assignments', 'The source file.'),
        },
      },
    },
    components: {
      schemas: {
        ...assignmentSchemas(),
        ...SCHEMAS,
      },
    },
  }
}

// --- Documentation, from the OpenAPI description ------------------------------------------------

function apiMarkdown(spec, ids) {
  const base = spec.servers[0].url
  const example = (kind, list) => list[0] ?? `<${kind}-id>`
  const operations = Object.entries(spec.paths).map(([path, { get }]) => {
    const concrete = path.replace('{id}', example(path.split('/')[1].replace(/s$/, ''), ids[path.split('/')[1]] ?? []))
    return `### ${get.summary}

\`GET ${path}\` · operation \`${get.operationId}\`

${get.description}

${(get.parameters ?? []).map(parameter => `- \`${parameter.name}\` (in the path): ${parameter.description}`).join('\n')}

\`\`\`bash
curl ${base}${concrete}
\`\`\`

| Status | Meaning |
| --- | --- |
${Object.entries(get.responses).map(([status, response]) => `| ${status} | ${response.description} |`).join('\n')}
`
  }).join('\n')
  const listed = `Listed now: ${ids.departments.length} department(s), ${ids.teams.length} team(s), ${ids.sres.length} SRE(s), ${ids.services.length} service(s).${ids.sres.length
    ? ''
    : ' No SREs are listed yet, so lookups find nobody for now.'}`
  return `# ${spec.info.title} API

${spec.info.summary} ${listed}

${spec.info.description}

**Base address:** \`${base}\` (the same paths work on any host that serves the site, under \`api/sre/\`).

**For tools and AI assistants:** the [OpenAPI description](openapi.json) (also as [YAML](openapi.yaml))
describes every operation, for function calling, GPT actions or code generation. The site's
[\`llms.txt\`](../llms.txt) is a short guide for language models.

## Operations

${operations}
## Answers

A service lookup, for example:

\`\`\`json
{
  "service": "quote-api",
  "name": null,
  "team": "pricing",
  "department": "quotes",
  "sres": [{ "id": "amara-okafor", "name": "Amara Okafor", "contact": "#sre-quotes" }],
  "from": "department"
}
\`\`\`

(Illustrative: the people, teams and services in this example are invented.)

The [OpenAPI description](openapi.json) has the full schemas. To change an answer, change
\`sre-assignments.json\` in the curriculum's repository: the API is rebuilt with the site.
`
}

// --- llms.txt ---------------------------------------------------------------------------------------

/** A guide to the site for language models, in the llms.txt format (https://llmstxt.org). */
export function llmsTxt({ course, tagline, organisation, modules, skills, api }) {
  const listed = api.counts.sres
    ? ` It lists ${api.counts.departments} department(s), ${api.counts.teams} team(s), ${api.counts.sres} SRE(s) and ${api.counts.services} service(s).`
    : ' No SREs are listed yet: say so rather than guessing a name.'
  return `# ${course}

> ${tagline}: talks for every role at ${organisation}, following Google's SRE methodology, AI skills to put it into practice, and a read-only API that says which SRE each service and team has.

Links are relative to this file. Everything here is static and read-only, with no sign-in beyond the site's own.

## Find a service's or team's SRE

Use this to answer "who is the SRE for this service or team?" or "what is this SRE responsible for?".${listed} A 404 means the service, team or SRE isn't listed. An SRE is someone a team can ask for advice or a review, never an approver.

- [API documentation](api/README.md): every operation, with examples
- [OpenAPI 3.1 description](api/openapi.json): for function calling and tool use (also [YAML](api/openapi.yaml))
- [A service's SRE](api/sre/services/{id}.json): replace {id} with the service's id, its Datadog service tag
- [A team's SRE](api/sre/teams/{id}.json): replace {id} with the team's id
- [A department's SRE](api/sre/departments/{id}.json)
- [An SRE's departments, teams and services](api/sre/sres/{id}.json): SREs are the people in the SRE team
- [Every assignment, both ways](api/sre/map.json): also lists every known id

## Curriculum

${modules.map(({ dir, meta, pkg }) => `- [${meta.title ?? dir}](${dir}/): ${pkg.description ?? ''} (${meta.sessions ?? '?'} × 45 minutes, ${meta.status ?? 'placeholder'})`).join('\n')}

## AI skills

- [How to install and use them](skills/index.html)
${skills.map(skill => `- [${skill.name}](skills/${skill.name}/SKILL.md): ${skill.what}`).join('\n')}

## Optional

- [Facilitator's name wheel](tools/name-wheel.html)
`
}
