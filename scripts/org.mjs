// Views of sre-assignments.json (npm run org): who covers what, who works where, and how to reach
// them. Prints to the terminal, or writes a file with --out. The site publishes the same files
// under api/v1/org/exports/ (see scripts/api/org.mjs).
//
//   npm run org -- mappings  [--format md|csv|json]                 SRE -> teams, team -> SREs, and the same for
//                                                                   departments and services (a service's SRE is its team's)
//   npm run org -- chart     [--format mermaid|excalidraw]          an organisation chart
//                            [--no-people] [--services]
//   npm run org -- directory [--format md|csv|json|vcard]           everyone's email and telephone number
//   --file <path>   read another assignments file    --out <path>   write to a file instead of printing
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { readSreAssignments, ROOT, SRE_ASSIGNMENTS, usage } from './lib.mjs'
import { directory, directoryCsv, directoryMarkdown, directoryVcard, excalidrawChart, mappings, mappingsCsv, mappingsMarkdown, mermaidChart } from './org-views.mjs'

const HELP = `Usage: npm run org -- <view> [options]
  mappings   [--format md|csv|json]          SRE -> teams, team -> SREs, and the same for departments and services
  chart      [--format mermaid|excalidraw]   an organisation chart (--no-people: teams only; --services: list services)
  directory  [--format md|csv|json|vcard]    names, titles, teams, emails and telephone numbers
Options: --file <path>  another assignments file (default: ${SRE_ASSIGNMENTS})
         --out <path>   write to a file instead of printing`

const args = process.argv.slice(2)
function take(flag) {
  const at = args.indexOf(flag)
  if (at < 0)
    return undefined
  const value = args[at + 1]
  if (!value || value.startsWith('--'))
    usage(HELP)
  args.splice(at, 2)
  return value
}
function has(flag) {
  const at = args.indexOf(flag)
  if (at >= 0)
    args.splice(at, 1)
  return at >= 0
}
const file = resolve(process.cwd(), take('--file') ?? resolve(ROOT, SRE_ASSIGNMENTS))
const out = take('--out')
const format = take('--format')
const chartOptions = {
  people: !has('--no-people'),
  services: has('--services'),
}
const [view, ...rest] = args
if (rest.length)
  usage(HELP)

const VIEWS = {
  mappings: {
    md: mappingsMarkdown,
    csv: mappingsCsv,
    json: a => `${JSON.stringify(mappings(a), null, 2)}\n`,
  },
  chart: {
    mermaid: a => mermaidChart(a, chartOptions),
    excalidraw: a => excalidrawChart(a, chartOptions),
  },
  directory: {
    md: directoryMarkdown,
    csv: directoryCsv,
    json: a => `${JSON.stringify(directory(a), null, 2)}\n`,
    vcard: directoryVcard,
  },
}
const formats = VIEWS[view] ?? usage(HELP)
const render = formats[format ?? Object.keys(formats)[0]]
  ?? usage(`"${format}" isn't a format for ${view}: use ${Object.keys(formats).join(', ')}.`)

const assignments = readSreAssignments(file)
for (const problem of assignments.problems)
  console.error(`warn  ${problem}`)
if (assignments.illustrative)
  console.error(`note  ${assignments.organisation?.name ?? 'This organisation'} is fictional: illustrative data.`)

const text = render(assignments)
if (out) {
  writeFileSync(resolve(process.cwd(), out), text)
  console.error(`Wrote ${out}`)
}
else {
  process.stdout.write(text)
}
