<template>
  <section class="signal-chart">
    <header class="signal-head">
      <div>
        <span class="signal-kicker">Deliberation signal</span>
        <h3>See argument movement before trial.</h3>
      </div>
      <span class="signal-chip">124 simulated jurors</span>
    </header>

    <p class="signal-copy">
      Deliberate shows how conviction pressure, reasonable doubt, and holdout
      resistance shift as new facts enter the room.
    </p>

    <div class="signal-legend" aria-hidden="true">
      <span v-for="series in seriesList" :key="series.key" class="legend-item">
        <span class="legend-swatch" :style="{ '--series-color': series.color }"></span>
        <span>{{ series.label }}</span>
      </span>
    </div>

    <svg
      class="signal-svg"
      viewBox="0 0 420 220"
      role="img"
      aria-label="Chart showing conviction pressure, reasonable doubt, and holdout resistance across a jury simulation."
    >
      <defs>
        <linearGradient id="deliberate-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255, 127, 50, 0.34)" />
          <stop offset="100%" stop-color="rgba(255, 127, 50, 0)" />
        </linearGradient>
      </defs>

      <g class="chart-grid">
        <line v-for="line in horizontalGrid" :key="`h-${line}`" x1="42" :x2="chartWidth - 8" :y1="line" :y2="line" />
        <line v-for="line in verticalGrid" :key="`v-${line}`" :x1="line" :x2="line" y1="20" :y2="188" />
      </g>

      <g class="chart-y-axis">
        <text v-for="tick in yTicks" :key="tick.value" x="8" :y="tick.y + 4">{{ tick.label }}</text>
      </g>

      <path class="chart-area" :d="areaPath"></path>

      <g v-for="series in seriesList" :key="series.key" class="chart-series">
        <path
          class="chart-line"
          :class="series.className"
          :d="series.path"
          fill="none"
          vector-effect="non-scaling-stroke"
        />
        <circle
          v-for="point in series.points"
          :key="`${series.key}-${point.label}`"
          :cx="point.x"
          :cy="point.y"
          r="3.5"
          :class="series.className"
        />
      </g>

      <g class="chart-x-axis">
        <text
          v-for="point in convictionPoints"
          :key="point.label"
          :x="point.x"
          y="208"
          text-anchor="middle"
        >
          {{ point.label }}
        </text>
      </g>
    </svg>

    <div class="signal-foot">
      <div class="signal-stat">
        <strong>68%</strong>
        <span>jurors moved after cross-examination stress test</span>
      </div>
      <div class="signal-stat">
        <strong>3</strong>
        <span>durable holdouts identified before verdict formation</span>
      </div>
    </div>
  </section>
</template>

<script setup>
const chartWidth = 420
const chartHeight = 220
const left = 42
const right = 412
const top = 20
const bottom = 188
const width = right - left
const height = bottom - top

const rounds = ['Intake', 'Voir dire', 'Openings', 'Cross', 'Jury room', 'Report']

const dataset = [
  { label: 'Intake', conviction: 42, doubt: 26, holdout: 18 },
  { label: 'Voir dire', conviction: 51, doubt: 31, holdout: 22 },
  { label: 'Openings', conviction: 63, doubt: 34, holdout: 26 },
  { label: 'Cross', conviction: 46, doubt: 58, holdout: 41 },
  { label: 'Jury room', conviction: 54, doubt: 49, holdout: 57 },
  { label: 'Report', conviction: 61, doubt: 37, holdout: 29 },
]

const seriesConfig = [
  {
    key: 'conviction',
    label: 'Conviction pressure',
    color: '#ff7f32',
    className: 'series-conviction',
  },
  {
    key: 'doubt',
    label: 'Reasonable doubt',
    color: '#f1d77a',
    className: 'series-doubt',
  },
  {
    key: 'holdout',
    label: 'Holdout resistance',
    color: '#77b5ff',
    className: 'series-holdout',
  },
]

const toX = (index) => left + (index / (rounds.length - 1)) * width
const toY = (value) => bottom - (value / 100) * height

const horizontalGrid = [top, top + height * 0.25, top + height * 0.5, top + height * 0.75, bottom]
const verticalGrid = rounds.map((_, index) => toX(index))
const yTicks = [0, 25, 50, 75, 100].map((value) => ({
  value,
  label: `${value}%`,
  y: toY(value),
}))

const buildPoints = (key) =>
  dataset.map((item, index) => ({
    label: item.label,
    x: toX(index),
    y: toY(item[key]),
  }))

const buildPath = (points) =>
  points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ')

const convictionPoints = buildPoints('conviction')
const areaPath = `${buildPath(convictionPoints)} L ${right} ${bottom} L ${left} ${bottom} Z`

const seriesList = seriesConfig.map((series) => {
  const points = buildPoints(series.key)

  return {
    ...series,
    points,
    path: buildPath(points),
  }
})
</script>

<style scoped>
.signal-chart {
  display: grid;
  gap: 16px;
  padding: 22px;
  border-radius: 26px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(14, 13, 12, 0.92);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.26);
}

.signal-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
}

.signal-kicker,
.signal-chip {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #d6cab9;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.signal-head h3 {
  margin: 10px 0 0;
  color: #f2e8da;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  font-size: clamp(1.45rem, 2vw, 2rem);
  line-height: 1.02;
}

.signal-copy {
  margin: 0;
  color: #d6cab9;
  line-height: 1.7;
}

.signal-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #d6cab9;
  font-size: 0.8rem;
}

.legend-swatch {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--series-color);
}

.signal-svg {
  width: 100%;
  height: auto;
}

.chart-grid line,
.chart-x-axis text,
.chart-y-axis text {
  stroke: none;
  fill: rgba(214, 202, 185, 0.7);
  font-size: 11px;
  letter-spacing: 0.02em;
}

.chart-grid line {
  stroke: rgba(255, 255, 255, 0.08);
}

.chart-area {
  fill: url(#deliberate-chart-fill);
}

.chart-line,
.chart-series circle {
  stroke-width: 2.5;
}

.chart-series circle {
  fill: #0d0b0a;
}

.series-conviction {
  stroke: #ff7f32;
}

.series-doubt {
  stroke: #f1d77a;
}

.series-holdout {
  stroke: #77b5ff;
}

.signal-foot {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.signal-stat {
  display: grid;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.signal-stat strong {
  color: #fff6e8;
  font-size: 1.5rem;
  font-family: "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
}

.signal-stat span {
  color: #9d907f;
  line-height: 1.65;
  font-size: 0.86rem;
}

@media (max-width: 760px) {
  .signal-head,
  .signal-foot {
    grid-template-columns: 1fr;
  }

  .signal-head {
    display: grid;
  }
}
</style>
