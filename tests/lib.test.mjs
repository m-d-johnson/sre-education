// scripts/lib.mjs: the helpers every script shares.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  asList,
  byTrackAndOrder,
  componentText,
  CORE_TRACKS,
  deckSlides,
  frontmatterOf,
  FUNDAMENTALS_TRACK,
  gitFiles,
  isFence,
  isFundamental,
  notesText,
  personEntry,
  plural,
  readAudiences,
  readModules,
  readSkillsIndex,
  readTokens,
  removeAll,
  reporter,
  ROOT,
  sessionsOf,
  skillVersion,
  slideTitle,
  slideTitles,
  sreAssignmentsFile,
  sreAssignmentsFilesToCheck,
  toLf,
  trackInfo,
  TRACKS,
  visibleText,
  walk,
  withoutComments,
} from '../scripts/lib.mjs'
import { assignments, ORG, scratch, writeFiles } from './helpers.mjs'

describe('small text helpers', () => {
  it('plural picks the noun for the count', () => {
    assert.equal(plural(1, 'team'), '1 team')
    assert.equal(plural(0, 'team'), '0 teams')
    assert.equal(plural(3, 'person', 'people'), '3 people')
  })

  it('asList turns one value, a list or nothing into a list', () => {
    assert.deepEqual(asList(undefined), [])
    assert.deepEqual(asList('a'), ['a'])
    assert.deepEqual(asList(['a', 'b']), ['a', 'b'])
  })

  it('toLf converts CRLF only', () => {
    assert.equal(toLf('a\r\nb\nc\r'), 'a\nb\nc\r')
  })

  it('withoutComments drops whole-line HTML comments, including multi-line ones', () => {
    assert.equal(withoutComments('a\n<!-- note -->\nb\n  <!-- one\ntwo -->\nc'), 'a\nb\nc')
    assert.equal(withoutComments('keep <!-- inline --> this\n'), 'keep <!-- inline --> this\n')
  })

  it('isFence recognises backtick and tilde fences, indented or not', () => {
    assert.ok(isFence('```js'))
    assert.ok(isFence('  ~~~'))
    assert.ok(!isFence('`inline`'))
  })

  it('removeAll repeats until nothing matches', () => {
    assert.equal(removeAll('<<b>script>x', /<[a-z]+>/g), 'x')
  })

  it('skillVersion reads metadata.version as a string', () => {
    assert.equal(skillVersion({
      metadata: { version: 1.2 },
    }), '1.2')
    assert.equal(skillVersion({}), '')
    assert.equal(skillVersion(undefined), '')
  })
})

describe('frontmatterOf', () => {
  it('parses the YAML between the first two --- lines', () => {
    assert.deepEqual(frontmatterOf('---\ntitle: T\nn: 2\n---\n# Body'), { title: 'T', n: 2 })
  })

  it('handles Windows line endings', () => {
    assert.deepEqual(frontmatterOf('---\r\ntitle: T\r\n---\r\nbody'), { title: 'T' })
  })

  it('is empty without front matter, or with empty front matter', () => {
    assert.deepEqual(frontmatterOf('# Just a title'), {})
    assert.deepEqual(frontmatterOf('---\n\n---\nbody'), {})
  })
})

describe('slides', () => {
  it('visibleText removes speaker notes and comments', () => {
    assert.equal(visibleText({ body: '# T\ntext<!-- notes -->' }), '# T\ntext')
  })

  it('slideTitles skips code blocks and notes', () => {
    const slide = { body: '# One\n```bash\n# not a title\n```\n<!--\n# nor this\n-->\n# Two' }
    assert.deepEqual(slideTitles(slide), ['One', 'Two'])
    assert.equal(slideTitle(slide), 'One')
    assert.equal(slideTitle({ body: 'no title' }), '')
  })

  it('notesText joins every comment', () => {
    assert.equal(notesText({ body: 'a<!-- x -->b<!-- y -->' }), '<!-- x -->\n<!-- y -->')
    assert.equal(notesText({ body: 'none' }), '')
  })
})

describe('deckSlides', () => {
  it('splits a deck into slides with their front matter and line numbers', (t) => {
    const dir = writeFiles(scratch(t), {
      'deck.md': [
        '---',
        'title: Deck',
        'theme: x',
        '---',
        '# First',
        '<!-- notes -->',
        '---',
        'layout: section',
        '---',
        '# Second',
        '```yaml',
        '---',
        'not: a separator',
        '```',
        '<!-- notes -->',
        '',
      ].join('\n'),
    })
    const slides = deckSlides(join(dir, 'deck.md'))
    assert.equal(slides.length, 2)
    assert.equal(slides[0].frontmatter, 'title: Deck\ntheme: x')
    assert.equal(slideTitle(slides[0]), 'First')
    assert.equal(slides[0].line, 5)
    assert.equal(slides[1].frontmatter, 'layout: section')
    assert.ok(slides[1].body.includes('not: a separator'), 'a --- inside a code block is not a separator')
    assert.equal(slides[1].line, 10)
  })

  it('follows src: imports, with page ranges, and stops at cycles', (t) => {
    const dir = writeFiles(scratch(t), {
      'parts.md': [
        '# P1\n<!-- n -->',
        '# P2\n<!-- n -->',
        '# P3\n<!-- n -->',
        '# P4\n<!-- n -->',
      ].join('\n---\n'),
      'loop.md': '---\nsrc: ./loop.md\n---\n\n---\n# Loop\n<!-- n -->\n',
      'deck.md': [
        '# Intro',
        '<!-- n -->',
        '---',
        'src: ./parts.md#4,1-2',
        '---',
        '',
        '---',
        'src: ./loop.md',
        '---',
        '',
      ].join('\n'),
    })
    const titles = deckSlides(join(dir, 'deck.md')).map(slideTitle)
    assert.deepEqual(titles, ['Intro', 'P1', 'P2', 'P4', 'Loop'])
    const imported = deckSlides(join(dir, 'deck.md'))[1]
    assert.equal(imported.file, join(dir, 'parts.md'), 'imported slides remember their own file')
  })
})

describe('byTrackAndOrder', () => {
  const mod = (track, order) => ({
    meta: { track, order },
  })
  it('puts core tracks first, in their order, then other tracks by name, then by order', () => {
    const sorted = [
      mod('Zebra track', 1),
      mod('Observe and respond', 2),
      mod('Fundamentals', 5),
      mod('Alpha track', 1),
      mod('Fundamentals', 1),
      mod('Fundamentals', undefined),
    ].sort(byTrackAndOrder).map(m => `${m.meta.track}:${m.meta.order}`)
    assert.deepEqual(sorted, [
      'Fundamentals:1',
      'Fundamentals:5',
      'Fundamentals:undefined',
      'Observe and respond:2',
      'Alpha track:1',
      'Zebra track:1',
    ])
  })
})

describe('files', () => {
  it('sessionsOf lists session-<n>.md in number order', (t) => {
    const dir = writeFiles(scratch(t), {
      'session-10.md': '',
      'session-2.md': '',
      'session-1.md': '',
      'session-1-start.md': '',
      'README.md': '',
    })
    assert.deepEqual(sessionsOf(dir), ['session-1.md', 'session-2.md', 'session-10.md'])
  })

  it('walk finds matching files, sorted, skipping build folders', (t) => {
    const dir = writeFiles(scratch(t), {
      'b.md': '',
      'a/c.md': '',
      'a/d.txt': '',
      'node_modules/x.md': '',
      'dist-skills/y.md': '',
      'site/z.md': '',
    })
    assert.deepEqual(walk(dir, name => name.endsWith('.md')), [
      join(dir, 'a/c.md'),
      join(dir, 'b.md'),
    ])
    assert.deepEqual(walk(join(dir, 'missing')), [])
  })

  // A copy without .git (an image built with the repository's .dockerignore) has nothing to list.
  it('gitFiles lists tracked files that exist', { skip: !existsSync(join(ROOT, '.git')) && 'not a git checkout' }, () => {
    const files = gitFiles('scripts')
    assert.ok(files.includes('scripts/lib.mjs'))
    assert.ok(files.every(file => file.startsWith('scripts/')))
  })

  it('readModules reads every module folder with its sreEducation block', () => {
    const modules = readModules()
    assert.ok(modules.length > 0)
    for (const module of modules) {
      assert.equal(module.path, join(ROOT, 'modules', module.dir))
      assert.equal(typeof module.meta, 'object')
    }
  })
})

describe('the theme', () => {
  it('readTokens gives light and dark hex colours, dark inheriting light', () => {
    const { light, dark, problems } = readTokens()
    assert.deepEqual(problems, [])
    assert.ok(Object.keys(light).length > 0)
    for (const value of Object.values(dark))
      assert.match(value, /^#[0-9a-f]{6}$/i)
    for (const name of Object.keys(light))
      assert.ok(name in dark, `dark has ${name}`)
  })

  it('componentText reads the components\' own words', () => {
    const text = componentText()
    assert.ok(text.notGoogle.compact.length > 0)
    assert.ok(!text.notGoogle.full.includes('{{'), 'the organisation placeholder is filled in')
    assert.ok(text.commitments.length > 0)
    assert.ok(Object.keys(text.activityKinds).includes('pairs'))
  })

  it('readAudiences answers which roles a session is for', () => {
    const { roles, rolesOf } = readAudiences()
    assert.ok(roles.length > 0)
    const everything = roles.filter(role => role.sessions === 'all').map(role => role.id)
    for (const id of everything)
      assert.ok(rolesOf('sessions', 'no-such-module/session-1').includes(id))
  })
})

describe('readSkillsIndex', () => {
  it('parses skill rows, unescaping pipes, and reports rows that don\'t parse', () => {
    const { rows, broken } = readSkillsIndex([
      '| Skill | Version | Stage | What | Try |',
      '| --- | --- | --- | --- | --- |',
      '| [alpha](alpha/) | 1.0.0 | Before | Checks a \\| b | "Check it" |',
      '| [beta](wrong/) | 1.0.0 | After | x | y |',
      'not a row',
    ].join('\r\n'))
    assert.deepEqual(rows, [
      {
        name: 'alpha',
        version: '1.0.0',
        stage: 'Before',
        what: 'Checks a | b',
        trySaying: '"Check it"',
      },
    ])
    assert.deepEqual(broken, ['| [beta](wrong/) | 1.0.0 | After | x | y |'])
  })
})

describe('readSreAssignments', () => {
  it('indexes a valid file with no problems', (t) => {
    const org = assignments(t)
    assert.deepEqual(org.problems, [])
    assert.equal(org.illustrative, true)
    assert.equal(org.organisation.name, 'Example Co')
    assert.deepEqual([
      ...org.sres.keys(),
    ], ['ana', 'ben'])
    assert.deepEqual(org.people.get('dev'), { ...ORG.teams[1].people[1], team: 'checkout', department: 'shop' })
  })

  it('works out each team\'s and service\'s SREs, from the team or its department', (t) => {
    const { sreOf } = assignments(t)
    assert.deepEqual(sreOf.team('checkout'), {
      sres: ['ben'],
      from: 'team',
    })
    assert.deepEqual(sreOf.team('search'), {
      sres: ['ana', 'ben'],
      from: 'department',
    })
    assert.deepEqual(sreOf.service('cart-api'), {
      sres: ['ben'],
      from: 'team',
    })
    assert.deepEqual(sreOf.service('ci'), {
      sres: ['ana'],
      from: 'department',
    })
    assert.equal(sreOf.team('nope'), null)
    assert.equal(sreOf.service('nope'), null)
  })

  it('lists what each SRE covers', (t) => {
    const { responsibilities } = assignments(t)
    assert.deepEqual(responsibilities('ana'), {
      departments: ['platform', 'shop'],
      teams: ['sre', 'search'],
      services: ['search-api', 'ci'],
    })
    assert.deepEqual(responsibilities('ben'), {
      departments: ['shop'],
      teams: ['checkout', 'search'],
      services: ['cart-api', 'search-api'],
    })
  })

  it('reports broken references, bad ids and SREs outside the SRE team', (t) => {
    const { problems, teams } = assignments(t, {
      sreTeam: 'sre',
      departments: [
        {
          id: 'd',
          name: 'D',
          sre: ['ana', 'zed', 'cat'],
        },
        { name: 'No id' },
      ],
      teams: [
        {
          id: 'sre',
          name: 'SRE',
          department: 'd',
          people: [
            { id: 'ana', name: 'Ana' },
          ],
        },
        {
          id: 'web',
          name: 'Web',
          department: 'gone',
          people: [
            { id: 'cat', name: 'Cat' },
          ],
        },
        { id: 'web', name: 'Web again', department: 'd' },
        { id: 'Bad_Id', name: 'Bad', department: 'd' },
      ],
      services: [
        { id: 'api', team: 'missing' },
        { id: 'ana', team: 'sre' },
      ],
    })
    const expected = [
      'departments: an entry has no id',
      '"web" appears twice',
      '"Bad_Id" isn\'t a valid id',
      '"ana" is also used by services',
      'no person called "zed" in the SRE team',
      '"cat" isn\'t in the SRE team',
      'is in department "gone"',
      'belongs to team "missing"',
    ]
    for (const text of expected)
      assert.ok(problems.some(problem => problem.includes(text)), `expected a problem mentioning ${text}; got ${problems.join(' / ')}`)
    assert.ok(!teams.has('Bad_Id'))
    assert.equal(teams.get('web').name, 'Web', 'the first of a duplicate id wins')
  })

  it('needs sreTeam to name a team', (t) => {
    assert.ok(assignments(t, {
      teams: [
        { id: 'a', name: 'A', department: 'd' },
      ],
    }).problems.includes('"sreTeam" should name the team the SREs are in'))
    assert.ok(assignments(t, { sreTeam: 'x', teams: [] }).problems.some(p => p.includes('"sreTeam" is "x"')))
    assert.deepEqual(assignments(t, {}).problems, [], 'an empty file is valid')
  })

  it('personEntry gives a person\'s own fields', (t) => {
    const { people } = assignments(t)
    assert.deepEqual(personEntry(people, 'ana'), {
      id: 'ana',
      name: 'Ana Silva',
      title: 'SRE lead',
      email: 'ana@example.test',
    })
    assert.deepEqual(personEntry(people, 'nobody'), { id: 'nobody' })
  })
})

describe('which assignments files', () => {
  it('uses SRE_ASSIGNMENTS_FILE when set, and checks it as well as the defaults', (t) => {
    const saved = process.env.SRE_ASSIGNMENTS_FILE
    t.after(() => {
      if (saved === undefined)
        delete process.env.SRE_ASSIGNMENTS_FILE
      else
        process.env.SRE_ASSIGNMENTS_FILE = saved
    })
    delete process.env.SRE_ASSIGNMENTS_FILE
    assert.equal(sreAssignmentsFile(), join(ROOT, 'sre-assignments.json'))
    assert.deepEqual(sreAssignmentsFilesToCheck(), ['sre-assignments.json', 'templates/sre-assignments.example.json'])

    process.env.SRE_ASSIGNMENTS_FILE = join(ROOT, 'templates/sre-assignments.example.json')
    assert.equal(sreAssignmentsFile(), process.env.SRE_ASSIGNMENTS_FILE)
    assert.deepEqual(sreAssignmentsFilesToCheck(), ['sre-assignments.json', 'templates/sre-assignments.example.json'], 'no duplicates')

    process.env.SRE_ASSIGNMENTS_FILE = join(ROOT, 'other.json')
    assert.deepEqual(sreAssignmentsFilesToCheck().at(-1), 'other.json')
  })
})

describe('reporter', () => {
  it('counts errors and warnings and sets the exit code', (t) => {
    const saved = process.exitCode
    t.after(() => {
      process.exitCode = saved
    })
    const errors = t.mock.method(console, 'error', () => {})
    const logs = t.mock.method(console, 'log', () => {})

    const clean = reporter()
    clean.warn('a.md:1', 'just a warning')
    clean.done('Checked 1 file')
    assert.equal(process.exitCode, 0)
    assert.equal(logs.mock.calls.at(-1).arguments[0], 'Checked 1 file: 0 error(s), 1 warning(s).')

    const report = reporter()
    report.error('b.md:2', 'broken')
    assert.equal(report.errors, 1)
    report.done('Checked 2 files')
    assert.equal(process.exitCode, 1)
    assert.deepEqual(errors.mock.calls.map(call => call.arguments[0]), ['warn  a.md:1: just a warning', 'ERROR b.md:2: broken'])
  })
})

describe('tracks', () => {
  it('has exactly one fundamentals track, first, and a description for each', () => {
    assert.equal(TRACKS.filter(track => track.fundamental).length, 1)
    assert.equal(TRACKS[0].name, FUNDAMENTALS_TRACK)
    assert.deepEqual(CORE_TRACKS, TRACKS.map(track => track.name))
    for (const track of TRACKS)
      assert.ok(track.description.length > 0, track.name)
  })

  it('knows a fundamental module and a core track by name', () => {
    assert.equal(isFundamental({
      meta: { track: FUNDAMENTALS_TRACK },
    }), true)
    assert.equal(isFundamental({
      meta: { track: 'Change safely' },
    }), false)
    assert.equal(isFundamental({ meta: {} }), false)
    assert.equal(trackInfo('Change safely').fundamental, false)
    assert.equal(trackInfo('Our organisation'), undefined)
  })
})
