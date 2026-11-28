// <name-wheel>: a spinning wheel that picks one entry from a list, for choosing who goes first
// among volunteers, the order of a round, or a scenario for a wheel of misfortune.
//
// A plain custom element, so the theme's NameWheel component and the site's own page share it.
// It uses the theme's colour tokens (--sre-*), works with the keyboard, announces the result to
// screen readers, and skips the animation for people who prefer reduced motion. Nothing is
// stored or sent anywhere: the names live only in the page.
//
//   <name-wheel entries="Scenario A|Scenario B" size="340"></name-wheel>

const SVG = 'http://www.w3.org/2000/svg'
// Segment fills, in turn. They only tell neighbours apart; the label carries the meaning.
const FILLS = [
  '--sre-primary-soft',
  '--sre-accent-soft',
  '--sre-surface',
  '--sre-paper',
]
const SPIN_MS = 5000
const MIN_TURNS = 5
const MAX_LABEL = 18

const STYLE = `
.nw { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: flex-start; font: inherit; color: var(--sre-text); }
.nw-wheel { position: relative; flex: none; max-width: 100%; }
.nw-wheel svg { display: block; max-width: 100%; height: auto; }
.nw-pointer { position: absolute; top: 50%; right: -6px; transform: translateY(-50%); width: 0; height: 0;
  border-top: 12px solid transparent; border-bottom: 12px solid transparent; border-right: 22px solid var(--sre-ink); }
.nw-spin { position: absolute; inset: 0; margin: auto; width: 25%; height: 25%; border-radius: 50%;
  border: 3px solid var(--sre-paper); background: var(--sre-primary); color: var(--sre-on-primary);
  font: inherit; font-weight: 700; cursor: pointer; box-shadow: var(--sre-shadow); }
.nw-spin:disabled { cursor: default; background: var(--sre-muted); }
.nw button:focus-visible, .nw textarea:focus-visible, .nw input:focus-visible {
  outline: 3px solid var(--sre-accent); outline-offset: 2px; }
.nw-side { display: flex; flex-direction: column; gap: .5rem; min-width: 12rem; flex: 1; }
.nw-side label { font-size: .875rem; color: var(--sre-muted); }
.nw textarea { font: inherit; font-size: .875rem; line-height: 1.4; min-height: 9rem; resize: vertical; padding: .4rem .6rem;
  border: 1px solid var(--sre-line); border-radius: 6px; background: var(--sre-paper); color: var(--sre-text); }
.nw-row { display: flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
.nw-row button { font: inherit; font-size: .875rem; padding: .2rem .7rem; border-radius: 6px; cursor: pointer;
  border: 1px solid var(--sre-line); background: var(--sre-paper); color: var(--sre-text); }
.nw-check { display: flex; gap: .4rem; align-items: center; font-size: .875rem; }
.nw-result { min-height: 2.2rem; font-size: 1.35rem; font-weight: 700; color: var(--sre-ink); }
.nw-result small { display: block; font-size: .75rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--sre-muted); }
`

function injectStyle() {
  if (document.getElementById('name-wheel-style'))
    return
  const style = document.createElement('style')
  style.id = 'name-wheel-style'
  style.textContent = STYLE
  document.head.append(style)
}

const parseEntries = text => text.split(/\n|\|/).map(entry => entry.trim()).filter(Boolean)
function shorten(text) {
  return text.length > MAX_LABEL
    ? `${text.slice(0, MAX_LABEL - 1)}…`
    : text
}
const easeOut = t => 1 - (1 - t) ** 3

/** A random whole number from 0 to n - 1 (any bias is far too small to matter here). */
function randomIndex(n) {
  const [value] = crypto.getRandomValues(new Uint32Array(1))
  return value % n
}

function el(tag, attributes = {}, text = '') {
  const node = tag === 'svg' || ['path', 'text', 'g', 'circle'].includes(tag)
    ? document.createElementNS(SVG, tag)
    : document.createElement(tag)
  for (const [name, value] of Object.entries(attributes))
    node.setAttribute(name, value)
  if (text)
    node.textContent = text
  return node
}

class NameWheel extends HTMLElement {
  connectedCallback() {
    if (this.built)
      return
    this.built = true
    injectStyle()
    this.rotation = 0
    this.size = Number(this.getAttribute('size')) || 340
    this.render()
    this.setEntries(parseEntries(this.getAttribute('entries') ?? ''))
  }

  render() {
    const id = `nw-${Math.random().toString(36).slice(2, 8)}`
    this.svg = el('svg', {
      'width': this.size,
      'height': this.size,
      'viewBox': '-1 -1 2 2',
      'aria-hidden': 'true',
    })
    this.segments = el('g')
    this.svg.append(this.segments)
    this.spinButton = el('button', { 'type': 'button', 'class': 'nw-spin', 'aria-describedby': `${id}-result` }, 'Spin')
    const wheel = el('div', { class: 'nw-wheel' })
    wheel.append(this.svg, el('div', { 'class': 'nw-pointer', 'aria-hidden': 'true' }), this.spinButton)

    this.textarea = el('textarea', { id: `${id}-names`, spellcheck: 'false', placeholder: 'One name per line' })
    // Keep typing out of Slidev's keyboard shortcuts (space and the arrow keys change slide).
    for (const type of ['keydown', 'keyup', 'keypress'])
      this.textarea.addEventListener(type, event => event.stopPropagation())
    this.textarea.addEventListener('input', () => {
      this.pendingRemoval = null
      this.setEntries(parseEntries(this.textarea.value), false)
    })

    const shuffle = el('button', { type: 'button' }, 'Shuffle')
    const sort = el('button', { type: 'button' }, 'Sort')
    shuffle.addEventListener('click', () => this.reorder(entries => entries
      .map(entry => [crypto.getRandomValues(new Uint32Array(1))[0], entry])
      .sort((a, b) => a[0] - b[0])
      .map(([, entry]) => entry)))
    sort.addEventListener('click', () => this.reorder(entries => [...entries].sort((a, b) => a.localeCompare(b))))
    this.removeChosen = el('input', { type: 'checkbox', id: `${id}-remove` })
    const check = el('label', { class: 'nw-check', for: `${id}-remove` })
    check.append(this.removeChosen, 'Remove each name once chosen')

    this.result = el('div', { 'class': 'nw-result', 'id': `${id}-result`, 'aria-live': 'polite' })
    const side = el('div', { class: 'nw-side' })
    const row = el('div', { class: 'nw-row' })
    row.append(shuffle, sort)
    side.append(el('label', { for: `${id}-names` }, 'Names or choices, one per line'), this.textarea, row, check, this.result)

    const root = el('div', { class: 'nw' })
    root.append(wheel, side)
    this.append(root)
    this.spinButton.addEventListener('click', () => this.spin())
    // Space and Enter on the wheel's own buttons and checkbox mustn't also change slide.
    for (const type of ['keydown', 'keyup']) {
      root.addEventListener(type, (event) => {
        if (event.target.closest('button, input') && [' ', 'Enter'].includes(event.key))
          event.stopPropagation()
      })
    }
  }

  applyPendingRemoval() {
    if (!this.pendingRemoval)
      return
    const index = this.entries.indexOf(this.pendingRemoval)
    this.pendingRemoval = null
    if (index >= 0)
      this.setEntries(this.entries.filter((_, i) => i !== index))
  }

  setEntries(entries, updateText = true) {
    this.entries = entries
    if (updateText)
      this.textarea.value = entries.join('\n')
    this.spinButton.disabled = entries.length < 2 || this.spinning
    this.drawSegments()
  }

  reorder(change) {
    if (!this.spinning)
      this.setEntries(change(this.entries))
  }

  drawSegments() {
    this.segments.replaceChildren()
    const n = this.entries.length
    if (n === 0) {
      this.segments.append(el('circle', {
        'r': '1',
        'fill': 'var(--sre-surface)',
        'stroke': 'var(--sre-line)',
        'stroke-width': '0.01',
      }))
      return
    }
    const step = (2 * Math.PI) / n
    const fontSize = Math.min(0.11, 1.4 / Math.max(n, 8))
    this.entries.forEach((entry, i) => {
      const start = i * step
      const end = start + step
      const large = step > Math.PI
        ? 1
        : 0
      const path = n === 1
        ? el('circle', { r: '1' })
        : el('path', { d: `M0 0 L${Math.cos(start)} ${Math.sin(start)} A1 1 0 ${large} 1 ${Math.cos(end)} ${Math.sin(end)} Z` })
      path.setAttribute('fill', `var(${FILLS[i % FILLS.length]})`)
      path.setAttribute('stroke', 'var(--sre-line)')
      path.setAttribute('stroke-width', '0.01')
      const middle = (start + end) / 2
      const label = el('text', {
        'x': '0.9',
        'y': '0',
        'text-anchor': 'end',
        'dominant-baseline': 'middle',
        'font-size': fontSize,
        'font-weight': '600',
        'fill': 'var(--sre-ink)',
        'transform': `rotate(${(middle * 180) / Math.PI})`,
      }, shorten(entry))
      this.segments.append(path, label)
    })
    this.segments.setAttribute('transform', `rotate(${this.rotation})`)
  }

  spin() {
    if (this.spinning)
      return
    this.applyPendingRemoval()
    if (this.entries.length < 2)
      return
    this.spinning = true
    this.spinButton.disabled = true
    // The list can't change mid-spin, or the announced name wouldn't match the wheel.
    this.textarea.readOnly = true
    this.result.textContent = 'Spinning…'

    const n = this.entries.length
    const chosen = randomIndex(n)
    const step = 360 / n
    // The pointer is at 0 degrees (the right-hand side). Land somewhere inside the chosen
    // segment, not on its edge, after several whole turns.
    const within = (0.15 + 0.7 * Math.random()) * step
    // A point at angle a on the wheel shows at a + rotation, so the chosen point reaches the
    // pointer when the rotation is -a (mod 360). Spin clockwise to there.
    const mod = angle => ((angle % 360) + 360) % 360
    const target = mod(-(chosen * step + within))
    const from = this.rotation
    const turns = MIN_TURNS + randomIndex(3)
    const to = from + 360 * turns + mod(target - mod(from))
    // With reduced motion, no spin at all: the wheel moves straight to the result.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.rotation = target
      this.segments.setAttribute('transform', `rotate(${this.rotation})`)
      this.finish(chosen)
      return
    }
    const duration = SPIN_MS
    const started = performance.now()

    const frame = (now) => {
      const t = Math.min(1, (now - started) / duration)
      this.rotation = from + (to - from) * easeOut(t)
      this.segments.setAttribute('transform', `rotate(${this.rotation})`)
      if (t < 1)
        return requestAnimationFrame(frame)
      this.rotation = mod(to)
      this.finish(chosen)
    }
    requestAnimationFrame(frame)
  }

  finish(chosen) {
    const name = this.entries[chosen]
    this.result.replaceChildren(el('small', {}, 'Chosen'), name)
    this.spinning = false
    this.textarea.readOnly = false
    // With "remove once chosen", the wheel keeps showing the chosen name under the pointer until
    // the next spin, so what people see matches what was announced.
    if (this.removeChosen.checked)
      this.pendingRemoval = name
    this.spinButton.disabled = this.entries.length - (this.pendingRemoval ? 1 : 0) < 2
    this.dispatchEvent(new CustomEvent('chosen', {
      detail: { name },
    }))
  }
}

if (!customElements.get('name-wheel'))
  customElements.define('name-wheel', NameWheel)
