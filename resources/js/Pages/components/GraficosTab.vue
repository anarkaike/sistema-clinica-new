<template>
  <div class="space-y-6">
  
    <SessionHeader title="Catálogo de Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3">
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
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardRadar title="Gráfico Radar" :height="240" :options="radarOptions" :series="radarSeries" legendPosition="bottom" legendAlign="center" appearance="soft" variant="violet" />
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
import SessionHeader from '@components/layout/SessionHeader.vue'

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jun','jul','ago','set','out','nov'] }, colors: ['#3b82f6', '#22c55e'] }
const lineSeries = [ { name: 'Receita', data: [0,0,0,1200,4500,4800] }, { name: 'Agendamentos', data: [0,0,0,60,120,150] } ]
const donutOptions = { labels: ['Botox','Preenchimento','Lipo','Limpeza'], colors: ['#22c55e','#f59e0b','#7c3aed','#3b82f6'] }
const donutSeries = [44, 55, 13, 33]
const barOptions = { xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: 'Confirmados', data: [0,4,2,5,3,1,5] }, { name: 'No-Show', data: [0,1,0,1,0,1,0] } ]
const mixedOptions = { xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#22c55e', '#7c3aed', '#f59e0b'] }
const mixedSeries = [
  { name: 'Entradas', type: 'column', data: [0,0,0,5000,0,600] },
  { name: 'Saldo', type: 'line', data: [0,0,0,4800,4800,6000] },
  { name: 'Saídas', type: 'column', data: [0,0,0,200,0,0] }
]

const areaOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#22c55e','#3b82f6'] }
const areaSeries = [ { name: 'Receita', data: [0,0,0,3000,4200,5300] }, { name: 'Agendamentos', data: [0,0,0,80,110,140] } ]

const radialOptions = { labels: ['Concluído'], colors: ['#22c55e'] }
const radialSeries = [68]

const radarOptions = { xaxis: { categories: ['Estética','Saúde','Marketing','Finanças','Operação'] } , colors: ['#3b82f6', '#f59e0b'] }
const radarSeries = [
  { name: 'Planejado', data: [80, 70, 60, 75, 65] },
  { name: 'Realizado', data: [68, 62, 55, 70, 60] }
]
</script>
