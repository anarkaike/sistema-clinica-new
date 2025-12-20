<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">{{ t('patients.title') }}</h1>
          <div class="text-neutral-500 text-sm">{{ t('patients.subtitle') }}</div>
        </div>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">{{ t('patients.createTitle') }}</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card :title="t('patients.metrics.totalPatients')"><div class="text-2xl font-semibold">{{ metrics.total }}</div></Card>
        <Card :title="t('patients.metrics.activePatients')"><div class="text-2xl font-semibold">{{ metrics.ativos }}</div></Card>
        <Card :title="t('patients.metrics.totalSpend')"><div class="text-2xl font-semibold">R$ {{ metrics.gastoTotal.toLocaleString('pt-BR') }}</div></Card>
        <Card :title="t('patients.metrics.averageSpend')"><div class="text-2xl font-semibold">R$ {{ metrics.gastoMedio.toLocaleString('pt-BR') }}</div></Card>
      </div>

      <Tabs :items="tabs" v-model:value="tab" />

      <div class="flex items-center gap-2">
        <input class="flex-1 h-10 rounded-full bg-neutral-100 px-4 text-sm" :placeholder="t('patients.searchPlaceholder')" v-model="q" />
        <FiltersButton :categories="patientFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="pf" />
      </div>

      <ExpandableList :items="filtered" key-field="id">
        <template #row="{ item }">
          <PatientRow :item="item" />
        </template>
        <template #details="{ item }">
          <PatientDetails :item="item" />
        </template>
      </ExpandableList>

      <div class="flex items-center justify-between text-sm text-neutral-600">
        <div>{{ t('pagination.page') }} 1 {{ t('pagination.of') }} 9 · {{ t('pagination.itemsPerPage') }}: 5</div>
      </div>
    </div>
  </AppShell>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import Tabs from '@components/ui/Tabs.vue'
import ExpandableList from '@components/lists/ExpandableList.vue'
import PatientRow from '@components/patients/PatientRow.vue'
import PatientDetails from '@components/patients/PatientDetails.vue'
import { usePage } from '@inertiajs/vue3'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import { useLookupsByType } from '../../modules/lookups/data/queries'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const tabs = [ { label: t('patients.tabs.list'), value: 'lista' }, { label: t('patients.tabs.recentProcedures'), value: 'proced' } ]
const tab = ref('lista')
const q = ref('')
const filters = ref({})

const page = usePage()
const patients = page.props.patients || []

const patientOrigin = useLookupsByType('patient_origin', { idMode: 'value' })
const { t } = useI18n()
const patientFilterCategories = computed(() => ([
  { key:'origem', label: t('patients.filters.origin'), icon:'Tag', type:'options', selection:'single', options: patientOrigin.data?.value || [] }
]))
const filtered = computed(() => {
  let arr = (patients || []).filter(p => (p.name||'').toLowerCase().includes(q.value.toLowerCase()) || (p.email||'').toLowerCase().includes(q.value.toLowerCase()))
  const f = filters.value
  if (f?.origem) arr = arr.filter(p => String(p?.origin || '').toLowerCase() === String(f.origem).toLowerCase())
  return arr
})
const metrics = page.props.metrics || { total: (patients||[]).length, ativos: (patients||[]).length, gastoTotal: (patients||[]).reduce((a,b)=>a+(b.spent||0),0), gastoMedio: 0 }
</script>
