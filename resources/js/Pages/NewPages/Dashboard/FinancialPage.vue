<template>
  <AppShell
    title-icon="DollarSign"
    :title="t('finance.title')"
    :subtitle="t('finance.subtitle')"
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
      <StatCard :class="cardMiniClass" :title="t('finance.cards.totalRevenue')" :value="kpiTotalRevenue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.recurringRevenue')" :value="kpiRecurringRevenue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="Repeat" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.averageTicket')" :value="kpiAverageTicket" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.growth')" :value="kpiGrowth" :loading="metricsLoading" format="percent" :fractionDigits="1" :delta="0.0" icon="TrendingUp" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.newRevenue')" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="Sparkles" variant="blue" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.conversion')" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" icon="Gauge" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.pendingValue')" :value="kpiPendingValue" :loading="metricsLoading" format="currency" :fractionDigits="0" :delta="0.0" icon="Wallet" variant="cyan" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('finance.cards.profitMargin')" :value="t('common.unavailable')" format="number" :delta="0.0" icon="Percent" variant="amber" variantStyle="soft" />

      <ChartCardArea
        :class="cardMaxMaxClass"
        :title="t('finance.areaTitle')"
        :subtitle="t('finance.areaSubtitle')"
        legendAlign="start"
        :height="260"
        :options="areaOptions"
        :series="areaSeries"
      />
      <ChartCardDonut
        :class="cardMaxMaxClass"
        :title="t('finance.donutTitle')"
        :subtitle="t('finance.donutSubtitle')"
        legendPosition="right"
        legendAlign="center"
        :height="260"
        :options="donutOptions"
        :series="donutSeries"
      />

      <ChartCardBar
        :class="cardMaxMaxClass"
        :title="t('finance.barTitle')"
        :subtitle="t('finance.barSubtitle')"
        legendAlign="start"
        :height="300"
        :options="barOptions"
        :series="barSeries"
      />

      <Card :class="cardMaxMaxClass" :actions="true" :title="t('finance.recentTransactions')" :subtitle="t('finance.recentSubtitle')">
        <template #actions>
          <GlobalButton :label="t('finance.seeAll')" color="blue" appearance="ghost" />
        </template>
        <div class="space-y-2">
          <div class="flex items-center justify-between px-3 py-2 rounded-lg border border-neutral-200">
            <div class="flex items-center gap-3">
              <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center">
                <Icon name="UserRound" class="w-4 h-4" />
              </div>
              <div class="text-sm">
                <div class="font-medium">{{ t('finance.patient') }}</div>
                <div class="text-neutral-600">{{ t('common.procedures.limpezaPele') }}</div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="outline">{{ t('finance.paymentMethods.credit_card') }}</Badge>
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
                <div class="font-medium">{{ t('finance.patient') }}</div>
                <div class="text-neutral-600">{{ t('common.procedures.drenagemLinfatica') }}</div>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="green">{{ t('finance.paymentMethods.pix') }}</Badge>
              <div class="text-right">
                <div class="text-sm font-semibold">R$ 220,00</div>
                <div class="text-xs text-neutral-500">2025-12-07</div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </template>
  </AppShell>
  </template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import ChartCardArea from '@components/charts/ChartCardArea.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import Badge from '@components/ui/Badge.vue'
import Icon from '@components/ui/Icon.vue'
import dayjs from 'dayjs'
import { ref, computed, onMounted } from 'vue'
import { useLayoutDensity, gridCols } from '@composables/layoutDensity'
import { useFinancialMetrics } from '@composables/useFinancialMetrics'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const period = ref({ start: dayjs().startOf('month').toDate(), end: dayjs().endOf('month').toDate(), key: 'mes' })

const { metrics, loading: metricsLoading, load: loadMetrics } = useFinancialMetrics()
const kpiTotalRevenue = computed(() => metrics.value?.total_revenue ?? 0)
const kpiRecurringRevenue = computed(() => metrics.value?.recurring_revenue ?? 0)
const kpiAverageTicket = computed(() => metrics.value?.average_ticket ?? 0)
const kpiGrowth = computed(() => metrics.value?.growth ?? 0)
const kpiPendingValue = computed(() => metrics.value?.pending_value ?? 0)

onMounted(() => { loadMetrics() })

let monthsShort = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.tm === 'function') {
    const arr = ctx.tm('common.monthsShort')
    if (Array.isArray(arr) && arr.length === 12) monthsShort = arr
  }
} catch {}

const areaOptions = { chart: { toolbar: { show: false } }, xaxis: { categories: monthsShort.slice(6) }, colors: ['#22c55e','#3b82f6'] }
const areaSeries = [ { name: t('finance.series.recurring'), data: [0,0,0,600,1200,0] }, { name: t('finance.series.new'), data: [0,0,0,1800,4800,0] } ]

const donutOptions = { chart: { toolbar: { show: false } }, labels: [t('finance.paymentMethods.credit_card'), t('finance.paymentMethods.pix')], legend: { position: 'bottom' } }
const donutSeries = [58.5, 41.5]

const barOptions = {
  chart: { toolbar: { show: false } },
  xaxis: { categories: [
    t('common.procedures.drenagemLinfatica'),
    t('common.procedures.massagemRelaxante'),
    t('common.procedures.limpezaPele'),
    t('common.procedures.modeladora360'),
    t('common.procedures.drenagemRedutoraTermoterapia')
  ] },
  yaxis: [
    { title: { text: 'R$' } },
    { opposite: true, title: { text: t('finance.series.sessions') } }
  ],
  colors: ['#3b82f6', '#22c55e']
}
const barSeries = [
  { name: t('finance.series.revenue'), data: [220,180,200,190,180] },
  { name: t('finance.series.sessions'), data: [16,14,15,16,6] }
]

const { density: mobileView, toggle: toggleMobileView } = useLayoutDensity('ui:financeLayoutDensity', 'normal')

const cardMiniClass = gridCols(mobileView, 'card-mini')
const cardMaxClass = gridCols(mobileView, 'card-max')
const cardMaxMaxClass = gridCols(mobileView, 'card-max-max')
const cardMinClass = gridCols(mobileView, 'card-min')
</script>
