// Add or update a skill's row in the skills index (skills/README.md), from its SKILL.md.
//   node scripts/add-skill-to-index.mjs <name> <stage> "<what it does>" "<try saying>"
// <stage> is one of STAGES. The version always comes from SKILL.md, so the index can't drift from
// it. Add the skill to the index's "Which skill do I need?" table by hand.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { frontmatterOf, ROOT, SKILL_STAGES, skillVersion, usage } from './lib.mjs'

process.chdir(ROOT)

const STAGES = Object.keys(SKILL_STAGES)
const INDEX = 'skills/README.md'

const [name, stage, what, trySaying] = process.argv.slice(2)
if (!name || !STAGES.includes(stage) || !what || !trySaying)
  usage(`Usage: node scripts/add-skill-to-index.mjs <name> <${STAGES.join('|')}> "<what it does>" "<try saying>"`)
const skill = join('skills', name, 'SKILL.md')
if (!existsSync(skill))
  usage(`No ${skill}: write the skill first.`)
const version = skillVersion(frontmatterOf(readFileSync(skill, 'utf8')))
if (!version)
  usage(`${skill} has no metadata.version in its front matter.`)

const cell = text => String(text).replaceAll('|', '\\|')
const row = `| [${name}](${name}/) | ${version} | ${stage} | ${cell(what)} | "${cell(trySaying)}" |`
const lines = readFileSync(INDEX, 'utf8').split('\n')
const existing = lines.findIndex(line => line.startsWith(`| [${name}](${name}/)`))
if (existing >= 0) {
  lines[existing] = row
}
else {
  const header = lines.findIndex(line => line.startsWith('| Skill | Version | Stage |'))
  if (header < 0)
    usage(`Couldn't find the skills table in ${INDEX} (a row starting "| Skill | Version | Stage |").`)
  let end = header + 2
  while (lines[end]?.startsWith('|'))
    end++
  lines.splice(end, 0, row)
}
writeFileSync(INDEX, lines.join('\n'))
console.log(`${existing >= 0
  ? 'Updated'
  : 'Added'} ${name} ${version} in ${INDEX}`)
