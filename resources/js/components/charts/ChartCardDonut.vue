<template>
  <Card :title="title">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" />
        <apexchart type="donut" :height="height" :options="computedOptions" :series="series" />
        <LegendPills v-if="showLegend && legendPositionComputed==='right'" :items="legendItemsComputed" />
      </div>
      <LegendPills v-if="showLegend && legendPositionComputed==='bottom'" :items="legendItemsComputed" />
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
  showLegend: { type: Boolean, default: true },
  legendPosition: { type: String, default: 'bottom' },
  legendItems: { type: Array, default: null }
})

const base = {
  chart: { toolbar: { show: false } },
  legend: { position: 'bottom', show: false },
  plotOptions: { pie: { donut: { size: undefined } } },
  dataLabels: { enabled: true }
}

const computedOptions = computed(() => {
  const merged = { ...base, ...props.options }
  merged.plotOptions = merged.plotOptions || {}
  merged.plotOptions.pie = merged.plotOptions.pie || {}
  merged.plotOptions.pie.donut = merged.plotOptions.pie.donut || {}
  if (!merged.plotOptions.pie.donut.size) {
    merged.plotOptions.pie.donut.size = props.donutSize
  }
  return merged
})

defineExpose({ computedOptions })

const legendPositionComputed = computed(() => ['top','bottom','left','right'].includes(props.legendPosition) ? props.legendPosition : 'bottom')
const chartWrapClass = computed(() => legendPositionComputed.value==='left' || legendPositionComputed.value==='right' ? 'grid grid-cols-[auto,1fr] items-start gap-3' : '')
const containerClass = computed(() => legendPositionComputed.value==='top' || legendPositionComputed.value==='bottom' ? 'space-y-3' : 'space-y-0')

const palette = ['bg-green-500','bg-amber-500','bg-violet-500','bg-sky-500','bg-rose-500','bg-blue-500']
const legendItemsComputed = computed(() => {
  if (props.legendItems) return props.legendItems
  const labels = props.options?.labels || []
  const colors = props.options?.colors || []
  return labels.map((label, i) => ({ label, color: colors[i] || palette[i % palette.length] }))
})
</script>
