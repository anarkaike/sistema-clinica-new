<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">{{ t('agenda.title') }}</h1>
          <div class="text-neutral-500 text-sm">{{ t('agenda.subtitle') }}</div>
        </div>
        <div class="flex items-center gap-2">
          <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm whitespace-nowrap inline-flex items-center">{{ t('agenda.newAppointment') }}</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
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
          <Card>
            <div class="flex items-center gap-2">
              <SearchBar class="flex-1" />
              <FilterDropdown v-model="filters" :categories="filterCategories" />
            </div>
          </Card>
          <div class="flex items-center gap-2">
            <button :class="view==='day' ? activeTab : ghostTab" @click="view='day'">{{ t('agenda.viewDay') }}</button>
            <button :class="view==='week' ? activeTab : ghostTab" @click="view='week'">{{ t('agenda.viewWeek') }}</button>
            <button :class="view==='list' ? activeTab : ghostTab" @click="view='list'">{{ t('agenda.viewList') }}</button>
          </div>
          <Card>
            <ClinicCalendar v-if="view==='week'" :events="filteredEvents" :view="view" :date="selectedDate" :totalsByDay="totalsByDay" />
            <div v-else></div>
          </Card>
        </div>
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import SearchBar from '@components/ui/SearchBar.vue'
import FilterDropdown from '@components/ui/FilterDropdown.vue'
import { useLookupsByType } from '../../modules/lookups/data/queries'
import MiniMonth from '@components/calendar/MiniMonth.vue'
import OccupancyList from '@components/calendar/OccupancyList.vue'
import StatusLegend from '@components/calendar/StatusLegend.vue'
import ClinicCalendar from '@components/calendar/ClinicCalendar.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@components/ui/Icon.vue'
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
let t = (k: string) => defaultMessages[k] || k
try { const ctx = useI18n(); if (ctx && typeof ctx.t === 'function') t = ctx.t as any } catch {}

const selectedDate = ref(new Date())
function onSelectDate(d){ selectedDate.value = d }
const view = ref('week')

const activeTab = 'h-9 px-3 rounded-md bg-blue-600 text-white text-sm'
const ghostTab = 'h-9 px-3 rounded-md bg-transparent text-sm text-neutral-700 hover:bg-neutral-100'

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
