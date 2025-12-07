<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Métricas Operacionais" subtitle="Acompanhe o desempenho operacional da sua clínica">
        <template #actions>
          <PeriodPickerButton v-model="period" />
          <GlobalButton label="Atualizar" icon="RefreshCcw" color="blue" appearance="solid" @click="refresh" />
          <GlobalButton label="Gerar Relatório" icon="FileText" color="violet" appearance="solid" @click="generateReport" />
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Agendamentos Totais" :value="0" format="number" :delta="0.0" icon="Calendar" variant="default" variantStyle="soft" />
        <StatCard title="Taxa de Confirmação" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="'p.p. vs semana anterior'" icon="CheckCircle" variant="green" variantStyle="soft" />
        <StatCard title="Taxa de No-Show" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="'p.p. vs semana anterior'" invert icon="XOctagon" variant="amber" variantStyle="soft" />
        <StatCard title="Reagendamentos" :value="0" format="number" :delta="0.0" icon="RotateCcw" variant="violet" variantStyle="soft" />
        <StatCard title="Cancelamentos" :value="0" format="number" :delta="0.0" icon="CircleX" variant="rose" variantStyle="soft" />
        <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="green" variantStyle="soft" />
        <StatCard title="Taxa de Ocupação" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="'p.p. vs semana anterior'" icon="TrendingUp" variant="blue" variantStyle="soft" />
        <StatCard title="Tempo Médio/Consulta" :value="0" format="number" :delta="0.0" icon="Timer" variant="violet" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardArea
          title="Evolução Semanal"
          subtitle="Acompanhamento de agendamentos por semana"
          legendAlign="center"
          :height="220"
          :options="evolucaoOptions"
          :series="evolucaoSeries"
        />
        <ChartCardBar
          title="Distribuição por Horário"
          subtitle="Agendamentos por horário do dia"
          legendAlign="center"
          :height="240"
          :options="horarioOptions"
          :series="horarioSeries"
        />
      </div>

      <Card>
        <template #title>
          <div class="flex flex-col">
            <span class="text-sm font-semibold">Agendamentos Recentes</span>
          </div>
        </template>
        <div class="flex items-center justify-between">
          <div class="text-sm text-neutral-600 flex items-center gap-2">
            <span>Página {{ page }} de {{ pages }}</span>
            <span>·</span>
            <span>Itens por página:</span>
            <a-select v-model:value="pageSize" size="small" style="width: 80px">
              <a-select-option :value="5">5</a-select-option>
              <a-select-option :value="10">10</a-select-option>
              <a-select-option :value="20">20</a-select-option>
            </a-select>
          </div>
          <Pagination v-model:page="page" :pages="pages" />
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
import ChartCardArea from '../components/charts/ChartCardArea.vue'
import ChartCardBar from '../components/charts/ChartCardBar.vue'
import Pagination from '../components/ui/Pagination.vue'
import GlobalButton from '../components/ui/buttons/GlobalButton.vue'
import PeriodPickerButton from '../components/ui/buttons/PeriodPickerButton.vue'
import Icon from '../components/ui/Icon.vue'
import { ref } from 'vue'
import dayjs from 'dayjs'

const page = ref(1)
const pages = ref(1)
const pageSize = ref(5)

const period = ref({ start: dayjs().startOf('week').toDate(), end: dayjs().endOf('week').toDate(), key: 'semana' })

function refresh(){ /* placeholder para ação de atualização */ }
function generateReport(){ /* placeholder para ação de relatório */ }

const evolucaoOptions = {
  chart: { toolbar: { show: false }, foreColor: '#0f172a' },
  theme: { mode: 'light' },
  xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] },
  colors: ['#22c55e','#3b82f6'],
  stroke: { colors: ['#22c55e','#3b82f6'] }
}
const evolucaoSeries = [
  { name: 'Agendamentos', data: [0,9,6,6,6,6,6] },
  { name: 'Confirmados', data: [0,3,3,3,3,3,3] }
]

const horarioOptions = {
  chart: { toolbar: { show: false }, foreColor: '#0f172a' },
  theme: { mode: 'light' },
  xaxis: { categories: ['8h','9h','10h','11h','12h','13h','14h','15h'] },
  colors: ['#22c55e'],
  fill: { type: 'solid', opacity: 1, colors: ['#22c55e'] },
  stroke: { colors: ['#22c55e'], width: 0 },
  markers: { colors: ['#22c55e'] },
  plotOptions: { bar: { distributed: true } }
}
const horarioSeries = [ {
  name: 'Agendamentos',
  color: 'green-500',
  data: [4,48,6,3,2,1,1,0].map((y, i) => ({ x: ['8h','9h','10h','11h','12h','13h','14h','15h'][i], y, fillColor: '#22c55e', strokeColor: '#22c55e' }))
} ]
</script>
