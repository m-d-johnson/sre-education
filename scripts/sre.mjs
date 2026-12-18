// Look up the organisation's SREs from sre-assignments.json (npm run sre). Prints exactly what
// the site's API serves at api/v1/org/ ({ data, meta }), so scripts and AI skills can use either.
//
//   npm run sre -- service <id>      a service's SRE (from its team), team and department
//   npm run sre -- team <id>         a team's SRE, department, people and services
//   npm run sre -- department <id>   a department's SRE and teams
//   npm run sre -- person <id>       a person's contact details, team, department and SRE
//   npm run sre -- sre <id>          an SRE and the departments, teams and services they cover
//   --file <path>                    read another file (for example templates/sre-assignments.example.json)
import { resolve } from 'node:path'
import { orgArea } from './api/org.mjs'
import { API_VERSION } from './api/registry.mjs'
import { readSreAssignments, ROOT, SRE_ASSIGNMENTS, usage } from './lib.mjs'

const KINDS = [
  'service',
  'team',
  'department',
  'person',
  'sre',
]
const HELP = `Usage: npm run sre -- <${KINDS.join('|')}> <id>
Options: --file <path>  read another assignments file (default: ${SRE_ASSIGNMENTS})
For whole lists, mappings, the directory and charts: npm run org.`

const args = process.argv.slice(2)
let file = resolve(ROOT, SRE_ASSIGNMENTS)
const fileAt = args.indexOf('--file')
if (fileAt >= 0) {
  if (!args[fileAt + 1])
    usage(HELP)
  file = resolve(process.cwd(), args[fileAt + 1])
  args.splice(fileAt, 2)
}
const [kind, id, ...rest] = args
if (!KINDS.includes(kind) || !id || rest.length)
  usage(HELP)

const assignments = readSreAssignments(file)
for (const problem of assignments.problems)
  console.error(`warn  ${problem}`)

const area = orgArea(assignments)
const known = {
  service: assignments.services,
  team: assignments.teams,
  department: assignments.departments,
  person: assignments.people,
  sre: assignments.sres,
}
if (!known[kind].has(id)) {
  console.error(`No ${kind === 'sre'
    ? 'SRE'
    : kind} called "${id}" in ${file}.`)
  process.exit(1)
}
console.log(JSON.stringify({
  data: area.get[kind](id),
  meta: {
    api: `org/${API_VERSION}`,
    release: null,
    illustrative: assignments.illustrative,
    ...(area.organisation
      ? { organisation: area.organisation }
      : {}),
  },
}, null, 2))
