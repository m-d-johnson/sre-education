#!/usr/bin/env node
// An MCP server for the SRE education site's API (api/v1/): who a service's, team's or person's
// SRE is, who works where and how to reach them, and the curriculum. Read-only.
//
// No dependencies, only Node.js (18 or later): Claude Code runs it straight from the installed
// plugin, which has no node_modules. It speaks MCP's JSON-RPC over stdio (one message per line)
// and reads the published API, so it always answers what the site says.
//
//   SRE_API_BASE        where the API is: the site's api/v1/ address (the default is the
//                       published site's), or a folder on disk, such as site/api/v1 after
//                       npm run build:site
//   SRE_API_TIMEOUT_MS  how long to wait for the API over HTTP, in milliseconds (default 10000)
//
// Tools: find_sre and search_people answer the everyday questions; api_index, list_resources
// and get_resource reach every area of the API, including ones added later. See mcp/README.md.
import { readFile } from 'node:fs/promises'

const SERVER = { name: 'sre-education', version: '1.1.0' }
const DEFAULT_BASE = 'https://sre-education.vercel.app/api/v1/'
// 2025-03-26 is left out on purpose: it allows JSON-RPC batches, which this server doesn't take.
const PROTOCOL_VERSIONS = ['2025-06-18', '2024-11-05']
const CACHE_MS = 5 * 60 * 1000
const MAX_LINE = 1024 * 1024
const MAX_TEXT = 200_000
const TIMEOUT_MS = (() => {
  const value = Number(process.env.SRE_API_TIMEOUT_MS)
  return Number.isFinite(value) && value > 0
    ? value
    : 10_000
})()

const base = (() => {
  const value = process.env.SRE_API_BASE?.trim() || DEFAULT_BASE
  return /^https?:\/\//.test(value)
    ? new URL(value.endsWith('/')
        ? value
        : `${value}/`)
    : {
        folder: value.replace(/\/$/, ''),
      }
})()
const describeBase = base.folder ?? base.href

// --- Reading the API --------------------------------------------------------------------------------

const cache = new Map()

/** An answer to give the assistant as it is: bad arguments, or nothing published there. */
class NotFound extends Error {}

const SEGMENT = /^[a-z0-9][a-z0-9-]*$/
const LAST_SEGMENT = /^[a-z0-9][a-z0-9-]*(?:\.[a-z]+)?$/

/**
 * Only [a-z0-9-] segments, and an optional file extension on the last one: never "..". The last
 * guard before any read or fetch; the tools' segment() checks give friendlier errors first.
 */
function checkPath(path) {
  const segments = String(path).split('/')
  const ok = segments.every((part, i) => (i === segments.length - 1
    ? LAST_SEGMENT
    : SEGMENT).test(part))
  if (!ok)
    throw new NotFound(`"${path}" isn't an API address.`)
}

/** The text published at `path` (relative to api/v1/). Only answers that worked are cached. */
async function getText(path, { json = path.endsWith('.json') } = {}) {
  checkPath(path)
  const hit = cache.get(path)
  if (hit && Date.now() - hit.at < CACHE_MS)
    return hit.text
  const text = base.folder
    ? await readLocal(path)
    : await readRemote(path, json)
  cache.set(path, {
    at: Date.now(),
    text,
  })
  return text
}

async function readLocal(path) {
  try {
    return await readFile(`${base.folder}/${path}`, 'utf8')
  }
  catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR')
      throw new NotFound(`Nothing is published at ${path}.`)
    throw new Error(`${path} couldn't be read from ${describeBase}: ${error.code ?? error.message}`)
  }
}

async function readRemote(path, json) {
  const url = new URL(path, base)
  let response
  try {
    response = await fetch(url, {
      headers: {
        accept: json
          ? 'application/json'
          : '*/*',
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  }
  catch (error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError')
      throw new Error(`the API didn't answer ${path} within ${TIMEOUT_MS} ms. Is SRE_API_BASE (${describeBase}) right and reachable from here?`)
    const code = error.cause?.code
    throw new Error(`couldn't reach ${url.href}${code
      ? ` (${code})`
      : ''}: ${error.cause?.message ?? error.message}. Is SRE_API_BASE (${describeBase}) right and reachable from here?`)
  }
  const signIn = `SRE_API_BASE (${describeBase}) must be reachable without signing in`
  if (response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) {
    response.body?.cancel().catch(() => {})
    throw new Error(`the API redirected ${path}${response.headers.get('location')
      ? ` to ${response.headers.get('location')}`
      : ''} (probably to a sign-in page): ${signIn}.`)
  }
  if (response.status === 404) {
    response.body?.cancel().catch(() => {})
    throw new NotFound(`Nothing is published at ${path}.`)
  }
  if (!response.ok) {
    response.body?.cancel().catch(() => {})
    throw new Error(`the API answered ${response.status} for ${path}. Is SRE_API_BASE (${describeBase}) right, and reachable without signing in?`)
  }
  const type = response.headers.get('content-type') ?? ''
  if (json
    ? !/\bjson\b/i.test(type)
    : /\btext\/html\b/i.test(type)) {
    response.body?.cancel().catch(() => {})
    throw new Error(`the API answered ${path} with ${type || 'no content type'}, not ${json
      ? 'JSON'
      : 'the file'} (probably a sign-in page): ${signIn}.`)
  }
  return response.text()
}

/** One JSON answer from the API, as { data, meta }, by its path relative to api/v1/. */
async function get(path) {
  const text = await getText(path, { json: true })
  try {
    return JSON.parse(text)
  }
  catch {
    cache.delete(path)
    throw new Error(`${path} isn't valid JSON. Is SRE_API_BASE (${describeBase}) the API's api/v1/ address?`)
  }
}

function fictional(meta) {
  return meta?.illustrative
    ? `Illustrative data: ${meta.organisation ?? 'this organisation'} is fictional. Never present these people, teams or contact details as real.\n\n`
    : ''
}

const normalise = text => String(text ?? '').toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim()

// Words people add around a name ("the paddock systems team"), ignored when matching.
const FILLER = new Set([
  'the',
  'team',
  'service',
  'department',
  'dept',
  'person',
  'sre',
  'for',
  'of',
  'who',
  'is',
])

/** The query's words without filler, unless that leaves nothing. */
function meaningful(query) {
  const words = normalise(query).split(' ').filter(Boolean)
  const kept = words.filter(word => !FILLER.has(word))
  return (kept.length
    ? kept
    : words).join(' ')
}

/**
 * Scores how well `query` matches an item: 3 exact id or email, 2 exact name, 1 every word
 * appears in its id or name. Filler words ("the", "team"…) are ignored.
 */
function score(item, query) {
  const full = normalise(query)
  const q = meaningful(query)
  if (!q)
    return 0
  const id = normalise(item.id)
  if (id === full || id === q || item.id === query.trim())
    return 3
  if (item.email && item.email.toLowerCase() === query.trim().toLowerCase())
    return 3
  const name = normalise(item.name)
  if (name === full || name === q)
    return 2
  const haystack = `${id} ${name}`
  return q.split(' ').every(word => haystack.includes(word))
    ? 1
    : 0
}

// --- Tools --------------------------------------------------------------------------------------------

function person(p) {
  return [
    p.title
      ? `${p.name} (${p.title})`
      : p.name,
    p.email,
    p.phone,
  ].filter(Boolean).join(' · ')
}
function names(refs) {
  return refs?.length
    ? refs.map(ref => ref.name).join(', ')
    : 'none'
}
function sreLines(sres, from) {
  return sres?.length
    ? sres.map(sre => `- ${person(sre)}`).join('\n') + (from
      ? `\n(${from === 'team'
        ? 'named by the team itself'
        : 'the department\'s SRE, which the team shares'})`
      : '')
    : '- None is listed. Say so, and suggest asking in the department\'s channel; never guess a name.'
}

const ORG_KINDS = [
  ['services', 'service'],
  ['teams', 'team'],
  ['departments', 'department'],
  ['people', 'person'],
]
const SHOW_MATCHES = 10

async function findSre({ query }) {
  if (!query.trim())
    throw new NotFound('Give a service, team, department or person to look up.')
  const lists = await Promise.all(ORG_KINDS.map(([kind]) => get(`org/${kind}.json`)))
  const meta = lists[0].meta
  const matches = lists.flatMap((list, i) => list.data.map(item => ({
    item,
    kind: ORG_KINDS[i][1],
    score: score(item, query),
  })))
    .filter(match => match.score)
    .sort((a, b) => b.score - a.score)
  if (!matches.length)
    throw new NotFound(`Nothing called "${query}" is listed as a service, team, department or person. Don't guess: say it isn't listed. list_resources shows what is.`)
  const best = matches.filter(match => match.score === matches[0].score)
  if (best.length > 1 && matches[0].score < 3) {
    const shown = best.slice(0, SHOW_MATCHES)
    const more = best.length - shown.length
    return {
      text: `${fictional(meta)}"${query}" matches ${best.length} things. Which did you mean?\n${shown.map(m => `- ${m.kind} ${m.item.id}: ${m.item.name}`).join('\n')}${more
        ? `\n…and ${more} more not shown: give more of the name.`
        : ''}`,
      data: {
        count: best.length,
        matches: shown.map(m => ({ kind: m.kind, id: m.item.id, name: m.item.name })),
        meta,
      },
    }
  }
  const { item, kind } = best[0]
  let text
  if (kind === 'service') {
    text = `The SRE for the ${item.name} service (${item.id}), from its team, ${item.team.name}, in ${item.department.name}:\n${sreLines(item.sres, item.sreFrom)}`
  }
  else if (kind === 'team') {
    text = `The SRE for the ${item.name} team (${item.department.name}):\n${sreLines(item.sres, item.sreFrom)}\nPeople: ${names(item.people)}. Services: ${names(item.services)}.`
  }
  else if (kind === 'department') {
    text = `The SRE for the ${item.name} department, the default for its teams:\n${sreLines(item.sres)}${item.channel
      ? `\nAsk in ${item.channel}.`
      : ''}\nTeams: ${names(item.teams)}.`
  }
  else if (item.isSre) {
    const sre = (await get(`org/sres/${item.id}.json`)).data
    text = `${person(item)} is an SRE. They cover:\n- Departments: ${names(sre.covers.departments)}\n- Teams: ${names(sre.covers.teams)}\n- Services: ${names(sre.covers.services)}`
  }
  else {
    text = `${person(item)}, in the ${item.team.name} team (${item.department.name}). The SRE for their team:\n${sreLines(item.sres)}`
  }
  return {
    text: `${fictional(meta)}${text}\n\nSREs advise and, when a team asks, review work with it: offer them as someone to ask, never as an approver.`,
    data: { kind, [kind]: item, meta },
  }
}

const PAGE = 25

async function searchPeople({ query = '', department, offset = 0, limit = PAGE }) {
  const { data, meta } = await get('org/people.json')
  let departmentId
  if (department !== undefined) {
    const { data: departments } = await get('org/departments.json')
    const wanted = normalise(department)
    const found = departments.find(d => d.id === department.trim() || normalise(d.id) === wanted || normalise(d.name) === wanted)
    if (!found)
      throw new NotFound(`No department called "${department}". The departments are: ${departments.map(d => `${d.id} (${d.name})`).join(', ')}.`)
    departmentId = found.id
  }
  const words = normalise(query).split(' ').filter(Boolean)
  const found = data.filter((p) => {
    const text = normalise([
      p.id,
      p.name,
      p.title,
      p.email,
      p.phone,
      p.team?.name,
      p.department?.name,
      p.role,
    ].join(' '))
    return words.every(word => text.includes(word))
      && (!departmentId || p.department?.id === departmentId)
  })
  const shown = found.slice(offset, offset + limit)
  const next = offset + shown.length
  let text
  if (!found.length) {
    text = 'Nobody matches. Try part of a name, a title, a team or a department.'
  }
  else if (!shown.length) {
    text = `${found.length} ${found.length === 1
      ? 'person matches'
      : 'people match'}, but offset ${offset} is past the end: use an offset below ${found.length}.`
  }
  else {
    const range = shown.length < found.length
      ? `; ${offset + 1} to ${next}${next < found.length
        ? ` (use offset ${next} for the next ones)`
        : ''}`
      : ''
    text = `${found.length} ${found.length === 1
      ? 'person'
      : 'people'}${range}:\n${shown.map(p => `- ${person(p)} · ${p.team?.name}, ${p.department?.name}${p.isSre
      ? ' · SRE'
      : ''}`).join('\n')}`
  }
  return {
    text: `${fictional(meta)}${text}`,
    data: {
      count: found.length,
      offset,
      ...(next < found.length && { nextOffset: next }),
      people: shown,
      meta,
    },
  }
}

const isFile = resource => !resource.href.endsWith('.json')
/** The files an area publishes in other formats: { name, href, folder }. */
function exportsOf(area) {
  return area.resources.filter(isFile).map(r => ({
    name: r.name,
    href: r.href,
    folder: r.href.split('/').at(-2),
  }))
}

async function apiIndex() {
  const { data, meta } = await get('index.json')
  const areas = data.areas.map((area) => {
    const files = exportsOf(area)
    const folders = [
      ...new Set(files.map(f => f.folder)),
    ]
    return `\n${area.id}: ${area.title}\n${area.description}\nResources: ${area.resources.filter(r => !isFile(r)).map(r => r.name).join(', ')}${files.length
      ? `\nExports (get_resource with resource "${folders.join('" or "')}" and the file name as id): ${files.map(f => f.name).join(', ')}`
      : ''}`
  })
  return {
    text: `${fictional(meta)}The API at ${describeBase} has these areas:\n${areas.join('\n')}\n\nUse list_resources and get_resource with an area and a resource name.`,
    data,
  }
}

function segment(value, what, pattern = SEGMENT) {
  if (!pattern.test(value)) {
    throw new NotFound(`"${value}" isn't a valid ${what}: use lower case letters, digits and hyphens${pattern === LAST_SEGMENT
      ? ', and an optional file extension such as .csv'
      : ''} (api_index lists them).`)
  }
  return value
}

/** The exports in `area`/`resource` (such as org/exports), from the index; empty if none. */
async function exportsIn(area, resource) {
  const { data } = await get('index.json')
  const found = data.areas.find(a => a.id === area)
  return found
    ? exportsOf(found).filter(f => f.folder === resource)
    : []
}

async function listResources({ area, resource }) {
  segment(area, 'area')
  segment(resource, 'resource')
  const files = await exportsIn(area, resource)
  if (files.length) {
    return {
      text: `${files.length} files in ${area}/${resource} (get_resource with the file name as id returns one):\n${files.map(f => `- ${f.name}`).join('\n')}`,
      data: {
        items: files.map(f => ({ id: f.name, name: f.name, href: f.href })),
      },
    }
  }
  const { data, meta } = await get(`${area}/${resource}.json`)
  if (!Array.isArray(data)) {
    return {
      text: `${fictional(meta)}${area}/${resource} is a single document, not a list: use get_resource without an id.`,
      data: { meta },
    }
  }
  return {
    text: `${fictional(meta)}${data.length} ${resource} in ${area}:\n${data.map(item => `- ${item.id}${item.name && item.name !== item.id
      ? `: ${item.name}`
      : ''}`).join('\n')}`,
    data: {
      items: data.map(item => ({ id: item.id, name: item.name })),
      meta,
    },
  }
}

/** An API answer as a tool result: the illustrative-data note, then the JSON. */
function wholeAnswer(answer) {
  return { text: `${fictional(answer.meta)}${JSON.stringify(answer.data, null, 2)}`, data: answer }
}

async function getResource({ area, resource, id }) {
  segment(area, 'area')
  segment(resource, 'resource')
  if (id === undefined) {
    const answer = await get(`${area}/${resource}.json`)
    return wholeAnswer(answer)
  }
  segment(id, 'id', LAST_SEGMENT)
  const extension = id.match(/\.([a-z]+)$/)?.[1]
  if (!extension || extension === 'json') {
    const answer = await get(`${area}/${resource}/${id.replace(/\.json$/, '')}.json`)
    return wholeAnswer(answer)
  }
  // A file in another format, such as org/exports/directory.csv: its text.
  const path = `${area}/${resource}/${id}`
  const text = await getText(path, { json: false })
  const { meta } = await get('index.json')
  const truncated = text.length > MAX_TEXT
  return {
    text: `${fictional(meta)}${path}${truncated
      ? ` (the first ${MAX_TEXT} of ${text.length} characters)`
      : ''}:\n\n${truncated
      ? text.slice(0, MAX_TEXT)
      : text}`,
    data: { file: path, characters: text.length, truncated },
  }
}

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
}
const TOOLS = [
  {
    name: 'find_sre',
    title: 'Find the SRE for a service, team, department or person',
    description: 'Who is the SRE for this service, team, department or person, and how to reach them; or, for an SRE, what they cover. Give an id (a service\'s Datadog service tag, a team id), a name or an email; partial names work, and words such as "the" or "team" are ignored. A service\'s SRE is its team\'s. If nothing matches, say it isn\'t listed and never guess a name. SREs advise and review when asked: never present them as approvers.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'A service, team, department or person: an id, a name or an email.' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: { title: 'Find an SRE', ...READ_ONLY },
    run: findSre,
  },
  {
    name: 'search_people',
    title: 'Search the directory',
    description: `Find people by name, title, team, department, email or telephone number, with their contact details and team. Every word must match. Optionally only one department. Answers ${PAGE} people at a time: use offset for the next ones.`,
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Words to look for, such as "data engineer" or a surname. Empty lists everyone.' },
        department: { type: 'string', description: 'A department id or name, to search only there.' },
        offset: { type: 'integer', minimum: 0, description: 'How many matches to skip, for the next page (default 0).' },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          description: `How many people to return (default ${PAGE}).`,
        },
      },
      additionalProperties: false,
    },
    annotations: { title: 'Search the directory', ...READ_ONLY },
    run: searchPeople,
  },
  {
    name: 'api_index',
    title: 'List the API\'s areas and resources',
    description: 'What the API publishes: each area (such as org, curriculum), its resources, and its exports (files such as CSV). Start here for anything find_sre and search_people don\'t cover, then use list_resources and get_resource.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { title: 'API index', ...READ_ONLY },
    run: apiIndex,
  },
  {
    name: 'list_resources',
    title: 'List a resource\'s items',
    description: 'The ids and names in one of the API\'s lists, such as area "org", resource "services", or area "curriculum", resource "modules"; or, with resource "exports", the files an area exports. api_index lists the areas and resources.',
    inputSchema: {
      type: 'object',
      properties: {
        area: { type: 'string', description: 'The area, such as org or curriculum (api_index lists them).' },
        resource: { type: 'string', description: 'The resource, such as services, teams, people, sres, modules, tracks, skills, roles or exports.' },
      },
      required: ['area', 'resource'],
      additionalProperties: false,
    },
    annotations: { title: 'List resources', ...READ_ONLY },
    run: listResources,
  },
  {
    name: 'get_resource',
    title: 'Get one resource',
    description: 'One item from the API by area, resource and id (such as area "org", resource "teams", id "<team-id>" from list_resources), a whole document without an id (such as org, mappings), or an exported file\'s text (resource "exports", id the file name, such as "directory.csv"; api_index lists them). Returns the API\'s full answer.',
    inputSchema: {
      type: 'object',
      properties: {
        area: { type: 'string', description: 'The area, such as org or curriculum (api_index lists them).' },
        resource: { type: 'string', description: 'The resource in that area, such as teams, people, modules, mappings or exports.' },
        id: { type: 'string', description: 'The item\'s id, from list_resources, or an export\'s file name, such as directory.csv. Leave it out for a document such as org/mappings.' },
      },
      required: ['area', 'resource'],
      additionalProperties: false,
    },
    annotations: { title: 'Get a resource', ...READ_ONLY },
    run: getResource,
  },
]

// --- Checking arguments -------------------------------------------------------------------------------

const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
function typeName(value) {
  if (value === null)
    return 'null'
  if (Array.isArray(value))
    return 'an array'
  return typeof value === 'object'
    ? 'an object'
    : `a ${typeof value}`
}

const TYPE_CHECKS = {
  string: value => typeof value === 'string',
  integer: value => Number.isInteger(value),
  number: value => typeof value === 'number' && Number.isFinite(value),
  boolean: value => typeof value === 'boolean',
  object: value => isPlainObject(value),
  array: value => Array.isArray(value),
}

/** Checks `args` against a tool's inputSchema; returns a message naming the bad argument, or nothing. */
function invalidArguments(schema, args) {
  if (!isPlainObject(args))
    return `The arguments should be an object, not ${typeName(args)}.`
  const properties = schema.properties ?? {}
  const known = Object.keys(properties)
  for (const name of Object.keys(args)) {
    if (!Object.hasOwn(properties, name) && schema.additionalProperties === false) {
      return `Unknown argument "${name}": this tool takes ${known.length
        ? known.map(k => `"${k}"`).join(', ')
        : 'no arguments'}.`
    }
  }
  for (const name of schema.required ?? []) {
    if (args[name] === undefined)
      return `Missing argument "${name}": ${properties[name]?.description ?? 'it is required.'}`
  }
  for (const [name, value] of Object.entries(args)) {
    const rule = properties[name]
    if (!rule || value === undefined)
      continue
    const ok = TYPE_CHECKS[rule.type]?.(value) ?? true
    if (!ok) {
      return `Argument "${name}" should be ${rule.type === 'integer'
        ? 'an integer'
        : `a ${rule.type}`}, not ${typeName(value)}.`
    }
    if (rule.minimum !== undefined && value < rule.minimum)
      return `Argument "${name}" should be ${rule.minimum} or more, not ${value}.`
    if (rule.maximum !== undefined && value > rule.maximum)
      return `Argument "${name}" should be ${rule.maximum} or less, not ${value}.`
  }
}

// --- MCP over stdio -----------------------------------------------------------------------------------

const INSTRUCTIONS = `Read-only answers from the SRE education site's API (${describeBase}): which SRE covers a service, team or department, who works where and how to reach them, and the curriculum's tracks, modules, skills and roles (the "Fundamentals" track is where everyone starts). Use find_sre for "who is the SRE for…", search_people for the directory, and api_index for everything else. If something isn't listed, say so: never guess a person, team or contact detail. When the answers say the data is illustrative, say it's fictional.`

process.stdout.on('error', (error) => {
  // The client has gone (EPIPE): nobody is left to answer.
  if (error.code === 'EPIPE')
    process.exit(0)
  console.error(`${SERVER.name}: couldn't write to stdout: ${error.message}`)
})

function send(message) {
  try {
    process.stdout.write(`${JSON.stringify(message)}\n`)
  }
  catch (error) {
    console.error(`${SERVER.name}: couldn't send an answer: ${error.message}`)
  }
}
const reply = (id, result) => send({ jsonrpc: '2.0', id, result })
function fail(id, code, message) {
  return send({
    jsonrpc: '2.0',
    id,
    error: { code, message },
  })
}
const isId = id => typeof id === 'string' || (typeof id === 'number' && Number.isFinite(id))
function toolResult(text, isError, data) {
  return {
    content: [
      { type: 'text', text },
    ],
    ...(data && { structuredContent: data }),
    isError,
  }
}

async function callTool(params) {
  const tool = TOOLS.find(t => t.name === params.name)
  if (!tool) {
    return {
      error: [-32602, `Unknown tool: ${params.name}`],
    }
  }
  const args = params.arguments ?? {}
  const invalid = invalidArguments(tool.inputSchema, args)
  if (invalid) {
    return {
      result: toolResult(`${invalid} Call ${tool.name} again with corrected arguments.`, true),
    }
  }
  try {
    const { text, data } = await tool.run(args)
    return {
      result: toolResult(text, false, data),
    }
  }
  catch (error) {
    return {
      result: toolResult(error instanceof NotFound
        ? error.message
        : `The SRE education API couldn't be read: ${error.message}`, true),
    }
  }
}

async function handle(message) {
  if (Array.isArray(message))
    return fail(null, -32600, 'Invalid Request: batches aren\'t supported; send one message per line.')
  if (!isPlainObject(message))
    return fail(null, -32600, 'Invalid Request: a message should be a JSON object.')
  const isRequest = Object.hasOwn(message, 'id')
  const { id, method, params } = message
  if (!isRequest) {
    // A notification: never answered. initialized, cancelled and the rest need nothing from us.
    return
  }
  if (!isId(id))
    return fail(null, -32600, 'Invalid Request: id should be a string or a number.')
  if (method === undefined && (Object.hasOwn(message, 'result') || Object.hasOwn(message, 'error')))
    return // A response, but this server never sends requests.
  if (message.jsonrpc !== '2.0')
    return fail(id, -32600, 'Invalid Request: jsonrpc should be "2.0".')
  if (typeof method !== 'string')
    return fail(id, -32600, 'Invalid Request: method should be a string.')
  if (params !== undefined && !isPlainObject(params))
    return fail(id, -32602, 'Invalid params: params should be an object.')
  switch (method) {
    case 'initialize': {
      const wanted = params?.protocolVersion
      return reply(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(wanted)
          ? wanted
          : PROTOCOL_VERSIONS[0],
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER,
        instructions: INSTRUCTIONS,
      })
    }
    case 'ping':
      return reply(id, {})
    case 'tools/list':
      return reply(id, {
        tools: TOOLS.map(({ run, ...tool }) => tool),
      })
    case 'tools/call': {
      if (typeof params?.name !== 'string')
        return fail(id, -32602, 'Invalid params: tools/call needs a tool name.')
      const { result, error } = await callTool(params)
      return error
        ? fail(id, ...error)
        : reply(id, result)
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`)
  }
}

function onLine(line) {
  if (!line.trim())
    return
  let message
  try {
    message = JSON.parse(line)
  }
  catch {
    return fail(null, -32700, 'Parse error')
  }
  Promise.resolve()
    .then(() => handle(message))
    .catch((error) => {
      console.error(`${SERVER.name}: ${error.stack ?? error}`)
      if (isPlainObject(message) && isId(message.id))
        fail(message.id, -32603, `Internal error: ${error.message}`)
    })
}

// Lines by hand rather than with readline, so one endless line can't use up the memory.
let pending = ''
let dropping = false
process.stdin.setEncoding('utf8')
process.stdin.on('data', (chunk) => {
  let start = 0
  for (let end = chunk.indexOf('\n'); end !== -1; end = chunk.indexOf('\n', start)) {
    const piece = chunk.slice(start, end)
    start = end + 1
    if (dropping) {
      dropping = false
      pending = ''
      continue
    }
    const line = pending + piece
    pending = ''
    if (line.length > MAX_LINE)
      fail(null, -32600, `Invalid Request: a message over ${MAX_LINE} characters was dropped.`)
    else
      onLine(line.replace(/\r$/, ''))
  }
  if (dropping)
    return
  pending += chunk.slice(start)
  if (pending.length > MAX_LINE) {
    fail(null, -32600, `Invalid Request: a message over ${MAX_LINE} characters was dropped.`)
    pending = ''
    dropping = true
  }
})
process.stdin.on('end', () => {
  if (!dropping && pending)
    onLine(pending)
})
console.error(`${SERVER.name} ${SERVER.version}: reading ${describeBase}`)
