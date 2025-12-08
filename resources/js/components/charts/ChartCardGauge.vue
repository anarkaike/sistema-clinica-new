<template>
  <Card :title="title" :subtitle="subtitle" :variant="variant" :variantStyle="variantStyle" :appearance="appearance">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" size="sm" position="left" />
        <apexchart class="flex-1" type="radialBar" :height="height" :options="computedOptions" :series="series" />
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

const paletteHex = ['#22c55e','#f59e0b','#7c3aed','#0ea5e9','#ef4444','#3b82f6']

const resolvedColors = computed(() => {
  const optColors = props.options?.colors
  if (Array.isArray(optColors) && optColors.length) return optColors
  const themed = getSeriesColors(props.variant, (props.series || []).length || paletteHex.length, effectiveAppearance.value)
  return themed.length ? themed : paletteHex.slice(0, (props.series || []).length || paletteHex.length)
})

const base = {
  chart: { toolbar: { show: false } },
  plotOptions: {
    radialBar: {
      hollow: { size: '55%' },
      dataLabels: { name: { show: false }, value: { fontSize: '20px', color: '#111827' } }
    }
  }
}

const computedOptions = computed(() => {
  const opt = { ...base, ...props.options }
  opt.colors = resolvedColors.value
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
  return (props.series || []).map((v, i) => ({ label: `${v}%`, color: resolvedColors.value[i] }))
})
</script>

