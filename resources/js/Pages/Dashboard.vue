<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Dashboard" subtitle="Visão geral da sua clínica de estética">
        <template #actions>
          <PeriodPickerButton v-model="period" />
          <GlobalButton label="Atualizar" icon="RefreshCw" size="md" />
          <GlobalButton label="Gerar Relatório" icon="FileDown" color="violet" appearance="solid" size="md" />
        </template>
      </PageHeader>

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
        <ChartCardLine title="Receita vs Agendamentos" subtitle="Evolução mensal da receita e número de procedimentos" legendAlign="center" :height="220" :options="lineOptions" :series="lineSeries" />
        <ChartCardDonut title="Procedimentos Mais Realizados (quantidade)" subtitle="Distribuição por tipo de procedimento" legendPosition="right" :height="220" :options="donutOptions" :series="donutSeries" />
      </div>

      <ChartCardBar title="Agendamentos da Semana" subtitle="Confirmados vs No-Show por dia" legendAlign="center" :height="240" :options="barOptions" :series="barSeries" />
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../components/layout/AppShell.vue'
import StatCard from '../components/ui/StatCard.vue'
import ChartCardLine from '../components/charts/ChartCardLine.vue'
import ChartCardDonut from '../components/charts/ChartCardDonut.vue'
import ChartCardBar from '../components/charts/ChartCardBar.vue'
import PageHeader from '../components/layout/PageHeader.vue'
import PeriodPickerButton from '../components/ui/buttons/PeriodPickerButton.vue'
import GlobalButton from '../components/ui/buttons/GlobalButton.vue'
import { usePage } from '@inertiajs/vue3'
import { useAuthStore } from '../stores/auth'
import { ref } from 'vue'

const page = usePage()
const auth = page?.props?.auth ?? null
const store = useAuthStore()
if (auth?.token) {
  store.setSession(auth)
}

const lineOptions = {
  chart: { toolbar: { show: false } },
  stroke: { curve: 'smooth' },
  fill: { type: 'solid', opacity: 0.25 },
  colors: ['#3b82f6'],
  xaxis: { categories: ['jun','jul','ago','set','out','nov'] }
}
const lineSeries = [ { name: 'Receita', data: [0,0,0,1200,4500,4800] } ]
const donutOptions = { chart: { toolbar: { show: false } }, labels: ['Botox','Preenchimento','Lipo','Limpeza'], legend: { position: 'bottom' } }
const donutSeries = [44, 55, 13, 33]
const barOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: 'Confirmados', data: [0,4,2,5,3,1,5] }, { name: 'No-Show', data: [0,1,0,1,0,1,0] } ]

const period = ref({ start: null, end: null, key: 'custom' })


</script>
