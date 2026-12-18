// scripts/org-views.mjs, and the commands that print its views: npm run org and npm run sre.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  byRoleThenName,
  cell,
  directory,
  directoryCsv,
  directoryMarkdown,
  directoryVcard,
  excalidrawChart,
  illustrativeNote,
  isManager,
  mappings,
  mappingsCsv,
  mappingsMarkdown,
  mermaidChart,
} from '../scripts/org-views.mjs'
import { assignments, ORG, runScript, scratch } from './helpers.mjs'

const names = list => list.map(item => item.name)

describe('mappings', () => {
  it('maps SREs to what they cover, and back', (t) => {
    const lists = mappings(assignments(t))
    assert.deepEqual(lists.sreToTeams.map(row => [
      row.from.name,
      names(row.to),
    ]), [
      [
        'Ana Silva',
        ['SRE', 'Search'],
      ],
      [
        'Ben Okoro',
        ['Checkout', 'Search'],
      ],
    ])
    assert.deepEqual(lists.teamToSres.map(row => [
      row.from.id,
      names(row.to),
      row.via,
    ]), [
      [
        'sre',
        ['Ana Silva'],
        'department',
      ],
      [
        'checkout',
        ['Ben Okoro'],
        'team',
      ],
      [
        'search',
        ['Ana Silva', 'Ben Okoro'],
        'department',
      ],
    ])
    assert.deepEqual(lists.departmentToSres.map(row => [
      row.from.id,
      names(row.to),
    ]), [
      [
        'platform',
        ['Ana Silva'],
      ],
      [
        'shop',
        ['Ana Silva', 'Ben Okoro'],
      ],
    ])
    assert.deepEqual(lists.serviceToSres.map(row => [
      row.from.name,
      names(row.to),
      row.via,
    ]), [
      [
        'Cart API',
        ['Ben Okoro'],
        'team checkout',
      ],
      [
        'Search API',
        ['Ana Silva', 'Ben Okoro'],
        'team search',
      ],
      [
        'CI',
        ['Ana Silva'],
        'team sre',
      ],
    ])
    assert.deepEqual(lists.sreToDepartments.map(row => names(row.to)), [
      ['Platform', 'Shop'],
      ['Shop'],
    ])
    assert.deepEqual(lists.sreToServices.map(row => names(row.to)), [
      ['Search API', 'CI'],
      ['Cart API', 'Search API'],
    ])
  })

  it('as Markdown: a table per mapping, with the illustrative note', (t) => {
    const md = mappingsMarkdown(assignments(t))
    assert.match(md, /^# SRE mappings: Example Co\n\n> Illustrative data: Example Co is fictional\./)
    assert.match(md, /## Team → SREs\n\n\| Team \| SREs \| Via \|\n\| --- \| --- \| --- \|\n\| SRE \| Ana Silva \| department \|/)
    assert.match(md, /## SRE → Teams\n\n\| SRE \| Teams \|\n\| --- \| --- \|\n\| Ana Silva \| SRE, Search \|/)
  })

  it('as CSV: one row per pair, and a row with blanks for nobody', (t) => {
    const data = structuredClone(ORG)
    data.teams.push({ id: 'new', name: 'New', department: 'nowhere' })
    const lines = mappingsCsv(assignments(t, data)).split('\r\n')
    assert.equal(lines[0], 'mapping,from_id,from_name,to_id,to_name,via')
    assert.ok(lines.includes('teamToSres,checkout,Checkout,ben,Ben Okoro,team'))
    assert.ok(lines.includes('teamToSres,new,New,,,department'))
    assert.equal(lines.at(-1), '', 'ends with a line break')
  })
})

describe('the directory', () => {
  it('lists everyone by department, team and name, marking the SREs', (t) => {
    const people = directory(assignments(t))
    assert.deepEqual(people.map(p => p.id), ['ana', 'ben', 'cat', 'dev', 'eve'])
    assert.deepEqual(people[3], {
      id: 'dev',
      name: 'Dev Patel',
      title: 'Engineer',
      email: 'dev@example.test',
      phone: '+44 1632 960 002',
      team: 'checkout',
      teamName: 'Checkout',
      department: 'shop',
      departmentName: 'Shop',
      isSre: false,
    })
    assert.equal(people[0].isSre, true)
  })

  it('knows managers and puts leads first', () => {
    assert.ok(isManager({ role: 'engineering manager' }))
    assert.ok(isManager({ title: 'Head of Payments' }))
    assert.ok(!isManager({ title: 'Engineer' }))
    const sorted = [
      { name: 'Zoe' },
      { name: 'Amy' },
      { name: 'Yan', title: 'Tech lead' },
      { name: 'Xi', role: 'manager' },
    ].sort(byRoleThenName)
    assert.deepEqual(names(sorted), ['Xi', 'Yan', 'Amy', 'Zoe'])
  })

  it('as Markdown: departments, teams with their SRE, and contact links', (t) => {
    const md = directoryMarkdown(assignments(t))
    assert.match(md, /^# Directory: Example Co\n\n> Illustrative data[^\n]*\n\n5 people in 3 teams and 2 departments/)
    assert.match(md, /## Platform\n\nSRE: Ana Silva · Ask in `#sre-platform` · 1 team, 2 people/)
    assert.match(md, /### SRE\n\nThe SRE team: every SRE is here\. · Services: `ci`/)
    assert.match(md, /### Checkout\n\nSRE: Ben Okoro \(the team's own\) · Services: `cart-api`/)
    assert.match(md, /### Search\n\nSRE: Ana Silva and Ben Okoro · Services: `search-api`/)
    assert.match(md, /\| Cat Jones \(manager\) \| Manager \|/)
    assert.match(md, /\| Ana Silva \(SRE\) \| SRE lead \| \[ana@example\.test\]\(mailto:ana@example\.test\) \|/)
    assert.match(md, /\[\+44 1632 960 002\]\(tel:\+441632960002\)/)
  })

  it('as CSV: quoted where needed, with formula-looking fields neutralised', (t) => {
    const data = structuredClone(ORG)
    data.teams[2].people.push({ id: 'fay', name: 'Fay, "Ffion"', title: '=cmd()' })
    const csv = directoryCsv(assignments(t, data))
    const lines = csv.split('\r\n')
    assert.equal(lines[0], 'id,name,title,team,department,email,phone,sre')
    assert.ok(lines.includes('ana,Ana Silva,SRE lead,SRE,Platform,ana@example.test,,yes'))
    assert.ok(lines.includes('ben,Ben Okoro,,SRE,Platform,,\'+44 1632 960 001,yes'))
    assert.ok(lines.includes('fay,"Fay, ""Ffion""",\'=cmd(),Search,Shop,,,no'))
  })

  it('as vCards: one per person, escaped, noting fictional data', (t) => {
    const data = structuredClone(ORG)
    data.teams[2].people[0] = { id: 'eve', name: 'Eve', title: 'Lead; ops, infra' }
    const cards = directoryVcard(assignments(t, data)).split('\r\nEND:VCARD\r\n').filter(Boolean)
    assert.equal(cards.length, 5)
    const dev = cards.find(card => card.includes('FN:Dev Patel'))
    assert.match(dev, /N:Patel;Dev;;;/)
    assert.match(dev, /ORG:Example Co;Shop;Checkout/)
    assert.match(dev, /EMAIL;TYPE=INTERNET,WORK:dev@example\.test/)
    assert.match(dev, /TEL;TYPE=WORK,VOICE:\+44 1632 960 002/)
    assert.match(dev, /NOTE:Fictional: illustrative data/)
    const eve = cards.find(card => card.includes('FN:Eve'))
    assert.match(eve, /N:;Eve;;;/)
    assert.ok(eve.includes('TITLE:Lead\\; ops\\, infra'), eve)
    assert.doesNotMatch(eve, /EMAIL|TEL/)
  })
})

describe('charts', () => {
  it('Mermaid: departments as subgraphs, teams with their SREs and people', (t) => {
    const chart = mermaidChart(assignments(t))
    assert.match(chart, /^flowchart TD\n {2}accTitle: Example Co organisation chart\n/)
    assert.match(chart, /org\["Example Co<br\/><i>illustrative data<\/i>"\]/)
    assert.match(chart, /subgraph d_platform\["Platform · SRE: Ana Silva"\]/)
    assert.match(chart, /t_checkout\["<b>Checkout<\/b><br\/>SRE: Ben Okoro<br\/>Cat Jones, Manager<br\/>Dev Patel, Engineer"\]/)
    assert.match(chart, /t_checkout ~~~ t_search/)
    assert.match(chart, /org --> d_shop/)
    assert.match(chart, /style t_sre stroke-width:3px/)
  })

  it('Mermaid: teams only, with services, and escaped text', (t) => {
    const data = structuredClone(ORG)
    data.organisation = { name: 'A "quoted" <org>' }
    const chart = mermaidChart(assignments(t, data), { people: false, services: true })
    assert.match(chart, /org\["A #quot;quoted#quot; #lt;org#gt;"\]/)
    assert.match(chart, /t_checkout\["<b>Checkout<\/b><br\/>SRE: Ben Okoro<br\/><i>cart-api<\/i>"\]/)
    assert.doesNotMatch(chart, /Dev Patel/)
    assert.doesNotMatch(chart, /illustrative/)
  })

  it('Excalidraw: a box per department and team, joined by arrows, the same every time', (t) => {
    const org = assignments(t)
    const text = excalidrawChart(org)
    assert.equal(text, excalidrawChart(org), 'deterministic')
    const drawing = JSON.parse(text)
    assert.equal(drawing.type, 'excalidraw')
    const ids = drawing.elements.map(element => element.id)
    for (const id of [
      'org',
      'department-platform',
      'department-shop',
      'team-sre',
      'team-checkout',
      'team-search',
      'column-shop',
      'arrow-org-department-shop',
    ])
      assert.ok(ids.includes(id), `has ${id}`)
    assert.equal(new Set(ids).size, ids.length, 'ids are unique')
    const label = id => drawing.elements.find(element => element.id === `${id}__text`).text
    assert.equal(label('org'), 'Example Co\n(illustrative data)')
    assert.equal(label('team-checkout'), 'Checkout\nSRE: Ben Okoro\n\nCat Jones, Manager\nDev Patel, Engineer')
    const sreTeam = drawing.elements.find(element => element.id === 'team-sre')
    assert.equal(sreTeam.backgroundColor, '#ffec99', 'the SRE team stands out')
    const arrow = drawing.elements.find(element => element.id === 'arrow-org-department-shop')
    assert.equal(arrow.startBinding.elementId, 'org')
    assert.equal(arrow.endBinding.elementId, 'department-shop')
  })

  it('Excalidraw: wraps long lines to fit the box', (t) => {
    const data = structuredClone(ORG)
    data.departments[0].name = 'A department with a name far too long for one line of the box'
    const drawing = JSON.parse(excalidrawChart(assignments(t, data), { people: false }))
    const lines = drawing.elements.find(element => element.id === 'department-platform__text').text.split('\n')
    assert.ok(lines.length > 2)
    assert.ok(lines.every(line => line.length <= 28), lines.join(' / '))
    assert.equal(lines.slice(0, -1).join(' '), data.departments[0].name)
  })
})

describe('small helpers', () => {
  it('cell escapes table syntax', () => {
    assert.equal(cell('a|b\nc'), 'a\\|b c')
    assert.equal(cell(undefined), '')
  })

  it('illustrativeNote is empty for real data', (t) => {
    const data = structuredClone(ORG)
    delete data.organisation
    assert.equal(illustrativeNote(assignments(t, data)), '')
  })
})

describe('npm run org', () => {
  const file = (t) => {
    const path = join(scratch(t), 'org.json')
    writeFileSync(path, JSON.stringify(ORG))
    return path
  }

  it('prints a view in the chosen format, noting fictional data', (t) => {
    const result = runScript('org.mjs', [
      'directory',
      '--format',
      'csv',
      '--file',
      file(t),
    ])
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /^id,name,title,team,department,email,phone,sre\r\n/)
    assert.match(result.stderr, /note {2}Example Co is fictional/)
  })

  it('defaults to the first format, and passes chart options through', (t) => {
    const path = file(t)
    assert.match(runScript('org.mjs', ['mappings', '--file', path]).stdout, /^# SRE mappings: Example Co/)
    const chart = runScript('org.mjs', [
      'chart',
      '--no-people',
      '--services',
      '--file',
      path,
    ]).stdout
    assert.match(chart, /^flowchart TD/)
    assert.match(chart, /<i>cart-api<\/i>/)
    assert.doesNotMatch(chart, /Dev Patel/)
    assert.deepEqual(JSON.parse(runScript('org.mjs', [
      'directory',
      '--format',
      'json',
      '--file',
      path,
    ]).stdout).map(p => p.id), ['ana', 'ben', 'cat', 'dev', 'eve'])
  })

  it('writes to --out', (t) => {
    const dir = scratch(t)
    const out = join(dir, 'chart.excalidraw')
    const result = runScript('org.mjs', [
      'chart',
      '--format',
      'excalidraw',
      '--file',
      file(t),
      '--out',
      out,
    ])
    assert.equal(result.status, 0)
    assert.equal(result.stdout, '')
    assert.equal(JSON.parse(readFileSync(out, 'utf8')).type, 'excalidraw')
  })

  it('exits 2 for an unknown view, format or extra argument', (t) => {
    const path = file(t)
    assert.equal(runScript('org.mjs', ['nope', '--file', path]).status, 2)
    const format = runScript('org.mjs', [
      'chart',
      '--format',
      'png',
      '--file',
      path,
    ])
    assert.equal(format.status, 2)
    assert.match(format.stderr, /"png" isn't a format for chart: use mermaid, excalidraw/)
    assert.equal(runScript('org.mjs', ['chart', 'extra', '--file', path]).status, 2)
    assert.equal(runScript('org.mjs', ['chart', '--file']).status, 2)
  })
})

describe('npm run sre', () => {
  const file = (t) => {
    const path = join(scratch(t), 'org.json')
    writeFileSync(path, JSON.stringify(ORG))
    return path
  }

  it('prints a service\'s SRE as the API would, with meta', (t) => {
    const result = runScript('sre.mjs', [
      'service',
      'cart-api',
      '--file',
      file(t),
    ])
    assert.equal(result.status, 0, result.stderr)
    const answer = JSON.parse(result.stdout)
    assert.equal(answer.meta.api, 'org/v1')
    assert.equal(answer.meta.illustrative, true)
    assert.equal(answer.data.id, 'cart-api')
    assert.ok(JSON.stringify(answer.data).includes('ben'), 'names the team\'s SRE')
  })

  it('answers for every kind', (t) => {
    const path = file(t)
    for (const [kind, id] of [
      ['team', 'search'],
      ['department', 'shop'],
      ['person', 'dev'],
      ['sre', 'ana'],
    ]) {
      const result = runScript('sre.mjs', [kind, id, '--file', path])
      assert.equal(result.status, 0, `${kind} ${id}: ${result.stderr}`)
      assert.equal(JSON.parse(result.stdout).data.id, id)
    }
  })

  it('exits 1 for something not listed, and 2 for bad usage', (t) => {
    const path = file(t)
    const missing = runScript('sre.mjs', ['sre', 'dev', '--file', path])
    assert.equal(missing.status, 1)
    assert.match(missing.stderr, /No SRE called "dev"/)
    assert.match(runScript('sre.mjs', ['team', 'nope', '--file', path]).stderr, /No team called "nope"/)
    assert.equal(runScript('sre.mjs', ['planet', 'x', '--file', path]).status, 2)
    assert.equal(runScript('sre.mjs', ['team', '--file', path]).status, 2)
    assert.equal(runScript('sre.mjs', ['team', 'a', 'b', '--file', path]).status, 2)
    assert.equal(runScript('sre.mjs', ['team', 'a', '--file']).status, 2)
  })
})
