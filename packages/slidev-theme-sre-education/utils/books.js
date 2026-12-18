// Google's books the curriculum cites with <SreRef>, and where each chapter lives online. One
// source for the slide's pill (SreRef.vue), the Markdown copy (scripts/deck-markdown.mjs) and the
// deck check (scripts/check-sessions.mjs).
//   sre-book, workbook: sre.google, one page per chapter, addressed by the chapter's slug.
//   bsrs: Building Secure and Reliable Systems, Google's HTML edition, addressed by number.
//   swe-book: Software Engineering at Google, the HTML edition on abseil.io, addressed by number.
//   sre-book-2e: the SRE book's second edition (O'Reilly, 2026), addressed by number. It isn't
//     free online, so every chapter links to the book's page at O'Reilly.

const pad = ch => String(ch).padStart(2, '0')

export const BOOKS = {
  'sre-book': {
    name: 'SRE book',
    short: 'SRE book',
    toc: 'https://sre.google/sre-book/table-of-contents/',
    chapter: ({ slug }) => `https://sre.google/sre-book/${slug}/`,
    needsSlug: true,
  },
  'workbook': {
    name: 'SRE workbook',
    short: 'SRE workbook',
    toc: 'https://sre.google/workbook/table-of-contents/',
    chapter: ({ slug }) => `https://sre.google/workbook/${slug}/`,
    needsSlug: true,
  },
  'bsrs': {
    name: 'Building Secure and Reliable Systems',
    short: 'Secure & reliable',
    toc: 'https://google.github.io/building-secure-and-reliable-systems/raw/toc.html',
    chapter: ({ ch }) => `https://google.github.io/building-secure-and-reliable-systems/raw/ch${pad(ch)}.html`,
    chapters: 22,
  },
  'swe-book': {
    name: 'Software Engineering at Google',
    short: 'SWE at Google',
    toc: 'https://abseil.io/resources/swe-book/html/toc.html',
    chapter: ({ ch }) => `https://abseil.io/resources/swe-book/html/ch${pad(ch)}.html`,
    chapters: 26,
  },
  'sre-book-2e': {
    name: 'SRE book, 2nd edition',
    short: 'SRE book 2e',
    toc: 'https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/',
    chapter: () => 'https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/',
    chapters: 23,
  },
}

/** The chapter's address and the book's names, or null for a book we don't know. */
export function bookRef({ book, ch, slug }) {
  const entry = BOOKS[book]
  return entry
    ? {
        href: entry.chapter({ ch, slug }),
        name: entry.name,
        short: entry.short,
      }
    : null
}

/** What's wrong with an <SreRef>'s attributes, as sentences; empty when nothing is. */
export function sreRefProblems({ book, ch, slug, title }) {
  const entry = BOOKS[book]
  if (!entry)
    return [`unknown book "${book ?? ''}": use one of ${Object.keys(BOOKS).join(', ')}`]
  const problems = []
  if (!title)
    problems.push('no title')
  const chapter = String(ch ?? '')
  if (!(entry.needsSlug ? /^(?:\d+|[A-Z])$/ : /^\d+$/).test(chapter))
    problems.push(`chapter "${chapter}" isn't a ${entry.needsSlug ? 'number or an appendix letter' : 'number'}`)
  else if (entry.chapters && (Number(chapter) < 1 || Number(chapter) > entry.chapters))
    problems.push(`${entry.name} has chapters 1 to ${entry.chapters}, not ${chapter}`)
  if (entry.needsSlug && !/^[a-z0-9-]+$/.test(slug ?? ''))
    problems.push(`${entry.name} chapters need a slug: the last part of the chapter's URL`)
  return problems
}
