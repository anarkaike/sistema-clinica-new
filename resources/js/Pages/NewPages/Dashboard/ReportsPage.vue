<template>
  <AppShell
    title-icon="BarChart3"
    :title="t('reports.title')"
    :subtitle="t('reports.subtitle')"
    :useGridLayout="true"
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: '200 agendamentos', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: '150 confirmados', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: '45 no-show', value: 'appointment_no-show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: '5 cancelados', value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
  >
    <template #header-actions>
      <PeriodPickerButton v-model="period" />
      <GlobalButton :label="t('reports.exportPdf')" icon="FileDown" color="violet" appearance="solid" size="md" @click="onExportPdf" />
      <GlobalButton
        :label="mobileView!=='compact' ? t('dashboard.mobile.normal') : t('dashboard.mobile.compact')"
        :icon="mobileView!=='compact' ? 'Rows' : 'Grid2X2'"
        color="neutral"
        appearance="soft"
        size="md"
        @click="toggleMobileView"
        :class="mobileView==='compact' ? '!text-slate-400' : '!text-blue-600'"
      />
    </template>

    <template #body-content>
      <StatCard :class="cardMiniClass" :title="t('reports.cards.totalRevenue')" :value="kpiTotalRevenue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('reports.cards.appointments')" :value="kpiAppointments" :loading="metricsLoading" format="number" :fractionDigits="0" :delta="0.0" icon="CalendarCheck" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('reports.cards.newPatients')" :value="kpiNewPatients" :loading="metricsLoading" format="number" :fractionDigits="0" :delta="0.0" icon="UserPlus" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('reports.cards.averageTicket')" :value="kpiAverageTicket" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="Ticket" variant="amber" variantStyle="soft" />

      <ChartCardArea
        :class="cardMaxClass"
        :title="t('reports.areaTitle')"
        :subtitle="t('reports.areaSubtitle')"
        legendAlign="start"
        :height="260"
        :options="areaOptions"
        :series="areaSeries"
      />
      <ChartCardDonut
        :class="cardMaxClass"
        :title="t('reports.donutTitle')"
        :subtitle="t('reports.donutSubtitle')"
        legendPosition="bottom"
        legendAlign="center"
        :height="260"
        :options="donutOptions"
        :series="donutSeries"
      />

      <Card :class="cardMaxClass" :actions="true" :title="t('reports.topProcedures')" :subtitle="t('reports.topProceduresSubtitle')">
        <div class="space-y-2">
          <div v-for="(p, idx) in topProcedimentos" :key="p.nome" class="flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-200">
            <div class="flex items-center gap-3">
              <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
                <span class="text-xs font-semibold">{{ idx+1 }}</span>
              </div>
              <div class="text-sm">
                <div class="font-medium">{{ p.nome }}</div>
                <div class="text-neutral-600">{{ t('reports.performedCount', { count: p.qtd }) }}</div>
              </div>
            </div>
            <Badge variant="green">{{ t('reports.topBadge') }}</Badge>
          </div>
        </div>
      </Card>

      <ChartCardBar
        :class="cardMaxMaxClass"
        :title="t('reports.barTitle')"
        :subtitle="t('reports.barSubtitle')"
        legendAlign="start"
        :height="300"
        :options="barOptions"
        :series="barSeries"
      />
    </template>
  </AppShell>
  </template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import ChartCardArea from '@components/charts/ChartCardArea.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import Badge from '@components/ui/Badge.vue'
import dayjs from 'dayjs'
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity, gridCols } from '@composables/layoutDensity'
import { useReportsMetrics } from '@composables/useReportsMetrics'
const defaultMessages: Record<string, string> = {
  'reports.title': 'Relatórios',
  'reports.subtitle': 'Análises e exportações',
  'reports.exportPdf': 'Exportar PDF',
  'reports.cards.totalRevenue': 'Receita Total',
  'reports.cards.appointments': 'Agendamentos',
  'reports.cards.newPatients': 'Novos Pacientes',
  'reports.cards.averageTicket': 'Ticket Médio',
  'reports.areaTitle': 'Receita Mensal',
  'reports.areaSubtitle': 'Evolução por mês',
  'reports.donutTitle': 'Procedimentos',
  'reports.donutSubtitle': 'Distribuição de procedimentos',
  'reports.topProcedures': 'Top Procedimentos',
  'reports.topProceduresSubtitle': 'Mais realizados',
  'reports.barTitle': 'Quantidade por Mês',
  'reports.barSubtitle': 'Total mensal'
}
let t = (k: string, args?: Record<string, any>) => defaultMessages[k] || k
let monthsShort: string[] = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
try { 
  const ctx = useI18n(); 
  if (ctx && typeof (ctx as any).t === 'function') t = (ctx as any).t 
  if (ctx && typeof (ctx as any).tm === 'function') {
    const arr = (ctx as any).tm('common.monthsShort') as string[]
    if (Array.isArray(arr) && arr.length === 12) monthsShort = arr
  }
} catch {}

const period = ref({ start: dayjs().startOf('month').toDate(), end: dayjs().endOf('month').toDate(), key: 'mes' })

const { metrics, loading: metricsLoading, load: loadMetrics } = useReportsMetrics()
const kpiTotalRevenue = computed(() => metrics.value?.total_revenue ?? 0)
const kpiAppointments = computed(() => metrics.value?.appointments ?? 0)
const kpiNewPatients = computed(() => metrics.value?.new_patients ?? 0)
const kpiAverageTicket = computed(() => metrics.value?.average_ticket ?? 0)

onMounted(() => { loadMetrics() })

function onExportPdf(){
  window.print()
}

const areaOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: monthsShort.slice(6) }, colors: ['#3b82f6'] }
const areaSeries = [ { name: t('reports.series.revenue'), data: [0,0,0,2400,4800,300] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: [t('reports.procedures.modeladora360'), t('reports.procedures.limpezaPele'), t('reports.procedures.massagemRelaxante'), t('reports.procedures.drenagemLinfatica'), t('reports.procedures.consultaPreventiva')], legend: { position: 'bottom' } }
const donutSeries = [16,15,16,14,12]

const barOptions = {
  chart: { toolbar: { show: false } },
  xaxis: { categories: monthsShort.slice(6) },
  colors: ['#3b82f6']
}
const barSeries = [ { name: t('reports.series.sessions'), data: [0,0,0,0,0,130] } ]

const topProcedimentos = [
  { nome: t('reports.procedures.modeladora360'), qtd: 16 },
  { nome: t('reports.procedures.limpezaPele'), qtd: 15 },
  { nome: t('reports.procedures.massagemRelaxante'), qtd: 16 },
  { nome: t('reports.procedures.drenagemLinfatica'), qtd: 14 },
  { nome: t('reports.procedures.consultaPreventiva'), qtd: 12 }
]

const { density: mobileView, toggle: toggleMobileView } = useLayoutDensity('ui:reportsLayoutDensity', 'normal')


const cardMiniClass = gridCols(mobileView, 'card-mini')
const cardMaxClass = gridCols(mobileView, 'card-max')
const cardMaxMaxClass = gridCols(mobileView, 'card-max-max')
const cardMinClass = gridCols(mobileView, 'card-min')
</script>
