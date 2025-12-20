<template>
  <div class="relative w-full">
    <Icon name="Search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500" />
    <input 
      v-model="modelSearch" 
      type="text" 
      :placeholder="t('common.searchPlaceholder')" 
      :class="`${search ? 'rounded-[15px]  !rounded-b-none ' : ''}`"
      class="w-full h-10 rounded-[15px] bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-100 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-violet-300" 
    />
    <div v-if="search" class="space-y-2 ctn-busca absolute top-full shadow-md rounded-b-md border !border-slate-200 left-0 w-full bg-white border-top bg-slate-200/90 border-slate-800 p-4">
      <h2 class="!text-bold text-[20px] text-slate-800 dark:text-slate-100">
        {{$t('Ui.SearchBar.heading.resultado_da_busca')}}
        <div class="!text-[15px] text-light text-slate-500">
          {{ search }}
        </div>
      </h2>
      <div class="bg-slate-100 dark:bg-slate-800 p-2 rounded-md">
        {{$t('Commons.text.resultado_1')}}
      </div>
      <div class="bg-slate-100 dark:bg-slate-800 p-2 rounded-md">
        {{$t('Commons.text.resultado_2')}}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import { useI18n } from 'vue-i18n'
import SessionHeader from '../layout/HeaderBar.vue'
const { t } = useI18n()

const props = defineProps({
  search: String,
})

const emit = defineEmits(['update:search'])

const modelSearch = computed({
  get: () => props.search,
  set: (value) => emit('update:search', value),
})
</script>
