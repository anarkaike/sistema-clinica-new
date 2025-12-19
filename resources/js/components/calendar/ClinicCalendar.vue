<template>
  <div class="bg-white rounded-lg border border-neutral-200 shadow-sm p-2">
    <FullCalendar :options="options" />
  </div>
</template>

<script setup>
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'
import { useLocaleStore } from '../../stores/locale'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({ events: { type: Array, default: () => [] }, view: { type: String, default:'week' }, date: { type: Date, default: () => new Date() }, totalsByDay: { type: Object, default: () => ({}) } })

const localeStore = useLocaleStore()
const { t } = useI18n()
const fcLocale = computed(() => localeStore.locale === 'pt-BR' ? 'pt-br' : 'en')
const options = computed(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
  initialView: props.view==='day' ? 'timeGridDay' : props.view==='list' ? 'listWeek' : 'timeGridWeek',
  headerToolbar: { left: 'prev,next today', center: 'title', right: 'timeGridDay,timeGridTwoDay,timeGridFourDay,timeGridWeek,dayGridMonth,listWeek' },
  height: 'auto',
  slotDuration: '00:30:00',
  buttonText: {
    today:    'Hoje',
    month:    'Mês',
    week:     'Semana',
    day:      'Dia',
    list:     'Lista'
  },
  views: {
    timeGridFourDay: {
      type: 'timeGrid',
      duration: { days: 4 },
      buttonText: '4 dias'
    },
    timeGridTwoDay: {
      type: 'timeGrid',
      duration: { days: 2 },
      buttonText: '2 dias'
    }
  },
  allDaySlot: false,
  locale: fcLocale.value,
  events: props.events,
  eventColor: '#ffffff',
  eventTextColor: '#0a0a0a',
  businessHours: { daysOfWeek: [1,2,3,4,5,6], startTime: '08:00', endTime: '20:30' },
  slotMinTime: '08:00:00',
  slotMaxTime: '20:30:00',
  nowIndicator: true,
  dayHeaderFormat: { weekday: 'long' },
  initialDate: props.date,
  dayHeaderContent(arg){
    const key = arg.date.toISOString().slice(0,10)
    const info = props.totalsByDay[key] || { count: 0, pill: '' }
    const dayNum = arg.date.toLocaleDateString(localeStore.locale, { day:'2-digit' })
    const pill = info.pill || ''
    const sub = t('agenda.recentAppointmentsCount', { count: info.count })
    return { html: `<div class="hdr"><div class="hdr-title-num">${dayNum}</div>${pill?`<div class=\"hdr-pill\">${pill}</div>`:''}<div class="hdr-sub">${sub}</div></div>` }
  },
  eventClassNames: arg => {
    const s = arg.event.extendedProps?.status
    const cls = ['evt-card']
    if (s==='confirmado') cls.push('evt-confirmado')
    else if (s==='pendente') cls.push('evt-pendente')
    else if (s==='cancelado') cls.push('evt-cancelado')
    else if (s==='concluido') cls.push('evt-concluido')
    return cls
  },
  eventContent: arg => {
    const e = arg.event
    const ext = e.extendedProps || {}
    const time = `${arg.timeText}`
    const title = e.title || ''
    const doctor = ext.doctor || ''
    const role = ext.role || ''
    const proc = ext.procedure || ''
    return { html: `
      <div class="evt-wrap">
        <div class="evt-time">${time}</div>
        <div class="evt-title">${title}</div>
        ${doctor?`<div class=\"evt-strong\">${doctor}</div>`:''}
        ${role?`<div class=\"evt-muted\">${role}</div>`:''}
        ${proc?`<div class=\"evt-muted\">${proc}</div>`:''}
      </div>
    ` }
  }
}))
</script>
