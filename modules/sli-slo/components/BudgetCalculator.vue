<script setup lang="ts">
import { computed, ref } from 'vue'

// Live error-budget calculator: pick an SLO, a Datadog window and traffic,
// and see what the budget means in time, requests and burn-rate terms.
const slo = ref(99.9)
const windowDays = ref(30)
const requests = ref(10_000_000)

const sloOptions = [99, 99.5, 99.9, 99.95, 99.99]
const windowOptions = [7, 30, 90] // the windows Datadog SLOs support

const budgetFraction = computed(() => (100 - slo.value) / 100)
const budgetMin = computed(() => budgetFraction.value * windowDays.value * 24 * 60)
const failures = computed(() => Math.round(budgetFraction.value * requests.value))
const perDayMin = computed(() => budgetMin.value / windowDays.value)
const hoursAt = (rate: number) => (windowDays.value * 24) / rate

function duration(min: number) {
  const totalS = Math.round(min * 60)
  const h = Math.floor(totalS / 3600)
  const m = Math.floor((totalS % 3600) / 60)
  const s = totalS % 60
  if (h >= 24) return `${Math.floor(h / 24)}d ${h % 24}h`
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}
</script>

<template>
  <div class="grid grid-cols-2 gap-8 text-left">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1" role="group" aria-labelledby="calc-slo">
        <span id="calc-slo" class="text-sm text-muted">SLO target</span>
        <div class="flex gap-2">
          <button
            v-for="o in sloOptions" :key="o" type="button"
            class="px-3 py-1 rounded border"
            :aria-pressed="o === slo"
            :class="o === slo ? 'bg-[var(--sre-primary)] text-[var(--sre-on-primary)] border-[var(--sre-primary)]' : 'border-[var(--sre-muted)]'"
            @click="slo = o"
          >{{ o }}%</button>
        </div>
      </div>
      <div class="flex flex-col gap-1" role="group" aria-labelledby="calc-window">
        <span id="calc-window" class="text-sm text-muted">Window (Datadog offers 7, 30 or 90 days)</span>
        <div class="flex gap-2">
          <button
            v-for="o in windowOptions" :key="o" type="button"
            class="px-3 py-1 rounded border"
            :aria-pressed="o === windowDays"
            :class="o === windowDays ? 'bg-[var(--sre-primary)] text-[var(--sre-on-primary)] border-[var(--sre-primary)]' : 'border-[var(--sre-muted)]'"
            @click="windowDays = o"
          >{{ o }} days</button>
        </div>
      </div>
      <label class="flex flex-col gap-1">
        <span class="text-sm text-muted">Requests in that window</span>
        <input
          v-model.number="requests" type="number" min="0" step="100000"
          class="px-3 py-1 rounded border border-[var(--sre-muted)] bg-transparent w-60"
        >
      </label>
    </div>

    <div class="flex flex-col gap-3" aria-live="polite">
      <div>
        <div class="text-sm text-muted">Error budget</div>
        <div class="text-4xl font-bold text-[var(--sre-primary)]">{{ duration(budgetMin) }}</div>
        <div class="text-sm text-muted">of full outage, or about {{ duration(perDayMin) }} a day</div>
      </div>
      <div>
        <div class="text-sm text-muted">Failed requests allowed</div>
        <div class="text-3xl font-bold">{{ failures.toLocaleString() }}</div>
      </div>
      <div class="text-sm">
        Burning at <b>14.4×</b>, the whole budget is gone in <b>{{ duration(hoursAt(14.4) * 60) }}</b>;
        at <b>6×</b>, in <b>{{ duration(hoursAt(6) * 60) }}</b>.
      </div>
    </div>
  </div>
</template>
