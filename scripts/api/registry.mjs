// The site's API: a small registry of areas and their resources, and one builder that turns them
// into static files, an OpenAPI description, documentation, and the list of files
// `npm run check` validates against schemas/api-v1.schema.json. (llms.mjs writes llms.txt.)
//
// An area (org, curriculum, …) declares its resources:
//   collection(…)  a list at <area>/<name>.json and an item at <area>/<name>/<id>.json
//   document(…)    one resource at <area>/<name>.json
//   exportFile(…)  a file in another format at <area>/exports/<file> (CSV, vCard, Mermaid…)
// Every JSON answer is { data, meta }. URLs end in .json so any static host serves them as they
// are, and a server could serve the same URLs later. Paths are under api/v1/: a change that would
// break a client goes in v2, and v1 stays.
//
// To add an API: write scripts/api/<area>.mjs (see org.mjs), add its shapes to the schema, and
// add the area to apiAreas() in scripts/api/areas.mjs. See AGENTS.md, "Adding to the API".
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { stringify } from 'yaml'
import { ROOT } from '../lib.mjs'

export const API_VERSION = 'v1'
export const API_BASE = `api/${API_VERSION}`
export const API_SCHEMA = join(ROOT, 'schemas', `api-${API_VERSION}.schema.json`)

/** A list of resources and each one by id. `items()` returns the full resources. */
export function collection({ name, singular, schema, title, description, items, id = item => item.id, listOperationId, getOperationId, idDescription }) {
  return {
    kind: 'collection',
    name,
    singular,
    schema,
    title,
    description,
    items,
    id,
    listOperationId,
    getOperationId,
    idDescription,
  }
}

/** One resource, at <area>/<name>.json. */
export function document({ name, schema, title, description, value, operationId }) {
  return {
    kind: 'document',
    name,
    schema,
    title,
    description,
    value,
    operationId,
  }
}

/** A file in another format, at <area>/exports/<file>. `render()` returns its text. */
export function exportFile({ file, contentType, title, description, render, operationId }) {
  return {
    kind: 'export',
    file,
    contentType,
    title,
    description,
    render,
    operationId,
  }
}

const pascal = text => text.replace(/(^|[-_ ])(\w)/g, (_, __, c) => c.toUpperCase())
const json = value => `${JSON.stringify(value, null, 2)}\n`

function write(out, path, text) {
  const file = join(out, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
}

/** The schema of a wrapped answer: { data: <schema or a list of it>, meta }. */
function wrapper(schemaName, isList, ref = name => `#/$defs/${name}`) {
  return {
    type: 'object',
    required: ['data', 'meta'],
    additionalProperties: false,
    properties: {
      data: isList
        ? {
            type: 'array',
            items: {
              $ref: ref(schemaName),
            },
          }
        : {
            $ref: ref(schemaName),
          },
      meta: {
        $ref: ref('Meta'),
      },
    },
  }
}

/**
 * Writes every area's files into out/api/v1/ and returns { spec, markdown, files }.
 * `files` is [{ path, schema, isList, value }] for each JSON answer, for validation.
 */
export function buildApi({ out, areas, release = null, siteUrl = '', title = 'API' }) {
  const files = []
  const answer = (path, schema, isList, data, meta) => {
    const value = {
      data,
      meta: isList
        ? { ...meta, count: data.length }
        : meta,
    }
    write(out, `${API_BASE}/${path}`, json(value))
    files.push({
      path: `${API_BASE}/${path}`,
      schema,
      isList,
      value,
    })
  }
  for (const area of areas) {
    const meta = {
      api: `${area.id}/${API_VERSION}`,
      release,
      illustrative: Boolean(area.illustrative),
      ...(area.organisation
        ? { organisation: area.organisation }
        : {}),
    }
    for (const resource of area.resources) {
      if (resource.kind === 'collection') {
        const items = resource.items()
        answer(`${area.id}/${resource.name}.json`, resource.schema, true, items, meta)
        for (const item of items)
          answer(`${area.id}/${resource.name}/${resource.id(item)}.json`, resource.schema, false, item, meta)
      }
      else if (resource.kind === 'document') {
        answer(`${area.id}/${resource.name}.json`, resource.schema, false, resource.value(), meta)
      }
      else {
        write(out, `${API_BASE}/${area.id}/exports/${resource.file}`, resource.render())
      }
    }
  }

  // The index of areas, and the body a missing address gets (problem details, RFC 9457).
  const index = {
    version: API_VERSION,
    openapi: 'openapi.json',
    docs: 'README.md',
    areas: areas.map(area => ({
      id: area.id,
      title: area.title,
      description: area.description,
      resources: area.resources.map(resource => ({
        name: resource.name ?? resource.file,
        href: resource.kind === 'export'
          ? `${area.id}/exports/${resource.file}`
          : `${area.id}/${resource.name}.json`,
      })),
    })),
  }
  answer('index.json', 'ApiIndex', false, index, {
    api: API_VERSION,
    release,
    illustrative: areas.some(area => area.illustrative),
  })
  write(out, `${API_BASE}/errors/not-found.json`, json({
    type: 'about:blank',
    title: 'Not found',
    status: 404,
    detail: `Nothing is published at this address. ${API_BASE}/index.json lists what is; a missing id means it isn't listed, so don't guess one.`,
  }))

  const spec = openApi({ areas, release, siteUrl, title })
  write(out, `${API_BASE}/openapi.json`, json(spec))
  write(out, `${API_BASE}/openapi.yaml`, stringify(spec, { lineWidth: 0 }))
  const markdown = apiMarkdown(spec, areas, files)
  write(out, `${API_BASE}/README.md`, markdown)
  return {
    spec,
    markdown,
    files,
  }
}

// --- OpenAPI ----------------------------------------------------------------------------------------

function openApi({ areas, release, siteUrl, title }) {
  const schema = JSON.parse(readFileSync(API_SCHEMA, 'utf8'))
  const components = JSON.parse(JSON.stringify(schema.$defs).replaceAll('#/$defs/', '#/components/schemas/'))
  const ref = name => `#/components/schemas/${name}`
  const used = new Set()
  const ok = (schemaName, isList, description) => {
    const wrapped = `${schemaName}${isList
      ? 'List'
      : 'Answer'}`
    if (!used.has(wrapped)) {
      used.add(wrapped)
      components[wrapped] = wrapper(schemaName, isList, ref)
    }
    return {
      200: {
        description,
        content: {
          'application/json': {
            schema: {
              $ref: ref(wrapped),
            },
          },
        },
      },
    }
  }
  const notFound = {
    404: {
      description: 'Not listed. Don\'t guess an id: say it isn\'t listed.',
      content: {
        'application/problem+json': {
          schema: {
            $ref: ref('Problem'),
          },
        },
      },
    },
  }
  const paths = {}
  for (const area of areas) {
    const tags = [area.title]
    for (const resource of area.resources) {
      if (resource.kind === 'collection') {
        const one = resource.singular ?? resource.name.replace(/s$/, '')
        paths[`/${area.id}/${resource.name}.json`] = {
          get: {
            operationId: resource.listOperationId ?? `list${pascal(area.id)}${pascal(resource.name)}`,
            tags,
            summary: `List ${resource.title.toLowerCase()}`,
            description: resource.description,
            responses: ok(resource.schema, true, `Every ${one}.`),
          },
        }
        const ids = resource.items().map(resource.id)
        paths[`/${area.id}/${resource.name}/{id}.json`] = {
          get: {
            operationId: resource.getOperationId ?? `get${pascal(area.id)}${pascal(one)}`,
            tags,
            summary: `Get a ${one}`,
            description: resource.description,
            parameters: [
              {
                name: 'id',
                in: 'path',
                required: true,
                description: `${resource.idDescription ?? `The ${one}'s id.`}${ids.length
                  ? ` For example: ${ids.slice(0, 8).join(', ')}${ids.length > 8
                    ? `, and ${ids.length - 8} more (see the list)`
                    : ''}.`
                  : ' None are listed yet.'}`,
                schema: {
                  $ref: ref('Id'),
                },
              },
            ],
            responses: {
              ...ok(resource.schema, false, `The ${one}.`),
              ...notFound,
            },
          },
        }
      }
      else if (resource.kind === 'document') {
        paths[`/${area.id}/${resource.name}.json`] = {
          get: {
            operationId: resource.operationId ?? `get${pascal(area.id)}${pascal(resource.name)}`,
            tags,
            summary: resource.title,
            description: resource.description,
            responses: ok(resource.schema, false, resource.title),
          },
        }
      }
      else {
        paths[`/${area.id}/exports/${resource.file}`] = {
          get: {
            operationId: resource.operationId,
            tags,
            summary: resource.title,
            description: resource.description,
            responses: {
              200: {
                description: resource.title,
                content: {
                  [resource.contentType]: {
                    schema: { type: 'string' },
                  },
                },
              },
            },
          },
        }
      }
    }
  }
  paths['/index.json'] = {
    get: {
      operationId: 'getApiIndex',
      tags: ['About the API'],
      summary: 'List the API\'s areas and resources',
      description: 'Where to start: every area, its resources, and the OpenAPI description and documentation.',
      responses: ok('ApiIndex', false, 'The API\'s areas.'),
    },
  }
  const illustrative = areas.filter(area => area.illustrative)
  return {
    openapi: '3.1.0',
    info: {
      title,
      version: `${API_VERSION}${release
        ? `+${release}`
        : ''}`,
      summary: areas.map(area => area.title).join('; '),
      description: [
        ...illustrative.map(area => `**${area.title}: illustrative data.** ${area.illustrativeNote.replace(/^Illustrative data: /, '')} Its answers say \`"meta": { "illustrative": true }\`: never present them as real.`),
        'A read-only API, published with the site as static files: no authentication, no query parameters, GET only. Every JSON answer is `{ data, meta }`: `data` is the resource or a list of them; `meta` says which area and release made it, whether its data is fictional, and, for a list, how many items it has.',
        'A reference to another resource is `{ id, name, href }`, where `href` is relative to this API\'s base; a reference to a person also carries their title, email and telephone number. Ids are lower case, with digits and hyphens.',
        'Each area\'s list is at `<area>/<resource>.json` and each item at `<area>/<resource>/<id>.json`. An address that isn\'t published answers 404 with problem details (`application/problem+json`). `index.json` lists everything.',
        `Versioning: this is ${API_VERSION}. Changes within ${API_VERSION} only add things (a new field, resource or area); anything that would break a client goes in a new version, and ${API_VERSION} stays.`,
        ...areas.map(area => `**${area.title}:** ${area.description}`),
      ].join('\n\n'),
    },
    servers: [
      ...(siteUrl
        ? [
            { url: `${siteUrl.replace(/\/$/, '')}/${API_BASE}`, description: 'The published site' },
          ]
        : []),
      { url: './', description: 'Relative to this description: wherever the site is served' },
    ],
    tags: [
      ...areas.map(area => ({ name: area.title, description: area.description })),
      { name: 'About the API', description: 'Where to start.' },
    ],
    paths,
    components: { schemas: components },
  }
}

// --- Documentation ----------------------------------------------------------------------------------

function apiMarkdown(spec, areas, files) {
  const base = spec.servers[0].url
  const example = path => path.replace('{id}', () => {
    const [, area, name] = path.split('/')
    const found = files.find(file => file.path.startsWith(`${API_BASE}/${area}/${name}/`))
    return found
      ? found.path.split('/').pop().replace(/\.json$/, '')
      : 'id'
  })
  const section = tag => Object.entries(spec.paths).filter(([, { get }]) => get.tags.includes(tag)).map(([path, { get }]) => {
    const types = Object.keys(get.responses[200].content)
    return `### ${get.summary}

\`GET ${path}\` · \`${get.operationId}\` · ${types.map(type => `\`${type}\``).join(', ')}

${get.description}
${(get.parameters ?? []).map(parameter => `\n- \`${parameter.name}\`: ${parameter.description}`).join('')}

\`\`\`bash
curl ${base}${example(path)}
\`\`\`
`
  }).join('\n')
  const sample = files.find(file => !file.isList && file.path.split('/').length === 5)
  return `# ${spec.info.title}

${spec.info.description}

**Base address:** \`${base}\`, or \`api/${API_VERSION}/\` on any host that serves the site.

**For tools and AI assistants:** the [OpenAPI description](openapi.json) (also as [YAML](openapi.yaml))
describes every operation, for function calling or code generation, and the site's
[\`llms.txt\`](../../llms.txt) is a short guide for language models.

${[
  ...areas.map(area => area.title),
  'About the API',
].map(tag => `## ${tag}

${section(tag)}`).join('\n')}
## An answer
${sample
  ? `
\`GET ${sample.path.replace(`${API_BASE}/`, '/')}\`

\`\`\`json
${JSON.stringify(sample.value, null, 2)}
\`\`\`
`
  : ''}
## Errors

An address that isn't published answers \`404\` with problem details:

\`\`\`json
{ "type": "about:blank", "title": "Not found", "status": 404, "detail": "…" }
\`\`\`
`
}

// --- Validation -------------------------------------------------------------------------------------

/** Validates each answer against its schema; returns [{ path, errors }] for the ones that fail. */
export async function validateAnswers(files) {
  const { default: Ajv2020 } = await import('ajv/dist/2020.js')
  const { default: addFormats } = await import('ajv-formats')
  const ajv = new Ajv2020({ allErrors: true, strict: true, allowUnionTypes: true })
  addFormats(ajv)
  const schema = JSON.parse(readFileSync(API_SCHEMA, 'utf8'))
  ajv.addSchema(schema)
  const compiled = new Map()
  const validatorFor = (name, isList) => {
    const key = `${name}:${isList}`
    if (!compiled.has(key))
      compiled.set(key, ajv.compile(wrapper(name, isList, def => `${schema.$id}#/$defs/${def}`)))
    return compiled.get(key)
  }
  return files.map((file) => {
    const validate = validatorFor(file.schema, file.isList)
    return validate(file.value)
      ? null
      : {
          path: file.path,
          errors: validate.errors.map(error => `${error.instancePath || '/'} ${error.message}`),
        }
  }).filter(Boolean)
}
