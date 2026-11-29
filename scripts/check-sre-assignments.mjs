// Check sre-assignments.json and its example (npm run check): every reference names a real SRE,
// domain or team, no id appears twice, and every team and service ends up with an SRE.
import { readSreAssignments, reporter, ROOT, SRE_ASSIGNMENTS } from './lib.mjs'

process.chdir(ROOT)

const report = reporter()
const FILES = [SRE_ASSIGNMENTS, 'templates/sre-assignments.example.json']
const KINDS = ['sres', 'domains', 'teams', 'services']

let counts = ''
for (const file of FILES) {
  let assignments
  try {
    assignments = readSreAssignments(file)
  }
  catch (error) {
    report.error(file, `can't be read as JSON: ${error.message}`)
    continue
  }
  const { data, teams, services, sreOf, problems } = assignments
  for (const kind of KINDS) {
    if (!Array.isArray(data[kind]))
      report.error(file, `"${kind}" should be a list`)
  }
  for (const problem of problems)
    report.error(file, problem)
  for (const id of teams.keys()) {
    if (!sreOf.team(id).sres.length)
      report.warn(file, `team "${id}" has no SRE`)
  }
  for (const id of services.keys()) {
    if (!sreOf.service(id).sres.length)
      report.warn(file, `service "${id}" has no SRE`)
  }
  if (file === SRE_ASSIGNMENTS)
    counts = KINDS.map(kind => `${(data[kind] ?? []).length} ${kind}`).join(', ')
}

report.done(`SRE assignments: ${counts}`)
