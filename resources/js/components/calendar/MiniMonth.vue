<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <button class="h-8 w-8 rounded-md bg-transparent text-neutral-700 hover:bg-neutral-100" @click="prevMonth">‹</button>
      <div class="text-sm font-medium">{{ monthLabel }}</div>
      <button class="h-8 w-8 rounded-md bg-transparent text-neutral-700 hover:bg-neutral-100" @click="nextMonth">›</button>
    </div>
    <div class="grid grid-cols-7 gap-1 text-[11px] text-neutral-500">
      <div v-for="d in ['D','S','T','Q','Q','S','S']" :key="d" class="text-center py-1">{{ d }}</div>
    </div>
    <div class="grid grid-cols-7 gap-1">
      <button v-for="cell in cells" :key="cell.key" @click="select(cell.date)" :class="cellClass(cell)" class="h-8 rounded-md text-[12px] relative">
        {{ cell.day }}
        <span v-if="badgeCount(cell.date)>0" class="absolute -right-1 -top-1 min-w-[14px] h-4 px-1 rounded-full bg-blue-600 text-white text-[10px] leading-4 text-center">{{ badgeCount(cell.date) }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
const props = defineProps({ value: { type: Date, default: () => new Date() }, dots: { type: Array, default: () => [] }, counts: { type: Object, default: () => ({}) } })
const emit = defineEmits(['select'])
const cursor = ref(new Date(props.value))

const monthLabel = computed(() => cursor.value.toLocaleDateString('pt-BR', { month:'long', year:'numeric' }))

const cells = computed(() => {
  const start = new Date(cursor.value)
  start.setDate(1)
  const firstDay = (start.getDay()+6)%7 // start week on Monday
  const days = new Date(cursor.value.getFullYear(), cursor.value.getMonth()+1, 0).getDate()
  const arr = []
  for(let i=0;i<firstDay;i++) arr.push({ key:'b'+i, day:'', date:null })
  for(let d=1; d<=days; d++){
    const dt = new Date(cursor.value.getFullYear(), cursor.value.getMonth(), d)
    arr.push({ key:'d'+d, day:d, date:dt })
  }
  return arr
})

function cellClass(cell){
  if(!cell.date) return 'bg-transparent'
  const isToday = sameDate(cell.date, new Date())
  const isSel = sameDate(cell.date, props.value)
  return [
    'bg-transparent hover:bg-neutral-100 text-neutral-700',
    isToday ? 'ring-1 ring-violet-400' : '',
    isSel ? 'bg-violet-600 text-white hover:bg-violet-600' : ''
  ].join(' ')
}

function sameDate(a,b){ return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate() }
function select(d){ if(d){ emit('select', d) } }
function prevMonth(){ const d=new Date(cursor.value); d.setMonth(d.getMonth()-1); cursor.value=d }
function nextMonth(){ const d=new Date(cursor.value); d.setMonth(d.getMonth()+1); cursor.value=d }
function hasDot(date){
  if(!date) return false
  const key = date.toISOString().slice(0,10)
  return props.dots.includes(key)
}

function badgeCount(date){
  if(!date) return 0
  const key = date.toISOString().slice(0,10)
  return props.counts[key] || 0
}
</script>