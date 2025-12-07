<template>
  <Card :title="title">
    <div :class="containerClass">
      <LegendPills v-if="showLegend && legendPositionComputed==='top'" :items="legendItemsComputed" />
      <div :class="chartWrapClass">
        <LegendPills v-if="showLegend && legendPositionComputed==='left'" :items="legendItemsComputed" />
        <apexchart type="line" :height="height" :options="computedOptions" :series="series" />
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
  height: { type: [Number, String], default: 240 },
  showLegend: { type: Boolean, default: true },
  legendPosition: { type: String, default: 'bottom' },
  legendItems: { type: Array, default: null }
})

const base = {
  chart: { toolbar: { show: false }, stacked: false },
  legend: { position: 'bottom', show: false },
  stroke: { curve: 'smooth' },
  plotOptions: { bar: { columnWidth: '45%', borderRadius: 6 } },
  dataLabels: { enabled: false },
  markers: { size: 3 }
}

const computedOptions = computed(() => ({ ...base, ...props.options }))

const legendPositionComputed = computed(() => ['top','bottom','left','right'].includes(props.legendPosition) ? props.legendPosition : 'bottom')
const chartWrapClass = computed(() => legendPositionComputed.value==='left' || legendPositionComputed.value==='right' ? 'grid grid-cols-[auto,1fr] items-start gap-3' : '')
const containerClass = computed(() => legendPositionComputed.value==='top' || legendPositionComputed.value==='bottom' ? 'space-y-3' : 'space-y-0')

const palette = ['bg-green-500','bg-amber-500','bg-violet-500','bg-sky-500','bg-rose-500','bg-blue-500']
const legendItemsComputed = computed(() => {
  if (props.legendItems) return props.legendItems
  const colors = props.options?.colors || []
  return (props.series || []).map((s, i) => ({ label: s.name || `Série ${i+1}`, color: s.color || colors[i] || palette[i % palette.length] }))
})
</script>
