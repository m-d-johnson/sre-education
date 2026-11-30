// Tests for rules.yml. Semgrep reads the annotations below: the line after a "ruleid" comment
// must be reported, and the line after an "ok" comment must not.
import childProcess from 'node:child_process'
import fs from 'node:fs'
import { execFileSync, execSync } from 'node:child_process'

const name = process.argv[2]
const el = {}

// ruleid: sre-education.exec-with-shell
execSync(`git log ${name}`)
// ruleid: sre-education.exec-with-shell
childProcess.exec(`ls ${name}`)
// ruleid: sre-education.exec-with-shell
execFileSync('ls', [name], { shell: true })
// ok: sre-education.exec-with-shell
execFileSync('git', ['log', name])

// ruleid: sre-education.dynamic-code
eval(name)
// ruleid: sre-education.dynamic-code
const f = new Function(name)
// ok: sre-education.dynamic-code
const g = JSON.parse(name)

// ruleid: sre-education.html-from-unescaped-string
el.innerHTML = '<p>' + name + '</p>'
// ruleid: sre-education.html-from-unescaped-string
el.insertAdjacentHTML('beforeend', name)
// ok: sre-education.html-from-unescaped-string
el.innerHTML = ''
// ok: sre-education.html-from-unescaped-string
el.innerHTML = '<p>' + esc(name) + '</p>'

// ruleid: sre-education.command-line-path-written-unchecked
fs.writeFileSync(process.argv[2], 'x')
// ruleid: sre-education.command-line-path-written-unchecked
fs.rmSync(`modules/${process.argv[2]}`, { recursive: true })
// ok: sre-education.command-line-path-written-unchecked
fs.writeFileSync('site/version.txt', 'x')
// ok: sre-education.command-line-path-written-unchecked
fs.writeFileSync(join(ROOT, 'out', 'x'), 'x')

// ruleid: sre-education.tls-verification-off
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
// ruleid: sre-education.tls-verification-off
const options = { rejectUnauthorized: false }
