// Check audiences.json (npm run check): who each session and skill is for, which the site's role
// filter reads. Every role needs an id, a label and lists that name real sessions and skills; every
// session and every skill should be for at least one role besides SRE, which takes everything.
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { readAudiences, readJson, readModules, reporter, ROOT } from './lib.mjs'

process.chdir(ROOT)

const FILE = 'audiences.json'
const report = reporter()
const { roles, rolesOf } = readAudiences()

const sessions = readModules().flatMap(module => (module.meta.links ?? [])
  .filter(link => link.path.startsWith('session-'))
  .map(link => `${module.dir}/${link.path.replace(/\/$/, '')}`))
// A skill is a folder with a SKILL.md (skills/_shared holds shared text, not a skill).
const skills = readdirSync('skills', { withFileTypes: true }).filter(entry => entry.isDirectory() && existsSync(join('skills', entry.name, 'SKILL.md'))).map(entry => entry.name)
const known = {
  sessions: new Set(sessions),
  skills: new Set(skills),
}

const ids = new Set()
for (const role of roles) {
  if (!role.id || !role.label)
    report.error(FILE, `a role needs an id and a label: ${JSON.stringify(role).slice(0, 60)}`)
  if (ids.has(role.id))
    report.error(FILE, `role "${role.id}" appears twice`)
  ids.add(role.id)
  for (const kind of ['sessions', 'skills']) {
    if (role[kind] === 'all')
      continue
    if (!Array.isArray(role[kind])) {
      report.error(FILE, `${role.id}: "${kind}" should be a list or "all"`)
      continue
    }
    for (const key of role[kind]) {
      if (!known[kind].has(key)) {
        report.error(FILE, `${role.id}: no ${kind === 'sessions'
          ? 'session'
          : 'skill'} called "${key}"`)
      }
    }
  }
}

// The curriculum's add-ons (On-call, Service owner) are for any role, so their sessions needn't be
// on a path.
const addons = readJson(FILE).addons ?? []
const inAddon = new Set(addons.flatMap(addon => addon.sessions))
for (const key of inAddon) {
  if (!known.sessions.has(key))
    report.error(FILE, `an add-on lists "${key}", which isn't a session`)
}

// Material only the "everything" roles see is probably missing from a learning path.
const broad = new Set(roles.filter(role => role.sessions === 'all' || role.skills === 'all').map(role => role.id))
for (const [kind, keys] of [
  ['sessions', sessions],
  ['skills', skills],
]) {
  for (const key of keys) {
    if (!rolesOf(kind, key).some(id => !broad.has(id)) && !inAddon.has(key))
      report.warn(FILE, `${key} is only listed for ${[...broad].join(', ')}: is it missing from a role's path?`)
  }
}

report.done(`Audiences: ${roles.length} roles, ${sessions.length} sessions, ${skills.length} skills`)
