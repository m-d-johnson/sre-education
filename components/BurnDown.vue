<script setup lang="ts">
// Error-budget burn-down drawn as SVG, using the same data as shared/burndown.py.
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

const remaining = [100]
for (const bad of DAILY_BAD_MIN)
  remaining.push(remaining[remaining.length - 1] - (bad / BUDGET_MIN) * 100)

const W = 800, H = 360, L = 60, R = 20, T = 20, B = 50
const x = (d: number) => L + (d / WINDOW_DAYS) * (W - L - R)
const y = (p: number) => T + ((105 - p) / 110) * (H - T - B)

const actual = remaining.map((p, d) => `${x(d)},${y(p)}`).join(' ')
const left = Math.round(remaining[WINDOW_DAYS])
const ticksY = [0, 25, 50, 75, 100]
const ticksX = [0, 5, 10, 15, 20, 25, 30]
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full" style="max-height: 340px">
    <g class="text-xs" fill="currentColor" opacity="0.7">
      <g v-for="t in ticksY" :key="`y${t}`">
        <line :x1="L" :x2="W - R" :y1="y(t)" :y2="y(t)" stroke="currentColor" stroke-opacity="0.15" />
        <text :x="L - 8" :y="y(t) + 4" text-anchor="end">{{ t }}%</text>
      </g>
      <text v-for="t in ticksX" :key="`x${t}`" :x="x(t)" :y="H - B + 20" text-anchor="middle">{{ t }}</text>
      <text :x="(L + W - R) / 2" :y="H - 8" text-anchor="middle">Day of the 30-day window</text>
    </g>
    <line :x1="L" :x2="W - R" :y1="y(0)" :y2="y(0)" stroke="#d1242f" stroke-width="1.5" />
    <line :x1="x(0)" :y1="y(100)" :x2="x(30)" :y2="y(0)" stroke="currentColor" stroke-opacity="0.5" stroke-dasharray="6 6" stroke-width="2" />
    <text :x="x(17)" :y="y(48)" class="text-sm" fill="currentColor" opacity="0.6">even spend (burn rate 1×)</text>
    <polyline :points="actual" fill="none" stroke="#1f6feb" stroke-width="4" class="draw" />
    <g class="text-sm" fill="currentColor">
      <circle :cx="x(12)" :cy="y(remaining[12])" r="6" fill="#d1242f" />
      <text :x="x(12) + 12" :y="y(remaining[12]) - 10">Bad deploy: 18 min, 42% of the budget</text>
      <circle :cx="x(22)" :cy="y(remaining[22])" r="6" fill="#d1242f" />
      <text :x="x(22) - 12" :y="y(remaining[22]) - 14" text-anchor="end">Vehicle-data provider outage: 9 min</text>
      <text :x="x(30) - 4" :y="y(remaining[30]) - 12" text-anchor="end" font-weight="bold">{{ left }}% left</text>
    </g>
  </svg>
</template>

<style scoped>
.draw {
  stroke-dasharray: 2000;
  stroke-dashoffset: 2000;
  animation: draw 2.5s ease-out forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
</style>
