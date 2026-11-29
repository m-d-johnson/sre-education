// Check sre-assignments.json and its example (npm run check): the SRE team exists, every reference
// names a real department, team or person in the SRE team, no id appears twice, and every team and
// service ends up with an SRE.
import { readSreAssignments, reporter, ROOT, SRE_ASSIGNMENTS } from './lib.mjs'

process.chdir(ROOT)

const report = reporter()
const FILES = [SRE_ASSIGNMENTS, 'templates/sre-assignments.example.json']
const LISTS = ['departments', 'teams', 'services']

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
  const { data, teams, services, people, sres, sreOf, problems } = assignments
  for (const kind of LISTS) {
    if (!Array.isArray(data[kind]))
      report.error(file, `"${kind}" should be a list`)
  }
  for (const team of data.teams ?? []) {
    if (team.people !== undefined && !Array.isArray(team.people))
      report.error(file, `teams: "${team.id}": "people" should be a list`)
  }
  for (const problem of problems)
    report.error(file, problem)
  // Before any SREs are listed, every team lacks one: say so once, not per team.
  if (sres.size) {
    for (const id of teams.keys()) {
      if (!sreOf.team(id).sres.length)
        report.warn(file, `team "${id}" has no SRE`)
    }
    for (const id of services.keys()) {
      if (!sreOf.service(id).sres.length)
        report.warn(file, `service "${id}" has no SRE`)
    }
  }
  if (file === SRE_ASSIGNMENTS) {
    counts = `${(data.departments ?? []).length} departments, ${teams.size} teams, ${people.size} people (${sres.size} SREs), ${services.size} services`
  }
}

report.done(`SRE assignments: ${counts}`)
