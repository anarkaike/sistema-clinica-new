<template>
  <Menu as="div" class="relative inline-block text-left">
    <MenuButton class="h-10 px-3 rounded-xl border border-neutral-200 bg-white text-sm flex items-center gap-2">
      <Icon name="Filter" class="w-4 h-4" />
      Filtros
    </MenuButton>
    <MenuItems class="absolute right-0 mt-2 w-[720px] bg-white border border-neutral-200 rounded-2xl shadow-xl focus:outline-none z-50">
      <div class="grid grid-cols-[220px_1px_1fr] h-[360px]">
        <div class="p-3">
          <div class="space-y-1">
            <button v-for="cat in categories" :key="cat.key" @click="active=cat.key"
                    :class="['w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm', active===cat.key ? 'bg-blue-600 text-white' : 'hover:bg-neutral-100']">
              <Icon :name="cat.icon" class="w-4 h-4" />
              <span>{{ cat.label }}</span>
            </button>
          </div>
        </div>
        <div class="bg-neutral-100/60"></div>
        <div class="p-3 overflow-y-auto">
          <div v-if="active==='resumo'" class="h-full flex items-center justify-center text-center text-sm text-neutral-500">
            <div>
              <Icon name="Filter" class="w-8 h-8 mx-auto text-neutral-300" />
              <div class="mt-2 font-medium">Nenhum filtro ativo</div>
              <div class="text-xs">Selecione uma categoria ao lado para começar</div>
            </div>
          </div>
          <div v-else>
            <div class="flex items-center justify-between">
              <div class="text-sm font-semibold">{{ currentCategory?.label }}</div>
            </div>
            <div v-if="currentCategory?.searchable" class="mt-3">
              <div class="relative">
                <Icon name="Search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input type="text" v-model="q" :placeholder="currentCategory.searchPlaceholder || 'Buscar...'" class="w-full h-9 rounded-lg bg-neutral-100 pl-9 pr-3 text-sm outline-none" />
              </div>
            </div>
            <div class="mt-3 space-y-1">
              <button v-for="opt in filteredOptions" :key="opt.value" @click="selectOption(opt)"
                      class="w-full flex items-center justify-between px-2 py-2 rounded-lg hover:bg-neutral-100">
                <div class="flex items-center gap-2">
                  <span class="inline-flex items-center justify-center w-4 h-4 rounded-full border border-blue-500">
                    <span v-if="isActive(opt)" class="w-2 h-2 rounded-full bg-blue-500"></span>
                  </span>
                  <span class="text-sm">{{ opt.label }}</span>
                </div>
                <span v-if="opt.count!==undefined" class="min-w-[28px] h-6 px-2 rounded-full bg-green-500 text-white text-xs font-semibold flex items-center justify-center">{{ opt.count }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </MenuItems>
  </Menu>
</template>

<script setup>
import Icon from './Icon.vue'
import { Menu, MenuButton, MenuItems } from '@headlessui/vue'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  categories: {
    type: Array,
    default: () => ([
      { key:'resumo', label:'Resumo', icon:'Filter', type:'summary' },
      { key:'status', label:'Status', icon:'Tag', type:'options', options:[
        { value:'pendente', label:'Pendente', count:8 },
        { value:'confirmado', label:'Confirmado', count:15 },
        { value:'reagendado', label:'Reagendado', count:2 },
        { value:'concluido', label:'Concluído', count:13 },
        { value:'cancelado', label:'Cancelado', count:4 },
        { value:'no-show', label:'No-Show', count:1 },
      ] },
      { key:'profissional', label:'Profissional', icon:'Stethoscope', type:'options', searchable:true, searchPlaceholder:'Buscar profissionais...', options:[
        { value:'alice', label:'Dra. Alice', count:5 },
        { value:'caio', label:'Dr. Caio', count:3 },
        { value:'manuela', label:'Dra. Manuela', count:4 },
      ] },
      { key:'categoria', label:'Categoria', icon:'Shapes', type:'options', options:[
        { value:'dermato', label:'Dermatologia', count:12 },
        { value:'estetica', label:'Estética', count:9 },
      ] },
      { key:'procedimento', label:'Procedimento', icon:'Sparkles', type:'options', searchable:true, searchPlaceholder:'Buscar procedimentos...', options:[
        { value:'limpeza', label:'Limpeza de Pele', count:24 },
        { value:'botox', label:'Botox', count:8 },
        { value:'drenagem', label:'Drenagem Linfática', count:14 },
      ] },
      { key:'periodo', label:'Período', icon:'Calendar', type:'options', options:[
        { value:'hoje', label:'Hoje' },
        { value:'semana', label:'Esta Semana' },
        { value:'mes', label:'Este Mês' },
      ] },
    ])
  },
  modelValue: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:modelValue'])
const state = ref({ ...props.modelValue })
watch(() => props.modelValue, v => { state.value = { ...v } })

const active = ref('resumo')
const q = ref('')
const currentCategory = computed(() => props.categories.find(c => c.key===active.value))
const filteredOptions = computed(() => {
  const c = currentCategory.value
  if (!c || c.type!=='options') return []
  const opts = c.options || []
  if (!c.searchable || !q.value) return opts
  const s = q.value.toLowerCase()
  return opts.filter(o => (o.label||'').toLowerCase().includes(s))
})

function selectOption(opt){
  const key = active.value
  state.value = { ...state.value, [key]: opt.value }
  emit('update:modelValue', state.value)
}
function isActive(opt){
  return state.value[active.value] === opt.value
}
</script>