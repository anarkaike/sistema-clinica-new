<template>
  <Card :title="title">
    <template #subtitle>
      <div class="flex flex-col">
        <span class="text-sm font-semibold">{{ title }}</span>
        <span v-if="subtitle" class="text-xs text-neutral-500 font-normal">{{ subtitle }}</span>
      </div>
    </template>
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" size="sm" position="top" :align="legendAlign" />
      <div :class="chartWrapClass">
        <div v-if="showLegend && legendPositionComputed==='left'" class="flex-none">
          <LegendPills :items="legendItemsComputed" size="sm" position="left" />
        </div>
        <apexchart class="flex-1" type="donut" :height="height" :options="computedOptions" :series="series" />
        <div v-if="showLegend && legendPositionComputed==='right'" class="flex-none">
          <LegendPills :items="legendItemsComputed" size="sm" position="right" />
        </div>
      </div>
      <LegendPills v-if="showLegend && legendPositionComputed==='bottom'" :items="legendItemsComputed" size="sm" position="bottom" :align="legendAlign" />
    </div>
  </Card>
</template>

<script setup>
import Card from '../ui/Card.vue'
import LegendPills from './LegendPills.vue'
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  series: { type: Array, required: true },
  options: { type: Object, default: () => ({}) },
  height: { type: [Number, String], default: 220 },
  donutSize: { type: String, default: '35%' },
  subtitle: { type: String, default: '' },
  showLegend: { type: Boolean, default: true },
  legendPosition: { type: String, default: 'bottom' },
  legendAlign: { type: String, default: 'start' },
  legendItems: { type: Array, default: null }
})

const base = {
  chart: { toolbar: { show: false } },
  legend: { position: 'bottom', show: false },
  plotOptions: { pie: { donut: { size: undefined } } },
  dataLabels: { enabled: true },
  fill: { opacity: 1 }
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
    'blue-500': '#3b82f6'
  }
  return map[key] || c
}

const paletteHex = ['#22c55e','#f59e0b','#7c3aed','#0ea5e9','#e11d48','#3b82f6']

const resolvedColors = computed(() => {
  const optColors = props.options?.colors
  if (Array.isArray(optColors) && optColors.length) return optColors.map(toHex)
  return paletteHex.slice(0, (props.options?.labels || []).length || paletteHex.length)
})

const computedOptions = computed(() => {
  const merged = { ...base, ...props.options }
  merged.plotOptions = merged.plotOptions || {}
  merged.plotOptions.pie = merged.plotOptions.pie || {}
  merged.plotOptions.pie.donut = merged.plotOptions.pie.donut || {}
  if (!merged.plotOptions.pie.donut.size) {
    merged.plotOptions.pie.donut.size = props.donutSize
  }
  merged.legend = { ...(props.options?.legend || {}), show: false, position: merged.legend?.position || 'bottom' }
  merged.colors = resolvedColors.value
  merged.fill = { ...(props.options?.fill || {}), opacity: 1 }
  return merged
})

defineExpose({ computedOptions })

const legendPositionComputed = computed(() => ['top','bottom','left','right'].includes(props.legendPosition) ? props.legendPosition : 'bottom')
const chartWrapClass = computed(() => {
  if (legendPositionComputed.value==='left' || legendPositionComputed.value==='right') return 'flex items-start justify-between gap-4'
  return ''
})
const containerClass = computed(() => legendPositionComputed.value==='top' || legendPositionComputed.value==='bottom' ? 'space-y-3' : 'space-y-0')

const legendItemsComputed = computed(() => {
  if (props.legendItems) return props.legendItems
  const labels = props.options?.labels || []
  const colors = resolvedColors.value
  return labels.map((label, i) => ({ label, color: colors[i] }))
})
</script>
