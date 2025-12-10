<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Pacientes</h1>
          <div class="text-neutral-500 text-sm">Gerencie o cadastro e histórico dos seus pacientes</div>
        </div>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">+ Novo Paciente</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Total de Pacientes"><div class="text-2xl font-semibold">{{ metrics.total }}</div></Card>
        <Card title="Pacientes Ativos"><div class="text-2xl font-semibold">{{ metrics.ativos }}</div></Card>
        <Card title="Gasto Total"><div class="text-2xl font-semibold">R$ {{ metrics.gastoTotal.toLocaleString('pt-BR') }}</div></Card>
        <Card title="Gasto Médio"><div class="text-2xl font-semibold">R$ {{ metrics.gastoMedio.toLocaleString('pt-BR') }}</div></Card>
      </div>

      <Tabs :items="tabs" v-model:value="tab" />

      <div class="flex items-center gap-2">
        <input class="flex-1 h-10 rounded-full bg-neutral-100 px-4 text-sm" placeholder="Buscar pacientes por nome, email, telefone..." v-model="q" />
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
        <div>Página 1 de 9 · Itens por página: 5</div>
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

const tabs = [ { label: 'Lista de Pacientes', value: 'lista' }, { label: 'Procedimentos Recentes', value: 'proced' } ]
const tab = ref('lista')
const q = ref('')
const filters = ref({})

const page = usePage()
const patients = page.props.patients || []

const patientOrigin = useLookupsByType('patient_origin', { idMode: 'value' })
const patientFilterCategories = computed(() => ([
  { key:'origem', label:'Origem', icon:'Tag', type:'options', selection:'single', options: patientOrigin.data?.value || [] }
]))
const filtered = computed(() => {
  let arr = (patients || []).filter(p => (p.name||'').toLowerCase().includes(q.value.toLowerCase()) || (p.email||'').toLowerCase().includes(q.value.toLowerCase()))
  const f = filters.value
  if (f?.origem) arr = arr.filter(p => String(p?.origin || '').toLowerCase() === String(f.origem).toLowerCase())
  return arr
})
const metrics = page.props.metrics || { total: (patients||[]).length, ativos: (patients||[]).length, gastoTotal: (patients||[]).reduce((a,b)=>a+(b.spent||0),0), gastoMedio: 0 }
</script>
