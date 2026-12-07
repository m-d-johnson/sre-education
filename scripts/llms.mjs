// The site for language models, following the llms.txt convention (https://llmstxt.org):
//   - a Markdown copy of each page at the page's address plus .md (index.html.md for a folder):
//     every session (its slides' text and speaker notes, from deck-markdown.mjs), each module's
//     overview (also as an HTML page, so the module's folder has a page), "Who's who", the skills
//     and the API docs; and each module's presenter guide;
//   - llms.txt: what the site is, and links to those copies, most useful first;
//   - llms-full.txt: every session and skill in one file, for loading into context whole.
// scripts/site-links.mjs checks every link in them when the site is built.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { API_BASE } from './api/registry.mjs'
import { deckMarkdown } from './deck-markdown.mjs'
import { byTrackAndOrder, CORE_TRACKS, COURSE, isFundamental, ORGANISATION, trackInfo, walk, withoutComments } from './lib.mjs'
import { directoryMarkdown, illustrativeNote, mappingsMarkdown } from './org-views.mjs'
import { escape, page, renderMarkdown } from './site-html.mjs'

function write(out, path, text) {
  mkdirSync(dirname(join(out, path)), { recursive: true })
  writeFileSync(join(out, path), text)
}
/**
 * Rewrites the relative links in a Markdown file from the repository (`repoFile`), copied to
 * `sitePath` in the site: a link to something the site publishes points there, and anything else
 * points at the file in the repository on GitHub (or is left as text if there's no repository).
 */
export function rewriteLinks(markdown, { repoFile, sitePath, out, repository }) {
  // Where the site publishes a repository file: decks become their Markdown copies, and module
  // files lose their modules/ prefix.
  const siteOf = repoPath => repoPath
    .replace(/^modules\/([^/]+)\/(session-\d+)\.md$/, '$1/$2/index.html.md')
    .replace(/^modules\//, '')
  const code = []
  const prose = markdown.replace(/^(```|~~~)[\s\S]+?^\1/gm, (block) => {
    code.push(block)
    return `\u0000${code.length - 1}\u0000`
  })
  return prose.replace(/\]\(([^)\s]+)\)/g, (whole, href) => {
    if (/^(?:[a-z][\w+.-]*:|#|\/)/i.test(href))
      return whole
    const [path, hash = ''] = href.split('#')
    const target = posix.normalize(posix.join(posix.dirname(repoFile), path))
    const published = siteOf(target)
    const anchor = hash
      ? `#${hash}`
      : ''
    if (existsSync(join(out, published)) && !statSync(join(out, published)).isDirectory())
      return `](${posix.relative(posix.dirname(sitePath), published) || posix.basename(published)}${anchor})`
    return repository
      ? `](${repository}/blob/main/${target}${anchor})`
      : whole
  }).replace(/\0(\d+)\0/g, (_, i) => code[i])
}

const demote = markdown => markdown.replace(/^(#{1,5}) /gm, '#$1 ')
const tokens = text => Math.round(text.length / 4 / 1000) * 1000

/**
 * Publishes the Markdown copies and llms.txt and llms-full.txt into `out`.
 * `modules` are the built modules; `skills` the skills index's rows; `audiences` readAudiences().
 */
export function publishForLanguageModels({ out, modules, skills, audiences, assignments, apiMarkdown, siteUrl, repository, tagline }) {
  const url = path => siteUrl
    ? `${siteUrl.replace(/\/$/, '')}/${path}`
    : path
  const roleLabel = id => audiences.roles.find(role => role.id === id)?.label ?? id
  const sorted = [...modules].sort(byTrackAndOrder)
  const full = []

  // --- Sessions and module overviews ---
  const moduleEntries = sorted.map(({ dir, path, pkg, meta }) => {
    const sessions = (meta.links ?? []).filter(link => link.path.startsWith('session-')).map((link) => {
      const key = `${dir}/${link.path.replace(/\/$/, '')}`
      const deck = join(path, `${link.path.replace(/\/$/, '')}.md`)
      const roles = audiences.rolesOf('sessions', key).map(roleLabel)
      const markdown = existsSync(deck)
        ? deckMarkdown(deck, {
            module: meta.title ?? dir,
            session: link.label,
            roles,
            deckUrl: url(`${dir}/${link.path}`),
          })
        : null
      if (markdown) {
        write(out, `${key}/index.html.md`, markdown)
        full.push(markdown)
      }
      return {
        key,
        label: link.label,
        deck: `${dir}/${link.path}`,
        markdown: markdown && `${key}/index.html.md`,
        roles,
      }
    })
    const others = (meta.links ?? []).filter(link => !link.path.startsWith('session-'))
    const guide = existsSync(join(path, 'PRESENTER-GUIDE.md'))
    if (guide) {
      const repoFile = `modules/${dir}/PRESENTER-GUIDE.md`
      write(out, `${dir}/presenter-guide.md`, rewriteLinks(readFileSync(join(path, 'PRESENTER-GUIDE.md'), 'utf8'), {
        repoFile,
        sitePath: `${dir}/presenter-guide.md`,
        out,
        repository,
      }))
    }
    const overview = `# ${meta.title ?? dir}

${pkg.description ?? ''}

${meta.track ?? 'Other'}${isFundamental({ meta })
  ? ' (the SRE fundamentals: start here)'
  : ''} · ${meta.sessions ?? sessions.length} × 45 minutes · ${meta.status ?? 'placeholder'}

## Sessions

${sessions.map(s => `- **${s.label}**: [slides](${s.deck.replace(`${dir}/`, '')})${s.markdown
  ? ` · [text and speaker notes](${s.markdown.replace(`${dir}/`, '')})`
  : ''}${s.roles.length
  ? `. For: ${s.roles.join(', ')}`
  : ''}`).join('\n')}
${others.length
  ? `\n## Also\n\n${others.map(link => `- [${link.label}](${link.path})`).join('\n')}\n`
  : ''}${guide
  ? `\n## For presenters\n\n- [Presenter guide](presenter-guide.md): timings, notes on the key slides, likely questions and what not to say\n`
  : ''}`
    write(out, `${dir}/index.html.md`, overview)
    // The module's folder had no page of its own: now it has this one.
    if (!existsSync(join(out, dir, 'index.html'))) {
      write(out, `${dir}/index.html`, page({
        title: `${meta.title ?? dir} · ${tagline}`,
        heading: meta.title ?? dir,
        intro: escape(pkg.description ?? ''),
        root: '..',
        body: `<div class="prose">${renderMarkdown(overview.replace(/^# .+\n+.*\n/, ''), path => path)}</div>`,
      }))
    }
    return { dir, meta, pkg, sessions, guide }
  })

  // --- Other pages' Markdown copies ---
  write(out, 'org/index.html.md', `# Who's who\n\n${demote(directoryMarkdown(assignments).replace(/^# .+\n/, ''))}\n\n${demote(mappingsMarkdown(assignments).replace(/^# .+\n/, ''))}`)
  // Every Markdown file under skills/ (READMEs, changelogs, templates, ideas) at its own path, and
  // each README also as its folder's index.html.md, with links that resolve in the site. Copied
  // twice over, so a link to either name works.
  // skills/_shared/ holds the source of the skills' shared blocks, not a page: it isn't published.
  const skillFiles = walk('skills', name => name.endsWith('.md')).map(file => file.split('\\').join('/')).filter(file => !file.startsWith('skills/_shared/'))
  for (const repoFile of skillFiles.filter(file => !file.endsWith('/SKILL.md')))
    write(out, repoFile, readFileSync(repoFile, 'utf8'))
  for (const repoFile of skillFiles.filter(file => !file.endsWith('/SKILL.md'))) {
    const text = readFileSync(repoFile, 'utf8')
    write(out, repoFile, rewriteLinks(text, {
      repoFile,
      sitePath: repoFile,
      out,
      repository,
    }))
    if (repoFile.endsWith('/README.md')) {
      write(out, repoFile.replace(/README\.md$/, 'index.html.md'), rewriteLinks(text, {
        repoFile,
        sitePath: repoFile.replace(/README\.md$/, 'index.html.md'),
        out,
        repository,
      }))
    }
  }
  write(out, 'api/index.html.md', apiMarkdown.replace(/\]\((?!https?:|#|\.\.\/)([^)]+)\)/g, `](${API_BASE.replace('api/', '')}/$1)`).replace(/\]\(\.\.\/\.\.\//g, '](../'))

  // --- llms.txt ---
  const note = illustrativeNote(assignments)
  const trackOf = entry => entry.meta.track ?? 'Other'
  const tracks = [
    ...new Set(moduleEntries.map(trackOf)),
  ].sort((a, b) => {
    const rank = track => CORE_TRACKS.includes(track)
      ? CORE_TRACKS.indexOf(track)
      : 99
    return rank(a) - rank(b) || a.localeCompare(b)
  })
  // Every session and skill, then one token count used by both llms-full.txt and llms.txt.
  const fullBody = `${full.join('\n\n')}

${skills.map(skill => `# Skill: ${skill.name}\n\n${withoutComments(readFileSync(join('skills', skill.name, 'SKILL.md'), 'utf8'))}`).join('\n\n')}
`
  const fullTokens = tokens(fullBody).toLocaleString('en-GB')
  const fullText = `# ${COURSE}: everything

> Every session's slides and speaker notes, and every AI skill, in one file. About ${fullTokens} tokens: for one module or skill, use the links in llms.txt instead.

${fullBody}`
  write(out, 'llms-full.txt', fullText)

  const llms = `# ${COURSE}

> ${tagline} for every role at ${ORGANISATION}, following Google's SRE methodology in 45-minute sessions, with AI skills that put it into practice and an API and MCP server that say which SRE covers each team.

Every page here has a Markdown copy at its address plus \`.md\` (\`index.html.md\` for a folder), and the links below point at them. A session's copy holds the text of each slide and the presenter's speaker notes. [llms-full.txt](${url('llms-full.txt')}) has every session and skill in one file (about ${fullTokens} tokens). ${ORGANISATION} stands for the organisation using the course; examples marked illustrative are invented. The course teaches by persuasion, not mandate: SREs advise and review when asked.

${tracks.map(track => `## Curriculum: ${track}${trackInfo(track)?.fundamental
  ? ' (start here)'
  : ''}

${trackInfo(track)?.description
  ? `${trackInfo(track).description}\n\n`
  : ''}${moduleEntries.filter(entry => trackOf(entry) === track).flatMap(({ dir, meta, pkg, sessions }) => [
  `- [${meta.title ?? dir}](${url(`${dir}/index.html.md`)}): ${pkg.description ?? ''} ${meta.sessions ?? sessions.length} × 45 minutes, ${meta.status ?? 'placeholder'}.`,
  ...sessions.filter(s => s.markdown).map(s => `- [${meta.title ?? dir}, ${s.label.replace(/^Session (\d+):/, 'session $1:')}](${url(s.markdown)}): ${s.roles.length
    ? `for ${s.roles.join(', ')}`
    : 'slides and speaker notes'}`),
]).join('\n')}`).join('\n\n')}

## AI skills

Claude Code skills that put the practices to work on a team's own Datadog and GitHub data: read-only, they draft and people decide. [How to install and use them](${url('skills/index.html.md')}).

${skills.map(skill => `- [${skill.name}](${url(`skills/${skill.name}/SKILL.md`)}): ${skill.what}`).join('\n')}

## Who covers what

${note
  ? `**${note}** The API's answers say \`"illustrative": true\`: never present them as real.\n\n`
  : ''}Which SRE covers each department, team and service, and who works where. For a lookup, use the \`sre-education\` MCP server's \`find_sre\` tool if it's connected${repository
  ? ` ([how to install it](${repository}/blob/main/mcp/README.md))`
  : ''}, or the API: every JSON answer is \`{ data, meta }\`, and a 404 means it isn't listed (say so; never guess a name).

- [Who's who](${url('org/index.html.md')}): everyone by department and team, with each team's SRE and who covers what
- [A service's SRE](${url(`${API_BASE}/org/services.json`)}): every service with its team and SRE; one by id at \`${API_BASE}/org/services/{id}.json\`
- [A team's SRE and people](${url(`${API_BASE}/org/teams.json`)}): one by id at \`${API_BASE}/org/teams/{id}.json\`
- [People](${url(`${API_BASE}/org/people.json`)}): the directory, with the SREs for each person's team; one by id at \`${API_BASE}/org/people/{id}.json\`
- [API documentation](${url(`${API_BASE}/README.md`)}): every area and operation, including the curriculum's
- [OpenAPI description](${url(`${API_BASE}/openapi.json`)}): for function calling and code generation

## Optional

${moduleEntries.filter(entry => entry.guide).map(({ dir, meta }) => `- [${meta.title ?? dir}: presenter guide](${url(`${dir}/presenter-guide.md`)}): timings, notes on the key slides, likely questions`).join('\n')}
- [API index](${url(`${API_BASE}/index.json`)}): every area and resource, as JSON
- [Curriculum as JSON](${url(`${API_BASE}/curriculum/modules.json`)}): modules and sessions with who each is for; also [skills](${url(`${API_BASE}/curriculum/skills.json`)}) and [roles](${url(`${API_BASE}/curriculum/roles.json`)})
- [SRE mappings](${url(`${API_BASE}/org/mappings.json`)}): SRE to teams, departments and services, and back
- [Directory as CSV](${url(`${API_BASE}/org/exports/directory.csv`)}) and [as vCards](${url(`${API_BASE}/org/exports/directory.vcf`)})
- [Organisation chart for Mermaid](${url(`${API_BASE}/org/exports/org-chart.mmd`)}) and [for Excalidraw](${url(`${API_BASE}/org/exports/org-chart.excalidraw`)})
`
  write(out, 'llms.txt', llms)
  return { llms, fullText }
}
