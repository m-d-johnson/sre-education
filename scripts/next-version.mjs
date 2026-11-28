// Print the next release version: yyyymmddnn, where yyyymmdd is today's date in UTC and nn is a
// zero-padded number that starts at 01 and goes up by one for each release that day.
//
// It reads the existing tags from standard input, one per line, in any of these forms:
//   2026112801
//   refs/tags/2026112801
//   <sha>\trefs/tags/2026112801          (the output of `git ls-remote --tags origin`)
// and ignores anything that isn't a ten-digit version.
//
// Usage:
//   git ls-remote --tags origin | node scripts/next-version.mjs
//   printf '2026112801\n2026112802\n' | node scripts/next-version.mjs --date 2026-11-28   # 2026112803
//
// Releases come from CI only, one run at a time (the workflow's concurrency group), so two runs
// can't pick the same number. Exit codes: 0 printed a version, 1 no number left today, 2 usage.
import { usage } from './lib.mjs'

const args = process.argv.slice(2)
const dateArg = args.includes('--date')
  ? args[args.indexOf('--date') + 1]
  : null
if (args.includes('--date') && !dateArg)
  usage('--date needs a date: --date YYYY-MM-DD')
const now = dateArg
  ? new Date(`${dateArg}T00:00:00Z`)
  : new Date()
if (Number.isNaN(now.getTime()))
  usage(`Not a date: ${dateArg}. Use YYYY-MM-DD.`)
const day = now.toISOString().slice(0, 10).replaceAll('-', '')

// Read standard input as a stream: a synchronous read of a pipe can fail with EAGAIN in CI.
let input = ''
if (!process.stdin.isTTY) {
  process.stdin.setEncoding('utf8')
  for await (const chunk of process.stdin)
    input += chunk
}
const today = input.split('\n')
  .map(line => line.trim().split(/\s+/).pop()?.replace(/^refs\/tags\//, '').replace(/\^\{\}$/, ''))
  .filter(tag => /^\d{10}$/.test(tag ?? '') && tag.startsWith(day))
  .map(tag => Number(tag.slice(8)))

const next = (today.length
  ? Math.max(...today)
  : 0) + 1
if (next > 99) {
  console.error(`More than 99 releases on ${day}: the version format can't number another.`)
  process.exit(1)
}
console.log(`${day}${String(next).padStart(2, '0')}`)
