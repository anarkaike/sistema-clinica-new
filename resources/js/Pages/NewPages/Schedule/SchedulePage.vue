<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('agenda.title')"
    class="card-container"
    :subtitle="t('agenda.subtitle')"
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
      <FiltersButton :categories="filterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
      <CreateUpdateButton label="Novo Agendamento" />
    </template>
    <template #body-content>
        <div class="!col-span-12 gap-4 grid grid-cols-1 lg:grid-cols-4">
            <div class="lg:col-span-1 space-y-4">
                <Card :actions="true">
                    <template #title>
                    <div class="flex items-center gap-2">
                        <Icon name="Calendar" class="w-4 h-4 text-neutral-700" />
                        <span>{{ t('agenda.calendar') }}</span>
                    </div>
                    </template>
                    <template #actions>
                    <button class="h-8 px-2 rounded-md bg-transparent text-sm text-neutral-700 hover:bg-neutral-100">{{ t('common.today') }}</button>
                    </template>
                    <MiniMonth :value="selectedDate" :dots="eventDots" :counts="dayCounts" @select="onSelectDate" />
                </Card>
                <Card :title="t('agenda.dayOccupancy')">
                    <OccupancyList :date="selectedDate" :items="occupancy" />
                </Card>
                <Card :title="t('agenda.status')">
                    <StatusLegend :stats="statusStats" />
                </Card>
            </div>  

            <div class="lg:col-span-3 space-y-3">
                <div class="flex items-center gap-2">
                  <GlobalButton :appearance="view==='day' ? 'ghost' : 'solid'" :label="t('agenda.viewDay')" :color="view==='day' ? 'ghost' : 'solid'" @click="view='day'" />
                  <GlobalButton :appearance="view==='week' ? 'ghost' : 'solid'" :label="t('agenda.viewWeek')" :color="view==='week' ? 'ghost' : 'solid'" @click="view='week'" />
                  <GlobalButton :appearance="view==='list' ? 'ghost' : 'solid'" :label="t('agenda.viewList')" :color="view==='list' ? 'ghost' : 'solid'" @click="view='list'" /> 
                    <!-- <button :class="view==='day' ? activeTab : ghostTab" @click="view='day'">{{ t('agenda.viewDay') }}</button>
                    <button :class="view==='week' ? activeTab : ghostTab" @click="view='week'">{{ t('agenda.viewWeek') }}</button>
                    <button :class="view==='list' ? activeTab : ghostTab" @click="view='list'">{{ t('agenda.viewList') }}</button> -->
                </div>
                <Card>
                    <ClinicCalendar v-if="view==='week'" :events="filteredEvents" :view="view" :date="selectedDate" :totalsByDay="totalsByDay" />
                    <div v-else></div>
                </Card>
            </div>
        </div>

    </template>
    <template #footer-content></template>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import SearchBar from '@components/ui/SearchBar.vue'
import FilterDropdown from '@components/ui/FilterDropdown.vue'
import { useLookupsByType } from '../../../modules/lookups/data/queries'
import MiniMonth from '@components/calendar/MiniMonth.vue'
import OccupancyList from '@components/calendar/OccupancyList.vue'
import StatusLegend from '@components/calendar/StatusLegend.vue'
import ClinicCalendar from '@components/calendar/ClinicCalendar.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@components/ui/Icon.vue'
import { useLayoutDensity } from '@/composables/layoutDensity'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'
import { useFilterCounts } from '@/Composables/useFilterCounts'

import FiltersButton from '@components/ui/buttons/FiltersButton'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'


const search = ref('')

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

const eventMatches = (event: any, searchTerm: string): boolean => {
  if (!searchTerm) return true;
  const lowerSearchTerm = searchTerm.toLowerCase();
  if (event.title && event.title.toLowerCase().includes(lowerSearchTerm)) return true;
  if (event.extendedProps) {
    if (event.extendedProps.doctor && event.extendedProps.doctor.toLowerCase().includes(lowerSearchTerm)) return true;
    if (event.extendedProps.role && event.extendedProps.role.toLowerCase().includes(lowerSearchTerm)) return true;
    if (event.extendedProps.procedure && event.extendedProps.procedure.toLowerCase().includes(lowerSearchTerm)) return true;
  }
  return false;
};

const defaultMessages: Record<string, string> = {
  'agenda.viewWeek': 'Visualização da Semana',
  'agenda.viewDay': 'Visualização do Dia',
  'agenda.viewList': 'Visualização em Lista',
  'common.today': 'Hoje',
  'agenda.summary': 'Resumo',
  'agenda.status': 'Status',
  'agenda.professional': 'Profissional',
  'agenda.category': 'Categoria',
  'agenda.procedure': 'Procedimento',
  'agenda.period': 'Período',
  'agenda.thisWeek': 'Esta Semana',
  'agenda.thisMonth': 'Este Mês',
  'agenda.searchProfessionals': 'Buscar profissionais',
  'agenda.searchProcedures': 'Buscar procedimentos',
  'agenda.todayPill': 'Hoje'
}
const { t } = useI18n()

const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardLayoutDensity', 'normal')

const selectedDate = ref(new Date())
function onSelectDate(d){ selectedDate.value = d }
const view = ref('week')

const activeTab = 'h-9 px-3 rounded-md bg-blue-600 text-white text-sm'
const ghostTab = 'h-9 px-3 rounded-md bg-transparent text-sm text-neutral-700 hover:bg-neutral-100'

const userFilterCategories = computed(() => ([

  // FILTRO DE PERFIL DE USUÁRIO
  { 
    key:'perfil', icon:'Users', field:'role', label: t('users.filters.profile'), type:'options', 
    searchable:true, searchPlaceholder: t('users.filters.searchProfiles'), selection:'multiple', 
    options:[
      { value:'admin', label: t('users.filters.admin') },
      { value:'operador', label: t('users.filters.operator') },
      { value:'recepcao', label: t('users.filters.reception') }
    ] 
  },

  // FILTRO DE DATA DE CRIAÇÃO
  { 
    key:'criado_em', icon:'Calendar', label: t('users.filters.createdAt'), type:'period', title: t('users.filters.createdPeriod') 
  },

  // FILTRO DE HORA DE ACESSO
  { 
    key:'hora_acesso', icon:'Clock', label: t('users.filters.accessTime'), type:'time_range', title: t('users.filters.accessTimeRange') 
  }
]))

const events = computed(() => [
  { title: 'Paciente Demo', start: isoDate(selectedDate.value,'09:00'), end: isoDate(selectedDate.value,'10:00'), extendedProps:{ status:'confirmado', doctor:'Dra. Alice Marins', role:'Dermatologista', procedure: t('common.procedures.drenagemLinfatica') } },
  { title: 'Dr. Caio Menezes', start: isoDate(selectedDate.value,'11:00'), end: isoDate(selectedDate.value,'12:00'), extendedProps:{ status:'pendente', doctor:'Dra. Demo Profissional', role:'Esteticista', procedure: t('common.procedures.limpezaPele') } },
  { title: 'Dr. Henrique Prado', start: isoDate(selectedDate.value,'15:00'), end: isoDate(selectedDate.value,'15:45'), extendedProps:{ status:'concluido', doctor:'Dra. Manuela Rocha', role:'Podóloga', procedure: t('common.procedures.consultaPreventivaPele') } },
])

const filters = ref({})
const appointmentStatus = useLookupsByType('appointment_status', { idMode: 'value' })

const filterCategories = computed(() => {
  const base = events.value
  const by = (field) => {
    const m = {}
    base.forEach(e => { const k = e.extendedProps?.[field]; if(!k) return; m[k] = (m[k]||0)+1 })
    return Object.entries(m).map(([label,count]) => ({ value: label, label, count }))
  }
  const statusOpts = (appointmentStatus.data?.value || []).map(o => ({
    value: o.value,
    label: o.label,
    count: base.filter(e => e.extendedProps?.status===o.value).length
  }))
  return [
    { key:'resumo', label:t('agenda.summary'), icon:'Filter', type:'summary' },
    { key:'status', label:t('agenda.status'), icon:'Tag', type:'options', options: statusOpts },
    { key:'profissional', label:t('agenda.professional'), icon:'Stethoscope', type:'options', searchable:true, searchPlaceholder:t('agenda.searchProfessionals'), options: by('doctor') },
    { key:'categoria', label:t('agenda.category'), icon:'Shapes', type:'options', options: by('role') },
    { key:'procedimento', label:t('agenda.procedure'), icon:'Sparkles', type:'options', searchable:true, searchPlaceholder:t('agenda.searchProcedures'), options: by('procedure') },
    { key:'periodo', label:t('agenda.period'), icon:'Calendar', type:'options', options:[ { value:'hoje', label:t('common.today') }, { value:'semana', label:t('agenda.thisWeek') }, { value:'mes', label:t('agenda.thisMonth') } ] },
  ]
})

const { filterCounts } = useFilterCounts({
  search,
  filters,
  records: events,
  businessId,
  filterCategories: filterCategories,
  matchFunction: eventMatches
});

const filteredEvents = computed(() => {
  let arr = events.value
  const f = (filters.value || {}) as any
  if (f.status) arr = arr.filter(e => e.extendedProps?.status === f.status)
  if (f.profissional) arr = arr.filter(e => e.extendedProps?.doctor === f.profissional)
  if (f.categoria) arr = arr.filter(e => e.extendedProps?.role === f.categoria)
  if (f.procedimento) arr = arr.filter(e => e.extendedProps?.procedure === f.procedimento)
  if (f.periodo==='hoje') {
    const key = new Date(selectedDate.value).toISOString().slice(0,10)
    arr = arr.filter(e => e.start.slice(0,10)===key)
  }
  if (f.periodo==='semana') {
    const d = new Date(selectedDate.value)
    const start = new Date(d); start.setDate(start.getDate()-((start.getDay()+6)%7))
    const end = new Date(start); end.setDate(end.getDate()+6)
    arr = arr.filter(e => { const t=new Date(e.start); return t>=start && t<=end })
  }
  if (f.periodo==='mes') {
    const d = new Date(selectedDate.value)
    arr = arr.filter(e => { const t=new Date(e.start); return t.getFullYear()===d.getFullYear() && t.getMonth()===d.getMonth() })
  }
  return arr
})

function isoDate(base, time){ const d = new Date(base); const [hh,mm] = time.split(':'); d.setHours(hh,mm||'00',0,0); return d.toISOString() }

const eventDots = computed(() => filteredEvents.value.map(e => e.start.slice(0,10)))

const totalsByDay = computed(() => {
  const map = {}
  filteredEvents.value.forEach(e => {
    const k = e.start.slice(0,10)
    map[k] = map[k] || { count: 0, pill: '' }
    map[k].count++
  })
  const todayKey = new Date(selectedDate.value).toISOString().slice(0,10)
  if (map[todayKey]) map[todayKey].pill = t('agenda.todayPill')
  return map
})

const dayCounts = computed(() => {
  const out = {}
  Object.keys(totalsByDay.value).forEach(k => { out[k] = totalsByDay.value[k].count })
  return out
})

const occupancy = [
  { name:'Dra. Alice Morais', percent:48, hours:'5h / 11h' },
  { name:'Dr. Felipe Ramos', percent:61, hours:'6h / 11h' },
  { name:'Dra. Bianca Azevedo', percent:0, hours:'0h / 11h' },
]
const statusStats = computed(() => {
  const opts = appointmentStatus.data?.value || []
  return opts.map(o => ({
    key: String(o.value),
    label: o.label,
    color: o.color || '#6b7280',
    value: filteredEvents.value.filter(e => e.extendedProps?.status === o.value).length
  }))
})


</script>