// The API's curriculum area: the modules and their sessions, the AI skills, and who each is for,
// from each module's package.json, skills/README.md and audiences.json.
import { byTrackAndOrder, CORE_TRACKS, isFundamental, readAudiences, readModules, readSkillsIndex, SKILL_STAGES, trackInfo } from '../lib.mjs'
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

  // Tracks: the core ones in curriculum order, then any of the organisation's own, by name.
  const trackOf = module => module.meta.track ?? 'Other'
  const trackId = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const trackRef = name => ({
    id: trackId(name),
    name,
    href: `curriculum/tracks/${trackId(name)}.json`,
  })
  const trackNames = [
    ...CORE_TRACKS.filter(name => modules.some(module => trackOf(module) === name)),
    ...[
      ...new Set(modules.map(trackOf)),
    ].filter(name => !CORE_TRACKS.includes(name)).sort(),
  ]

  return {
    id: 'curriculum',
    title: 'Curriculum',
    description: 'The curriculum\'s modules and their 45-minute sessions, the AI skills that put them into practice, and the roles each is for. URLs to pages are relative to the site\'s root.',
    resources: [
      collection({
        name: 'modules',
        schema: 'Module',
        title: 'Modules',
        description: 'A module: its track (and whether it\'s one of the SRE fundamentals), status, description and sessions, with who each session is for.',
        items: () => modules.map(module => ({
          id: module.dir,
          name: module.meta.title ?? module.dir,
          track: trackOf(module),
          trackRef: trackRef(trackOf(module)),
          fundamental: isFundamental(module),
          status: module.meta.status ?? 'placeholder',
          description: module.pkg.description ?? '',
          url: `${module.dir}/`,
          sessions: sessionsOf(module),
        })),
        listOperationId: 'listModules',
        getOperationId: 'getModule',
      }),
      collection({
        name: 'tracks',
        schema: 'Track',
        title: 'Tracks',
        description: 'The curriculum\'s tracks, in order: the SRE fundamentals (where to start), then broad categories to take as needed, then any of the organisation\'s own.',
        items: () => trackNames.map((name, index) => ({
          id: trackId(name),
          name,
          description: trackInfo(name)?.description ?? '',
          fundamental: trackInfo(name)?.fundamental ?? false,
          core: CORE_TRACKS.includes(name),
          order: index + 1,
          modules: modules.filter(module => trackOf(module) === name).sort(byTrackAndOrder).map(module => ({
            id: module.dir,
            name: module.meta.title ?? module.dir,
            href: `curriculum/modules/${module.dir}.json`,
          })),
        })),
        listOperationId: 'listTracks',
        getOperationId: 'getTrack',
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
