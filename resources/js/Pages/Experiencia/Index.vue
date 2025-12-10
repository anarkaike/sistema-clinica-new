<template>
  <AppShell>
    <div class="space-y-6">
      <PageHeader title="Experiência do Paciente" subtitle="Métricas de satisfação e relacionamento com pacientes">
        <template #actions>
          <GlobalButton label="Feedback" icon="MessageSquare" color="neutral" appearance="outline" />
          <GlobalButton label="Pesquisa NPS" icon="HeartHandshake" color="violet" appearance="solid" />
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
        <StatCard title="Taxa de Retorno" :value="69.4" format="percent" :fractionDigits="1" :delta="0.0" deltaSuffix="pontos" icon="RotateCcw" variant="sky" variantStyle="soft" />
        <StatCard title="Avaliação Média" value="4.9/5" format="number" :delta="0.0" deltaSuffix="pontos" icon="Star" variant="violet" variantStyle="soft" />
        <StatCard title="Recomendações" :value="100" format="percent" :fractionDigits="1" :delta="0.0" deltaSuffix="pontos" icon="ThumbsUp" variant="amber" variantStyle="soft" />
        <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
        <StatCard title="Tempo de Resposta" value="—" format="number" :delta="null" icon="MessagesSquare" variant="green" variantStyle="soft" footerBadgeText="métrica indisponível" footerBadgeColor="neutral" />
        <StatCard title="Reclamações" :value="0" format="number" :delta="0.0" icon="CircleAlert" variant="violet" variantStyle="soft" />
        <StatCard title="Fidelização" :value="69.4" format="percent" :fractionDigits="1" :delta="0.0" deltaSuffix="pontos" icon="Recycling" variant="rose" variantStyle="soft" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCardLine title="Evolução do NPS" subtitle="Score NPS mensal de satisfação" legendAlign="center" :height="220" :options="lineOptions" :series="lineSeries" />
        <ChartCardDonut title="Origem dos Pacientes" subtitle="Como os pacientes nos encontram" legendPosition="right" :height="220" :options="donutOptions" :series="donutSeries" />
      </div>

      <Card title="Satisfação por Categoria" subtitle="Distribuição de satisfação por categoria">
        <div class="text-sm text-neutral-600">Estrutura disponível aguardando categorização de feedbacks</div>
        <div class="text-xs text-neutral-500 mt-2">As categorias de satisfação ainda não possuem dados estruturados. Ver estudos em: <code>doc/inputs/REPORTS_METRICS_MAPPING.md</code>.</div>
      </Card>

      <Card actions title="Feedbacks Recentes" subtitle="Últimos feedbacks de satisfação">
        <template #actions>
          <GlobalButton label="Ver Todos" color="neutral" appearance="outline" />
        </template>
        <div class="space-y-3">
          <div v-for="it in pagedFeedbacks" :key="it.id" class="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-neutral-100 text-neutral-700 flex items-center justify-center font-semibold">{{ it.initials }}</div>
              <div class="space-y-0.5">
                <div class="text-sm font-medium">Paciente <Badge variant="outline">Procedimento</Badge></div>
                <div class="text-xs text-neutral-500">{{ it.text }}</div>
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
          <div class="text-xs text-neutral-500">Página {{ page }} de {{ pages }} · Itens por página:
            <select v-model="perPage" class="ml-1 border border-neutral-300 rounded-md text-xs px-1 py-0.5 bg-white">
              <option :value="5">5</option>
              <option :value="10">10</option>
            </select>
          </div>
          <Pagination v-model:page="page" :pages="pages" />
        </div>
      </Card>
    </div>
  </AppShell>
  </template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import StatCard from '@components/ui/StatCard.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import Card from '@components/ui/Card.vue'
import Pagination from '@components/ui/Pagination.vue'
import Badge from '@components/ui/Badge.vue'
import Icon from '@components/ui/Icon.vue'
import { ref, computed } from 'vue'
import { useLookupsByType } from '../../modules/lookups/data/queries'

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#22c55e'] }
const lineSeries = [ { name: 'NPS', data: [0,0,0,0,1,7] } ]

const patientOrigin = useLookupsByType('patient_origin', { idMode: 'value' })
const defaultLabels = ['Instagram','Eventos','WhatsApp','Facebook','Google Ads','Indicações','Parcerias']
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
  return opts.length ? opts.map(o => o.label) : defaultLabels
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
  { id: 1, initials: 'P', text: 'Experiência excelente, resultados perceptíveis.', date: '15/01/2026' },
  { id: 2, initials: 'P', text: 'Experiência excelente, resultados perceptíveis.', date: '13/01/2026' },
  { id: 3, initials: 'P', text: 'Experiência excelente, resultados perceptíveis.', date: '08/01/2026' },
  { id: 4, initials: 'P', text: 'Experiência excelente, resultados perceptíveis.', date: '07/01/2026' },
  { id: 5, initials: 'P', text: 'Experiência excelente, resultados perceptíveis.', date: '05/01/2026' },
])
const pages = computed(() => Math.max(1, Math.ceil(feedbacks.value.length / perPage.value)))
const pagedFeedbacks = computed(() => {
  const start = (page.value - 1) * perPage.value
  return feedbacks.value.slice(start, start + perPage.value)
})
</script>
