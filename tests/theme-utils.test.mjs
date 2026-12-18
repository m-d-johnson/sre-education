// The theme's plain-JavaScript and TypeScript helpers (packages/slidev-theme-sre-education/utils).
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { bookRef, BOOKS, sreRefProblems } from '../packages/slidev-theme-sre-education/utils/books.js'
import { randomIndex } from '../packages/slidev-theme-sre-education/utils/random-index.js'
import { toneVars } from '../packages/slidev-theme-sre-education/utils/tone.ts'
import { mod, parseEntries, shorten, spinTarget } from '../packages/slidev-theme-sre-education/utils/wheel-geometry.js'

describe('toneVars', () => {
  it('maps a tone to its stripe, soft and ink colours', () => {
    assert.deepEqual(toneVars('ok'), { '--stripe': 'var(--sre-ok)', '--soft': 'var(--sre-ok-soft)', '--ink': 'var(--sre-ok)' })
  })

  it('uses the darker accent ink for accent text', () => {
    assert.equal(toneVars('accent')['--ink'], 'var(--sre-accent-ink)')
  })

  it('makes muted grey rather than a colour', () => {
    assert.deepEqual(toneVars('muted'), { '--stripe': 'var(--sre-line)', '--soft': 'var(--sre-surface)', '--ink': 'var(--sre-muted)' })
  })
})

describe('randomIndex', () => {
  const source = values => ({
    calls: 0,
    getRandomValues(buffer) {
      buffer[0] = values[this.calls++]
    },
  })

  it('maps a value into range with modulo', () => {
    assert.equal(randomIndex(4, source([10])), 2)
  })

  it('redraws values from the uneven top of the range', () => {
    // 2^32 % 10 is 6: the top six values would favour 0 to 5, so they're drawn again.
    const random = source([2 ** 32 - 1, 2 ** 32 - 6, 2 ** 32 - 7])
    assert.equal(randomIndex(10, random), (2 ** 32 - 7) % 10)
    assert.equal(random.calls, 3)
  })

  it('uses the platform\'s crypto by default', () => {
    for (let i = 0; i < 50; i++) {
      const n = randomIndex(7)
      assert.ok(Number.isInteger(n) && n >= 0 && n < 7)
    }
  })
})

describe('the name wheel', () => {
  it('reads entries split by lines or pipes, trimmed, without blanks', () => {
    assert.deepEqual(parseEntries(' Ana | Ben\n\nCat\n|'), ['Ana', 'Ben', 'Cat'])
    assert.deepEqual(parseEntries(''), [])
  })

  it('shortens long labels to 18 characters with an ellipsis', () => {
    assert.equal(shorten('Short name'), 'Short name')
    assert.equal(shorten('x'.repeat(18)), 'x'.repeat(18))
    assert.equal(shorten('A really rather long scenario name'), 'A really rather l…')
    assert.equal(shorten('A really rather long scenario name').length, 18)
  })

  it('normalises angles to 0 to 360', () => {
    assert.equal(mod(-90), 270)
    assert.equal(mod(720), 0)
    assert.equal(mod(359.5), 359.5)
  })

  it('stops with the chosen point under the pointer, after whole clockwise turns', () => {
    for (const n of [2, 3, 7, 12]) {
      const step = 360 / n
      for (let chosen = 0; chosen < n; chosen++) {
        for (const from of [0, 47.5, 1234, -30]) {
          const within = 0.4 * step
          const { target, to } = spinTarget({ chosen, n, within, from, turns: 5 })
          // The point `within` into the chosen segment shows at angle + rotation: at the pointer, 0.
          const shown = mod(chosen * step + within + to)
          assert.ok(Math.min(shown, 360 - shown) < 1e-9, `n=${n} chosen=${chosen} from=${from}: point shows at ${shown}`)
          assert.ok(Math.abs(mod(to) - target) < 1e-9 || Math.abs(mod(to) - target) > 360 - 1e-9)
          // Clockwise (increasing), at least the whole turns, and less than one more.
          assert.ok(to - from >= 360 * 5 && to - from < 360 * 6, `spins ${to - from} degrees`)
        }
      }
    }
  })
})

describe('books', () => {
  it('links the SRE books by slug and the others by padded chapter number', () => {
    assert.equal(bookRef({ book: 'sre-book', ch: '5', slug: 'eliminating-toil' }).href, 'https://sre.google/sre-book/eliminating-toil/')
    assert.equal(bookRef({ book: 'workbook', ch: 'A', slug: 'slo-document' }).href, 'https://sre.google/workbook/slo-document/')
    assert.equal(bookRef({ book: 'bsrs', ch: 5 }).href, 'https://google.github.io/building-secure-and-reliable-systems/raw/ch05.html')
    assert.equal(bookRef({ book: 'swe-book', ch: '12' }).href, 'https://abseil.io/resources/swe-book/html/ch12.html')
    assert.equal(bookRef({ book: 'sre-book-2e', ch: '20' }).href, 'https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/')
    assert.equal(bookRef({ book: 'nope', ch: '1' }), null)
  })

  it('gives every book a name, a short label and a table of contents', () => {
    for (const book of Object.values(BOOKS)) {
      assert.ok(book.name && book.short)
      assert.match(book.toc, /^https:\/\//)
    }
  })

  it('accepts complete citations', () => {
    assert.deepEqual(sreRefProblems({
      book: 'sre-book',
      ch: '5',
      slug: 'eliminating-toil',
      title: 'Eliminating Toil',
    }), [])
    assert.deepEqual(sreRefProblems({
      book: 'workbook',
      ch: 'B',
      slug: 'example-slo-document',
      title: 'Example',
    }), [])
    assert.deepEqual(sreRefProblems({ book: 'bsrs', ch: '22', title: 'Conclusion' }), [])
    assert.deepEqual(sreRefProblems({ book: 'swe-book', ch: '1', title: 'What Is Software Engineering?' }), [])
    assert.deepEqual(sreRefProblems({ book: 'sre-book-2e', ch: '20', title: 'How SRE Supports AI' }), [])
  })

  it('reports what a citation is missing', () => {
    assert.match(sreRefProblems({ book: 'sre-bok', ch: '1', title: 'x' })[0], /unknown book "sre-bok"/)
    assert.match(sreRefProblems({ book: 'sre-book', ch: '1', title: 'x' }).join(), /need a slug/)
    assert.match(sreRefProblems({ book: 'bsrs', ch: '23', title: 'x' }).join(), /chapters 1 to 22, not 23/)
    assert.match(sreRefProblems({ book: 'swe-book', ch: 'A', title: 'x' }).join(), /isn't a number/)
    assert.match(sreRefProblems({ book: 'sre-book-2e', ch: '24', title: 'x' }).join(), /chapters 1 to 23, not 24/)
    assert.match(sreRefProblems({ book: 'bsrs', ch: '1' }).join(), /no title/)
  })
})
