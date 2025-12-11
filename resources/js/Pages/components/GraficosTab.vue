<template>
  <div class="space-y-6">
  
    <SessionHeader :title="t('components.charts.headerTitle')" :subtitle="t('components.charts.headerSubtitle')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardLine :title="t('components.charts.lineTitle')" :height="220" :options="lineOptions" :series="lineSeries" legendPosition="top" legendAlign="center" appearance="soft" variant="sky" />
        <ChartCardDonut :title="t('components.charts.donutRightTitle')" legendPosition="right" legendAlign="center" :height="220" :options="donutOptions" :series="donutSeries" appearance="soft" variant="violet" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardBar :title="t('components.charts.barTitle')" :height="240" :options="barOptions" :series="barSeries" legendPosition="left" legendAlign="start" appearance="soft" variant="green" />
        <ChartCardMixed :title="t('components.charts.mixedTitle')" :height="240" :options="mixedOptions" :series="mixedSeries" legendPosition="bottom" legendAlign="end" appearance="soft" variant="amber" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardArea :title="t('components.charts.areaTitle')" :height="220" :options="areaOptions" :series="areaSeries" legendPosition="top" legendAlign="end" appearance="soft" variant="sky" />
        <ChartCardRadial :title="t('components.charts.radialTitle')" :height="220" :options="radialOptions" :series="radialSeries" legendPosition="right" appearance="soft" variant="green" />
      </div>
      <div class="grid grid-cols-1 gap-4">
        <ChartCardHeatmap :title="t('components.charts.heatmapTitle')" :height="300" :options="heatmapOptions" :series="heatmapSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardRadar :title="t('components.charts.radarTitle')" :height="240" :options="radarOptions" :series="radarSeries" legendPosition="bottom" legendAlign="center" appearance="soft" variant="violet" />
        <ChartCardHistogram :title="t('components.charts.histogramTitle')" :height="240" :options="histOptions" :series="histSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardScatter :title="t('components.charts.scatterTitle')" :height="240" :options="scatterOptions" :series="scatterSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="green" />
        <ChartCardBubble :title="t('components.charts.bubbleTitle')" :height="240" :options="bubbleOptions" :series="bubbleSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="sky" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardTreemap :title="t('components.charts.treemapTitle')" :height="240" :options="treemapOptions" :series="treemapSeries" legendPosition="bottom" legendAlign="start" appearance="soft" variant="amber" />
        <ChartCardBoxPlot :title="t('components.charts.boxplotTitle')" :height="240" :options="boxPlotOptions" :series="boxPlotSeries" legendPosition="bottom" legendAlign="center" appearance="soft" variant="violet" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardTimeline :title="t('components.charts.timelineTitle')" :height="260" :options="timelineOptions" :series="timelineSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
        <ChartCardGauge :title="t('components.charts.gaugeTitle')" :height="240" :options="gaugeOptions" :series="gaugeSeries" legendPosition="top" legendAlign="center" appearance="soft" variant="green" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardWaterfall :title="t('components.charts.waterfallTitle')" :height="240" :options="waterfallOptions" :series="waterfallSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="amber" />
        <ChartCardCandlestick :title="t('components.charts.candleTitle')" :height="240" :options="candleOptions" :series="candleSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="violet" />
      </div>
    </div>

  </div>
</template>

<script setup>
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import ChartCardMixed from '@components/charts/ChartCardMixed.vue'
import ChartCardArea from '@components/charts/ChartCardArea.vue'
import ChartCardRadial from '@components/charts/ChartCardRadial.vue'
import ChartCardRadar from '@components/charts/ChartCardRadar.vue'
import ChartCardHeatmap from '@components/charts/ChartCardHeatmap.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import ChartCardScatter from '@components/charts/ChartCardScatter.vue'
import ChartCardBubble from '@components/charts/ChartCardBubble.vue'
import ChartCardTreemap from '@components/charts/ChartCardTreemap.vue'
import ChartCardBoxPlot from '@components/charts/ChartCardBoxPlot.vue'
import ChartCardTimeline from '@components/charts/ChartCardTimeline.vue'
import ChartCardGauge from '@components/charts/ChartCardGauge.vue'
import ChartCardWaterfall from '@components/charts/ChartCardWaterfall.vue'
import ChartCardCandlestick from '@components/charts/ChartCardCandlestick.vue'
import ChartCardHistogram from '@components/charts/ChartCardHistogram.vue'

const lineOptions = {
  chart: {
    toolbar: { show: true, tools: { selection: true, zoom: true, zoomin: true, zoomout: true, pan: true, reset: true } },
    zoom: { enabled: true, type: 'x', autoScaleYaxis: true }
  },
  stroke: { curve: 'smooth' },
  xaxis: { categories: ['jun','jul','ago','set','out','nov'] },
  colors: ['#3b82f6', '#22c55e'],
  annotations: {
    yaxis: [ { y: 4000, borderColor: '#ef4444', label: { text: t('components.charts.annotations.revenueGoal4000'), style: { background: '#ef4444', color: '#ffffff' } } } ],
    xaxis: [ { x: 'out', borderColor: '#2563eb', label: { text: t('components.charts.annotations.octoberCampaign'), style: { background: '#2563eb', color: '#ffffff' } } } ]
  }
}
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
let monthsShort = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
let weekdaysShort = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const m = ctx.tm('common.monthsShort')
    if (Array.isArray(m) && m.length === 12) monthsShort = m
    const w = ctx.tm('common.weekdaysShort')
    if (Array.isArray(w) && w.length === 7) weekdaysShort = w
  }
} catch {}

const lineSeries = [ { name: t('dashboard.cards.monthlyRevenue'), data: [0,0,0,1200,4500,4800] }, { name: t('metrics.series.appointments'), data: [0,0,0,60,120,150] } ]
const donutOptions = { labels: [t('common.procedures.botox'), t('common.procedures.preenchimento'), t('common.procedures.lipo'), t('common.procedures.limpeza')], colors: ['#22c55e','#f59e0b','#7c3aed','#3b82f6'] }
const donutSeries = [44, 55, 13, 33]
const barOptions = { xaxis: { categories: weekdaysShort }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: t('common.statusLabels.confirmed'), data: [0,4,2,5,3,1,5] }, { name: t('common.statusLabels.noShow'), data: [0,1,0,1,0,1,0] } ]
const mixedOptions = {
  xaxis: { categories: monthsShort.slice(6) },
  colors: ['#22c55e', '#7c3aed', '#f59e0b'],
  annotations: {
    yaxis: [ { y: 5500, borderColor: '#ef4444', label: { text: t('components.charts.annotations.peakIncomeAlert'), style: { background: '#ef4444', color: '#ffffff' } } } ],
    xaxis: [ { x: 'nov', borderColor: '#2563eb', label: { text: t('components.charts.annotations.novemberCampaign'), style: { background: '#2563eb', color: '#ffffff' } } } ]
  }
}
const mixedSeries = [
  { name: t('common.finance.income'), type: 'column', data: [0,0,0,5000,0,600] },
  { name: t('common.finance.balance'), type: 'line', data: [0,0,0,4800,4800,6000] },
  { name: t('common.finance.expenses'), type: 'column', data: [0,0,0,200,0,0] }
]

const areaOptions = {
  chart: {
    toolbar: { show: true, tools: { selection: true, zoom: true, zoomin: true, zoomout: true, pan: true, reset: true } },
    zoom: { enabled: true, type: 'x', autoScaleYaxis: true }
  },
  stroke: { curve: 'smooth' },
  xaxis: { categories: ['jul','ago','set','out','nov','dez'] },
  colors: ['#22c55e','#3b82f6'],
  annotations: {
    yaxis: [ { y: 100, borderColor: '#f59e0b', label: { text: t('components.charts.annotations.appointmentsGoal100'), style: { background: '#f59e0b', color: '#111827' } } } ],
    xaxis: [ { x: 'nov', borderColor: '#7c3aed', label: { text: t('components.charts.annotations.blackFriday'), style: { background: '#7c3aed', color: '#ffffff' } } } ]
  }
}
const areaSeries = [ { name: t('dashboard.cards.monthlyRevenue'), data: [0,0,0,3000,4200,5300] }, { name: t('metrics.series.appointments'), data: [0,0,0,80,110,140] } ]

const radialOptions = { labels: [t('components.charts.series.completed')], colors: ['#22c55e'] }
const radialSeries = [68]

const radarOptions = { xaxis: { categories: [t('components.charts.labels.aesthetics'), t('components.charts.labels.health'), t('components.charts.labels.marketing'), t('components.charts.labels.finance'), t('components.charts.labels.operations')] } , colors: ['#3b82f6', '#f59e0b'] }
const radarSeries = [
  { name: t('components.charts.series.planned'), data: [80, 70, 60, 75, 65] },
  { name: t('components.charts.series.actual'), data: [68, 62, 55, 70, 60] }
]

const hours = Array.from({ length: 24 }, (_, i) => i)
function rand(n){ return Math.round(Math.random() * n) }
function makeDayRow(name){ return { name, data: hours.map(h => ({ x: h, y: rand(20) })) } }
const weekdaysFull = [
  t('common.weekdaysFull.monday'),
  t('common.weekdaysFull.tuesday'),
  t('common.weekdaysFull.wednesday'),
  t('common.weekdaysFull.thursday'),
  t('common.weekdaysFull.friday'),
  t('common.weekdaysFull.saturday'),
  t('common.weekdaysFull.sunday')
]
const heatmapSeries = weekdaysFull.map(w => makeDayRow(w))
const heatmapOptions = { dataLabels: { enabled: false }, xaxis: { categories: hours, labels: { show: true } }, yaxis: { labels: { show: true } }, plotOptions: { heatmap: { shadeIntensity: 0.5, radius: 3 } } }
const scatterOptions = { xaxis: { tickAmount: 10 }, yaxis: { tickAmount: 10 }, colors: ['#2563eb','#16a34a'], markers: { size: 9 } }
const scatterSeries = [
  { name: t('components.charts.series.consultations'), data: [[1, 10], [1.5, 20], [2, 15], [2.5, 24], [3, 8], [3.2, 18], [3.8, 12], [4.1, 16], [4.5, 22], [5, 17], [5.2, 26]] },
  { name: t('components.charts.series.procedures'), data: [[1, 20], [1.3, 23], [2, 25], [2.6, 28], [3, 18], [3.5, 21], [4, 22], [4.4, 19], [5, 27], [5.3, 24]] }
]
const bubbleOptions = { xaxis: { tickAmount: 10 }, yaxis: { tickAmount: 10 }, fill: { opacity: 0.6 } }
const bubbleSeries = [
  { name: t('components.charts.series.revenue'), data: [[1, 10, 12], [2, 14, 8], [3, 8, 10], [4, 16, 14], [5, 12, 9]] },
  { name: t('components.charts.series.appointments'), data: [[1, 20, 10], [2, 24, 12], [3, 18, 9], [4, 22, 11], [5, 27, 13]] }
]
const treemapOptions = { dataLabels: { enabled: true } }
const treemapSeries = [
  { data: [
    { x: t('common.procedures.botox'), y: 44 },
    { x: t('common.procedures.preenchimento'), y: 75 },
    { x: t('common.procedures.lipo'), y: 28 },
    { x: t('common.procedures.limpeza'), y: 52 },
    { x: t('common.procedures.laser'), y: 36 },
    { x: t('common.procedures.microagulhamento'), y: 31 },
    { x: t('common.procedures.peeling'), y: 26 },
    { x: t('common.procedures.fiosPDO'), y: 19 },
    { x: t('common.procedures.bioestimulador'), y: 42 },
    { x: t('common.procedures.criolipolise'), y: 33 },
    { x: t('common.procedures.harmonizacao'), y: 48 },
    { x: t('common.procedures.depilacaoLaser'), y: 29 },
    { x: t('common.procedures.mesoterapia'), y: 24 }
  ]}
]
const boxPlotOptions = { plotOptions: { boxPlot: { horizontal: false } } }
const boxPlotSeries = [
  { data: [
    { x: t('components.charts.labels.consulta'), y: [10, 20, 30, 40, 50] },
    { x: t('components.charts.labels.procedimento'), y: [15, 25, 35, 45, 55] },
    { x: t('components.charts.labels.retorno'), y: [8, 18, 28, 38, 48] }
  ]}
]
const now = Date.now()
const H = 3600e3
const startWindow = new Date(now - 6*H)
const endWindow = new Date(now + 1*H)
const timelineOptions = {
  xaxis: { type: 'datetime', min: startWindow.getTime(), max: endWindow.getTime(), labels: { datetimeUTC: false } },
  plotOptions: { bar: { horizontal: true, rangeBarGroupRows: true } },
  tooltip: { x: { format: 'HH:mm' } },
  dataLabels: { enabled: false },
  annotations: {
    xaxis: [
      {
        x: new Date(now - 2.8*H).getTime(),
        x2: new Date(now - 2.4*H).getTime(),
        fillColor: '#fde68a',
        opacity: 0.6,
    label: { text: t('components.charts.annotations.maintenanceWindow'), style: { background: '#f59e0b', color: '#111827' } }
      }
    ]
  }
}
const timelineSeries = [
  {
    name: t('components.charts.labels.room1'),
    data: [
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 5.5*H), new Date(now - 5*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 3*H), new Date(now - 2.2*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 1*H), new Date(now - 0.5*H)] }
    ]
  },
  {
    name: t('components.charts.labels.room2'),
    data: [
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 4.2*H), new Date(now - 3.6*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 2*H), new Date(now - 1.2*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 0.8*H), new Date(now - 0.2*H)] }
    ]
  },
  {
    name: t('components.charts.labels.room3'),
    data: [
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 5*H), new Date(now - 4.4*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 3.5*H), new Date(now - 3*H)] },
      { x: t('components.charts.labels.appointment'), y: [new Date(now - 1.5*H), new Date(now - 0.7*H)] }
    ]
  }
]
const gaugeOptions = { plotOptions: { radialBar: { hollow: { size: '60%' } } }, colors: ['#16a34a'] }
const gaugeSeries = [72]

const waterfallOptions = { xaxis: { categories: [t('components.charts.waterfallCategories.base'), t('components.charts.waterfallCategories.promotions'), t('components.charts.waterfallCategories.noShow'), t('components.charts.waterfallCategories.upSell'), t('components.charts.waterfallCategories.cancellations'), t('components.charts.waterfallCategories.campaigns'), t('components.charts.waterfallCategories.adjustments')] }, colors: ['#16a34a', '#ef4444', '#2563eb', '#f59e0b'] }
const waterfallSeries = [ { name: t('components.charts.series.deltaRevenue'), data: [5000, 1200, -600, 900, -300, 800, -150] } ]

function day(ms){ return new Date(ms) }
const candleOptions = { xaxis: { type: 'datetime' } }
const base = Date.now() - 6*24*3600e3
const candleSeries = [ {
  data: [
    { x: day(base + 0*24*3600e3), y: [120, 140, 115, 135] },
    { x: day(base + 1*24*3600e3), y: [135, 145, 125, 140] },
    { x: day(base + 2*24*3600e3), y: [140, 155, 130, 150] },
    { x: day(base + 3*24*3600e3), y: [150, 160, 140, 155] },
    { x: day(base + 4*24*3600e3), y: [155, 165, 145, 160] },
    { x: day(base + 5*24*3600e3), y: [160, 170, 150, 165] },
    { x: day(base + 6*24*3600e3), y: [165, 175, 155, 170] }
  ]
}]

const histOptions = { xaxis: { categories: ['0-9','10-19','20-29','30-39','40-49','50-59','60-69','70+'] }, colors: ['#2563eb'] }
const histSeries = [ { name: t('components.charts.series.patients'), data: [5, 18, 42, 60, 55, 38, 21, 9] } ]
</script>
