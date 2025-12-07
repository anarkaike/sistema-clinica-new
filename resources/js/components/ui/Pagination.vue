<template>
  <div class="flex items-center gap-2">
    <button class="w-8 h-8 rounded-md border border-neutral-200 bg-white flex items-center justify-center" @click="goTo(1)" aria-label="Primeira">«</button>
    <button class="w-8 h-8 rounded-md border border-neutral-200 bg-white flex items-center justify-center" @click="goTo(page-1)" :disabled="page<=1" aria-label="Anterior">‹</button>
    <button v-for="it in items" :key="it.key" @click="typeof it.page==='number' && goTo(it.page)" :disabled="it.page==='ellipsis'" :class="['w-8 h-8 rounded-full border flex items-center justify-center text-sm', it.page===page ? 'bg-blue-600 text-white border-blue-600' : 'border-neutral-200 bg-white text-neutral-700', it.page==='ellipsis' ? 'cursor-default text-neutral-400' : '']">
      <span v-if="it.page==='ellipsis'">…</span>
      <span v-else>{{ it.page }}</span>
    </button>
    <button class="w-8 h-8 rounded-md border border-neutral-200 bg-white flex items-center justify-center" @click="goTo(page+1)" :disabled="page>=pages" aria-label="Próxima">›</button>
    <button class="w-8 h-8 rounded-md border border-neutral-200 bg-white flex items-center justify-center" @click="goTo(pages)" aria-label="Última">»</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ page: { type: Number, default: 1 }, pages: { type: Number, default: 1 } })
const emit = defineEmits(['update:page'])

const goTo = (p) => {
  if (typeof p !== 'number') return
  if (p < 1 || p > props.pages) return
  emit('update:page', p)
}

const items = computed(() => {
  const p = props.page
  const total = props.pages
  const out = []
  const push = (val) => out.push({ key: `${val}-${out.length}`, page: val })
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
  const base = new Set([1, 2, total - 1, total])
  range(Math.max(1, p - 1), Math.min(total, p + 1)).forEach((x) => base.add(x))
  let prev = 0
  Array.from(base).sort((a, b) => a - b).forEach((num) => {
    if (prev && num - prev > 1) push('ellipsis')
    push(num)
    prev = num
  })
  return out
})
</script>