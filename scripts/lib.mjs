// Shared helpers for the scripts in this folder.
//
// Conventions every script follows:
//   - Scripts that work across the repository start with `process.chdir(ROOT)`, so they work from
//     any folder and use paths relative to the root. Helpers here use absolute paths internally.
//   - Findings go to stderr through reporter(); summaries go to stdout.
//   - Exit codes: 0 all good, 1 findings (a check failed), 2 usage error.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { parse as parseYaml } from 'yaml'

export const ROOT = resolve(import.meta.dirname, '..')

export const THEME_DIR = join(ROOT, 'packages/slidev-theme-sre-education')
const themeDefaults = readJson(join(THEME_DIR, 'package.json')).slidev.defaults
/** The course's name and tagline, set once in the theme's package.json (`slidev.defaults`). */
export const COURSE = themeDefaults.course
export const COURSE_TAGLINE = themeDefaults.courseTagline
/** The organisation the curriculum is for ("Ámbar" in the generic version): the theme's default. */
export const ORGANISATION = themeDefaults.organisation ?? 'Your organisation'

/**
 * The core SRE tracks, in order: the fundamentals everyone starts with, then broad categories
 * people take as they need them. Modules in any other track are an organisation's own. The site,
 * the API and llms.txt all read the names, descriptions and which track is the fundamentals here.
 */
export const TRACKS = [
  {
    name: 'Fundamentals',
    fundamental: true,
    description: 'The basics of Google\'s SRE methodology that everything else builds on: risk and error budgets, SLOs, monitoring and alerting, toil, and learning from failure.',
  },
  {
    name: 'Observe and respond',
    description: 'Being ready when users are hurting: on-call, managing incidents, debugging with traces, and using AI in incident work.',
  },
  {
    name: 'Change safely',
    description: 'Shipping changes without hurting users: code review, testing and large-scale changes, releases, rollouts and production readiness.',
  },
  {
    name: 'Design for resilience',
    description: 'Systems that degrade gracefully, grow with demand, recover and resist attack: overload, cascading failures, capacity, availability across dependencies and user journeys, disaster recovery and resilience testing, and security and reliability as one discipline.',
  },
  {
    name: 'Reliability by kind of system',
    description: 'The practices applied to systems that aren\'t request and response services, such as data pipelines and features built on AI models.',
  },
  {
    name: 'Roles and ways of working',
    description: 'For leaders, for SREs and platform engineers, and for working with the platform.',
  },
].map(track => ({ fundamental: false, ...track }))

export const CORE_TRACKS = TRACKS.map(track => track.name)

/** The SRE fundamentals: the basics of the methodology, and where to start. */
export const FUNDAMENTALS_TRACK = TRACKS.find(track => track.fundamental).name

/** The core track called `name`, or undefined for an organisation's own track. */
export const trackInfo = name => TRACKS.find(track => track.name === name)

/** Whether a module (from readModules()) is one of the SRE fundamentals. */
export const isFundamental = module => module.meta.track === FUNDAMENTALS_TRACK

/** Files git tracks (under `dir`, if given) that still exist. Exits with a usage error outside a git checkout. */
export function gitFiles(dir = '.') {
  let out
  try {
    out = execFileSync('git', ['ls-files', '-z', dir], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  }
  catch {
    usage('This needs a git checkout of the repository (it reads the files git tracks).')
  }
  return out.split('\0').filter(file => file && existsSync(join(ROOT, file))).sort()
}

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

/** Exit with a usage message (exit code 2). */
export function usage(message) {
  console.error(message)
  process.exit(2)
}

/**
 * Collects findings and sets the exit code. Errors fail the run; warnings don't.
 *   const report = reporter()
 *   report.error('file.md:3', 'what is wrong')
 *   report.done('Checked 12 files')   // prints "Checked 12 files: 1 error(s), 0 warning(s)."
 */
export function reporter() {
  let errors = 0
  let warnings = 0
  return {
    error(where, message) {
      console.error(`ERROR ${where}: ${message}`)
      errors++
    },
    warn(where, message) {
      console.error(`warn  ${where}: ${message}`)
      warnings++
    },
    get errors() {
      return errors
    },
    done(summary) {
      console.log(`${summary}: ${errors} error(s), ${warnings} warning(s).`)
      process.exitCode = errors ? 1 : 0
    },
  }
}

const SKIP = new Set([
  'node_modules',
  'site',
  'dist',
  'pdf',
  '.git',
  '.slidev',
  '.vercel',
])

/** Every file under `dir` whose name matches `match`, sorted. Doesn't follow symbolic links. */
export function walk(dir, match = () => true) {
  if (!existsSync(dir))
    return []
  const found = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name) || entry.name.startsWith('dist-'))
      continue
    const path = join(dir, entry.name)
    if (entry.isDirectory())
      found.push(...walk(path, match))
    else if (entry.isFile() && match(entry.name))
      found.push(path)
  }
  return found.sort()
}

/**
 * Every module: { dir, path, pkg, meta }. `dir` is its folder name, `path` its absolute path, and
 * `meta` its package.json's "sreEducation" block.
 */
export function readModules() {
  const modules = join(ROOT, 'modules')
  return readdirSync(modules).sort().filter(dir => existsSync(join(modules, dir, 'package.json'))).map((dir) => {
    const pkg = readJson(join(modules, dir, 'package.json'))
    return {
      dir,
      path: join(modules, dir),
      pkg,
      meta: pkg.sreEducation ?? {},
    }
  })
}

/** A module's sessions: its session-<n>.md files, in number order. */
export function sessionsOf(moduleDir) {
  return readdirSync(moduleDir)
    .filter(file => /^session-\d+\.md$/.test(file))
    .sort((a, b) => Number.parseInt(a.slice('session-'.length)) - Number.parseInt(b.slice('session-'.length)))
}

/** Sort modules by track (core tracks first, in order; then others by name), then by `order`. */
export function byTrackAndOrder(a, b) {
  const rank = (track) => {
    const core = CORE_TRACKS.indexOf(track)
    return core >= 0
      ? `0${core}`
      : `1${track}`
  }
  return rank(a.meta.track).localeCompare(rank(b.meta.track))
    || (a.meta.order ?? 99) - (b.meta.order ?? 99)
}

/** A Markdown code fence: ``` or ~~~, optionally indented. */
export const isFence = line => /^\s*(?:```|~~~)/.test(line)

/**
 * The theme's colour tokens, light and dark, from tokens.css: { light, dark, problems }.
 * Dark inherits every light value it doesn't override. `problems` lists declarations that aren't
 * a six-digit hex colour (other values aren't checked).
 */
export function readTokens() {
  const css = readFileSync(join(THEME_DIR, 'styles/tokens.css'), 'utf8')
  const problems = []
  const block = (selector) => {
    const body = css.match(new RegExp(`^${selector}\\s*\\{([\\s\\S]*?)^\\}`, 'm'))?.[1] ?? ''
    const tokens = {}
    for (const [, name, value] of body.matchAll(/--sre-([a-z-]+):\s*([^;\s][^;]*);/g)) {
      if (/^#[0-9a-f]{6}$/i.test(value.trim()))
        tokens[name] = value.trim()
      else if (!value.includes('var(') && !value.includes('px') && !/rgb|shadow|none/.test(value))
        problems.push(`--sre-${name}: ${value.trim()}`)
    }
    return tokens
  }
  const light = block(':root')
  const dark = {
    ...light,
    ...block('html\\.dark'),
  }
  return { light, dark, problems }
}

/**
 * Text the theme's components show on slides, read from the components themselves, so the site's
 * pages and the Markdown copies can't drift from the decks:
 *   notGoogle.compact / notGoogle.full   the NotGoogle line and callout, with the organisation's name
 *   commitments                          OurCommitments' four items
 *   activityKinds                        Activity's labels by kind ({ pairs: 'In pairs', … })
 */
export function componentText() {
  const read = name => readFileSync(join(THEME_DIR, 'components', `${name}.vue`), 'utf8')
  const plain = text => removeAll(text, /<[^>]+>/g).replace(/\{\{\s*organisation\s*\}\}/g, ORGANISATION).replace(/\s+/g, ' ').trim()
  const notGoogle = read('NotGoogle')
  const compact = notGoogle.match(/<p v-if="compact"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ''
  const full = notGoogle.match(/<Callout v-else[^>]*>([\s\S]*?)<\/Callout>/)?.[1] ?? ''
  return {
    notGoogle: {
      compact: plain(compact),
      full: plain(full),
    },
    commitments: [
      ...read('OurCommitments').matchAll(/text: '((?:[^'\\]|\\.)*)'/g),
    ].map(match => match[1].replace(/\\'/g, '\'')),
    activityKinds: Object.fromEntries([
      ...read('Activity').matchAll(/(\w+): \{ icon: '[^']*', label: '([^']*)' \}/g),
    ].map(match => [match[1], match[2]])),
  }
}

/** Text with Windows line endings (CRLF) turned into LF, which every parser here expects. */
export const toLf = text => text.replace(/\r\n/g, '\n')

/**
 * Who each session and skill is for, from audiences.json: [{ id, label, sessions, skills }], where
 * sessions are "module/session-n" and either list may be "all". `rolesOf(kind, key)` gives the
 * role ids for one session or skill.
 */
export function readAudiences() {
  const { roles } = readJson(join(ROOT, 'audiences.json'))
  const has = (list, key) => list === 'all' || list.includes(key)
  return {
    roles,
    rolesOf: (kind, key) => roles.filter(role => has(role[kind], key)).map(role => role.id),
  }
}

/** Markdown without its HTML comments (skills' shared-block markers, notes to editors). */
export const withoutComments = text => text.replace(/^[ \t]*<!--[\s\S]*?-->[ \t]*\n/gm, '')

/** A value that may be one item, a list, or missing, as a list. */
export function asList(value) {
  return value === undefined
    ? []
    : [value].flat()
}

/** "1 team", "3 teams": a count with its noun. */
export function plural(n, one, many = `${one}s`) {
  return `${n} ${n === 1
    ? one
    : many}`
}

/** The SRE assignments file: the organisation's departments, teams, people and services, and their SREs. */
export const SRE_ASSIGNMENTS = 'sre-assignments.json'

/** The assignments file the build uses: SRE_ASSIGNMENTS_FILE, if set, or the repository's. */
export const sreAssignmentsFile = () => process.env.SRE_ASSIGNMENTS_FILE || join(ROOT, SRE_ASSIGNMENTS)

/** The assignments files `npm run check` checks: the repository's, the example, and the override if set. */
export function sreAssignmentsFilesToCheck() {
  const override = process.env.SRE_ASSIGNMENTS_FILE
  return [
    SRE_ASSIGNMENTS,
    'templates/sre-assignments.example.json',
    ...(override
      ? [
          relative(ROOT, resolve(override)),
        ]
      : []),
  ].filter((file, i, all) => all.indexOf(file) === i)
}

/** What every id in the SRE assignments and the API looks like. */
export const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/

/**
 * Reads an SRE assignments file and works out both directions from it. Departments contain
 * teams, teams contain people, and services belong to teams. Every SRE is a person in one team,
 * the SRE team (`sreTeam`). Each fact is held once: a department names its SRE, a team its
 * department (and its own SRE, if it differs), a service its team. A service's SRE is its team's.
 *   sreOf.team(id), sreOf.service(id)  -> { sres: [person ids], from: 'team' | 'department' } or null
 *   responsibilities(sreId)            -> { departments, teams, services } (ids), each where the SRE applies
 * `people` maps every person's id to { ...entry, team, department }; `sres` holds the SRE team's.
 * `illustrative` is true when the file says its data is fictional. `problems` lists broken
 * references and duplicate ids; the lookups skip what they can't resolve.
 */
export function readSreAssignments(path = sreAssignmentsFile()) {
  const data = readJson(path)
  const problems = []
  const list = asList
  const index = (kind, entries) => {
    const byId = new Map()
    for (const entry of entries) {
      if (!entry?.id)
        problems.push(`${kind}: an entry has no id: ${JSON.stringify(entry).slice(0, 60)}`)
      // Ids become file names and addresses: anything else could escape the API's folder.
      else if (!ID_PATTERN.test(entry.id))
        problems.push(`${kind}: "${entry.id}" isn't a valid id (lower case, digits and hyphens, starting with a letter or digit)`)
      else if (byId.has(entry.id))
        problems.push(`${kind}: "${entry.id}" appears twice`)
      else
        byId.set(entry.id, entry)
    }
    return byId
  }
  const departments = index('departments', data.departments ?? [])
  const teams = index('teams', data.teams ?? [])
  const services = index('services', data.services ?? [])
  const people = index('people', (data.teams ?? []).flatMap(team => (team.people ?? []).map(person => ({
    ...person,
    team: team.id,
    department: team.department,
  }))))

  // One id, one thing: lookups by id (the site's finder, find_sre) can't tell a team from a
  // service with the same id.
  const owners = new Map()
  for (const [kind, map] of [
    ['departments', departments],
    ['teams', teams],
    ['services', services],
    ['people', people],
  ]) {
    for (const id of map.keys()) {
      if (owners.has(id))
        problems.push(`${kind}: "${id}" is also used by ${owners.get(id)}; give each department, team, service and person its own id`)
      else
        owners.set(id, kind)
    }
  }

  const sreTeam = data.sreTeam
  if (!sreTeam && (data.teams ?? []).length)
    problems.push('"sreTeam" should name the team the SREs are in')
  else if (sreTeam && !teams.has(sreTeam))
    problems.push(`"sreTeam" is "${sreTeam}", which isn't in "teams"`)
  const sres = new Map([...people].filter(([, person]) => person.team === sreTeam))

  const checkSres = (where, value) => {
    for (const id of list(value)) {
      if (!sres.has(id)) {
        problems.push(people.has(id)
          ? `${where}: "${id}" isn't in the SRE team ("${sreTeam}")`
          : `${where}: no person called "${id}" in the SRE team ("${sreTeam}")`)
      }
    }
  }
  for (const department of departments.values())
    checkSres(`departments: "${department.id}"`, department.sre)
  for (const team of teams.values()) {
    if (!departments.has(team.department))
      problems.push(`teams: "${team.id}" is in department "${team.department}", which isn't in "departments"`)
    checkSres(`teams: "${team.id}"`, team.sre)
  }
  for (const service of services.values()) {
    if (!teams.has(service.team))
      problems.push(`services: "${service.id}" belongs to team "${service.team}", which isn't in "teams"`)
    if (service.sre !== undefined)
      problems.push(`services: "${service.id}" names an SRE; a service's SRE comes from its team, so set it on the team`)
  }

  const known = ids => ids.filter(id => sres.has(id))
  const ofTeam = (id) => {
    const team = teams.get(id)
    if (!team)
      return null
    if (list(team.sre).length) {
      return {
        sres: known(list(team.sre)),
        from: 'team',
      }
    }
    return {
      sres: known(list(departments.get(team.department)?.sre)),
      from: 'department',
    }
  }
  const ofService = (id) => {
    const service = services.get(id)
    if (!service)
      return null
    return ofTeam(service.team) ?? { sres: [], from: 'team' }
  }
  const responsibilities = sreId => ({
    departments: [
      ...departments.values(),
    ].filter(department => list(department.sre).includes(sreId)).map(department => department.id),
    teams: [
      ...teams.keys(),
    ].filter(id => ofTeam(id).sres.includes(sreId)),
    services: [
      ...services.keys(),
    ].filter(id => ofService(id).sres.includes(sreId)),
  })
  return {
    data,
    organisation: data.organisation ?? null,
    illustrative: Boolean(data.organisation?.illustrative),
    sreTeam,
    departments,
    teams,
    services,
    people,
    sres,
    problems,
    sreOf: { team: ofTeam, service: ofService },
    responsibilities,
  }
}

/** A person's public entry: their id and what the file says about them, without the derived fields. */
export function personEntry(people, id) {
  const { team, department, ...entry } = people.get(id) ?? {}
  return {
    id,
    ...entry,
  }
}

/** A skill's version, from `metadata.version` in its SKILL.md front matter (the Agent Skills format). */
export const skillVersion = frontmatter => String(frontmatter?.metadata?.version ?? '')

/** The stages the skills index groups skills by, with the heading each gets on the site. */
export const SKILL_STAGES = {
  'Get started': 'Getting started',
  'Before': 'Before things go wrong',
  'On call': 'On call and during incidents',
  'After': 'After incidents',
  'Practice': 'Practising for incidents',
  'Ongoing': 'Ongoing practice',
}

/**
 * The skills index's main table, | [name](name/) | version | stage | what it does | "try saying" |,
 * parsed the one way the site and the checks both use. Rows that start like a skill row but don't
 * parse come back in `broken`, so a malformed row fails the check instead of vanishing.
 */
export function readSkillsIndex(text) {
  const cell = value => value.trim().replaceAll('\\|', '|')
  const rows = []
  const broken = []
  for (const line of toLf(text).split('\n')) {
    if (!/^\| \[[a-z0-9-]+\]\(/.test(line))
      continue
    const match = line.match(/^\| \[([a-z0-9-]+)\]\(\1\/\) \| ([^|]+) \| ([^|]+) \| ((?:[^|\\]|\\.)+) \| ((?:[^|\\]|\\.)+) \|$/)
    if (!match) {
      broken.push(line)
      continue
    }
    const [, name, version, stage, what, trySaying] = match
    rows.push({
      name,
      version: cell(version),
      stage: cell(stage),
      what: cell(what),
      trySaying: cell(trySaying),
    })
  }
  return { rows, broken }
}

/**
 * Options for running npm or npx: on Windows they're .cmd files, which only start through a shell.
 * The arguments passed with them are fixed by the scripts, never taken from user input.
 */
export const NPM_OPTIONS = process.platform === 'win32'
  ? { shell: true }
  : {}

/** A Markdown file's front matter (the YAML between the first two `---` lines), or {}. */
export function frontmatterOf(text) {
  const match = toLf(text).match(/^---\n([\s\S]*?)\n---\n/)
  return match
    ? (parseYaml(match[1]) ?? {})
    : {}
}

// --- Slidev decks ------------------------------------------------------------------------------

// Split a deck's text on `---` lines outside code fences: [{ start, lines }].
function splitPieces(text) {
  const pieces = []
  let current = { start: 1, lines: [] }
  let inCode = false
  text.split('\n').forEach((line, index) => {
    if (isFence(line))
      inCode = !inCode
    if (!inCode && line === '---') {
      pieces.push(current)
      current = { start: index + 2, lines: [] }
    }
    else {
      current.lines.push(line)
    }
  })
  pieces.push(current)
  return pieces
}

// Front matter is YAML: key lines, indented lines, and YAML comments (`# …`, which look like
// Markdown titles, hence the check for a key line and for no speaker notes: every slide in this
// repository has notes, and front matter never does).
function isFrontmatter(lines) {
  const content = lines.filter(line => line.trim())
  return content.length > 0
    && !lines.join('\n').includes('<!--')
    && content.some(line => /^[a-z][\w-]*:/i.test(line))
    && content.every(line => /^[a-z][\w-]*:/i.test(line) || /^#[^#]/.test(line) || /^\s/.test(line))
}

// Resolve "src: ./other.md#2-5,7" to the slides it imports. Slidev imports the numbers in order.
function importedSlides(fromFile, src, seen) {
  const [path, range] = src.split('#')
  const slides = deckSlides(join(fromFile, '..', path), seen)
  if (!range)
    return slides
  const numbers = new Set()
  for (const part of range.split(',')) {
    const [first, last = first] = part.split('-').map(Number)
    for (let n = first; n <= last; n++)
      numbers.add(n)
  }
  return [...numbers].sort((a, b) => a - b).map(n => slides[n - 1]).filter(Boolean)
}

/**
 * A deck's slides, following `src:` imports: [{ frontmatter, body, file, line }].
 * `frontmatter` is the slide's raw YAML text; `body` includes its speaker notes.
 */
export function deckSlides(file, seen = new Set()) {
  if (seen.has(file))
    return []
  seen = new Set(seen).add(file)
  const slides = []
  let frontmatter = null
  const flush = () => {
    const src = frontmatter?.match(/^src:\s*(\S+)/m)?.[1]
    if (src)
      slides.push(...importedSlides(file, src, seen))
    frontmatter = null
  }
  for (const piece of splitPieces(toLf(readFileSync(file, 'utf8')))) {
    const body = piece.lines.join('\n')
    if (!body.trim())
      continue
    if (isFrontmatter(piece.lines)) {
      flush()
      frontmatter = body
      continue
    }
    if (frontmatter?.match(/^src:/m))
      flush()
    slides.push({
      frontmatter: frontmatter ?? '',
      body,
      file,
      line: piece.start,
    })
    frontmatter = null
  }
  flush()
  return slides
}

/**
 * `text` with every match of `pattern` removed, repeated until nothing matches. One pass isn't
 * enough: removing the inner tag of `<<b>script>` leaves a new `<script>` behind.
 */
export function removeAll(text, pattern) {
  for (let previous = null; previous !== text;) {
    previous = text
    text = text.replace(pattern, '')
  }
  return text
}

/** A slide without its HTML comments (speaker notes and checker markers). */
export const visibleText = slide => removeAll(slide.body, /<!--[\s\S]*?--!?>/g)

/** A slide's `# ` titles, outside code fences and speaker notes. */
export function slideTitles(slide) {
  const titles = []
  let inCode = false
  for (const line of visibleText(slide).split('\n')) {
    if (isFence(line))
      inCode = !inCode
    else if (!inCode && line.startsWith('# '))
      titles.push(line.slice(2).trim())
  }
  return titles
}

/** A slide's `# ` title, or '' if it has none. */
export const slideTitle = slide => slideTitles(slide)[0] ?? ''

/** A slide's speaker notes: its HTML comments, joined. */
export const notesText = slide => (slide.body.match(/<!--[\s\S]*?-->/g) ?? []).join('\n')
