// Check the site's API (npm run check): build it into a scratch folder and validate every JSON
// answer against schemas/api-v1.schema.json, and the SRE assignments files against
// schemas/sre-assignments.schema.json. A failure here means the code and the schema disagree.
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apiAreas } from './api/areas.mjs'
import { buildApi, validateAnswers } from './api/registry.mjs'
import { reporter, ROOT, sreAssignmentsFilesToCheck } from './lib.mjs'

process.chdir(ROOT)
const report = reporter()

// The data files, against their own schema.
const { default: Ajv2020 } = await import('ajv/dist/2020.js')
const { default: addFormats } = await import('ajv-formats')
const ajv = new Ajv2020({ allErrors: true, strict: true, allowUnionTypes: true })
addFormats(ajv)
const validateData = ajv.compile(JSON.parse(readFileSync('schemas/sre-assignments.schema.json', 'utf8')))
for (const file of sreAssignmentsFilesToCheck()) {
  if (!validateData(JSON.parse(readFileSync(file, 'utf8')))) {
    for (const error of validateData.errors)
      report.error(file, `${error.instancePath || '/'} ${error.message}`)
  }
}

// The API, built from the real data and from the example, against the API's schema.
let answers = 0
for (const assignmentsFile of sreAssignmentsFilesToCheck()) {
  const out = mkdtempSync(join(tmpdir(), 'sre-api-'))
  try {
    const { areas } = apiAreas({
      assignmentsFile: join(ROOT, assignmentsFile),
    })
    const { files, spec } = buildApi({
      out,
      areas,
      release: '2026010101',
      siteUrl: 'https://example.org',
      title: 'API',
    })
    answers += files.length
    for (const failure of await validateAnswers(files)) {
      for (const error of failure.errors.slice(0, 5))
        report.error(`${failure.path} (from ${assignmentsFile})`, error)
    }
    // Every operation needs a unique id, a summary and a description, for tools that call it.
    const ids = new Set()
    for (const [path, { get }] of Object.entries(spec.paths)) {
      if (!get.operationId || ids.has(get.operationId))
        report.error('OpenAPI', `${path}: missing or repeated operationId "${get.operationId}"`)
      ids.add(get.operationId)
      if (!get.summary || !get.description)
        report.error('OpenAPI', `${path}: needs a summary and a description`)
    }
    const refs = new Set(JSON.stringify(spec).match(/#\/components\/schemas\/\w+/g))
    for (const ref of refs) {
      if (!spec.components.schemas[ref.split('/').pop()])
        report.error('OpenAPI', `${ref} isn't defined`)
    }
  }
  finally {
    rmSync(out, { recursive: true, force: true })
  }
}

report.done(`API: ${answers} answers validated against schemas/api-v1.schema.json`)
