// Add or update a skill's row in the skills index (skills/README.md), from its SKILL.md.
//   node scripts/add-skill-to-index.mjs <name> "<what it does>" "<try saying>"
// The version always comes from the skill's SKILL.md, so the index can't drift from it.
import { readFileSync, writeFileSync } from 'node:fs'

const [name, what, trySaying] = process.argv.slice(2)
if (!name || !what || !trySaying) {
  console.error('Usage: node scripts/add-skill-to-index.mjs <name> "<what it does>" "<try saying>"')
  process.exit(1)
}
const version = readFileSync(`skills/${name}/SKILL.md`, 'utf8').match(/^version:\s*(\S+)/m)?.[1]
const row = `| [${name}](${name}/) | ${version} | ${what} | "${trySaying}" |`
const lines = readFileSync('skills/README.md', 'utf8').split('\n')
const existing = lines.findIndex(l => l.startsWith(`| [${name}](${name}/)`))
if (existing >= 0) {
  lines[existing] = row
}
else {
  const header = lines.findIndex(l => l.startsWith('| Skill | Version |'))
  let end = header + 2
  while (lines[end]?.startsWith('|')) end++
  lines.splice(end, 0, row)
}
writeFileSync('skills/README.md', lines.join('\n'))
console.log(`${existing >= 0 ? 'Updated' : 'Added'} ${name} ${version} in skills/README.md`)
