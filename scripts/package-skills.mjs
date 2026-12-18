// Package the skills as zip files (npm run skills:package), for tools that take uploads, such as
// ChatGPT (Plugins > Skills > Upload) and Claude.ai. Writes, into dist-skills/:
//   <name>.zip          one skill: its folder, with SKILL.md at the top
//   sre-skills.zip      every skill, one folder each
// CI attaches sre-skills.zip to every release. Needs the `zip` command (macOS and Linux have it).
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT, usage } from './lib.mjs'

process.chdir(ROOT)

const OUT = 'dist-skills'
try {
  execFileSync('zip', ['-v'], { stdio: 'ignore' })
}
catch {
  usage('This needs the zip command. On Debian or Ubuntu: sudo apt-get install zip.')
}

// A skill is a folder with a SKILL.md, so skills/_shared (the blocks they share) isn't packaged.
const skills = readdirSync('skills', { withFileTypes: true }).filter(entry => entry.isDirectory() && existsSync(join('skills', entry.name, 'SKILL.md'))).map(entry => entry.name).sort()
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT)
function zip(archive, paths) {
  return execFileSync('zip', [
    '-qr',
    '-X',
    join('..', OUT, archive),
    ...paths,
    '-x',
    '*/.installed-by-sre-education',
    '*.DS_Store',
  ], { cwd: 'skills' })
}
for (const name of skills)
  zip(`${name}.zip`, [name])
zip('sre-skills.zip', [...skills, 'README.md'])
console.log(`${OUT}/: ${skills.length} skill zips and sre-skills.zip${existsSync(join(OUT, 'sre-skills.zip'))
  ? ''
  : ' (missing!)'}`)
