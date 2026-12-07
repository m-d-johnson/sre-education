// scripts/build-modules.mjs: how many modules build at once, and the pool that runs them.
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildConcurrency, cgroupCpus, cgroupMemory, MEMORY_PER_BUILD, runPool } from '../scripts/build-modules.mjs'

describe('cgroupCpus', () => {
  it('reads a cgroup v2 CPU limit, rounding down to at least one', () => {
    assert.equal(cgroupCpus('200000 100000\n'), 2)
    assert.equal(cgroupCpus('150000 100000'), 1)
    assert.equal(cgroupCpus('50000 100000'), 1)
  })

  it('is unlimited with no limit or no file', () => {
    assert.equal(cgroupCpus('max 100000'), Infinity)
    assert.equal(cgroupCpus(undefined), Infinity)
    assert.equal(cgroupCpus(''), Infinity)
  })
})

describe('cgroupMemory', () => {
  it('reads a cgroup v2 memory limit', () => {
    assert.equal(cgroupMemory('4294967296\n'), 4294967296)
    assert.equal(cgroupMemory('max'), Infinity)
    assert.equal(cgroupMemory(undefined), Infinity)
  })
})

describe('buildConcurrency', () => {
  const plenty = 64 * MEMORY_PER_BUILD

  it('uses every CPU available when memory allows', () => {
    assert.equal(buildConcurrency({ env: {}, cpus: 2, memory: plenty }), 2)
    assert.equal(buildConcurrency({ env: {}, cpus: 16, memory: plenty }), 16)
    assert.equal(buildConcurrency({ env: {}, cpus: 1, memory: plenty }), 1)
  })

  it('keeps within a container\'s CPU and memory limits', () => {
    assert.equal(buildConcurrency({
      env: {},
      cpus: 16,
      memory: plenty,
      cpuMax: '300000 100000',
    }), 3)
    assert.equal(buildConcurrency({
      env: {},
      cpus: 16,
      memory: plenty,
      memoryMax: String(5 * MEMORY_PER_BUILD),
    }), 5)
  })

  it('keeps within the machine\'s memory, but always builds at least one', () => {
    assert.equal(buildConcurrency({ env: {}, cpus: 16, memory: 6.5 * MEMORY_PER_BUILD }), 6)
    assert.equal(buildConcurrency({ env: {}, cpus: 16, memory: MEMORY_PER_BUILD / 2 }), 1)
  })

  it('takes BUILD_CONCURRENCY over everything, and rejects nonsense', () => {
    assert.equal(buildConcurrency({
      env: { BUILD_CONCURRENCY: '8' },
      cpus: 2,
      cpuMax: '100000 100000',
    }), 8)
    assert.equal(buildConcurrency({
      env: { BUILD_CONCURRENCY: '' },
      cpus: 3,
    }), 3)
    for (const value of ['0', '-1', '1.5', 'lots']) {
      assert.throws(() => buildConcurrency({
        env: { BUILD_CONCURRENCY: value },
      }), /BUILD_CONCURRENCY/)
    }
  })
})

describe('runPool', () => {
  it('runs every item, never more than the limit at once, and keeps the order', async () => {
    let running = 0
    let most = 0
    const results = await runPool([30, 10, 20, 5, 15], 2, async (ms, i) => {
      most = Math.max(most, ++running)
      await new Promise(done => setTimeout(done, ms))
      running--
      return i * 10
    })
    assert.deepEqual(results, [0, 10, 20, 30, 40])
    assert.equal(most, 2)
  })

  it('copes with no items and a limit above the count', async () => {
    assert.deepEqual(await runPool([], 4, async () => 1), [])
    assert.deepEqual(await runPool(['a'], 4, async x => x.toUpperCase()), ['A'])
  })
})
