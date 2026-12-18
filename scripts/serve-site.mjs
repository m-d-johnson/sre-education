// Serve the built site locally (npm run serve:site), at http://localhost:8770/.
//
//   npm run serve:site                 serve site/ as it is
//   npm run preview                    rebuild everything, then serve it
//   PORT=9000 npm run serve:site       another port
//   SITE_DIR=~/Downloads/site npm run serve:site
//                                      another folder, such as a release's sre-education-site.zip, unzipped
//   SITE_DIR=modules PORT=8774 npm run serve:site
//                                      every module's own build, for checking slides (see AGENTS.md)
//
// Unlike `python3 -m http.server`, it tells the browser not to cache anything, so a reload
// after a rebuild always shows the new build rather than a stale copy. It listens on this
// machine only (HOST=0.0.0.0 to listen on every interface, as the Docker image does). For hosting, upload site/ anywhere static (see the README).
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { ROOT, usage } from './lib.mjs'

const SITE = resolve(ROOT, process.env.SITE_DIR ?? 'site')
const PORT = Number(process.env.PORT ?? 8770)
// This machine only, unless HOST says otherwise (the Docker image sets 0.0.0.0, so the published
// port reaches it).
const HOST = process.env.HOST ?? '127.0.0.1'
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.yaml': 'application/yaml; charset=utf-8',
  '.yml': 'application/yaml; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.vcf': 'text/vcard; charset=utf-8',
  '.mmd': 'text/plain; charset=utf-8',
  '.excalidraw': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
}

// The site needs building first; another folder (SITE_DIR) only needs to exist.
if (process.env.SITE_DIR
  ? !existsSync(SITE)
  : !existsSync(join(SITE, 'index.html'))) {
  usage(`Nothing to serve in ${SITE}: run npm run build:site first (or npm run preview), or set SITE_DIR.`)
}

const server = createServer((request, response) => {
  let path
  try {
    path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  }
  catch {
    response.writeHead(400).end('Bad request')
    return
  }
  let file = normalize(join(SITE, path))
  if (file !== SITE && !file.startsWith(SITE + sep)) {
    response.writeHead(403).end('Forbidden')
    return
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) {
      // One leading slash, so a path like //example.com can't redirect off this server.
      response.writeHead(301, { Location: `/${path.replace(/^\/+/, '')}/` }).end()
      return
    }
    file = join(file, 'index.html')
  }
  if (!existsSync(file)) {
    // The API answers a missing address with problem details, as the hosted site does.
    const problem = join(SITE, 'api', 'v1', 'errors', 'not-found.json')
    if (path.startsWith('/api/') && existsSync(problem)) {
      response.writeHead(404, { 'Content-Type': 'application/problem+json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' })
      createReadStream(problem).pipe(response)
      return
    }
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found')
    return
  }
  response.writeHead(200, {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
    // The API and llms.txt can be read from any origin, as on the hosted site.
    ...(/^\/(?:api\/|llms(?:-full)?\.txt$)|\.md$/.test(path)
      ? { 'Access-Control-Allow-Origin': '*' }
      : {}),
  })
  createReadStream(file).on('error', () => response.destroy()).pipe(response)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE')
    usage(`Port ${PORT} is in use: stop whatever is serving there (lsof -i :${PORT}), or set PORT.`)
  throw error
})
server.listen(PORT, HOST, () => console.log(`Serving ${SITE} at http://localhost:${PORT}/ (Ctrl+C to stop)`))
