// Create a new module from the template in templates/module/ (npm run new-module).
//
//   npm run new-module -- <name> --title "Module title" [--track "Track"] [--sessions 2]
//                         [--description "One sentence"] [--single-role]
//
//   <name>          the folder name: lower-case words joined by hyphens, e.g. secure-coding
//   --track         one of the core SRE tracks, or any other name for your organisation's own
//                   track (default: "Our organisation"). Other tracks appear on the site after
//                   the core curriculum, under "Beyond the SRE core".
//   --sessions      how many 45-minute sessions (default 1)
//   --single-role   for a module only one role takes: no "What this means for you" slide
//
// The new module has status "placeholder": outlines on the session template that pass every
// check, for you to write. Then add it to CURRICULUM.md, and run npm run lockfile to link it
// (it regenerates package-lock.json safely, then installs).
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CORE_TRACKS, readModules, ROOT, usage } from './lib.mjs'
import { moduleFiles } from './module-template.mjs'

process.chdir(ROOT)

const HELP = 'Usage: npm run new-module -- <name> --title "Module title" [--track "Track"] [--sessions 2] [--description "…"] [--single-role]'

function parseArgs(argv) {
  const options = { track: 'Our organisation', sessions: '1', description: '' }
  const positional = []
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--single-role') {
      options.singleRole = true
    }
    else if ([
      '--title',
      '--track',
      '--sessions',
      '--description',
    ].includes(arg)) {
      if (argv[i + 1] === undefined || argv[i + 1].startsWith('--'))
        usage(`${arg} needs a value.\n${HELP}`)
      options[arg.slice(2)] = argv[++i]
    }
    else if (arg.startsWith('--')) {
      usage(`Unknown option ${arg}.\n${HELP}`)
    }
    else {
      positional.push(arg)
    }
  }
  return { name: positional[0], ...options }
}

const options = parseArgs(process.argv.slice(2))
const sessions = Number(options.sessions)
if (!options.name || !options.title)
  usage(HELP)
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.name))
  usage(`"${options.name}" isn't a valid name: use lower-case words joined by hyphens.`)
if (!Number.isInteger(sessions) || sessions < 1 || sessions > 8)
  usage('--sessions takes a whole number from 1 to 8.')
// Folders the site build creates next to the modules: a module can't share a name with one.
const RESERVED = ['skills', 'tools', 'pdf']
if (RESERVED.includes(options.name))
  usage(`"${options.name}" is reserved for the site's own pages: choose another name.`)
const dir = join('modules', options.name)
if (existsSync(dir))
  usage(`${dir} already exists.`)

const ownTrack = !CORE_TRACKS.includes(options.track)
const sameTrack = readModules().filter(module => module.meta.track === options.track)
const order = Math.max(0, ...sameTrack.map(module => module.meta.order ?? 0)) + 1
mkdirSync(dir)
for (const [file, text] of Object.entries(moduleFiles({ ...options, sessions })))
  writeFileSync(join(dir, file), text)

// Engines and dependencies, copied from an existing module so every module pins the same versions.
const reference = readModules().find(module => module.pkg.dependencies?.['@slidev/cli'])?.pkg
if (!reference)
  usage('No existing module to copy dependency versions from: modules/ needs at least one.')
const scripts = Object.fromEntries(Array.from({ length: sessions }, (_, i) => [`dev:${i + 1}`, `node ../../scripts/module.mjs dev ${i + 1}`]))
const pkg = {
  name: options.name,
  description: options.description || `${options.title}.`,
  private: true,
  sreEducation: {
    track: options.track,
    order,
    title: options.title,
    status: 'placeholder',
    sessions,
    ...(options.singleRole
      ? { singleRole: true }
      : {}),
    links: Array.from({ length: sessions }, (_, i) => ({ label: `Session ${i + 1}`, path: `session-${i + 1}/`, deck: `session-${i + 1}.md` })),
  },
  engines: reference.engines,
  scripts: {
    ...scripts,
    'build': 'node ../../scripts/module.mjs build',
    'build:site': 'node ../../scripts/module.mjs site',
    'check': 'node ../../scripts/module.mjs check',
  },
  dependencies: reference.dependencies,
}
writeFileSync(join(dir, 'package.json'), `${JSON.stringify(pkg, null, 2)}\n`)

console.log(`Created ${dir}/ with ${sessions} session(s) in the "${options.track}" track${ownTrack ? ' (an organisation track)' : ''}.

Next:
  1. npm run lockfile                     link the new module (updates package-lock.json safely)
  2. Write the sessions, replacing every <Placeholder> box and template line
  3. Add it to CURRICULUM.md (its track's table, and the learning paths it belongs in)
  4. npm run check, then cd ${dir} && npm run dev:1 to preview`)
