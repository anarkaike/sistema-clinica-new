<template>
  <AppShell
    title-icon="Heart"
    :title="t('experience.title')"
    :subtitle="t('experience.subtitle')"
    :useGridLayout="true"
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: '200 agendamentos', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: '150 confirmados', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: '45 no-show', value: 'appointment_no_show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: '5 cancelados', value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
  >
    <template #header-actions>
      <GlobalButton :label="t('experience.actions.feedback')" icon="MessageSquare" color="neutral" appearance="outline" size="md" @click="feedbackOpen = true" />
      <GlobalButton :label="t('experience.actions.npsSurvey')" icon="HeartHandshake" color="violet" appearance="solid" size="md" />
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
      <StatCard :class="cardMiniClass" :title="t('experience.cards.npsScore')" :value="kpiNps" :loading="metricsLoading" format="number" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('experience.deltaSuffix')" icon="HeartHandshake" variant="green" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.returnRate')" :value="kpiReturnRate" :loading="metricsLoading" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('experience.deltaSuffix')" icon="RotateCcw" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.averageRating')" :value="kpiAverageRating" :loading="metricsLoading" format="number" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('experience.deltaSuffix')" icon="Star" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.recommendations')" :value="kpiRecommendations" :loading="metricsLoading" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('experience.deltaSuffix')" icon="ThumbsUp" variant="amber" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.newPatients')" :value="kpiNewPatients" :loading="metricsLoading" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.responseTime')" value="—" format="number" :delta="null" icon="MessagesSquare" variant="green" variantStyle="soft" :footerBadgeText="t('experience.metricsUnavailable')" footerBadgeColor="neutral" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.complaints')" :value="kpiComplaints" :loading="metricsLoading" format="number" :delta="0.0" icon="CircleAlert" variant="violet" variantStyle="soft" />
      <StatCard :class="cardMiniClass" :title="t('experience.cards.loyalty')" :value="69.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="t('experience.deltaSuffix')" icon="Recycling" variant="rose" variantStyle="soft" />

      <ChartCardLine :class="cardMinClass" :title="t('experience.lineTitle')" :subtitle="t('experience.lineSubtitle')" legendAlign="center" :height="220" :options="lineOptions" :series="lineSeries" />
      <ChartCardDonut :class="cardMinClass" :title="t('experience.donutTitle')" :subtitle="t('experience.donutSubtitle')" legendPosition="right" :height="220" :options="donutOptions" :series="donutSeries" />

      <Card :class="cardMinClass" :title="t('experience.categorySatisfaction.title')" :subtitle="t('experience.categorySatisfaction.subtitle')">
        <div class="text-sm text-neutral-600">{{ t('experience.categorySatisfaction.emptyText') }}</div>
        <div class="text-xs text-neutral-500 mt-2">{{ t('experience.categorySatisfaction.linkNote', { path: 'doc/inputs/REPORTS_METRICS_MAPPING.md' }) }}</div>
      </Card>

      <Card :class="cardMaxMaxClass" actions :title="t('experience.recentFeedbacks.title')" :subtitle="t('experience.recentFeedbacks.subtitle')">
        <template #actions>
          <GlobalButton :label="t('experience.seeAll')" color="neutral" appearance="outline" />
        </template>
        <div class="space-y-3">
          <div v-for="it in pagedFeedbacks" :key="it.id" class="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-neutral-100 text-neutral-700 flex items-center justify-center font-semibold">{{ it.initials }}</div>
              <div class="space-y-0.5">
                <div class="text-sm font-medium">{{ t('experience.item.patient') }} <Badge variant="outline">{{ t('experience.badge.procedure') }}</Badge></div>
                <div class="text-xs text-neutral-500">{{ t(it.textKey) }}</div>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-amber-500 flex items-center gap-0.5">
                <Icon name="Star" class="w-4 h-4" />
                <Icon name="Star" class="w-4 h-4" />
                <Icon name="Star" class="w-4 h-4" />
                <Icon name="Star" class="w-4 h-4" />
                <Icon name="Star" class="w-4 h-4" />
              </div>
              <div class="text-xs text-neutral-500">{{ it.date }}</div>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between mt-3">
          <div class="text-xs text-neutral-500">{{ t('pagination.page') }} {{ page }} {{ t('pagination.of') }} {{ pages }} · {{ t('pagination.itemsPerPage') }}
            <select v-model="perPage" class="ml-1 border border-neutral-300 rounded-md text-xs px-1 py-0.5 bg-white">
              <option :value="5">5</option>
              <option :value="10">10</option>
            </select>
          </div>
          <Pagination v-model:page="page" :pages="pages" />
        </div>
      </Card>

      <FeedbackModal v-model:open="feedbackOpen" @saved="onFeedbackSaved" />
    </template>
  </AppShell>
  </template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import StatCard from '@components/ui/StatCard.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import Card from '@components/ui/Card.vue'
import Pagination from '@components/ui/Pagination.vue'
import Badge from '@components/ui/Badge.vue'
import Icon from '@components/ui/Icon.vue'
import { ref, computed, onMounted } from 'vue'
import { useLookupsByType } from '@modules/lookups/data/queries'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity, useGrid } from '@composables/layoutDensity'
import { useExperienceMetrics } from '@composables/useExperienceMetrics'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import FeedbackModal from './components/FeedbackModal.vue'

const feedbackOpen = ref(false)
function onFeedbackSaved(): void {
  loadMetrics()
}

const { metrics, loading: metricsLoading, load: loadMetrics } = useExperienceMetrics()
const kpiNps = computed(() => metrics.value?.nps_score ?? 0)
const kpiReturnRate = computed(() => metrics.value?.return_rate ?? 0)
const kpiAverageRating = computed(() => metrics.value?.average_rating ?? 0)
const kpiRecommendations = computed(() => metrics.value?.recommendations ?? 0)
const kpiNewPatients = computed(() => metrics.value?.new_patients ?? 0)
const kpiComplaints = computed(() => metrics.value?.complaints ?? 0)
onMounted(() => { loadMetrics() })

let t = (k: string, ...args: any[]) => k
let monthsShort = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']
try {
  const ctx = useI18n()
  if (ctx && typeof ctx.t === 'function') t = ctx.t as any
  if (ctx && typeof ctx.tm === 'function') {
    const arr: any = ctx.tm('common.monthsShort')
    if (Array.isArray(arr) && arr.length === 12) monthsShort = arr as string[]
  }
} catch {}

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: monthsShort.slice(6) }, colors: ['#22c55e'] }
const lineSeries = [ { name: 'NPS', data: [0,0,0,0,1,7] } ]

const auth = useAuthStore(pinia)
const patientOrigin = useLookupsByType('patient_origin', { idMode: 'value', enabled: computed(() => auth.isAuthenticated) })
const defaultLabelKeys = ['instagram','events','whatsapp','facebook','google_ads','indication','partnerships']
const defaultCounts: Record<string, number> = {
  instagram: 17,
  events: 12,
  whatsapp: 12,
  facebook: 8,
  google_ads: 9,
  indication: 17,
  partnerships: 25
}
const donutLabels = computed(() => {
  const opts = patientOrigin.data?.value || []
  return opts.length ? opts.map(o => o.label) : defaultLabelKeys.map(k => t(`lookups.patient_origin.${k}`))
})
const donutSeries = computed(() => {
  const opts = patientOrigin.data?.value || []
  if (!opts.length) return [17,12,12,8,9,17,25]
  return opts.map(o => defaultCounts[String(o.value)] ?? 0)
})
const donutOptions = computed(() => ({ chart: { toolbar: { show: false } }, labels: donutLabels.value, legend: { position: 'right' } }))

const page = ref(1)
const perPage = ref(5)
const feedbacks = ref([
  { id: 1, initials: 'P', textKey: 'experience.feedback.sampleExcellentResults', date: '15/01/2026' },
  { id: 2, initials: 'P', textKey: 'experience.feedback.sampleExcellentResults', date: '13/01/2026' },
  { id: 3, initials: 'P', textKey: 'experience.feedback.sampleExcellentResults', date: '08/01/2026' },
  { id: 4, initials: 'P', textKey: 'experience.feedback.sampleExcellentResults', date: '07/01/2026' },
  { id: 5, initials: 'P', textKey: 'experience.feedback.sampleExcellentResults', date: '05/01/2026' },
])
const pages = computed(() => Math.max(1, Math.ceil(feedbacks.value.length / perPage.value)))
const pagedFeedbacks = computed(() => {
  const start = (page.value - 1) * perPage.value
  return feedbacks.value.slice(start, start + perPage.value)
})

const { density: mobileView, toggle: toggleMobileView } = useLayoutDensity('ui:experienceLayoutDensity', 'normal')

const grid = useGrid(mobileView)
const cardMiniClass = grid.cards.mini
const cardMaxMaxClass = grid.cards.maxMax
const cardMinClass = grid.cards.min
</script>
