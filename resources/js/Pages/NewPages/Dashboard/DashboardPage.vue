<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('dashboard.title')"
    :subtitle="t('dashboard.subtitle')"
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
      <GlobalButton :label="t('common.update')" icon="RefreshCw" size="md" :loading="metricsLoading" @click="loadMetrics" />
      <GlobalButton :label="t('common.generateReport')" icon="FileDown" color="violet" appearance="solid" size="md" />
      <DensityPopoverButton />
    </template>
    <template #body-content>
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.monthlyRevenue')" :value="kpiRevenue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.appointments')" :value="kpiAppointments" :loading="metricsLoading" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.averageTicket')" :value="kpiAverageTicket" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.nps')" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pt'" icon="HeartHandshake" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.confirmed')" :value="kpiConfirmed" :loading="metricsLoading" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.noShow')" :value="kpiNoShow" :loading="metricsLoading" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.conversionRate')" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="'pt'" icon="TrendingUp" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.activePatients')" :value="kpiActivePatients" :loading="metricsLoading" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />

      <ChartCardLine :class="cardMinMaxClass" :title="t('dashboard.lineTitle')" :subtitle="t('dashboard.lineSubtitle')" legendAlign="center" :height="220" :options="lineOptions" :series="lineSeries" />
      <ChartCardDonut :class="cardMinClass" :title="t('dashboard.donutTitle')" :subtitle="t('dashboard.donutSubtitle')" :legendPosition="donutLegendPosition" :height="220" :options="donutOptions" :series="donutSeries" />

      <ChartCardBar :class="cardMaxMaxClass" :title="t('dashboard.barTitle')" :subtitle="t('dashboard.barSubtitle')" legendAlign="center" :height="240" :options="barOptions" :series="barSeries" />
    </template>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import StatCard from '@components/ui/StatCard.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'

import { usePage } from '@inertiajs/vue3'
import { useAuthStore } from '@stores/auth'
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDensityProvider, useDensityClasses, gridCols, useGridCards } from '@composables/layoutDensity'
import { useDashboardMetrics } from '@composables/useDashboardMetrics'
import DensityPopoverButton from '@components/ui/density/DensityPopoverButton.vue'

const defaultMessages: Record<string, string> = {
  'dashboard.title': 'Dashboard',
  'dashboard.subtitle': 'Visão geral de desempenho',
  'common.update': 'Atualizar',
  'common.generateReport': 'Gerar Relatório',
  'dashboard.cards.monthlyRevenue': 'Receita Mensal',
  'dashboard.cards.appointments': 'Agendamentos',
  'dashboard.cards.averageTicket': 'Ticket Médio',
  'dashboard.cards.nps': 'NPS',
  'dashboard.cards.confirmed': 'Confirmados',
  'dashboard.cards.noShow': 'No-Show',
  'dashboard.cards.conversionRate': 'Taxa de Conversão',
  'dashboard.cards.newPatients': 'Novos Pacientes',
  'dashboard.cards.activePatients': 'Pacientes Ativos',
  'dashboard.lineTitle': 'Receitas por Mês',
  'dashboard.lineSubtitle': 'Evolução mensal',
  'dashboard.donutTitle': 'Serviços',
  'dashboard.donutSubtitle': 'Distribuição de serviços',
  'dashboard.barTitle': 'Agendamentos por Dia',
  'dashboard.barSubtitle': 'Confirmados e No-Show',
  'dashboard.mobile.compact': 'Compacto',
  'dashboard.mobile.normal': 'Normal',
  'common.procedures.botox': 'Botox',
  'common.procedures.preenchimento': 'Preenchimento',
  'common.procedures.lipo': 'Lipo',
  'common.procedures.limpeza': 'Limpeza',
  'common.statusLabels.confirmed': 'Confirmados',
  'common.statusLabels.noShow': 'No-Show'
}
let t = (k: string) => defaultMessages[k] || k
try { const ctx = useI18n(); if (ctx && typeof (ctx as any).t === 'function') t = (ctx as any).t } catch {}

const page = usePage()

let monthsShort = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
let weekdaysShort = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const m = ctx.tm('common.monthsShort') as string[]
    if (Array.isArray(m) && m.length === 12) monthsShort = m
    const w = ctx.tm('common.weekdaysShort') as string[]
    if (Array.isArray(w) && w.length === 7) weekdaysShort = w
  }
} catch {}

const lineOptions = {
  chart: { toolbar: { show: false } },
  stroke: { curve: 'smooth' },
  fill: { type: 'solid', opacity: 0.25 },
  colors: ['#3b82f6'],
  xaxis: { categories: monthsShort.slice(5,11) }
}
const lineSeries = [ { name: t('dashboard.cards.monthlyRevenue'), data: [0,0,0,1200,4500,4800] } ]
const donutOptions = { chart: { toolbar: { show: false } }, labels: [t('common.procedures.botox'), t('common.procedures.preenchimento'), t('common.procedures.lipo'), t('common.procedures.limpeza')], legend: { position: 'bottom' } }
const donutSeries = [44, 55, 13, 33]
const barOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: weekdaysShort }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: t('common.statusLabels.confirmed'), data: [0,4,2,5,3,1,5] }, { name: t('common.statusLabels.noShow'), data: [0,1,0,1,0,1,0] } ]

const period = ref({ start: null, end: null, key: 'custom' })

const isMobile = ref(false)
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}
const donutLegendPosition = computed(() => (isMobile.value ? 'bottom' : 'bottom'))

const controller = useDensityProvider('ui:dashboardLayoutDensity', 'auto')
const mobileView = controller.density

const { metrics, loading: metricsLoading, load: loadMetrics } = useDashboardMetrics()
const kpiRevenue = computed(() => metrics.value?.revenue ?? 0)
const kpiAppointments = computed(() => metrics.value?.appointments ?? 0)
const kpiAverageTicket = computed(() => metrics.value?.average_ticket ?? 0)
const kpiConfirmed = computed(() => metrics.value?.appointments_confirmed ?? 0)
const kpiNoShow = computed(() => metrics.value?.appointments_no_show ?? 0)
const kpiActivePatients = computed(() => metrics.value?.active_patients ?? 0)

const cards = useGridCards(mobileView)
const cardMiniClass = cards.mini
const cardMaxClass = cards.max
const cardMaxMaxClass = cards.maxMax
const cardMinClass = cards.min
const cardMinMaxClass = cards.minMax



onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  loadMetrics()
})
onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>
