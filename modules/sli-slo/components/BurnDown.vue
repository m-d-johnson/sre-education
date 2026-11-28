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
  0.5,
  0.3,
  0.8,
  0.2,
  0.4,
  0.6,
  0.3,
  0.5,
  0.4,
  0.2,
  0.7,
  18.0, // day 12: bad deploy
  0.5,
  0.4,
  0.3,
  0.6,
  0.2,
  0.4,
  0.5,
  0.3,
  0.4,
  9.0, // day 22: vehicle-data provider outage
  0.5,
  0.3,
  0.4,
  0.2,
  0.6,
  0.3,
  0.4,
  0.5,
]
if (DAILY_BAD_MIN.length !== WINDOW_DAYS)
  throw new Error(`BurnDown needs ${WINDOW_DAYS} days of data, not ${DAILY_BAD_MIN.length}`)

const DEPLOY_DAY = 12
const OUTAGE_DAY = 22
const STAGE_DAYS = [
  DEPLOY_DAY - 1,
  DEPLOY_DAY,
  OUTAGE_DAY,
  WINDOW_DAYS,
] // where the line is at each click

const badMinutes = (day: number) => DAILY_BAD_MIN[day - 1]
const shareOfBudget = (day: number) => Math.round((badMinutes(day) / BUDGET_MIN) * 100)
const deployLabel = `${badMinutes(DEPLOY_DAY)} min, ${shareOfBudget(DEPLOY_DAY)}% of the budget`
const outageLabel = `${badMinutes(OUTAGE_DAY)} min`

const remaining = [100]
for (const bad of DAILY_BAD_MIN)
  remaining.push(remaining[remaining.length - 1] - (bad / BUDGET_MIN) * 100)

// The SVG's size, and the padding around the plot that leaves room for the axis labels.
const W = 800
const H = 360
const PAD_LEFT = 60
const PAD_RIGHT = 20
const PAD_TOP = 20
const PAD_BOTTOM = 50
// The y axis runs from -5% to 105%, so the line never touches the plot's edges.
const Y_MAX = 105
const Y_SPAN = 110
const x = (d: number) => PAD_LEFT + (d / WINDOW_DAYS) * (W - PAD_LEFT - PAD_RIGHT)
const y = (p: number) => PAD_TOP + ((Y_MAX - p) / Y_SPAN) * (H - PAD_TOP - PAD_BOTTOM)

const points = remaining.map((p, d) => [
  x(d),
  y(p),
])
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
  const parts = [`Error budget burn-down for a ${WINDOW_DAYS}-day window at a ${SLO * 100}% SLO. Day ${day.value}: ${pct(day.value)}% of the budget left.`]
  if (stage.value >= 1)
    parts.push(`A bad deploy on day ${DEPLOY_DAY} used ${badMinutes(DEPLOY_DAY)} minutes, ${shareOfBudget(DEPLOY_DAY)}% of the budget.`)
  if (stage.value >= 2)
    parts.push(`A vehicle-data provider outage on day ${OUTAGE_DAY} used ${badMinutes(OUTAGE_DAY)} minutes.`)
  parts.push('The dashed line shows an even spend, a burn rate of 1×.')
  return parts.join(' ')
})

const ticksY = [0, 25, 50, 75, 100]
const ticksX = Array.from({ length: WINDOW_DAYS / 5 + 1 }, (_, i) => i * 5)
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" style="max-height: 340px" role="img" :aria-label="description">
    <title>{{ description }}</title>
    <g class="text-xs" :style="{ fill: 'var(--sre-muted)' }">
      <g v-for="t in ticksY" :key="`y${t}`">
        <line :x1="PAD_LEFT" :x2="W - PAD_RIGHT" :y1="y(t)" :y2="y(t)" :style="{ stroke: 'var(--sre-line)' }" />
        <text :x="PAD_LEFT - 8" :y="y(t) + 4" text-anchor="end">{{ t }}%</text>
      </g>
      <text v-for="t in ticksX" :key="`x${t}`" :x="x(t)" :y="H - PAD_BOTTOM + 20" text-anchor="middle">{{ t }}</text>
      <text :x="(PAD_LEFT + W - PAD_RIGHT) / 2" :y="H - 8" text-anchor="middle">Day of the {{ WINDOW_DAYS }}-day window</text>
    </g>
    <line :x1="PAD_LEFT" :x2="W - PAD_RIGHT" :y1="y(0)" :y2="y(0)" :style="{ stroke: 'var(--sre-danger)' }" stroke-width="1.5" />
    <line :x1="x(0)" :y1="y(100)" :x2="x(WINDOW_DAYS)" :y2="y(0)" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="6 6" stroke-width="2" />
    <text :x="x(1.5)" :y="y(68)" class="text-sm" :style="{ fill: 'var(--sre-muted)' }">even spend (burn rate 1×)</text>
    <polyline
      :points="actual" fill="none" :style="{ stroke: 'var(--sre-primary)' }" stroke-width="4" class="line"
      :stroke-dasharray="total" :stroke-dashoffset="offset"
    />
    <g class="text-sm" fill="currentColor">
      <text :x="W - PAD_RIGHT" :y="PAD_TOP + 14" text-anchor="end" font-weight="bold">
        Day {{ day }}: {{ pct(day) }}% of the budget left
      </text>
      <g class="fade" :class="{ shown: stage >= 1 }">
        <circle :cx="x(DEPLOY_DAY)" :cy="y(remaining[DEPLOY_DAY])" :style="{ fill: 'var(--sre-danger)' }" r="6" />
        <text :x="x(DEPLOY_DAY) + 12" :y="y(remaining[DEPLOY_DAY]) - 10">Bad deploy: {{ deployLabel }}</text>
      </g>
      <g class="fade" :class="{ shown: stage >= 2 }">
        <circle :cx="x(OUTAGE_DAY)" :cy="y(remaining[OUTAGE_DAY])" :style="{ fill: 'var(--sre-danger)' }" r="6" />
        <text :x="x(OUTAGE_DAY) - 12" :y="y(remaining[OUTAGE_DAY]) - 14" text-anchor="end">Vehicle-data provider outage: {{ outageLabel }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.line { transition: stroke-dashoffset 1.2s ease-in-out; }
.fade { opacity: 0; transition: opacity 0.4s ease-in 0.8s; }
.fade.shown { opacity: 1; }
</style>
