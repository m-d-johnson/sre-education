// Check the MCP server (npm run check): build the API into a scratch folder, start
// mcp/sre-education.mjs against it over stdio, and check the handshake, the tool list and each
// tool's answers, including the not-found ones; that bad input (null, malformed JSON, batches,
// bad arguments) gets the right JSON-RPC answer and never stops the server; that notifications
// are never answered; and, over HTTP, that a hanging API times out, a redirect to a sign-in page
// says so, and a refused connection names its cause.
//
// MCP_SERVER=<file> checks another copy of the server, such as an older version.
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join, normalize } from 'node:path'
import { apiAreas } from './api/areas.mjs'
import { API_BASE, buildApi } from './api/registry.mjs'
import { reporter, ROOT } from './lib.mjs'

process.chdir(ROOT)
const report = reporter()
const SERVER_FILE = process.env.MCP_SERVER ?? 'mcp/sre-education.mjs'
const out = mkdtempSync(join(tmpdir(), 'sre-mcp-'))
const { areas, assignments } = apiAreas()
buildApi({ out, areas })
const apiFolder = join(out, API_BASE)
const expect = (ok, what) => ok || report.error('mcp/sre-education.mjs', what)

/** Starts the server with `env` and returns a client: call(), send(), next() and stop(). */
function start(env) {
  const server = spawn(process.execPath, [SERVER_FILE], {
    env: {
      ...process.env,
      ...env,
    },
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  const queue = []
  const waiters = []
  let exited = null
  let buffer = ''
  function deliver() {
    for (let i = 0; i < waiters.length; i++) {
      const waiter = waiters[i]
      const index = queue.findIndex(waiter.match)
      if (index !== -1) {
        waiters.splice(i--, 1)
        waiter.resolve(queue.splice(index, 1)[0])
      }
      else if (exited) {
        waiters.splice(i--, 1)
        waiter.reject(new Error(`the server stopped (${exited}) before ${waiter.what}`))
      }
    }
  }
  server.stdout.setEncoding('utf8')
  server.stdout.on('data', (chunk) => {
    buffer += chunk
    const lines = buffer.split('\n')
    buffer = lines.pop()
    for (const line of lines.filter(Boolean)) {
      try {
        queue.push(JSON.parse(line))
      }
      catch {
        report.error('mcp/sre-education.mjs', `wrote a line that isn't JSON: ${line.slice(0, 120)}`)
      }
    }
    deliver()
  })
  server.stderr.resume()
  server.stdin.on('error', () => {})
  server.on('exit', (code, signal) => {
    exited = signal ?? `exit code ${code}`
    deliver()
  })
  /** The first message received that `match` accepts, in the order they arrived. */
  function wait(match, what, ms = 5000) {
    return new Promise((resolve, reject) => {
      let timer
      const waiter = {
        match,
        what,
        resolve: (message) => {
          clearTimeout(timer)
          resolve(message)
        },
        reject: (error) => {
          clearTimeout(timer)
          reject(error)
        },
      }
      timer = setTimeout(() => {
        waiters.splice(waiters.indexOf(waiter), 1)
        reject(new Error(`${what}: no answer in ${ms} ms`))
      }, ms)
      waiters.push(waiter)
      deliver()
    })
  }
  let nextId = 1
  const send = line => !exited && server.stdin.write(`${line}\n`)
  return {
    send,
    /** Sends a request and waits for the answer with its id. */
    call(method, params, ms) {
      const id = nextId++
      send(JSON.stringify({ jsonrpc: '2.0', id, method, params }))
      return wait(message => message.id === id, method, ms)
    },
    /** The next message received, whatever it is. */
    next: (what, ms) => wait(() => true, what, ms),
    stop: () => server.kill(),
    get exited() {
      return exited
    },
  }
}

const text = result => result?.content?.[0]?.text ?? JSON.stringify(result).slice(0, 160)

async function handshake(client) {
  const init = await client.call('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'check', version: '0' },
  })
  expect(init.result?.protocolVersion === '2025-06-18', `initialize: ${JSON.stringify(init.error ?? init.result).slice(0, 120)}`)
  client.send(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }))
}

/** The tools, the answers they give and the not-found ones: over stdio, against the folder. */
async function checkTools(client) {
  const tool = async (name, args) => (await client.call('tools/call', { name, arguments: args })).result
  const { tools } = (await client.call('tools/list', {})).result
  for (const name of [
    'find_sre',
    'search_people',
    'api_index',
    'list_resources',
    'get_resource',
  ])
    expect(tools.some(t => t.name === name && t.description && t.inputSchema && t.annotations?.readOnlyHint), `tools/list: ${name} is missing, or has no description, schema or read-only hint`)

  // A service's SRE comes from its team: compare with the data the API was built from.
  const service = [
    ...assignments.services.values(),
  ][0]
  if (service) {
    const found = await tool('find_sre', { query: service.id })
    const expected = assignments.sreOf.service(service.id).sres.map(id => assignments.people.get(id).name)
    expect(!found.isError && expected.every(name => text(found).includes(name)), `find_sre ${service.id}: expected ${expected.join(', ')}; got ${text(found).slice(0, 160)}`)
    expect(found.structuredContent?.kind === 'service', 'find_sre: structuredContent should say kind "service"')
    if (assignments.illustrative)
      expect(text(found).startsWith('Illustrative data'), 'find_sre: fictional data should say so first')
  }
  const team = [
    ...assignments.teams.values(),
  ].find(t => t.name.split(' ').length > 1) ?? [
    ...assignments.teams.values(),
  ][0]
  if (team) {
    const byName = await tool('find_sre', { query: team.name })
    expect(!byName.isError && byName.structuredContent?.kind === 'team', `find_sre by name "${team.name}": ${text(byName).slice(0, 120)}`)
    // Filler words around a name are ignored: "the paddock systems team".
    const filler = await tool('find_sre', { query: `the ${team.name} team` })
    expect(!filler.isError && filler.structuredContent?.team?.id === team.id, `find_sre "the ${team.name} team": should find the team ${team.id}; got ${text(filler).slice(0, 160)}`)
  }
  const missing = await tool('find_sre', { query: 'no-such-thing-at-all' })
  expect(missing.isError && /isn't listed/.test(text(missing)), 'find_sre: an unknown name should be an error that says it isn\'t listed')
  const many = await tool('find_sre', { query: 'a' })
  const shown = many.structuredContent?.matches?.length ?? 0
  expect(!many.isError && (!(many.structuredContent?.count > shown) || /\d+ more not shown/.test(text(many))), `find_sre "a": with more matches than shown, should say how many more; got ${text(many).slice(-120)}`)

  const people = [
    ...assignments.people.values(),
  ]
  const person = people[0]
  if (person) {
    const found = await tool('search_people', {
      query: person.name.split(' ').at(-1),
    })
    expect(!found.isError && text(found).includes(person.name), `search_people: should find ${person.name}`)
    if (person.email) {
      const byEmail = await tool('find_sre', { query: person.email })
      expect(!byEmail.isError && byEmail.structuredContent?.person?.id === person.id, `find_sre by email ${person.email}: ${text(byEmail).slice(0, 120)}`)
    }
  }
  // Every person is reachable a page at a time.
  const seen = new Set()
  let offset = 0
  for (let page = 0; page < 50 && offset !== undefined; page++) {
    const answer = await tool('search_people', { offset, limit: 10 })
    for (const p of answer.structuredContent?.people ?? [])
      seen.add(p.id)
    offset = answer.structuredContent?.nextOffset
  }
  expect(seen.size === people.length, `search_people with offset: reached ${seen.size} of ${people.length} people`)
  const badDepartment = await tool('search_people', { department: 'no-such-department' })
  expect(badDepartment.isError && /No department called/.test(text(badDepartment)), `search_people: an unknown department should say so; got ${text(badDepartment).slice(0, 120)}`)

  const index = await tool('api_index', {})
  expect(!index.isError && areas.every(area => text(index).includes(area.id)), 'api_index: should list every area')
  const modules = await tool('list_resources', { area: 'curriculum', resource: 'modules' })
  expect(!modules.isError && /\d+ modules in curriculum/.test(text(modules)), 'list_resources curriculum/modules')
  const mappings = await tool('get_resource', { area: 'org', resource: 'mappings' })
  expect(!mappings.isError && mappings.structuredContent?.data?.teamToSres, 'get_resource org/mappings')

  // Exports: listed by api_index, and get_resource returns their text.
  const indexJson = JSON.parse(readFileSync(join(apiFolder, 'index.json'), 'utf8'))
  const exported = indexJson.data.areas.flatMap(area => area.resources.filter(r => !r.href.endsWith('.json')).map(r => ({ area: area.id, ...r })))
  if (exported.length) {
    const file = exported[0]
    const [, folder, name] = file.href.split('/')
    expect(text(index).includes(file.name), `api_index: should list the export ${file.name}`)
    const got = await tool('get_resource', { area: file.area, resource: folder, id: name })
    const firstLine = readFileSync(join(apiFolder, file.href), 'utf8').split('\n')[0]
    expect(!got.isError && text(got).includes(firstLine), `get_resource ${file.href}: should return the file's text; got ${text(got).slice(0, 120)}`)
  }

  const escape = await tool('get_resource', { area: '..', resource: 'etc' })
  expect(escape.isError, 'get_resource: a path outside the API should be refused')
  const slash = await tool('get_resource', { area: 'org', resource: 'exports', id: '../index.json' })
  expect(slash.isError, 'get_resource: an id with a slash should be refused')

  // Bad arguments are a tool error naming the argument, never "the API couldn't be read".
  const wrongType = await tool('find_sre', { query: 42 })
  expect(wrongType?.isError && /"query"/.test(text(wrongType)) && !/couldn't be read/.test(text(wrongType)), `find_sre with a number: should name the argument "query"; got ${text(wrongType).slice(0, 120)}`)
  const unknownArg = await tool('find_sre', { query: 'x', colour: 'teal' })
  expect(unknownArg?.isError && /"colour"/.test(text(unknownArg)), `find_sre with an unknown argument: should name it; got ${text(unknownArg).slice(0, 120)}`)
  const badOffset = await tool('search_people', { offset: -1 })
  expect(badOffset?.isError && /"offset"/.test(text(badOffset)), `search_people with offset -1: should name the argument; got ${text(badOffset).slice(0, 120)}`)

  const unknown = await client.call('tools/call', { name: 'no_such_tool', arguments: {} })
  expect(unknown.error?.code === -32602, 'tools/call: an unknown tool should be a JSON-RPC error')
  const method = await client.call('no/such/method', {})
  expect(method.error?.code === -32601, 'an unknown method should answer -32601')
}

/** Bad input gets the right JSON-RPC answer, in order, and the server keeps answering. */
async function checkProtocol(client) {
  const invalid = async (line, what, code = -32600) => {
    client.send(line)
    const answer = await client.next(what)
    expect(answer.error?.code === code && answer.id === null, `${what}: should answer ${code} with id null; got ${JSON.stringify(answer).slice(0, 120)}`)
  }
  for (const line of ['null', '42', '"x"', 'true'])
    await invalid(line, `a line of ${line}`)
  await invalid('{not json', 'malformed JSON', -32700)
  await invalid(JSON.stringify([
    { jsonrpc: '2.0', id: 900, method: 'ping' },
  ]), 'a batch')
  await invalid(JSON.stringify({
    jsonrpc: '2.0',
    id: { a: 1 },
    method: 'ping',
  }), 'an id that is an object')
  await invalid(JSON.stringify({ jsonrpc: '2.0', id: null, method: 'ping' }), 'an id of null')
  client.send(JSON.stringify({ id: 901, method: 'ping' }))
  const noVersion = await client.next('a request without jsonrpc')
  expect(noVersion.error?.code === -32600 && noVersion.id === 901, `a request without jsonrpc "2.0": should answer -32600; got ${JSON.stringify(noVersion).slice(0, 120)}`)
  await invalid('x'.repeat(1024 * 1024 + 10), 'a line over 1 MB')

  // Notifications are never answered: not an unknown method, not a tool call.
  client.send(JSON.stringify({ jsonrpc: '2.0', method: 'no/such/notification' }))
  client.send(JSON.stringify({
    jsonrpc: '2.0',
    method: 'tools/call',
    params: {
      name: 'find_sre',
      arguments: { query: 'x' },
    },
  }))
  client.send(JSON.stringify({
    jsonrpc: '2.0',
    method: 'tools/call',
    params: { name: 'no_such_tool' },
  }))
  client.send(JSON.stringify({ jsonrpc: '2.0', id: 902, method: 'ping' }))
  const after = await client.next('a ping after notifications')
  expect(after.id === 902 && after.result, `notifications should get no answer: the next message should be the ping's; got ${JSON.stringify(after).slice(0, 120)}`)
  const still = await client.call('ping', {})
  expect(still.result && !client.exited, 'the server should still answer after bad input')
}

const TYPES = {
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
}

/** A tiny HTTP server for the API folder, with one path that never answers and some that redirect. */
function apiServer() {
  const hanging = []
  const server = createServer((request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname
    if (path.includes('/hang/'))
      return hanging.push(response)
    if (path.includes('/redirect/'))
      return response.writeHead(302, { location: '/sign-in.html' }).end()
    if (path === '/sign-in.html' || path.includes('/html/'))
      return response.writeHead(200, { 'content-type': 'text/html' }).end('<html>Sign in</html>')
    const file = normalize(join(out, path))
    try {
      if (!file.startsWith(out))
        throw new Error('outside')
      const body = readFileSync(file)
      response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body)
    }
    catch {
      response.writeHead(404, { 'content-type': 'application/json' }).end('{}')
    }
  })
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({
    port: server.address().port,
    close: () => new Promise((done) => {
      for (const response of hanging)
        response.destroy()
      server.closeAllConnections?.()
      server.close(done)
    }),
  })))
}

/** Over HTTP: a normal lookup works, a hang times out, a redirect or HTML says to avoid sign-in. */
async function checkHttp() {
  const http = await apiServer()
  const client = start({ SRE_API_BASE: `http://127.0.0.1:${http.port}/${API_BASE}/`, SRE_API_TIMEOUT_MS: '300' })
  const tool = async (name, args, ms) => (await client.call('tools/call', { name, arguments: args }, ms)).result
  try {
    await handshake(client)
    const service = [
      ...assignments.services.values(),
    ][0]
    if (service) {
      const found = await tool('find_sre', { query: service.id })
      expect(!found.isError && found.structuredContent?.kind === 'service', `HTTP: find_sre ${service.id} should work; got ${text(found).slice(0, 160)}`)
    }
    const csv = await tool('get_resource', { area: 'org', resource: 'exports', id: 'directory.csv' })
    expect(!csv.isError, `HTTP: get_resource org/exports/directory.csv should work; got ${text(csv).slice(0, 160)}`)
    const began = Date.now()
    const hang = await tool('get_resource', { area: 'hang', resource: 'forever' }, 4000)
    expect(hang.isError && /didn't answer/.test(text(hang)) && Date.now() - began < 2000, `HTTP: an API that never answers should time out within 2 seconds; got ${text(hang).slice(0, 160)} after ${Date.now() - began} ms`)
    const redirect = await tool('get_resource', { area: 'redirect', resource: 'away' })
    expect(redirect.isError && /redirected/.test(text(redirect)) && /without signing in/.test(text(redirect)), `HTTP: a redirect should say SRE_API_BASE must be reachable without signing in; got ${text(redirect).slice(0, 160)}`)
    const html = await tool('get_resource', { area: 'html', resource: 'page' })
    expect(html.isError && /without signing in/.test(text(html)), `HTTP: an HTML answer should say it isn't JSON; got ${text(html).slice(0, 160)}`)
    // Errors aren't cached: the same path works once the API does.
    const again = await tool('get_resource', { area: 'org', resource: 'mappings' })
    expect(!again.isError, 'HTTP: get_resource org/mappings should work')
  }
  finally {
    client.stop()
    await http.close()
  }
  // A refused connection names its cause.
  const closed = start({ SRE_API_BASE: `http://127.0.0.1:${http.port}/${API_BASE}/`, SRE_API_TIMEOUT_MS: '300' })
  try {
    await handshake(closed)
    const refused = (await closed.call('tools/call', { name: 'api_index', arguments: {} })).result
    expect(refused.isError && /ECONNREFUSED/.test(text(refused)), `HTTP: a refused connection should say ECONNREFUSED; got ${text(refused).slice(0, 160)}`)
  }
  finally {
    closed.stop()
  }
}

const client = start({ SRE_API_BASE: apiFolder })
try {
  await handshake(client)
  await checkTools(client)
  await checkProtocol(client)
}
catch (error) {
  report.error('mcp/sre-education.mjs', error.message)
}
finally {
  client.stop()
}
try {
  await checkHttp()
}
catch (error) {
  report.error('mcp/sre-education.mjs', `HTTP: ${error.message}`)
}
finally {
  rmSync(out, { recursive: true, force: true })
}
report.done('MCP server: handshake, tools, answers, bad input and HTTP')
