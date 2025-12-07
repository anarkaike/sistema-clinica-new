<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Dashboard</h1>
          <div class="text-neutral-500 text-sm">Visão geral da sua clínica de estética</div>
        </div>
        <div class="flex items-center gap-2">
          <button class="h-9 px-3 rounded-md bg-neutral-100 text-sm">Últimos 30 dias</button>
          <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">Gerar Relatório</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Receita Mensal" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCard title="Agendamentos" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
        <StatCard title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
        <StatCard title="Confirmados" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
        <StatCard title="No-Show" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
        <StatCard title="Taxa de Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="pontos" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Receita vs Agendamentos">
          <apexchart type="line" height="220" :options="lineOptions" :series="lineSeries" />
        </Card>
        <Card title="Procedimentos Mais Realizados (quantidade)">
          <apexchart type="donut" height="220" :options="donutOptions" :series="donutSeries" />
        </Card>
      </div>

      <Card title="Agendamentos da Semana">
        <apexchart type="bar" height="240" :options="barOptions" :series="barSeries" />
      </Card>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../components/layout/AppShell.vue'
import Card from '../components/ui/Card.vue'
import StatCard from '../components/ui/StatCard.vue'
import VueApexCharts from 'vue3-apexcharts'
import { usePage } from '@inertiajs/vue3'
import { useAuthStore } from '../stores/auth'

const page = usePage()
const auth = page.props.auth
const store = useAuthStore()
if (auth?.token) {
  store.setSession(auth)
}

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jun','jul','ago','set','out','nov'] } }
const lineSeries = [ { name: 'Receita', data: [0,0,0,1200,4500,4800] } ]
const donutOptions = { chart: { toolbar: { show: false } }, labels: ['Botox','Preenchimento','Lipo','Limpeza'], legend: { position: 'bottom' } }
const donutSeries = [44, 55, 13, 33]
const barOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: 'Confirmados', data: [0,4,2,5,3,1,5] }, { name: 'No-Show', data: [0,1,0,1,0,1,0] } ]

</script>
