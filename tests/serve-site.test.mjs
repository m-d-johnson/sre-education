// scripts/serve-site.mjs: the local static server (npm run serve:site), started on a free port
// on this machine against a temporary site.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { request } from 'node:http'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { ROOT } from '../scripts/lib.mjs'
import { runScript, scratch, writeFiles } from './helpers.mjs'

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer().listen(0, '127.0.0.1', () => {
      const { port } = probe.address()
      probe.close(() => resolve(port))
    }).on('error', reject)
  })
}

/** A raw GET (fetch would normalise paths like /../ and //), resolving to { status, headers, body }. */
function get(port, path) {
  return new Promise((resolve, reject) => {
    request({ host: '127.0.0.1', port, path }, (response) => {
      let body = ''
      response.setEncoding('utf8')
      response.on('data', (chunk) => {
        body += chunk
      })
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body }))
    }).on('error', reject).end()
  })
}

describe('serve-site', () => {
  let server
  let port
  const site = mkdtempSync(join(tmpdir(), 'sre-serve-'))
  before(async () => {
    writeFiles(site, {
      'index.html': '<h1>Home</h1>',
      'docs/index.html': 'docs',
      'deck/index.html.md': '# Deck',
      'llms.txt': 'llms',
      'app.mjs': 'export {}',
      'blob.bin': 'x',
      'api/v1/index.json': '{"ok":true}',
      'api/v1/errors/not-found.json': '{"title":"Not found"}',
    })
    port = await freePort()
    server = spawn(process.execPath, [
      '--import',
      join(import.meta.dirname, 'fixtures/exit-on-sigterm.mjs'),
      join(ROOT, 'scripts/serve-site.mjs'),
    ], {
      env: {
        ...process.env,
        SITE_DIR: site,
        PORT: String(port),
        HOST: '127.0.0.1',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    await new Promise((resolve, reject) => {
      server.stdout.on('data', chunk => String(chunk).includes('Serving') && resolve())
      server.on('exit', code => reject(new Error(`serve-site exited with ${code}`)))
    })
  })
  after(async () => {
    server?.kill()
    await new Promise(resolve => server?.exitCode === null
      ? server.on('exit', resolve)
      : resolve())
    rmSync(site, { recursive: true, force: true })
  })

  it('serves files with their content type and no caching', async () => {
    const home = await get(port, '/')
    assert.equal(home.status, 200)
    assert.equal(home.body, '<h1>Home</h1>')
    assert.equal(home.headers['content-type'], 'text/html; charset=utf-8')
    assert.equal(home.headers['cache-control'], 'no-store')
    assert.equal(home.headers['access-control-allow-origin'], undefined)
    assert.equal((await get(port, '/app.mjs')).headers['content-type'], 'text/javascript; charset=utf-8')
    assert.equal((await get(port, '/blob.bin')).headers['content-type'], 'application/octet-stream')
  })

  it('lets any origin read the API, llms.txt and Markdown copies', async () => {
    for (const path of ['/api/v1/index.json', '/llms.txt', '/deck/index.html.md'])
      assert.equal((await get(port, path)).headers['access-control-allow-origin'], '*', path)
  })

  it('redirects a folder to its slash, never off the server', async () => {
    const folder = await get(port, '/docs')
    assert.equal(folder.status, 301)
    assert.equal(folder.headers.location, '/docs/')
    assert.equal((await get(port, '/docs/')).body, 'docs')
    // A path that decodes to //docs mustn't become a redirect to the host "docs".
    const sneaky = await get(port, '/.//docs')
    assert.equal(sneaky.status, 301)
    assert.equal(sneaky.headers.location, '/docs/')
  })

  it('answers a missing API address with problem details, and anything else with 404', async () => {
    const api = await get(port, '/api/v1/org/teams/nobody.json')
    assert.equal(api.status, 404)
    assert.equal(api.headers['content-type'], 'application/problem+json; charset=utf-8')
    assert.equal(api.body, '{"title":"Not found"}')
    const page = await get(port, '/nothing.html')
    assert.equal(page.status, 404)
    assert.equal(page.body, 'Not found')
  })

  it('refuses paths outside the site and bad encodings', async () => {
    // Encoded slashes survive URL parsing, so this decodes to /../../etc/passwd.
    assert.equal((await get(port, '/..%2F..%2Fetc%2Fpasswd')).status, 403)
    assert.equal((await get(port, '/%E0%A4%A')).status, 400)
  })
})

describe('serve-site without a site', () => {
  it('exits 2 with advice when there is nothing to serve', (t) => {
    const result = runScript('serve-site.mjs', [], {
      env: {
        SITE_DIR: join(scratch(t), 'missing'),
        PORT: '0',
      },
    })
    assert.equal(result.status, 2)
    assert.match(result.stderr, /Nothing to serve in/)
  })
})
