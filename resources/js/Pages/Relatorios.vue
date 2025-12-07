<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Relatórios" subtitle="Análises detalhadas e insights do seu negócio">
        <template #actions>
          <PeriodPickerButton v-model="period" />
          <GlobalButton label="Exportar PDF" icon="FileDown" color="violet" appearance="solid" @click="onExportPdf" />
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Receita Total" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCard title="Agendamentos" :value="81" format="number" :fractionDigits="0" :delta="0.0" icon="CalendarCheck" variant="green" variantStyle="soft" />
        <StatCard title="Novos Pacientes" :value="49" format="number" :fractionDigits="0" :delta="0.0" icon="UserPlus" variant="violet" variantStyle="soft" />
        <StatCard title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="Ticket" variant="amber" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardArea
          title="Evolução da Receita"
          subtitle="Receita mensal"
          legendAlign="start"
          :height="260"
          :options="areaOptions"
          :series="areaSeries"
        />
        <ChartCardDonut
          title="Distribuição de Procedimentos (Quantidade)"
          subtitle="Participação por tipo"
          legendPosition="right"
          legendAlign="center"
          :height="260"
          :options="donutOptions"
          :series="donutSeries"
        />
      </div>

      <Card :actions="true">
        <template #title>
          <div class="flex items-center justify-between w-full">
            <div class="flex flex-col">
              <span class="text-sm font-semibold">Top Procedimentos</span>
            </div>
          </div>
        </template>
        <div class="space-y-2">
          <div v-for="(p, idx) in topProcedimentos" :key="p.nome" class="flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-200">
            <div class="flex items-center gap-3">
              <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
                <span class="text-xs font-semibold">{{ idx+1 }}</span>
              </div>
              <div class="text-sm">
                <div class="font-medium">{{ p.nome }}</div>
                <div class="text-neutral-600">{{ p.qtd }} procedimentos realizados</div>
              </div>
            </div>
            <Badge variant="green">Top</Badge>
          </div>
        </div>
      </Card>

      <ChartCardBar
        title="Performance Mensal"
        subtitle="Quantidade por mês"
        legendAlign="start"
        :height="300"
        :options="barOptions"
        :series="barSeries"
      />
    </div>
  </AppShell>
  </template>

<script setup>
import AppShell from '../components/layout/AppShell.vue'
import PageHeader from '../components/layout/PageHeader.vue'
import Card from '../components/ui/Card.vue'
import StatCard from '../components/ui/StatCard.vue'
import GlobalButton from '../components/ui/buttons/GlobalButton.vue'
import PeriodPickerButton from '../components/ui/PeriodPickerButton.vue'
import ChartCardArea from '../components/charts/ChartCardArea.vue'
import ChartCardDonut from '../components/charts/ChartCardDonut.vue'
import ChartCardBar from '../components/charts/ChartCardBar.vue'
import Badge from '../components/ui/Badge.vue'
import dayjs from 'dayjs'
import { ref } from 'vue'

const period = ref({ start: dayjs().startOf('month').toDate(), end: dayjs().endOf('month').toDate(), key: 'mes' })

function onExportPdf(){
  window.print()
}

const areaOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#3b82f6'] }
const areaSeries = [ { name: 'Receita', data: [0,0,0,2400,4800,300] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: ['Modeladora 360','Limpeza de Pele','Massagem Relaxante','Drenagem Linfática','Consulta Preventiva'], legend: { position: 'bottom' } }
const donutSeries = [16,15,16,14,12]

const barOptions = {
  chart: { toolbar: { show: false } },
  xaxis: { categories: ['jul','ago','set','out','nov','dez'] },
  colors: ['#3b82f6']
}
const barSeries = [ { name: 'Quantidade', data: [0,0,0,0,0,130] } ]

const topProcedimentos = [
  { nome: 'Modeladora 360', qtd: 16 },
  { nome: 'Limpeza de Pele', qtd: 15 },
  { nome: 'Massagem Relaxante', qtd: 16 },
  { nome: 'Drenagem Linfática', qtd: 14 },
  { nome: 'Consulta Preventiva de Pele', qtd: 12 }
]
</script>
