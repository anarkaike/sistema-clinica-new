<template>
  <AppShell
    title-icon="LineChart"
    :title="t('metrics.title')"
    :subtitle="t('metrics.subtitle')"
    :useGridLayout="true"
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: t('common.footerStats.appointmentTotal', { count: 200 }), value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: t('common.footerStats.confirmedTotal', { count: 150 }), value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: t('common.footerStats.noShowTotal', { count: 45 }), value: 'appointment_no-show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: t('common.footerStats.canceledTotal', { count: 5 }), value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
  >
    <template #header-actions>
      <PeriodPickerButton v-model="period" />
      <GlobalButton :label="t('common.update')" icon="RefreshCcw" size="md" :loading="metricsLoading" @click="refresh" />
      <GlobalButton :label="t('common.generateReport')" icon="FileText" color="violet" appearance="solid" size="md" />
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
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.totalAppointments')" :value="kpiTotalAppointments" :loading="metricsLoading" format="number" :delta="0.0" icon="Calendar" variant="default" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.confirmationRate')" :value="kpiConfirmationRate" :loading="metricsLoading" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" icon="CheckCircle" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.noShowRate')" :value="kpiNoShowRate" :loading="metricsLoading" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" invert icon="XOctagon" variant="amber" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.reschedules')" :value="kpiReschedules" :loading="metricsLoading" format="number" :delta="0.0" icon="RotateCcw" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.cancellations')" :value="kpiCancellations" :loading="metricsLoading" format="number" :delta="0.0" icon="CircleX" variant="rose" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.newPatients')" :value="kpiNewPatients" :loading="metricsLoading" format="number" :delta="0.0" icon="UserPlus" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.occupancyRate')" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" icon="TrendingUp" variant="blue" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('metrics.cards.avgTimePerConsult')" :value="kpiAvgTime" :loading="metricsLoading" format="number" :fractionDigits="1" :delta="0.0" icon="Timer" variant="violet" variantStyle="soft" />

      <ChartCardArea
        :class="cardMinClass"
        :title="t('metrics.areaTitle')"
        :subtitle="t('metrics.areaSubtitle')"
        legendAlign="center"
        :height="220"
        :options="evolucaoOptions"
        :series="evolucaoSeries"
      />
      <ChartCardBar
        :class="cardMinMaxClass"
        :title="t('metrics.barTitle')"
        :subtitle="t('metrics.barSubtitle')"
        legendAlign="center"
        :height="240"
        :options="horarioOptions"
        :series="horarioSeries"
      />

    </template>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import ChartCardArea from '@components/charts/ChartCardArea.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import Pagination from '@components/ui/Pagination.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import Icon from '@components/ui/Icon.vue'
import { ref, computed, onMounted } from 'vue'
import { useLayoutDensity, gridCols } from '@composables/layoutDensity'
import { useOperationalMetrics } from '@composables/useOperationalMetrics'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const { metrics, loading: metricsLoading, load: loadMetrics } = useOperationalMetrics()
const kpiTotalAppointments = computed(() => metrics.value?.total_appointments ?? 0)
const kpiConfirmationRate = computed(() => metrics.value?.confirmation_rate ?? 0)
const kpiNoShowRate = computed(() => metrics.value?.no_show_rate ?? 0)
const kpiReschedules = computed(() => metrics.value?.reschedules ?? 0)
const kpiCancellations = computed(() => metrics.value?.cancellations ?? 0)
const kpiNewPatients = computed(() => metrics.value?.new_patients ?? 0)
const kpiAvgTime = computed(() => metrics.value?.avg_time_per_consult ?? 0)

const page = ref(1)
const pages = ref(1)
const pageSize = ref(5)

const { density: mobileView, toggle: toggleMobileView } = useLayoutDensity('ui:metricsLayoutDensity', 'normal')

const period = ref({ start: dayjs().startOf('week').toDate(), end: dayjs().endOf('week').toDate(), key: 'semana' })

function refresh(){ loadMetrics() }
function generateReport(){ /* placeholder para ação de relatório */ }

onMounted(() => { loadMetrics() })

let weekdaysShort = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const arr = ctx.tm('common.weekdaysShort')
    if (Array.isArray(arr) && arr.length === 7) weekdaysShort = arr
  }
} catch {}

const evolucaoOptions = {
  chart: { toolbar: { show: false } },
  theme: {},
  xaxis: { categories: weekdaysShort },
  colors: ['#22c55e','#3b82f6'],
  stroke: { colors: ['#22c55e','#3b82f6'] }
}
const evolucaoSeries = [
  { name: t('metrics.series.appointments'), data: [0,9,6,6,6,6,6] },
  { name: t('common.statusLabels.confirmed'), data: [0,3,3,3,3,3,3] }
]

const horarioOptions = {
  chart: { toolbar: { show: false } },
  theme: {},
  xaxis: { categories: ['8h','9h','10h','11h','12h','13h','14h','15h'] },
  colors: ['#22c55e'],
  fill: { type: 'solid', opacity: 1, colors: ['#22c55e'] },
  stroke: { colors: ['#22c55e'], width: 0 },
  markers: { colors: ['#22c55e'] },
  plotOptions: { bar: { distributed: true } }
}
const horarioSeries = [ {
  name: t('metrics.series.appointments'),
  color: 'green-500',
  data: [4,48,6,3,2,1,1,0].map((y, i) => ({ x: ['8h','9h','10h','11h','12h','13h','14h','15h'][i], y, fillColor: '#22c55e', strokeColor: '#22c55e' }))
} ]
const cardMiniClass = gridCols(mobileView, 'card-mini')
const cardMaxClass = gridCols(mobileView, 'card-max')
const cardMinClass = gridCols(mobileView, 'card-min')
const cardMaxMaxClass = gridCols(mobileView, 'card-max-max')
const cardMinMaxClass = gridCols(mobileView, 'card-min-max')
const cardOneUmTercoClass = gridCols(mobileView, 'card-1/3')// em ingles
const cardDoisTercoClass = gridCols(mobileView, 'card-2/3')
</script>
