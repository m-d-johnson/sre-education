// A fair random whole number, for the name wheel (and tested in scripts/check-fixtures.mjs).

/**
 * A random whole number from 0 to n - 1, each one equally likely. `value % n` alone favours the
 * small numbers whenever n doesn't divide 2^32, so values from the uneven top of the range are
 * thrown away and drawn again. `random` is the source of randomness (the browser's `crypto`).
 */
export function randomIndex(n, random = crypto) {
  const range = 2 ** 32
  const limit = range - (range % n)
  const buffer = new Uint32Array(1)
  do
    random.getRandomValues(buffer)
  while (buffer[0] >= limit)
  return buffer[0] % n
}
