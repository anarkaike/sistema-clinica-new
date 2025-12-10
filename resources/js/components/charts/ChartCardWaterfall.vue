<template>
  <Card :title="title" :subtitle="subtitle" :variant="variant" :variantStyle="variantStyle" :appearance="appearance">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" size="sm" position="left" />
        <apexchart class="flex-1" type="bar" :height="height" :options="computedOptions" :series="series" />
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
  plotOptions: { bar: { columnWidth: '50%', borderRadius: 6 } },
  dataLabels: { enabled: true, style: { colors: ['#000000'], fontWeight: 600 } },
}

const paletteHex = ['#16a34a', '#ef4444', '#2563eb', '#f59e0b']

const resolvedColors = computed(() => {
  const optColors = props.options?.colors
  if (Array.isArray(optColors) && optColors.length) return optColors
  const themed = getSeriesColors(props.variant, (props.series || []).length || paletteHex.length, effectiveAppearance.value)
  return themed.length ? themed : paletteHex
})

const computedOptions = computed(() => {
  const opt = { ...base, ...props.options }
  opt.colors = resolvedColors.value
  opt.legend = { ...(props.options?.legend || {}), show: false }
  opt.xaxis = { ...(props.options?.xaxis || {}), categories: props.options?.xaxis?.categories || [] }
  opt.tooltip = { ...(props.options?.tooltip || {}), y: { formatter: (val) => `${val >= 0 ? '+' : ''}${val}` } }
  opt.dataLabels = { ...(base.dataLabels), ...(props.options?.dataLabels || {}), style: { ...(base.dataLabels.style), ...(props.options?.dataLabels?.style || {}), colors: ['#000000'] } }
  return opt
})

const legendPositionComputed = computed(() => ['top','bottom','left','right'].includes(props.legendPosition) ? props.legendPosition : 'bottom')
const chartWrapClass = computed(() => {
  if (legendPositionComputed.value==='left' || legendPositionComputed.value==='right') return 'flex items-start gap-3'
  return ''
})
const containerClass = computed(() => legendPositionComputed.value==='top' || legendPositionComputed.value==='bottom' ? 'space-y-3' : 'space-y-0')

const legendItemsComputed = computed(() => props.legendItems || [{ label: t('charts.waterfall.contributions'), color: resolvedColors.value[0] }])
</script>
