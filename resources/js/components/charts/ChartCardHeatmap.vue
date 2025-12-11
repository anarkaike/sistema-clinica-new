<template>
  <Card :title="title" :subtitle="subtitle" :variant="variant" :variantStyle="variantStyle" :appearance="appearance">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" size="sm" position="left" />
        <apexchart class="flex-1" type="heatmap" :height="height" :options="computedOptions" :series="series" />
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
  dataLabels: { enabled: false },
  plotOptions: { heatmap: { shadeIntensity: 0.5, radius: 4, useFillColorAsStroke: false } },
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
  opt.xaxis = { ...(props.options?.xaxis || {}), labels: { show: true } }
  opt.yaxis = { ...(props.options?.yaxis || {}), labels: { show: true } }
  opt.tooltip = { ...(props.options?.tooltip || {}), enabled: true }
  opt.plotOptions = { ...(props.options?.plotOptions || {}), heatmap: { ...(props.options?.plotOptions?.heatmap || {}), shadeIntensity: 0.5, radius: 4 } }
  opt.dataLabels = { ...(props.options?.dataLabels || {}), enabled: false }
  opt.legend = { ...(props.options?.legend || {}), show: false }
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
  return (props.series || []).map((s, i) => ({ label: s.name || t('charts.common.series', { idx: i+1 }), color: resolvedColors.value[i % resolvedColors.value.length] }))
})
</script>
