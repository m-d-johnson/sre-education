// Look up SRE assignments from sre-assignments.json (npm run sre). Prints JSON, so other tools and
// AI skills can read it.
//
//   npm run sre -- service <id>   the service's SRE(s), its team and domain, and where the SRE comes from
//   npm run sre -- team <id>      the team's SRE(s) and domain
//   npm run sre -- sre <id>       the domains, teams and services an SRE is responsible for
//   npm run sre -- map            every service and team with its SREs, and every SRE with theirs
//   --file <path>                 read another file (for example templates/sre-assignments.example.json)
import { resolve } from 'node:path'
import { readSreAssignments, ROOT, SRE_ASSIGNMENTS, usage } from './lib.mjs'

const HELP = `Usage: npm run sre -- <service|team|sre> <id>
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
if (!['service', 'team', 'sre', 'map'].includes(kind) || (kind !== 'map' && !id))
  usage(HELP)

const assignments = readSreAssignments(file)
const { sres, teams, services, sreOf, responsibilities, problems } = assignments
for (const problem of problems)
  console.error(`warn  ${problem}`)

function person(sreId) {
  return {
    id: sreId,
    ...sres.get(sreId),
  }
}
const print = value => console.log(JSON.stringify(value, null, 2))
function notFound(what) {
  console.error(`No ${what} called "${id}" in ${file}.`)
  process.exit(1)
}

if (kind === 'service') {
  const service = services.get(id) ?? notFound('service')
  const team = teams.get(service.team)
  const { sres: ids, from } = sreOf.service(id)
  print({
    service: id,
    team: service.team,
    domain: team?.domain ?? null,
    sres: ids.map(person),
    from,
  })
}
else if (kind === 'team') {
  const team = teams.get(id) ?? notFound('team')
  const { sres: ids, from } = sreOf.team(id)
  print({
    team: id,
    domain: team.domain,
    sres: ids.map(person),
    from,
    services: [
      ...services.values(),
    ].filter(service => service.team === id).map(service => service.id),
  })
}
else if (kind === 'sre') {
  if (!sres.has(id))
    notFound('SRE')
  print({
    sre: person(id),
    ...responsibilities(id),
  })
}
else {
  print({
    services: Object.fromEntries([
      ...services.keys(),
    ].map(serviceId => [serviceId, sreOf.service(serviceId).sres])),
    teams: Object.fromEntries([
      ...teams.keys(),
    ].map(teamId => [teamId, sreOf.team(teamId).sres])),
    sres: Object.fromEntries([
      ...sres.keys(),
    ].map(sreId => [
      sreId,
      responsibilities(sreId),
    ])),
  })
}
