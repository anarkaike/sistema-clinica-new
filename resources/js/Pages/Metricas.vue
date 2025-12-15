<template>
  <AppShell
    title-icon="LineChart"
    :title="t('metrics.title')"
    :subtitle="t('metrics.subtitle')"
    :useGridLayout="true"
    :layoutDensity="mobileView"
  >
    <template #header-actions>
      <PeriodPickerButton v-model="period" />
      <GlobalButton :label="t('common.update')" icon="RefreshCcw" size="md" />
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
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.totalAppointments')" :value="0" format="number" :delta="0.0" icon="Calendar" variant="default" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.confirmationRate')" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" icon="CheckCircle" variant="green" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.noShowRate')" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" invert icon="XOctagon" variant="amber" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.reschedules')" :value="0" format="number" :delta="0.0" icon="RotateCcw" variant="violet" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.cancellations')" :value="0" format="number" :delta="0.0" icon="CircleX" variant="rose" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.newPatients')" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="green" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.occupancyRate')" :value="0.0" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('metrics.deltaSuffix')" icon="TrendingUp" variant="blue" variantStyle="soft" />
      <StatCard :class="gridCols(mobileView, 'card-sm')" :title="t('metrics.cards.avgTimePerConsult')" :value="0" format="number" :delta="0.0" icon="Timer" variant="violet" variantStyle="soft" />

      <ChartCardArea
        :class="gridCols(mobileView, 'card-md')"
        :title="t('metrics.areaTitle')"
        :subtitle="t('metrics.areaSubtitle')"
        legendAlign="center"
        :height="220"
        :options="evolucaoOptions"
        :series="evolucaoSeries"
      />
      <ChartCardBar
        :class="gridCols(mobileView, 'card-md')"
        :title="t('metrics.barTitle')"
        :subtitle="t('metrics.barSubtitle')"
        legendAlign="center"
        :height="240"
        :options="horarioOptions"
        :series="horarioSeries"
      />

      <Card :class="gridCols(mobileView, 'card-lg')">
        <template #title>
          <div class="flex flex-col">
            <span class="text-sm font-semibold">{{ t('metrics.recentAppointments') }}</span>
          </div>
        </template>
        <div class="flex items-center justify-between">
          <div class="text-sm text-neutral-600 flex items-center gap-2">
            <span>{{ t('pagination.page') }} {{ page }} {{ t('pagination.of') }} {{ pages }}</span>
            <span>·</span>
            <span>{{ t('pagination.itemsPerPage') }}</span>
            <a-select v-model:value="pageSize" size="small" style="width: 80px">
              <a-select-option :value="5">5</a-select-option>
              <a-select-option :value="10">10</a-select-option>
              <a-select-option :value="20">20</a-select-option>
            </a-select>
          </div>
          <Pagination v-model:page="page" :pages="pages" :pageSize="pageSize" />
        </div>
      </Card>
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
import { ref } from 'vue'
import { useLayoutDensity, gridCols } from '@/composables/layoutDensity'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const page = ref(1)
const pages = ref(1)
const pageSize = ref(5)

const { density: mobileView, toggle: toggleMobileView } = useLayoutDensity('ui:metricsLayoutDensity', 'normal')

const period = ref({ start: dayjs().startOf('week').toDate(), end: dayjs().endOf('week').toDate(), key: 'semana' })

function refresh(){ /* placeholder para ação de atualização */ }
function generateReport(){ /* placeholder para ação de relatório */ }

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
</script>
