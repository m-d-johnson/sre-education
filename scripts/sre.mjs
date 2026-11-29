// Look up SRE assignments from sre-assignments.json (npm run sre). Prints JSON, the same answers
// the site's API serves (api/sre/ on the built site), so other tools and AI skills can read it.
//
//   npm run sre -- service <id>   the service's SRE(s), its team and department, and where the SRE comes from
//   npm run sre -- team <id>      the team's SRE(s), department, people and services
//   npm run sre -- department <id>  the department's SRE(s) and teams
//   npm run sre -- sre <id>       the departments, teams and services an SRE is responsible for
//   npm run sre -- map            every service, team and department with its SREs, and every SRE with theirs
//   --file <path>                 read another file (for example templates/sre-assignments.example.json)
import { resolve } from 'node:path'
import { readSreAssignments, ROOT, SRE_ASSIGNMENTS, sreLookups, usage } from './lib.mjs'

const HELP = `Usage: npm run sre -- <service|team|department|sre> <id>
       npm run sre -- map
Options: --file <path>  read another assignments file (default: ${SRE_ASSIGNMENTS})`

const args = process.argv.slice(2)
let file = resolve(ROOT, SRE_ASSIGNMENTS)
const fileAt = args.indexOf('--file')
if (fileAt >= 0) {
  if (!args[fileAt + 1])
    usage(HELP)
  file = resolve(process.cwd(), args[fileAt + 1])
  args.splice(fileAt, 2)
}
const [kind, id] = args
if (![
  'service',
  'team',
  'department',
  'sre',
  'map',
].includes(kind) || (kind !== 'map' && !id)) {
  usage(HELP)
}

const assignments = readSreAssignments(file)
for (const problem of assignments.problems)
  console.error(`warn  ${problem}`)

const lookups = sreLookups(assignments)
const answer = kind === 'map'
  ? lookups.map()
  : lookups[kind](id)
if (!answer) {
  console.error(`No ${kind === 'sre'
    ? 'SRE'
    : kind} called "${id}" in ${file}.`)
  process.exit(1)
}
console.log(JSON.stringify(answer, null, 2))
