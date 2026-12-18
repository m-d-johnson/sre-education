<script setup lang="ts">
import { computed, ref, useId } from 'vue'

// Live error-budget calculator: pick an SLO, a Datadog window and traffic,
// and see what the budget means in time, requests and burn-rate terms.
const slo = ref(99.9)
const windowDays = ref(30)
const requests = ref(10_000_000)

const sloOptions = [99, 99.5, 99.9, 99.95, 99.99]
const windowOptions = [7, 30, 90] // the windows Datadog SLOs support

const budgetFraction = computed(() => (100 - slo.value) / 100)
const budgetMin = computed(() => budgetFraction.value * windowDays.value * 24 * 60)
// An emptied or negative field counts as no requests, rather than showing NaN.
const failures = computed(() => Math.round(budgetFraction.value * Math.max(0, Number(requests.value) || 0)))
const perDayMin = computed(() => budgetMin.value / windowDays.value)
const minutesAt = (rate: number) => (windowDays.value * 24 * 60) / rate

// The burn rates of the usual multiwindow alerts (Google's SRE workbook): the fast one spends
// 2% of a 30-day budget in an hour, the slow one 5% in six hours.
const FAST_BURN = 14.4
const SLOW_BURN = 6

function optionClass(selected: boolean) {
  return selected
    ? 'bg-[var(--sre-primary)] text-[var(--sre-on-primary)] border-[var(--sre-primary)]'
    : 'border-[var(--sre-muted)]'
}

function duration(min: number) {
  const totalS = Math.round(min * 60)
  const h = Math.floor(totalS / 3600)
  const m = Math.floor((totalS % 3600) / 60)
  const s = totalS % 60
  if (h >= 24)
    return `${Math.floor(h / 24)}d ${h % 24}h`
  if (h > 0)
    return `${h}h ${m}m`
  if (m > 0)
    return `${m}m ${s}s`
  return `${s}s`
}

// Unique ids, so two calculators on one page don't share labels.
const id = useId()

// Space and Enter on the option buttons choose an option; they mustn't also change slide.
function keepKeys(event: KeyboardEvent) {
  if ([' ', 'Enter'].includes(event.key))
    event.stopPropagation()
}
</script>

<template>
  <div class="grid grid-cols-2 gap-8 text-left" @keydown="keepKeys" @keyup="keepKeys">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1" role="group" :aria-labelledby="`${id}-slo`">
        <span :id="`${id}-slo`" class="text-sm text-muted">SLO target</span>
        <div class="flex gap-2">
          <button
            v-for="o in sloOptions" :key="o" type="button"
            class="px-3 py-1 rounded border"
            :aria-pressed="o === slo"
            :class="optionClass(o === slo)"
            @click="slo = o"
          >
            {{ o }}%
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-1" role="group" :aria-labelledby="`${id}-window`">
        <span :id="`${id}-window`" class="text-sm text-muted">Window (Datadog offers 7, 30 or 90 days)</span>
        <div class="flex gap-2">
          <button
            v-for="o in windowOptions" :key="o" type="button"
            class="px-3 py-1 rounded border"
            :aria-pressed="o === windowDays"
            :class="optionClass(o === windowDays)"
            @click="windowDays = o"
          >
            {{ o }} days
          </button>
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
        <div class="text-sm text-muted">
          Error budget
        </div>
        <div class="text-4xl font-bold text-[var(--sre-primary)]">
          {{ duration(budgetMin) }}
        </div>
        <div class="text-sm text-muted">
          of full outage, or about {{ duration(perDayMin) }} a day
        </div>
      </div>
      <div>
        <div class="text-sm text-muted">
          Failed requests allowed
        </div>
        <div class="text-3xl font-bold">
          {{ failures.toLocaleString() }}
        </div>
      </div>
      <div class="text-sm">
        Burning at <b>{{ FAST_BURN }}×</b>, the whole budget is gone in <b>{{ duration(minutesAt(FAST_BURN)) }}</b>;
        at <b>{{ SLOW_BURN }}×</b>, in <b>{{ duration(minutesAt(SLOW_BURN)) }}</b>.
      </div>
    </div>
  </div>
</template>
