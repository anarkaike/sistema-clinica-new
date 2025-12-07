<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Métricas Financeiras" subtitle="Acompanhe o desempenho financeiro da sua clínica">
        <template #actions>
          <a-switch v-model:checked="thisMonth" size="small" />
          <span class="text-sm text-neutral-600">Este Mês</span>
          <PeriodPickerButton v-model="period" />
          <GlobalButton label="Atualizar" icon="RefreshCw" color="neutral" appearance="soft" />
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Faturamento Total" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCard title="Receita Recorrente" :value="0" format="currency" :fractionDigits="0" :delta="0.0" icon="Repeat" variant="green" variantStyle="soft" />
        <StatCard title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard title="Crescimento" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" icon="TrendingUp" variant="green" variantStyle="soft" />
        <StatCard title="Receita Nova" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="Sparkles" variant="blue" variantStyle="soft" />
        <StatCard title="Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" icon="Gauge" variant="violet" variantStyle="soft" />
        <StatCard title="Valor Pendente" :value="0" format="currency" :fractionDigits="0" :delta="0.0" icon="Wallet" variant="cyan" variantStyle="soft" />
        <StatCard title="Margem de Lucro" value="Indisponível" format="number" :delta="0.0" icon="Percent" variant="amber" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardArea
          title="Receita Recorrente vs Nova"
          subtitle="Evolução mensal por tipo"
          legendAlign="start"
          :height="260"
          :options="areaOptions"
          :series="areaSeries"
        />
        <ChartCardDonut
          title="Métodos de Pagamento"
          subtitle="Distribuição por forma de pagamento"
          legendPosition="right"
          legendAlign="center"
          :height="260"
          :options="donutOptions"
          :series="donutSeries"
        />
      </div>

      <ChartCardBar
        title="Receita por Procedimento"
        subtitle="Faturamento e número de sessões por tipo"
        legendAlign="start"
        :height="300"
        :options="barOptions"
        :series="barSeries"
      />

      <Card :actions="true">
        <template #title>
          <div class="flex items-center justify-between w-full">
            <div class="flex flex-col">
              <span class="text-sm font-semibold">Transações Recentes</span>
              <span class="text-xs text-neutral-500 font-normal">Últimas movimentações</span>
            </div>
            <GlobalButton label="Ver Todas" color="neutral" appearance="outline" />
          </div>
        </template>
        <div class="space-y-2">
          <div class="flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-200">
            <div class="flex items-center gap-3">
              <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
                <Icon name="UserRound" class="w-4 h-4" />
              </div>
              <div class="text-sm">
                <div class="font-medium">Paciente</div>
                <div class="text-neutral-600">Limpeza de Pele</div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="outline">credit_card</Badge>
              <div class="text-right">
                <div class="text-sm font-semibold">R$ 310,00</div>
                <div class="text-xs text-neutral-500">2025-12-07</div>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-200">
            <div class="flex items-center gap-3">
              <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
                <Icon name="UserRound" class="w-4 h-4" />
              </div>
              <div class="text-sm">
                <div class="font-medium">Paciente</div>
                <div class="text-neutral-600">Drenagem Linfática</div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="green">pix</Badge>
              <div class="text-right">
                <div class="text-sm font-semibold">R$ 220,00</div>
                <div class="text-xs text-neutral-500">2025-12-07</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </AppShell>
  </template>

<script setup>
import AppShell from '../components/layout/AppShell.vue'
import PageHeader from '../components/layout/PageHeader.vue'
import Card from '../components/ui/Card.vue'
import StatCard from '../components/ui/StatCard.vue'
import GlobalButton from '../components/ui/GlobalButton.vue'
import PeriodPickerButton from '../components/ui/PeriodPickerButton.vue'
import ChartCardArea from '../components/charts/ChartCardArea.vue'
import ChartCardDonut from '../components/charts/ChartCardDonut.vue'
import ChartCardBar from '../components/charts/ChartCardBar.vue'
import Badge from '../components/ui/Badge.vue'
import Icon from '../components/ui/Icon.vue'
import dayjs from 'dayjs'
import { ref } from 'vue'

const thisMonth = ref(true)
const period = ref({ start: dayjs().startOf('month').toDate(), end: dayjs().endOf('month').toDate(), key: 'mes' })

const areaOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#22c55e','#3b82f6'] }
const areaSeries = [ { name: 'Recorrente', data: [0,0,0,600,1200,0] }, { name: 'Nova', data: [0,0,0,1800,4800,0] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: ['credit_card','pix'], legend: { position: 'bottom' } }
const donutSeries = [58.5, 41.5]

const barOptions = {
  chart: { toolbar: { show: false } },
  xaxis: { categories: ['Drenagem Linfática','Massagem Relaxante','Limpeza de Pele','Modeladora 360','Drenagem Redutora com Termoterapia'] },
  yaxis: [
    { title: { text: 'R$' } },
    { opposite: true, title: { text: 'Sessões' } }
  ],
  colors: ['#3b82f6', '#22c55e']
}
const barSeries = [
  { name: 'Faturamento', data: [220,180,200,190,180] },
  { name: 'Sessões', data: [16,14,15,16,6] }
]
</script>
