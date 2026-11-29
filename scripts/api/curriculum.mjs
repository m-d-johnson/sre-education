// The API's curriculum area: the modules and their sessions, the AI skills, and who each is for,
// from each module's package.json, skills/README.md and audiences.json.
import { readAudiences, readModules, readSkillsIndex, SKILL_STAGES } from '../lib.mjs'
import { collection } from './registry.mjs'

/** `modules` are the ones the site publishes (build-site passes its list), so every channel agrees. */
export function curriculumArea({ skillsIndex, modules: published = readModules() }) {
  const audiences = readAudiences()
  const modules = published
  const skills = readSkillsIndex(skillsIndex).rows
  const roleRef = id => ({ id, name: audiences.roles.find(role => role.id === id)?.label ?? id, href: `curriculum/roles/${id}.json` })
  const sessionsOf = module => (module.meta.links ?? []).filter(link => link.path.startsWith('session-')).map((link) => {
    const id = `${module.dir}/${link.path.replace(/\/$/, '')}`
    return {
      id,
      name: link.label,
      url: `${module.dir}/${link.path}`,
      roles: audiences.rolesOf('sessions', id).map(roleRef),
    }
  })
  const allSessions = modules.flatMap(module => sessionsOf(module).map(session => session.id))
  // Every session as a reference: its module's name with the session's, and the module's address.
  const sessionRef = new Map(modules.flatMap(module => sessionsOf(module).map(session => [
    session.id,
    {
      id: session.id,
      name: `${module.meta.title ?? module.dir}: ${session.name}`,
      href: `curriculum/modules/${module.dir}.json`,
      url: session.url,
    },
  ])))

  return {
    id: 'curriculum',
    title: 'Curriculum',
    description: 'The curriculum\'s modules and their 45-minute sessions, the AI skills that put them into practice, and the roles each is for. URLs to pages are relative to the site\'s root.',
    resources: [
      collection({
        name: 'modules',
        schema: 'Module',
        title: 'Modules',
        description: 'A module: its track, status, description and sessions, with who each session is for.',
        items: () => modules.map(module => ({
          id: module.dir,
          name: module.meta.title ?? module.dir,
          track: module.meta.track ?? 'Other',
          status: module.meta.status ?? 'placeholder',
          description: module.pkg.description ?? '',
          url: `${module.dir}/`,
          sessions: sessionsOf(module),
        })),
        listOperationId: 'listModules',
        getOperationId: 'getModule',
      }),
      collection({
        name: 'skills',
        schema: 'Skill',
        title: 'AI skills',
        description: 'An AI skill for SRE practice: its version, stage, what it does, what to say to use it, and who it\'s for.',
        items: () => skills.map(skill => ({
          id: skill.name,
          name: skill.name,
          version: skill.version,
          stage: SKILL_STAGES[skill.stage] ?? skill.stage,
          stageKey: skill.stage,
          summary: skill.what,
          trySaying: skill.trySaying,
          url: `skills/${skill.name}/`,
          skillFile: `skills/${skill.name}/SKILL.md`,
          roles: audiences.rolesOf('skills', skill.name).map(roleRef),
        })),
        listOperationId: 'listSkills',
        getOperationId: 'getSkill',
      }),
      collection({
        name: 'roles',
        schema: 'Role',
        title: 'Roles',
        description: 'A role in the audience (a leader, a software engineer…), with the sessions on its learning path and the skills for it.',
        items: () => audiences.roles.map(role => ({
          id: role.id,
          name: role.label,
          sessions: (role.sessions === 'all'
            ? allSessions
            : role.sessions).map(id => sessionRef.get(id)).filter(Boolean),
          skills: (role.skills === 'all'
            ? skills.map(skill => skill.name)
            : role.skills).map(name => ({ id: name, name, href: `curriculum/skills/${name}.json` })),
        })),
        listOperationId: 'listRoles',
        getOperationId: 'getRole',
      }),
    ],
  }
}
