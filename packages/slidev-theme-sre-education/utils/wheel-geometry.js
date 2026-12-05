// The name wheel's arithmetic, apart from the DOM so it can be tested (tests/theme-utils.test.mjs):
// reading the entries, shortening labels, and where a spin has to stop.

const MAX_LABEL = 18

/** Entries from the textarea or the `entries` attribute: one per line or separated by "|". */
export const parseEntries = text => text.split(/\n|\|/).map(entry => entry.trim()).filter(Boolean)

/** A segment's label, cut to fit with an ellipsis. */
export function shorten(text) {
  return text.length > MAX_LABEL
    ? `${text.slice(0, MAX_LABEL - 1)}…`
    : text
}

/** An angle in degrees, from 0 up to (not including) 360. */
export const mod = angle => ((angle % 360) + 360) % 360

/**
 * Where a spin stops. The pointer is at 0 degrees (the right-hand side), and a point at angle a on
 * the wheel shows at a + rotation, so the point `within` degrees into segment `chosen` (of `n`)
 * reaches the pointer when the rotation is -a (mod 360). `target` is that rotation; `to` gets
 * there clockwise from `from` after `turns` whole turns.
 */
export function spinTarget({ chosen, n, within, from, turns }) {
  const step = 360 / n
  const target = mod(-(chosen * step + within))
  return {
    target,
    to: from + 360 * turns + mod(target - mod(from)),
  }
}
