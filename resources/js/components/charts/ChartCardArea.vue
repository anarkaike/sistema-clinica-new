<template>
  <Card :title="title" :subtitle="subtitle" :variant="variant" :variantStyle="variantStyle" :appearance="appearance">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" size="sm" position="left" />
        <apexchart class="flex-1" type="area" :height="height" :options="computedOptions" :series="series" />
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
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  title: { type: String, required: true },
  series: { type: Array, required: true },
  options: { type: Object, default: () => ({}) },
  height: { type: [Number, String], default: 220 },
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
  stroke: { curve: 'smooth' },
  dataLabels: { enabled: false },
  theme: { monochrome: { enabled: false } },
  fill: { type: 'solid', opacity: 0.25 }
}

const toHex = (c) => {
  if (!c) return c
  if (c.startsWith('#')) return c
  const key = c.replace(/^bg-/, '').replace(/^text-/, '')
  const map = {
    'green-500': '#22c55e',
    'amber-500': '#f59e0b',
    'violet-500': '#7c3aed',
    'sky-500': '#0ea5e9',
    'rose-500': '#e11d48',
    'blue-500': '#3b82f6',
    'gray-500': '#6b7280',
    'slate-500': '#64748b',
    'neutral-500': '#737373',
    'gray-400': '#9ca3af',
    'slate-400': '#94a3b8',
    'neutral-400': '#a3a3a3'
  }
  return map[key] || c
}

const paletteHex = ['#22c55e','#f59e0b','#7c3aed','#0ea5e9','#e11d48','#3b82f6']

const resolvedColors = computed(() => {
  const optColors = props.options?.colors
  if (Array.isArray(optColors) && optColors.length) return optColors.map(toHex)
  const seriesColors = (props.series || []).map(s => toHex(s.color)).filter(Boolean)
  if (seriesColors.length) return seriesColors
  const themed = getSeriesColors(props.variant, (props.series || []).length || paletteHex.length, effectiveAppearance.value)
  return themed.length ? themed : paletteHex.slice(0, (props.series || []).length || paletteHex.length)
})

const computedOptions = computed(() => {
  const opt = { ...base, ...props.options }
  opt.legend = { ...(props.options?.legend || {}), show: false }
  opt.chart = {
    ...(props.options?.chart || {}),
    toolbar: { ...(props.options?.chart?.toolbar || {}), show: props.options?.chart?.toolbar?.show ?? false },
    zoom: { ...(props.options?.chart?.zoom || {}), enabled: props.options?.chart?.zoom?.enabled ?? false }
  }
  opt.colors = resolvedColors.value
  opt.fill = { ...(props.options?.fill || {}), type: 'solid', colors: resolvedColors.value, opacity: (props.options?.fill?.opacity ?? base.fill.opacity) }
  opt.stroke = { ...(props.options?.stroke || {}), colors: resolvedColors.value }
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
  const colors = resolvedColors.value
  return (props.series || []).map((s, i) => ({ label: s.name || t('charts.common.series', { idx: i+1 }), color: colors[i] }))
})
</script>
