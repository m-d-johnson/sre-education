// The site's SRE assignments API (build-site.mjs calls it): static JSON files under api/sre/, an
// OpenAPI 3.1 description of them, and the API's documentation in Markdown, generated from the
// OpenAPI description so the two can't disagree. Static files, so it works on any host that serves
// the site (Vercel, nginx in Docker), with no server code.
//
//   api/sre/assignments.json        the whole sre-assignments.json, as it is
//   api/sre/map.json                both directions: services and teams to SREs, SREs to theirs
//   api/sre/services/<id>.json      one service's SRE(s)
//   api/sre/teams/<id>.json         one team's SRE(s) and services
//   api/sre/sres/<id>.json          one SRE's domains, teams and services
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
  for (const kind of ['services', 'teams', 'sres'])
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
    sres: [
      ...assignments.sres.keys(),
    ],
  }
  for (const id of ids.services)
    writeFileSync(join(dir, 'services', `${id}.json`), json(lookups.service(id)))
  for (const id of ids.teams)
    writeFileSync(join(dir, 'teams', `${id}.json`), json(lookups.team(id)))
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
  const names = { id: 'Id', sreRef: 'SreRef' }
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
    enum: ['service', 'team', 'domain'],
    description: 'Where the SRE comes from: the service\'s own "sre", its team\'s, or its team\'s domain\'s.',
  },
  ServiceSre: {
    type: 'object',
    required: [
      'service',
      'team',
      'domain',
      'sres',
      'from',
    ],
    properties: {
      service: { $ref: '#/components/schemas/Id' },
      name: {
        type: ['string', 'null'],
      },
      team: { $ref: '#/components/schemas/Id', description: 'The team that owns the service.' },
      domain: {
        type: ['string', 'null'],
        description: 'The team\'s domain.',
      },
      sres: {
        type: 'array',
        items: { $ref: '#/components/schemas/Sre' },
        description: 'Usually one; more when a domain shares its SREs. Empty if none could be resolved.',
      },
      from: { $ref: '#/components/schemas/From' },
    },
  },
  TeamSre: {
    type: 'object',
    required: [
      'team',
      'domain',
      'sres',
      'from',
      'services',
    ],
    properties: {
      team: { $ref: '#/components/schemas/Id' },
      name: { type: 'string' },
      domain: { $ref: '#/components/schemas/Id' },
      sres: {
        type: 'array',
        items: { $ref: '#/components/schemas/Sre' },
      },
      from: {
        type: 'string',
        enum: ['team', 'domain'],
      },
      services: { ...sreIdList, description: 'The services the team owns.' },
    },
  },
  Responsibilities: {
    type: 'object',
    required: ['domains', 'teams', 'services'],
    properties: {
      domains: { ...sreIdList, description: 'Domains that name this SRE.' },
      teams: { ...sreIdList, description: 'Teams whose SRE this is, directly or through their domain.' },
      services: { ...sreIdList, description: 'Services whose SRE this is, directly, through their team, or through its domain.' },
    },
  },
  SreResponsibilities: {
    type: 'object',
    required: ['sre', 'domains', 'teams', 'services'],
    allOf: [
      { $ref: '#/components/schemas/Responsibilities' },
    ],
    properties: {
      sre: { $ref: '#/components/schemas/Sre' },
    },
  },
  SreMap: {
    type: 'object',
    required: ['services', 'teams', 'sres'],
    properties: {
      services: { type: 'object', additionalProperties: sreIdList, description: 'Each service id, with its SREs\' ids.' },
      teams: { type: 'object', additionalProperties: sreIdList, description: 'Each team id, with its SREs\' ids.' },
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
      summary: 'Which SRE each domain, team and service has, and what each SRE is responsible for.',
      description: [
        `Part of ${course}. Each domain has an SRE who advises its teams and, when a team asks, reviews their work with them. This read-only API answers "who is the SRE for this service or team?" and "what is this SRE responsible for?".`,
        'It is a set of static JSON files, published with the site from `sre-assignments.json`: no authentication, no query parameters, and GET only. Ids are lower case, with digits and hyphens. A service\'s id is its name as monitoring knows it (for example its Datadog `service` tag).',
        'A service\'s SRE is its own, if it names one; otherwise its team\'s; otherwise its team\'s domain\'s. `from` says which. An SRE is someone to ask, never an approver.',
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
          description: 'The SRE (or SREs) for a service, with the team that owns it and the team\'s domain.',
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
          description: 'The SRE (or SREs) for a team, its domain, and the services it owns.',
          parameters: [
            idParameter('team', ids.teams),
          ],
          responses: {
            ...ok('TeamSre', 'The team\'s SRE.'),
            ...notFound('team'),
          },
        },
      },
      '/sres/{id}.json': {
        get: {
          operationId: 'getSreResponsibilities',
          tags: ['Lookups'],
          summary: 'List what an SRE is responsible for',
          description: 'The domains, teams and services an SRE covers, directly or through a domain.',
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
          description: 'sre-assignments.json as it is: SREs (with names and contacts), domains, teams and services.',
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
  const listed = Object.values(ids).some(list => list.length)
    ? `Listed now: ${ids.sres.length} SRE(s), ${ids.teams.length} team(s), ${ids.services.length} service(s).`
    : 'No SREs, teams or services are listed yet, so every lookup returns 404 for now.'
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
  "domain": "quotes",
  "sres": [{ "id": "amara-okafor", "name": "Amara Okafor", "contact": "#sre-quotes" }],
  "from": "domain"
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
    ? ` It lists ${api.counts.sres} SRE(s), ${api.counts.teams} team(s) and ${api.counts.services} service(s).`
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
- [An SRE's domains, teams and services](api/sre/sres/{id}.json)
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
