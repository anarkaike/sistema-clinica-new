<template>
  <div class="space-y-6">
  
    <SessionHeader title="Gráficos" subtitle="Variações e tipos de gráficos reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardLine title="Gráfico de Linha" :height="220" :options="lineOptions" :series="lineSeries" legendPosition="top" legendAlign="center" appearance="soft" variant="sky" />
        <ChartCardDonut title="Gráfico de Donut (direita)" legendPosition="right" legendAlign="center" :height="220" :options="donutOptions" :series="donutSeries" appearance="soft" variant="violet" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardBar title="Gráfico de Barras" :height="240" :options="barOptions" :series="barSeries" legendPosition="left" legendAlign="start" appearance="soft" variant="green" />
        <ChartCardMixed title="Gráfico Misto (linha + barras)" :height="240" :options="mixedOptions" :series="mixedSeries" legendPosition="bottom" legendAlign="end" appearance="soft" variant="amber" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardArea title="Gráfico de Área" :height="220" :options="areaOptions" :series="areaSeries" legendPosition="top" legendAlign="end" appearance="soft" variant="sky" />
        <ChartCardRadial title="Gráfico Radial" :height="220" :options="radialOptions" :series="radialSeries" legendPosition="right" appearance="soft" variant="green" />
      </div>
      <div class="grid grid-cols-1 gap-4">
        <ChartCardHeatmap title="Heatmap de Tráfego (semana × horas)" :height="300" :options="heatmapOptions" :series="heatmapSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardRadar title="Gráfico Radar" :height="240" :options="radarOptions" :series="radarSeries" legendPosition="bottom" legendAlign="center" appearance="soft" variant="violet" />
        <ChartCardHistogram title="Distribuição de Idade" :height="240" :options="histOptions" :series="histSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardScatter title="Gráfico Scatter" :height="240" :options="scatterOptions" :series="scatterSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="green" />
        <ChartCardBubble title="Gráfico Bubble" :height="240" :options="bubbleOptions" :series="bubbleSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="sky" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardTreemap title="Treemap de Receita" :height="240" :options="treemapOptions" :series="treemapSeries" legendPosition="bottom" legendAlign="start" appearance="soft" variant="amber" />
        <ChartCardBoxPlot title="BoxPlot de Procedimentos" :height="240" :options="boxPlotOptions" :series="boxPlotSeries" legendPosition="bottom" legendAlign="center" appearance="soft" variant="violet" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardTimeline title="Timeline de Ocupação" :height="260" :options="timelineOptions" :series="timelineSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="blue" />
        <ChartCardGauge title="Meta de Receita (Mês)" :height="240" :options="gaugeOptions" :series="gaugeSeries" legendPosition="top" legendAlign="center" appearance="soft" variant="green" />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardWaterfall title="Receita – Contribuições" :height="240" :options="waterfallOptions" :series="waterfallSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="amber" />
        <ChartCardCandlestick title="Preço Médio por Dia" :height="240" :options="candleOptions" :series="candleSeries" legendPosition="top" legendAlign="start" appearance="soft" variant="violet" />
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
    yaxis: [ { y: 4000, borderColor: '#ef4444', label: { text: 'Meta Receita 4000', style: { background: '#ef4444', color: '#ffffff' } } } ],
    xaxis: [ { x: 'out', borderColor: '#2563eb', label: { text: 'Campanha Outubro', style: { background: '#2563eb', color: '#ffffff' } } } ]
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
    yaxis: [ { y: 5500, borderColor: '#ef4444', label: { text: 'Alerta pico de entradas', style: { background: '#ef4444', color: '#ffffff' } } } ],
    xaxis: [ { x: 'nov', borderColor: '#2563eb', label: { text: 'Campanha Novembro', style: { background: '#2563eb', color: '#ffffff' } } } ]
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
    yaxis: [ { y: 100, borderColor: '#f59e0b', label: { text: 'Meta Agendamentos 100', style: { background: '#f59e0b', color: '#111827' } } } ],
    xaxis: [ { x: 'nov', borderColor: '#7c3aed', label: { text: 'Black Friday', style: { background: '#7c3aed', color: '#ffffff' } } } ]
  }
}
const areaSeries = [ { name: t('dashboard.cards.monthlyRevenue'), data: [0,0,0,3000,4200,5300] }, { name: t('metrics.series.appointments'), data: [0,0,0,80,110,140] } ]

const radialOptions = { labels: ['Concluído'], colors: ['#22c55e'] }
const radialSeries = [68]

const radarOptions = { xaxis: { categories: ['Estética','Saúde','Marketing','Finanças','Operação'] } , colors: ['#3b82f6', '#f59e0b'] }
const radarSeries = [
  { name: 'Planejado', data: [80, 70, 60, 75, 65] },
  { name: 'Realizado', data: [68, 62, 55, 70, 60] }
]

const hours = Array.from({ length: 24 }, (_, i) => i)
function rand(n){ return Math.round(Math.random() * n) }
function makeDayRow(name){ return { name, data: hours.map(h => ({ x: h, y: rand(20) })) } }
const heatmapSeries = [
  makeDayRow('Segunda-feira'),
  makeDayRow('Terça-feira'),
  makeDayRow('Quarta-feira'),
  makeDayRow('Quinta-feira'),
  makeDayRow('Sexta-feira'),
  makeDayRow('Sábado'),
  makeDayRow('Domingo')
]
const heatmapOptions = { dataLabels: { enabled: false }, xaxis: { categories: hours, labels: { show: true } }, yaxis: { labels: { show: true } }, plotOptions: { heatmap: { shadeIntensity: 0.5, radius: 3 } } }
const scatterOptions = { xaxis: { tickAmount: 10 }, yaxis: { tickAmount: 10 }, colors: ['#2563eb','#16a34a'], markers: { size: 9 } }
const scatterSeries = [
  { name: 'Consultas', data: [[1, 10], [1.5, 20], [2, 15], [2.5, 24], [3, 8], [3.2, 18], [3.8, 12], [4.1, 16], [4.5, 22], [5, 17], [5.2, 26]] },
  { name: 'Procedimentos', data: [[1, 20], [1.3, 23], [2, 25], [2.6, 28], [3, 18], [3.5, 21], [4, 22], [4.4, 19], [5, 27], [5.3, 24]] }
]
const bubbleOptions = { xaxis: { tickAmount: 10 }, yaxis: { tickAmount: 10 }, fill: { opacity: 0.6 } }
const bubbleSeries = [
  { name: 'Receita', data: [[1, 10, 12], [2, 14, 8], [3, 8, 10], [4, 16, 14], [5, 12, 9]] },
  { name: 'Agendamentos', data: [[1, 20, 10], [2, 24, 12], [3, 18, 9], [4, 22, 11], [5, 27, 13]] }
]
const treemapOptions = { dataLabels: { enabled: true } }
const treemapSeries = [
  { data: [
    { x: 'Botox', y: 44 },
    { x: 'Preenchimento', y: 75 },
    { x: 'Lipo', y: 28 },
    { x: 'Limpeza', y: 52 },
    { x: 'Laser', y: 36 },
    { x: 'Microagulhamento', y: 31 },
    { x: 'Peeling', y: 26 },
    { x: 'Fios de PDO', y: 19 },
    { x: 'Bioestimulador', y: 42 },
    { x: 'Criolipólise', y: 33 },
    { x: 'Harmonização', y: 48 },
    { x: 'Depilação a Laser', y: 29 },
    { x: 'Mesoterapia', y: 24 }
  ]}
]
const boxPlotOptions = { plotOptions: { boxPlot: { horizontal: false } } }
const boxPlotSeries = [
  { data: [
    { x: 'Consulta', y: [10, 20, 30, 40, 50] },
    { x: 'Procedimento', y: [15, 25, 35, 45, 55] },
    { x: 'Retorno', y: [8, 18, 28, 38, 48] }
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
        label: { text: 'Janela de manutenção', style: { background: '#f59e0b', color: '#111827' } }
      }
    ]
  }
}
const timelineSeries = [
  {
    name: 'Sala 1',
    data: [
      { x: 'Atendimento', y: [new Date(now - 5.5*H), new Date(now - 5*H)] },
      { x: 'Atendimento', y: [new Date(now - 3*H), new Date(now - 2.2*H)] },
      { x: 'Atendimento', y: [new Date(now - 1*H), new Date(now - 0.5*H)] }
    ]
  },
  {
    name: 'Sala 2',
    data: [
      { x: 'Atendimento', y: [new Date(now - 4.2*H), new Date(now - 3.6*H)] },
      { x: 'Atendimento', y: [new Date(now - 2*H), new Date(now - 1.2*H)] },
      { x: 'Atendimento', y: [new Date(now - 0.8*H), new Date(now - 0.2*H)] }
    ]
  },
  {
    name: 'Sala 3',
    data: [
      { x: 'Atendimento', y: [new Date(now - 5*H), new Date(now - 4.4*H)] },
      { x: 'Atendimento', y: [new Date(now - 3.5*H), new Date(now - 3*H)] },
      { x: 'Atendimento', y: [new Date(now - 1.5*H), new Date(now - 0.7*H)] }
    ]
  }
]
const gaugeOptions = { plotOptions: { radialBar: { hollow: { size: '60%' } } }, colors: ['#16a34a'] }
const gaugeSeries = [72]

const waterfallOptions = { xaxis: { categories: ['Base', 'Promoções', 'No-Show', 'Up-sell', 'Cancelamentos', 'Campanhas', 'Ajustes'] }, colors: ['#16a34a', '#ef4444', '#2563eb', '#f59e0b'] }
const waterfallSeries = [ { name: 'Δ Receita', data: [5000, 1200, -600, 900, -300, 800, -150] } ]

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
const histSeries = [ { name: 'Pacientes', data: [5, 18, 42, 60, 55, 38, 21, 9] } ]
</script>
