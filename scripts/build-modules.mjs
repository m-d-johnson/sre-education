// Build every module's decks, several modules at once (npm run build, npm run build:site).
//   node scripts/build-modules.mjs site    each module's site/, as `npm run build:site` in it would
//   node scripts/build-modules.mjs build   each module's dist/, as `npm run build` in it would
//
// Modules build in parallel; a module's own sessions build one after another, because Slidev
// writes each module's generated files to the same node_modules/.slidev/ folder, and two sessions
// of one module built at once can read each other's half-written files.
//
// BUILD_CONCURRENCY sets how many modules build at once. By default it's the CPUs this process may
// use (a container's CPU limit included), and no more than the memory allows at MEMORY_PER_BUILD
// each (a container's memory limit included): one deck's build peaks at about 600 MB.
import { Buffer } from 'node:buffer'
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { availableParallelism, totalmem } from 'node:os'
import { resolve } from 'node:path'
import { NPM_OPTIONS, readModules, ROOT, usage } from './lib.mjs'

export const MEMORY_PER_BUILD = 1024 ** 3

/** The CPUs a cgroup v2 limit allows (`cpu.max`, such as "200000 100000"), or Infinity. */
export function cgroupCpus(cpuMax) {
  const [quota, period] = String(cpuMax ?? '').trim().split(/\s+/)
  const cpus = Number(quota) / Number(period)
  return Number.isFinite(cpus) && cpus > 0
    ? Math.max(1, Math.floor(cpus))
    : Infinity
}

/** The bytes a cgroup v2 memory limit allows (`memory.max`), or Infinity. */
export function cgroupMemory(memoryMax) {
  const bytes = Number(String(memoryMax ?? '').trim())
  return Number.isFinite(bytes) && bytes > 0
    ? bytes
    : Infinity
}

/** How many modules to build at once. */
export function buildConcurrency({ env = process.env, cpus = availableParallelism(), cpuMax, memory = totalmem(), memoryMax } = {}) {
  if (env.BUILD_CONCURRENCY !== undefined && env.BUILD_CONCURRENCY !== '') {
    const n = Number(env.BUILD_CONCURRENCY)
    if (!Number.isInteger(n) || n < 1)
      throw new Error(`BUILD_CONCURRENCY must be a whole number, 1 or more, not "${env.BUILD_CONCURRENCY}"`)
    return n
  }
  const byMemory = Math.floor(Math.min(memory, cgroupMemory(memoryMax)) / MEMORY_PER_BUILD)
  return Math.max(1, Math.min(cpus, cgroupCpus(cpuMax), byMemory))
}

/**
 * Run `worker` on every item, at most `limit` at a time, and resolve with the results in the
 * items' order. Every item runs even if one fails; a worker reports failure in its result.
 */
export async function runPool(items, limit, worker) {
  const results = Array.from({ length: items.length })
  let next = 0
  const lane = async () => {
    while (next < items.length) {
      const i = next++
      results[i] = await worker(items[i], i)
    }
  }
  await Promise.all(Array.from({
    length: Math.min(limit, items.length),
  }, lane))
  return results
}

// Run one module's npm script, keeping its output to print in one piece when it finishes, so
// modules building at once don't interleave their logs.
function buildModule(module, script) {
  return new Promise((done) => {
    const started = Date.now()
    const child = spawn('npm', ['run', script], { ...NPM_OPTIONS, cwd: module.path, env: process.env })
    const output = []
    child.stdout.on('data', chunk => output.push(chunk))
    child.stderr.on('data', chunk => output.push(chunk))
    const finish = code => done({
      module,
      code,
      seconds: (Date.now() - started) / 1000,
      output: Buffer.concat(output).toString(),
    })
    child.on('error', (error) => {
      output.push(Buffer.from(`${error.message}\n`))
      finish(1)
    })
    child.on('close', code => finish(code ?? 1))
  })
}

function readCgroup(file) {
  try {
    return readFileSync(`/sys/fs/cgroup/${file}`, 'utf8')
  }
  catch {
    return undefined
  }
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  process.chdir(ROOT)
  const scripts = { site: 'build:site', build: 'build' }
  const script = scripts[process.argv[2]]
  if (!script)
    usage('Usage: node scripts/build-modules.mjs site | build')

  const cpuMax = readCgroup('cpu.max')
  const memoryMax = readCgroup('memory.max')
  let limit
  try {
    limit = buildConcurrency({ cpuMax, memoryMax })
  }
  catch (error) {
    usage(error.message)
  }
  const modules = readModules().filter(module => module.pkg.scripts?.[script])
  const gib = bytes => `${(bytes / 1024 ** 3).toFixed(1)} GiB`
  const cpuLimit = cgroupCpus(cpuMax)
  const memoryLimit = cgroupMemory(memoryMax)
  const resources = [
    `${availableParallelism()} CPUs${cpuLimit === Infinity
      ? ''
      : ` (limit ${cpuLimit})`}`,
    `${gib(totalmem())} memory${memoryLimit === Infinity
      ? ''
      : ` (limit ${gib(memoryLimit)})`}`,
  ].join(', ')
  console.log(`Building ${modules.length} modules (npm run ${script}), ${limit} at a time: ${resources}.`)
  const started = Date.now()
  const results = await runPool(modules, limit, async (module) => {
    const result = await buildModule(module, script)
    const status = result.code === 0
      ? 'ok    '
      : 'FAILED'
    const title = `${status} modules/${module.dir} (${result.seconds.toFixed(1)}s)`
    // In GitHub Actions each module's log is a collapsed group; a failure's end is shown too.
    if (process.env.GITHUB_ACTIONS) {
      process.stdout.write(`::group::${title}\n${result.output}\n::endgroup::\n`)
      if (result.code !== 0)
        process.stdout.write(`${result.output.split('\n').slice(-40).join('\n')}\n`)
    }
    else {
      process.stdout.write(`\n${title}\n${result.output}`)
    }
    return result
  })
  const failed = results.filter(result => result.code !== 0)
  console.log(`\nBuilt ${modules.length - failed.length} of ${modules.length} modules in ${((Date.now() - started) / 1000).toFixed(1)}s.`)
  if (failed.length) {
    console.error(`Failed: ${failed.map(result => `modules/${result.module.dir}`).join(', ')}`)
    process.exitCode = 1
  }
}
