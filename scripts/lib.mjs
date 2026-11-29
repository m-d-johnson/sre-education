// Shared helpers for the scripts in this folder.
//
// Conventions every script follows:
//   - Scripts that work across the repository start with `process.chdir(ROOT)`, so they work from
//     any folder and use paths relative to the root. Helpers here use absolute paths internally.
//   - Findings go to stderr through reporter(); summaries go to stdout.
//   - Exit codes: 0 all good, 1 findings (a check failed), 2 usage error.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parse as parseYaml } from 'yaml'

export const ROOT = resolve(import.meta.dirname, '..')

export const THEME_DIR = join(ROOT, 'packages/slidev-theme-sre-education')
const themeDefaults = readJson(join(THEME_DIR, 'package.json')).slidev.defaults
/** The course's name and tagline, set once in the theme's package.json (`slidev.defaults`). */
export const COURSE = themeDefaults.course
export const COURSE_TAGLINE = themeDefaults.courseTagline
/** The organisation the curriculum is for ("Acme" in the generic version): the theme's default. */
export const ORGANISATION = themeDefaults.organisation ?? 'Your organisation'

/** The core SRE tracks, in order. Modules in any other track are an organisation's own. */
export const CORE_TRACKS = [
  'Foundations',
  'Observe and respond',
  'Build and run reliably',
  'For specific roles',
]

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

/** The SRE assignments file: departments, their teams and people, and which SRE each one has. */
export const SRE_ASSIGNMENTS = 'sre-assignments.json'

/**
 * Reads an SRE assignments file and works out both directions from it. Departments contain
 * teams, and teams contain people. Every SRE is a person in one team, the SRE team (`sreTeam`).
 * Each fact is held once: a department's SRE, a team's department, a service's team. A team's
 * or service's own `sre` wins over its department's.
 *   sreOf.team(id), sreOf.service(id)  -> { sres: [person ids], from: 'service' | 'team' | 'department' } or null
 *   responsibilities(sreId)            -> { departments, teams, services } (ids), each where the SRE applies
 * `sres` maps each SRE's id to their entry (the SRE team's people); `people` maps every person's
 * id to { ...entry, team }. `problems` lists broken references and duplicate ids; the lookups skip
 * what they can't resolve.
 */
export function readSreAssignments(path = join(ROOT, SRE_ASSIGNMENTS)) {
  const data = readJson(path)
  const problems = []
  const list = value => value === undefined
    ? []
    : [value].flat()
  const index = (kind, entries) => {
    const byId = new Map()
    for (const entry of entries) {
      if (!entry?.id)
        problems.push(`${kind}: an entry has no id: ${JSON.stringify(entry).slice(0, 60)}`)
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
  }))))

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
    checkSres(`services: "${service.id}"`, service.sre)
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
    if (list(service.sre).length) {
      return {
        sres: known(list(service.sre)),
        from: 'service',
      }
    }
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

/**
 * The answers `npm run sre` prints and the site's API serves, from readSreAssignments():
 *   service(id)    -> { service, name, team, department, sres: [{ id, name, contact }], from } or null
 *   team(id)       -> { team, name, department, sres, from, people, services } or null
 *   department(id) -> { department, name, sres, teams } or null
 *   sre(id)        -> { sre: { id, name, contact }, departments, teams, services } or null
 *   map()          -> { services, teams, departments: { id: [SRE ids] }, sres: { id: { departments, teams, services } } }
 */
export function sreLookups({ departments, teams, services, sres, sreOf, responsibilities }) {
  const list = value => value === undefined
    ? []
    : [value].flat()
  const person = (id) => {
    const { team, ...entry } = sres.get(id) ?? {}
    return {
      id,
      ...entry,
    }
  }
  const departmentSres = id => list(departments.get(id)?.sre).filter(sre => sres.has(sre))
  return {
    service(id) {
      const service = services.get(id)
      if (!service)
        return null
      const { sres: ids, from } = sreOf.service(id)
      return {
        service: id,
        name: service.name ?? null,
        team: service.team,
        department: teams.get(service.team)?.department ?? null,
        sres: ids.map(person),
        from,
      }
    },
    team(id) {
      const team = teams.get(id)
      if (!team)
        return null
      const { sres: ids, from } = sreOf.team(id)
      return {
        team: id,
        name: team.name,
        department: team.department,
        sres: ids.map(person),
        from,
        people: (team.people ?? []).map(member => member.id),
        services: [
          ...services.values(),
        ].filter(service => service.team === id).map(service => service.id),
      }
    },
    department(id) {
      const department = departments.get(id)
      if (!department)
        return null
      return {
        department: id,
        name: department.name,
        sres: departmentSres(id).map(person),
        teams: [
          ...teams.values(),
        ].filter(team => team.department === id).map(team => team.id),
      }
    },
    sre(id) {
      if (!sres.has(id))
        return null
      return {
        sre: person(id),
        ...responsibilities(id),
      }
    },
    map() {
      return {
        services: Object.fromEntries([
          ...services.keys(),
        ].map(id => [id, sreOf.service(id).sres])),
        teams: Object.fromEntries([
          ...teams.keys(),
        ].map(id => [id, sreOf.team(id).sres])),
        departments: Object.fromEntries([
          ...departments.keys(),
        ].map(id => [
          id,
          departmentSres(id),
        ])),
        sres: Object.fromEntries([
          ...sres.keys(),
        ].map(id => [
          id,
          responsibilities(id),
        ])),
      }
    },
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

/** A slide without its HTML comments (speaker notes and checker markers). */
export const visibleText = slide => slide.body.replace(/<!--[\s\S]*?-->/g, '')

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
