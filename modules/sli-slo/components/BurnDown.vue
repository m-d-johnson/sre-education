<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

// Error-budget burn-down drawn as SVG. The story unfolds over the slide's clicks:
// 0 = a quiet start, 1 = the bad deploy, 2 = the provider outage, 3 = the end of the window.
// The slide must have an element with v-click="3", so that Slidev gives it three clicks.
const SLO = 0.999
const WINDOW_DAYS = 30
const BUDGET_MIN = (1 - SLO) * WINDOW_DAYS * 24 * 60 // 43.2 minutes

const DAILY_BAD_MIN = [
  0.5, 0.3, 0.8, 0.2, 0.4, 0.6, 0.3, 0.5, 0.4, 0.2, 0.7,
  18.0, // day 12: bad deploy
  0.5, 0.4, 0.3, 0.6, 0.2, 0.4, 0.5, 0.3, 0.4,
  9.0, // day 22: vehicle-data provider outage
  0.5, 0.3, 0.4, 0.2, 0.6, 0.3, 0.4, 0.5,
]
const STAGE_DAYS = [11, 12, 22, WINDOW_DAYS] // the day the line has reached at each click

const remaining = [100]
for (const bad of DAILY_BAD_MIN)
  remaining.push(remaining[remaining.length - 1] - (bad / BUDGET_MIN) * 100)

const W = 800, H = 360, L = 60, R = 20, T = 20, B = 50
const x = (d: number) => L + (d / WINDOW_DAYS) * (W - L - R)
const y = (p: number) => T + ((105 - p) / 110) * (H - T - B)

const points = remaining.map((p, d) => [x(d), y(p)])
const actual = points.map(p => p.join(',')).join(' ')

// Length of the line up to each day, so it can be revealed with a dash offset.
const lengthTo = [0]
for (let d = 1; d < points.length; d++) {
  lengthTo.push(lengthTo[d - 1]
    + Math.hypot(points[d][0] - points[d - 1][0], points[d][1] - points[d - 1][1]))
}
const total = lengthTo[WINDOW_DAYS]

const { $clicks } = useSlideContext()
const stage = computed(() => Math.max(0, Math.min($clicks.value, STAGE_DAYS.length - 1)))
const day = computed(() => STAGE_DAYS[stage.value])
const offset = computed(() => total - lengthTo[day.value])
const pct = (d: number) => Math.round(remaining[d])

// What a screen reader announces: the chart's story so far, in words.
const description = computed(() => {
  const parts = [`Error budget burn-down for a 30-day window at a 99.9% SLO. Day ${day.value}: ${pct(day.value)}% of the budget left.`]
  if (stage.value >= 1) parts.push('A bad deploy on day 12 used 18 minutes, 42% of the budget.')
  if (stage.value >= 2) parts.push('A vehicle-data provider outage on day 22 used 9 minutes.')
  parts.push('The dashed line shows an even spend, a burn rate of 1×.')
  return parts.join(' ')
})

const ticksY = [0, 25, 50, 75, 100]
const ticksX = [0, 5, 10, 15, 20, 25, 30]
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" style="max-height: 340px" role="img" :aria-label="description">
    <title>{{ description }}</title>
    <g class="text-xs" :style="{ fill: 'var(--sre-muted)' }">
      <g v-for="t in ticksY" :key="`y${t}`">
        <line :x1="L" :x2="W - R" :y1="y(t)" :y2="y(t)" :style="{ stroke: 'var(--sre-line)' }" />
        <text :x="L - 8" :y="y(t) + 4" text-anchor="end">{{ t }}%</text>
      </g>
      <text v-for="t in ticksX" :key="`x${t}`" :x="x(t)" :y="H - B + 20" text-anchor="middle">{{ t }}</text>
      <text :x="(L + W - R) / 2" :y="H - 8" text-anchor="middle">Day of the 30-day window</text>
    </g>
    <line :x1="L" :x2="W - R" :y1="y(0)" :y2="y(0)" :style="{ stroke: 'var(--sre-danger)' }" stroke-width="1.5" />
    <line :x1="x(0)" :y1="y(100)" :x2="x(30)" :y2="y(0)" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="6 6" stroke-width="2" />
    <text :x="x(1.5)" :y="y(68)" class="text-sm" :style="{ fill: 'var(--sre-muted)' }">even spend (burn rate 1×)</text>
    <polyline
      :points="actual" fill="none" :style="{ stroke: 'var(--sre-primary)' }" stroke-width="4" class="line"
      :stroke-dasharray="total" :stroke-dashoffset="offset"
    />
    <g class="text-sm" fill="currentColor">
      <text :x="W - R" :y="T + 14" text-anchor="end" font-weight="bold">
        Day {{ day }}: {{ pct(day) }}% of the budget left
      </text>
      <g class="fade" :class="{ shown: stage >= 1 }">
        <circle :cx="x(12)" :cy="y(remaining[12])" :style="{ fill: 'var(--sre-danger)' }" r="6" />
        <text :x="x(12) + 12" :y="y(remaining[12]) - 10">Bad deploy: 18 min, 42% of the budget</text>
      </g>
      <g class="fade" :class="{ shown: stage >= 2 }">
        <circle :cx="x(22)" :cy="y(remaining[22])" :style="{ fill: 'var(--sre-danger)' }" r="6" />
        <text :x="x(22) - 12" :y="y(remaining[22]) - 14" text-anchor="end">Vehicle-data provider outage: 9 min</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.line { transition: stroke-dashoffset 1.2s ease-in-out; }
.fade { opacity: 0; transition: opacity 0.4s ease-in 0.8s; }
.fade.shown { opacity: 1; }
</style>
