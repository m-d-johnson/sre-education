// A session deck as plain Markdown, for language models and anyone without JavaScript: every
// slide's text, then its speaker notes. The theme's components become their text (a Card's title
// and body, a Callout's title, an Activity's instructions, a Placeholder's gap, an SreRef's link),
// and Slidev's layout markup (divs, v-click, slots, line highlights) is dropped. build-site.mjs
// publishes the result beside each deck as session-N/index.html.md (the llms.txt convention).
import { readFileSync } from 'node:fs'
import { bookRef } from '../packages/slidev-theme-sre-education/utils/books.js'
import { componentText, deckSlides, frontmatterOf, notesText, removeAll, visibleText } from './lib.mjs'

// The components' own text (OurCommitments, NotGoogle, Activity's labels), so the Markdown can't
// differ from the slides.
const COMPONENTS = componentText()
const ACTIVITY_KINDS = Object.fromEntries(Object.entries(COMPONENTS.activityKinds).map(([kind, label]) => [
  kind,
  label.toLowerCase(),
]))
const CALLOUT_TITLES = {
  note: 'Note',
  tip: 'Tip',
  warn: 'Watch out',
  key: 'Key point',
}

const oneLine = text => text.replace(/\s*\n\s*/g, ' ').trim()

/**
 * Inline and block HTML as Markdown. Run until the text stops changing: dropping one tag can leave
 * another behind (`<<b>script>`). Then, whatever still starts like a tag (an unclosed `<y`, or
 * nesting deeper than the passes allow) is shown as text, so no tag can reach the published Markdown.
 */
function htmlToMarkdown(text) {
  for (let pass = 0, previous = null; previous !== text && pass < 8; pass++) {
    previous = text
    text = htmlToMarkdownOnce(text)
  }
  return text.replace(/<(?=[a-z/!?])/gi, '&lt;')
}

// Any element's opening or closing tag, with attributes.
const ANY_TAG = /<\/?[a-z][\w-]*(?:\s(?:[^>"']|"[^"]*"|'[^']*')*)?\/?>/g

function htmlToMarkdownOnce(text) {
  const formatted = text
    .replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, __, inner) => `**${oneLine(inner)}**`)
    .replace(/<(i|em)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, __, inner) => `*${oneLine(inner)}*`)
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<\/?(div|p|section|ul|ol|table|tr|h\d)\b[^>]*>/g, '\n')
    .replace(/<li\b[^>]*>/g, '\n- ')
  // The tags nothing above turned into Markdown go, repeatedly: see removeAll.
  return removeAll(formatted, ANY_TAG)
    .replace(/\{\{[^}]*\}\}/g, '')
    .replace(/&nbsp;/g, ' ')
}

function attributes(text) {
  return Object.fromEntries([
    ...text.matchAll(/([\w:-]+)="([^"]*)"/g),
  ].map(match => [match[1], match[2]]))
}

/** Self-closing components, as text. */
function selfClosing(name, attrs) {
  switch (name) {
    case 'OurCommitments':
      return `\n**How we'll work with you:** ${COMPONENTS.commitments.join('; ')}.\n`
    case 'NotGoogle':
      return `\n*${/\bcompact\b/.test(attrs.raw ?? '')
        ? COMPONENTS.notGoogle.compact
        : COMPONENTS.notGoogle.full}*\n`
    case 'SreRef': {
      const ref = bookRef(attrs)
      return ref
        ? `[${ref.name}, chapter ${attrs.ch}: ${attrs.title}](${ref.href})`
        : `${attrs.title ?? ''}`
    }
    case 'Placeholder':
      return `\n> **${attrs.label ?? 'To add'}**\n`
    case 'NameWheel':
      return '\n*(A name wheel, to choose among volunteers.)*\n'
    case 'Card':
    case 'Callout':
    case 'Activity':
      return withContent(name, attrs, '')
    default:
      return ''
  }
}

/** Components with content, as Markdown. */
function withContent(name, attrs, body) {
  const text = oneLine(htmlToMarkdown(body))
  switch (name) {
    case 'Card': {
      const heading = [attrs.eyebrow, attrs.title].filter(Boolean).join(' · ')
      return heading
        ? `\n- **${heading}**${text
          ? `: ${text}`
          : ''}\n`
        : `\n- ${text}\n`
    }
    case 'Callout':
      return `\n> **${attrs.title ?? CALLOUT_TITLES[attrs.kind ?? 'note']}:** ${text}\n`
    case 'Activity': {
      const how = [ACTIVITY_KINDS[attrs.kind ?? 'pairs'], attrs.minutes && `${attrs.minutes} minutes`].filter(Boolean).join(', ')
      return `\n> **Activity (${how})${attrs.title
        ? `: ${attrs.title}`
        : ''}.** ${text}\n`
    }
    case 'Placeholder':
      return `\n> **${attrs.label ?? 'To add'}** ${text}\n`
    default:
      return text
  }
}

// An HTML or component tag, allowing ">" inside quoted attribute values.
const ATTRS = String.raw`(?:[^>"']|"[^"]*"|'[^']*')*`
const SELF_CLOSING = new RegExp(String.raw`<([A-Z][\w.-]*)\b(${ATTRS})\/>`, 'g')
const PAIRED = new RegExp(String.raw`<(Card|Callout|Activity|Placeholder)\b(${ATTRS})>((?:(?!<\/?(?:Card|Callout|Activity|Placeholder)\b)[\s\S])*?)<\/\1>`)
const ANY_COMPONENT = new RegExp(String.raw`<\/?[A-Z][\w.-]*(?:\s${ATTRS})?\/?>`, 'g')

/** A code block without the indentation every line shares (it may sit inside a list or a div). */
function dedent(block) {
  const lines = block.split('\n')
  const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^[ \t]*/)[0].length))
  return lines.map(line => line.slice(Math.min(indent, line.match(/^[ \t]*/)[0].length))).join('\n')
}

/** A slide's visible text, as Markdown. */
export function slideMarkdown(body) {
  // Code fences first: drop Slidev's line-highlight and option braces, then set each block aside,
  // so nothing below changes it, and put it back at the end.
  const code = []
  let text = body
    .replace(/^(\s*(?:```|~~~)[\w-]*)\s*\{[^}]*\}.*$/gm, '$1')
    .replace(/^[ \t]*(```|~~~)[\s\S]+?^[ \t]*\1[ \t]*$/gm, (block) => {
      code.push(dedent(block))
      return `\u0000${code.length - 1}\u0000`
    })
  text = removeAll(removeAll(text, /<style\b[\s\S]*?<\/style\b[^>]*>/gi), /<script\b[\s\S]*?<\/script\b[^>]*>/gi)
    .replace(/^::\w+::$/gm, '')
  // Self-closing theme components.
  text = text.replace(SELF_CLOSING, (_, name, attrs) => selfClosing(name, {
    ...attributes(attrs),
    raw: attrs,
  }))
  // Components with content, innermost first. Spliced by position, so "$" in the text is kept.
  for (let match = text.match(PAIRED); match; match = text.match(PAIRED))
    text = text.slice(0, match.index) + withContent(match[1], attributes(match[2]), match[3]) + text.slice(match.index + match[0].length)
  // Any other component: keep its content, drop the tags.
  text = htmlToMarkdown(text.replace(ANY_COMPONENT, ''))
  // Headings: the slide's title becomes a level-2 heading, and the rest move down one.
  text = text.replace(/^(#{1,5}) /gm, '#$1 ')
  return text.split('\n').map(line => line.replace(/\s+$/, '')).join('\n').replace(/^[ \t]+(?=[-*>|#])/gm, '').replace(/\n{3,}/g, '\n\n').replace(/^(- .*)\n\n(?=- )/gm, '$1\n').replace(/\0(\d+)\0/g, (_, i) => `\n${code[i]}\n`).replace(/\n{3,}/g, '\n\n').trim()
}

/** A slide's speaker notes, without presenter-mode [click] markers. */
function notesMarkdown(slide) {
  return removeAll(notesText(slide), /<!--|--!?>/g)
    .replace(/\[click(?::\d+)?\]\s*/g, '')
    .split('\n')
    .map(line => line.trimEnd())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * A whole session as Markdown. `about` is { module, session, roles, deckUrl }: the module's name,
 * the session's label, who it's for, and the deck's address.
 */
export function deckMarkdown(file, about) {
  const head = frontmatterOf(readFileSync(file, 'utf8'))
  const slides = deckSlides(file)
  const title = head.title ?? about.session
  const parts = slides.map((slide, i) => {
    const content = slideMarkdown(visibleText(slide))
    const withNumber = /^## /m.test(content)
      ? content.replace(/^## (.*)$/m, `## ${i + 1}. $1`)
      : `## ${i + 1}.\n\n${content}`
    const notes = notesMarkdown(slide)
    return `${withNumber}${notes
      ? `\n\n**Speaker notes**\n\n${notes.split('\n').map(line => line
        ? `> ${line}`
        : '>').join('\n')}`
      : ''}`
  })
  // Links relative to the deck's page become absolute, so they still work in llms-full.txt.
  const absolute = text => about.deckUrl && /^https?:/.test(about.deckUrl)
    ? text.replace(/\]\((?![a-z][\w+.-]*:|#|\/)([^)\s]+)\)/gi, (_, href) => `](${new URL(href, about.deckUrl)})`)
    : text
  return absolute(`# ${title}

${[
  `**${about.module}**`,
  head.session ?? about.session,
  head.duration && `${String(head.duration).replace('min', ' minutes')}`,
  about.roles?.length && `For: ${about.roles.join(', ')}`,
].filter(Boolean).join(' · ')}

This is the text of the session's ${slides.length} slides and their speaker notes, from the deck at ${about.deckUrl}. Components such as cards and activities are written out as text; [click] reveals are left out. Examples marked illustrative are invented.

${parts.join('\n\n---\n\n')}
`)
}
