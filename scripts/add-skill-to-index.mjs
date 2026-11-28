// Add or update a skill's row in the skills index (skills/README.md), from its SKILL.md.
//   node scripts/add-skill-to-index.mjs <name> <stage> "<what it does>" "<try saying>"
// <stage> is one of: Before, On call, After, Practice, Ongoing. Also add the skill to the
// "Which skill do I need?" table by hand.
// The version always comes from the skill's SKILL.md, so the index can't drift from it.
import { readFileSync, writeFileSync } from 'node:fs'

const [name, stage, what, trySaying] = process.argv.slice(2)
const STAGES = ['Before', 'On call', 'After', 'Practice', 'Ongoing']
if (!name || !STAGES.includes(stage) || !what || !trySaying) {
  console.error(`Usage: node scripts/add-skill-to-index.mjs <name> <${STAGES.join('|')}> "<what it does>" "<try saying>"`)
  process.exit(1)
}
const version = readFileSync(`skills/${name}/SKILL.md`, 'utf8').match(/^version:\s*(\S+)/m)?.[1]
const row = `| [${name}](${name}/) | ${version} | ${stage} | ${what} | "${trySaying}" |`
const lines = readFileSync('skills/README.md', 'utf8').split('\n')
const existing = lines.findIndex(l => l.startsWith(`| [${name}](${name}/)`))
if (existing >= 0) {
  lines[existing] = row
}
else {
  const header = lines.findIndex(l => l.startsWith('| Skill | Version | Stage |'))
  let end = header + 2
  while (lines[end]?.startsWith('|')) end++
  lines.splice(end, 0, row)
}
writeFileSync('skills/README.md', lines.join('\n'))
console.log(`${existing >= 0 ? 'Updated' : 'Added'} ${name} ${version} in skills/README.md`)
