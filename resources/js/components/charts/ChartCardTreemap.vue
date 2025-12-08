<template>
  <Card :title="title" :subtitle="subtitle" :variant="variant" :variantStyle="variantStyle" :appearance="appearance">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" size="sm" position="left" />
        <apexchart class="flex-1" type="treemap" :height="height" :options="computedOptions" :series="series" />
        <LegendPills v-if="showLegend && legendPositionComputed==='right'" :items="legendItemsComputed" size="sm" position="right" />
      </div>
      <LegendPills v-if="showLegend && legendPositionComputed==='bottom'" :items="legendItemsComputed" size="sm" position="bottom" :align="legendAlign" />
    </div>
  </Card>
</template>

<script setup>
import Card from '../ui/Card.vue'
import LegendPills from './LegendPills.vue'
import { computed } from 'vue'
import { getSeriesColors } from '../../utils/theme'

const props = defineProps({
  title: { type: String, required: true },
  series: { type: Array, required: true },
  options: { type: Object, default: () => ({}) },
  height: { type: [Number, String], default: 240 },
  subtitle: { type: String, default: '' },
  showLegend: { type: Boolean, default: true },
  legendPosition: { type: String, default: 'bottom' },
  legendAlign: { type: String, default: 'start' },
  legendItems: { type: Array, default: null },
  variant: { type: String, default: 'default' },
  variantStyle: { type: String, default: 'soft' },
  appearance: { type: String, default: '' }
})
const effectiveAppearance = computed(() => (props.appearance || props.variantStyle || 'soft'))

const base = {
  chart: { toolbar: { show: false } },
  plotOptions: { treemap: { enableShades: true } },
  dataLabels: { enabled: true }
}

const paletteHex = ['#22c55e','#f59e0b','#7c3aed','#0ea5e9','#e11d48','#3b82f6']

const resolvedColors = computed(() => {
  const optColors = props.options?.colors
  if (Array.isArray(optColors) && optColors.length) return optColors
  const themed = getSeriesColors(props.variant, (props.series || []).length || paletteHex.length, effectiveAppearance.value)
  return themed.length ? themed : paletteHex.slice(0, (props.series || []).length || paletteHex.length)
})

const computedOptions = computed(() => {
  const opt = { ...base, ...props.options }
  opt.legend = { ...(props.options?.legend || {}), show: false }
  opt.chart = { ...(props.options?.chart || {}), toolbar: { show: false } }
  opt.colors = resolvedColors.value
  const ranges = colorRanges.value
  opt.plotOptions = {
    ...(props.options?.plotOptions || {}),
    treemap: {
      ...(props.options?.plotOptions?.treemap || {}),
      enableShades: false,
      colorScale: { ranges }
    }
  }
  opt.dataLabels = { ...(props.options?.dataLabels || {}), enabled: true, style: { colors: ['#ffffff'] }, formatter: (val) => val }
  opt.stroke = { ...(props.options?.stroke || {}), width: 1, colors: ['#ffffff20'] }
  opt.fill = { ...(props.options?.fill || {}), opacity: 1 }
  return opt
})

const legendPositionComputed = computed(() => ['top','bottom','left','right'].includes(props.legendPosition) ? props.legendPosition : 'bottom')
const chartWrapClass = computed(() => {
  if (legendPositionComputed.value==='left' || legendPositionComputed.value==='right') return 'flex items-start gap-3'
  return ''
})
const containerClass = computed(() => legendPositionComputed.value==='top' || legendPositionComputed.value==='bottom' ? 'space-y-3' : 'space-y-0')

const legendItemsComputed = computed(() => {
  if (props.legendItems) return props.legendItems
  const firstSeries = (props.series || [])[0]
  const items = (firstSeries?.data || [])
  return items.map((d) => ({ label: d.x, color: colorForValue(d.y) }))
})

const valuesStats = computed(() => {
  const firstSeries = (props.series || [])[0]
  const vals = (firstSeries?.data || []).map(d => d.y).filter(v => typeof v === 'number')
  const min = vals.length ? Math.min(...vals) : 0
  const max = vals.length ? Math.max(...vals) : 0
  return { min, max }
})

const colorScalePalette = ['#115e59','#1d4ed8','#6d28d9','#b45309','#b91c1c']
const colorRanges = computed(() => {
  const { min, max } = valuesStats.value
  if (max <= min) return [{ from: min, to: max, color: colorScalePalette[0] }]
  const step = (max - min) / 5
  return Array.from({ length: 5 }, (_, i) => ({ from: Math.round(min + i * step), to: Math.round(min + (i + 1) * step), color: colorScalePalette[i] }))
})

function colorForValue(v) {
  const ranges = colorRanges.value
  const match = ranges.find(r => v >= r.from && v <= r.to)
  return match ? match.color : colorScalePalette[0]
}
</script>
