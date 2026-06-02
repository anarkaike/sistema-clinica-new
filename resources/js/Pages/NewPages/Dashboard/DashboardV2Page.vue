<template>
  <AppShell
    title-icon="LayoutDashboardV2"
    :title="t('dashboard.title')"
    :subtitle="t('dashboard.subtitle')"
    :layoutDensity="mobileView"
    :useGridLayout="true"
    :footerInfos="[
      { label: '200 agendamentos', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: '150 confirmados', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: '45 no-show', value: 'appointment_no_show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: '5 cancelados', value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]  
    "
  >
    <template #header-actions>
      <PeriodPickerButton v-model="period" />
      <GlobalButton :label="t('common.update')" icon="RefreshCw" size="md" :loading="metricsLoading" @click="loadMetrics" />
      <GlobalButton :label="t('common.generateReport')" icon="FileDown" color="violet" appearance="solid" size="md" />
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

      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.monthlyRevenue')" :value="kpiRevenue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.appointments')" :value="kpiAppointments" :loading="metricsLoading" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboardV2.perPatient')" :value="kpiAverageTicket" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.nps')" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pt'" icon="HeartHandshake" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.confirmed')" :value="kpiConfirmed" :loading="metricsLoading" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.noShow')" :value="kpiNoShow" :loading="metricsLoading" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.conversionRate')" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('dashboard.points')" icon="TrendingUp" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('dashboard.cards.activePatients')" :value="kpiActivePatients" :loading="metricsLoading" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
    
      <ChartCardLine
        :class="cardMaxClass"
        :title="t('dashboardV2.lineTitle')"
        :subtitle="t('dashboardV2.lineSubtitle')"
        legendAlign="center"
        :height="220"
        :options="lineOptions"
        :series="lineSeries"
      />
      <Card :class="cardMaxClass" :title="t('dashboardV2.nextBirthdays')" :subtitle="t('dashboardV2.nextBirthdaysSubtitle')" headerIcon="UserPlus">
        <EmptyState :title="t('dashboardV2.emptyTitle')" :description="t('dashboardV2.emptyDesc')" icon="Smile" />
      </Card>

      <Card  :class="cardMinClass" :title="t('dashboardV2.financeBalance')" :subtitle="t('dashboardV2.financeBalanceSubtitle')">
        <Card variant="violet" variantStyle="outline" :title="t('dashboardV2.currentBalance')">
          <div class="text-2xl font-semibold">R$ 530,00</div>
          <div class="text-[11px] opacity-90">{{ t('dashboard.upTo') }} R$ 530,00 {{ t('dashboard.forecast') }}</div>
        </Card>
        <div class="grid grid-cols-2 gap-3 text-xs mt-3">
          <Card variant="green" variantStyle="outline" :title="t('dashboardV2.income')">
            <div>R$ 530,00</div>
            <div class="text-[11px]">{{ t('dashboard.upTo') }} R$ 530,00 {{ t('dashboard.forecast') }}</div>
          </Card>
          <Card variant="red" variantStyle="outline" :title="t('dashboardV2.expenses')">
            <div>-R$ 0,00</div>
            <div class="text-[11px]">{{ t('dashboard.upTo') }} R$ 0,00 {{ t('dashboard.forecast') }}</div>
          </Card>
        </div>
      </Card>
      <ChartCardLine
        :class="cardMaxClass"
        :title="t('dashboardV2.cashflowTitle')"
        :subtitle="t('dashboardV2.cashflowSubtitle')"
        legendAlign="center"
        :height="240"
        :options="cashflowOptions"
        :series="cashflowSeries"
      />

      <ChartCardDonut :class="cardMaxClass" :title="t('dashboardV2.donutTitle')" :subtitle="t('dashboardV2.donutSubtitle')" :legendPosition="donutLegendPosition" :height="220" :options="donutOptions" :series="donutSeries" />
      <ChartCardBar :class="cardMaxClass" :title="t('dashboard.barTitle')" :subtitle="t('dashboard.barSubtitle')" legendAlign="center" :height="240" :options="barOptions" :series="barSeries" />
    
      <Card class="col-span-12" :title="t('dashboardV2.lastAppointments')">
        <template #title>
          <div class="flex flex-col">
            <span class="text-sm font-semibold">{{ t('dashboardV2.lastAppointments') }}</span>
            <span class="text-xs text-neutral-500 font-normal">{{ t('dashboardV2.lastAppointmentsSubtitle') }}</span>
          </div>
        </template>
        <div class="grid grid-cols-12 gap-3">
          <StatCard :class="cardMiniClass" :title="t('dashboard.cards.confirmed')" :value="53" format="number" icon="CheckCircle" :iconBg="false" variant="green" appearance="solid" footerBadgeText="R$ 390,00" footerBadgeColor="green" />
          <StatCard :class="cardMiniClass":title="t('dashboard.cards.pending')" :value="26" format="number" icon="Clock" :iconBg="false" variant="amber" appearance="solid" footerBadgeText="R$ 200,00" footerBadgeColor="amber" />
          <StatCard :class="cardMiniClass" :title="t('dashboard.cards.cancelled')" :value="25" format="number" icon="Ban" :iconBg="false" variant="rose" appearance="solid" footerBadgeText="R$ 0,00" footerBadgeColor="rose" />
          <StatCard :class="cardMiniClass" :title="t('dashboard.cards.rescheduled')" :value="11" format="number" icon="RotateCcw" :iconBg="false" variant="violet" appearance="solid" footerBadgeText="R$ 0,00" footerBadgeColor="violet" />
        </div>
      </Card>
    </template>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import StatCard from '@components/ui/StatCard.vue'
import Card from '@components/ui/Card.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import EmptyState from '@components/ui/EmptyState.vue'
import dayjs from 'dayjs'
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLayoutDensity, useGrid } from '@composables/layoutDensity'
import { useDashboardMetrics } from '@composables/useDashboardMetrics'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const { metrics, loading: metricsLoading, load: loadMetrics } = useDashboardMetrics()
const kpiRevenue = computed(() => metrics.value?.revenue ?? 0)
const kpiAppointments = computed(() => metrics.value?.appointments ?? 0)
const kpiAverageTicket = computed(() => metrics.value?.average_ticket ?? 0)
const kpiConfirmed = computed(() => metrics.value?.appointments_confirmed ?? 0)
const kpiNoShow = computed(() => metrics.value?.appointments_no_show ?? 0)
const kpiActivePatients = computed(() => metrics.value?.active_patients ?? 0)

const period = ref({ start: dayjs().subtract(29,'day').startOf('day').toDate(), end: dayjs().endOf('day').toDate(), key: 'ult_30' })
const isMobile = ref(false)
const checkMobile = () => isMobile.value = window.innerWidth < 768
const donutLegendPosition = computed(() => (isMobile.value ? 'bottom' : 'right'))

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  loadMetrics()
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

let monthsShort = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const arr = ctx.tm('common.monthsShort')
    if (Array.isArray(arr) && arr.length === 12) monthsShort = arr
  }
} catch {}

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: monthsShort.slice(5,11) } }
const lineSeries = [ { name: t('dashboard.cards.monthlyRevenue'), data: [0,0,0,1200,4500,4800] }, { name: t('dashboard.cards.appointments'), data: [0,0,0,40,80,90] } ]

const cashflowOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: monthsShort.slice(6) } }
const cashflowSeries = [ { name: t('common.finance.income'), data: [0,0,0,5000,0,600] }, { name: t('common.finance.expenses'), data: [0,0,0,200,200,0] }, { name: t('common.finance.balance'), data: [0,0,0,4800,4800,6000] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: [t('dashboardV2.unknown'),t('dashboardV2.unknown'),t('dashboardV2.unknown'),t('dashboardV2.unknown'),t('dashboardV2.unknown')], legend: { position: 'bottom' } }
const donutSeries = [16,15,15,14,12]

let weekdaysShort = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const arr = ctx.tm('common.weekdaysShort')
    if (Array.isArray(arr) && arr.length === 7) weekdaysShort = arr
  }
} catch {}

const barOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: weekdaysShort } }
const barSeries = [ { name: t('common.statusLabels.confirmed'), data: [3,5,2,6,3,4,5] }, { name: t('common.statusLabels.noShow'), data: [1,1,0,1,0,1,0] }, { name: t('common.statusLabels.pending'), data: [2,3,1,2,2,1,3] } ]

const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardV2LayoutDensity', 'normal')
const grid = useGrid(mobileView)
const toggleMobileView = toggle
const cardMiniClass = grid.cards.mini
const cardMaxClass = grid.cards.max
const cardMinClass = grid.cards.min
</script>
