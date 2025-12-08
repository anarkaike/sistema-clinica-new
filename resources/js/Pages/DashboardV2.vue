<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Dashboard" subtitle="Visão geral da sua clínica de estética">
        <template #actions>
          <SelectorButton :types="viewTypes" :value="viewType" label="Tipo de Visão" @select="viewType = $event || 'compact'" />
          <PeriodPickerButton v-model="period" />
          <GlobalButton label="Atualizar" icon="RefreshCw" color="neutral" appearance="soft" />
          <GlobalButton label="Gerar Relatório" icon="FileText" color="violet" appearance="solid" />
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Receita Mensal" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCard title="Agendamentos" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
        <StatCard title="por paciente" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard title="NPS" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
        <StatCard title="Confirmados" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
        <StatCard title="No-Show" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
        <StatCard title="Taxa de Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="pontos" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardLine
          title="Evolução de Receita e Agendamentos"
          subtitle="Análise detalhada dos últimos 6 meses"
          legendAlign="center"
          :height="220"
          :options="lineOptions"
          :series="lineSeries"
        />
        <Card title="Próximos aniversariantes" subtitle="Lista de aniversariantes próximos a acontecer" headerIcon="UserPlus">
          <EmptyState title="Não há nada aqui!" description="Nenhum aniversariante neste período" icon="Smile" />
        </Card>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Balanço Financeiro" subtitle="Resumo do balanço financeiro anual">
          <div class="space-y-3">
            <div class="bg-violet-600 text-white rounded-xl p-4">
              <div class="text-xs">Saldo Atual</div>
              <div class="text-2xl font-semibold">R$ 530,00</div>
              <div class="text-[11px] opacity-90">até R$ 530,00 previstos</div>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs">
              <div class="rounded-lg bg-green-50 border border-green-200 p-3">
                <div class="text-green-700 font-medium">Entradas</div>
                <div class="text-green-700">R$ 530,00</div>
                <div class="text-[11px] text-green-700">até R$ 530,00 previstos</div>
              </div>
              <div class="rounded-lg bg-rose-50 border border-rose-200 p-3">
                <div class="text-rose-700 font-medium">Saídas</div>
                <div class="text-rose-700">-R$ 0,00</div>
                <div class="text-[11px] text-rose-700">até R$ 0,00 previstos</div>
              </div>
            </div>
          </div>
        </Card>
        <ChartCardLine
          title="Fluxo de caixa"
          subtitle="Resumo do fluxo do caixa anual"
          legendAlign="center"
          :height="240"
          :options="cashflowOptions"
          :series="cashflowSeries"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardDonut title="Procedimentos Mais Realizados" subtitle="Análise detalhada por tipo de procedimento" legendPosition="right" :height="220" :options="donutOptions" :series="donutSeries" />
        <ChartCardBar title="Agendamentos da Semana" subtitle="Análise detalhada de comparecimento" legendAlign="center" :height="240" :options="barOptions" :series="barSeries" />
      </div>

      <Card title="Últimos atendimentos">
        <template #title>
          <div class="flex flex-col">
            <span class="text-sm font-semibold">Últimos atendimentos</span>
            <span class="text-xs text-neutral-500 font-normal">Acompanhe status e valores de cada atendimento</span>
          </div>
        </template>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <StatCard title="Confirmados" :value="53" format="number" icon="CheckCircle" :iconBg="false" iconColor="text-green-600" variantStyle="solid" footerBadgeText="R$ 390,00" footerBadgeColor="green" />
          <StatCard title="Pendentes" :value="26" format="number" icon="Clock" :iconBg="false" iconColor="text-amber-600" variantStyle="solid" footerBadgeText="R$ 200,00" footerBadgeColor="amber" />
          <StatCard title="Cancelados" :value="25" format="number" icon="Ban" :iconBg="false" iconColor="text-rose-600" variantStyle="solid" footerBadgeText="R$ 0,00" footerBadgeColor="rose" />
          <StatCard title="Reagendados" :value="11" format="number" icon="RotateCcw" :iconBg="false" iconColor="text-violet-600" variantStyle="solid" footerBadgeText="R$ 0,00" footerBadgeColor="violet" />
        </div>
      </Card>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import StatCard from '@components/ui/StatCard.vue'
import Card from '@components/ui/Card.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import EmptyState from '@components/ui/EmptyState.vue'
import SelectorButton from '@components/ui/buttons/SelectorButton.vue'
import dayjs from 'dayjs'
import { ref } from 'vue'

const viewTypes = [
  { label: 'Visão Completa', value: 'full' },
  { label: 'Visão Compacta', value: 'compact' }
]
const viewType = ref('compact')

const period = ref({ start: dayjs().subtract(29,'day').startOf('day').toDate(), end: dayjs().endOf('day').toDate(), key: 'ult_30' })

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jun','jul','ago','set','out','nov'] } }
const lineSeries = [ { name: 'Receita', data: [0,0,0,1200,4500,4800] }, { name: 'Agendamentos', data: [0,0,0,40,80,90] } ]

const cashflowOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['jul','ago','set','out','nov','dez'] } }
const cashflowSeries = [ { name: 'Entradas', data: [0,0,0,5000,0,600] }, { name: 'Saídas', data: [0,0,0,200,200,0] }, { name: 'Saldo', data: [0,0,0,4800,4800,6000] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: ['Desconhecido','Desconhecido','Desconhecido','Desconhecido','Desconhecido'], legend: { position: 'bottom' } }
const donutSeries = [16,15,15,14,12]

const barOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] } }
const barSeries = [ { name: 'Confirmados', data: [3,5,2,6,3,4,5] }, { name: 'No-Show', data: [1,1,0,1,0,1,0] }, { name: 'Pendentes', data: [2,3,1,2,2,1,3] } ]
</script>
