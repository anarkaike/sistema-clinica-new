<template>
  <div class="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center justify-between w-full pr-4">
    <span>{{ $t('users.workingHours.title', 'Horários de Trabalho') }}</span>
    
    <AntBadgeWrap v-if="errorCount > 0" :count="errorCount" :offset="[0, 2]">
      <span class="mr-2"></span>
    </AntBadgeWrap>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import AntBadgeWrap from '@/components/ui/AntBadgeWrap.vue'
import type { FormErrorsState } from '@/composables/useFormErrors'

// Injetar formErrors (com fallback seguro)
const formErrors = inject<any>('formErrors', null)

// Contagem de erros da aba de horários de trabalho
const errorCount = computed(() => {
  if (!formErrors) return 0
  
  // Erros de horários geralmente vêm da API com prefixo ou campos específicos
  const allErrors = typeof formErrors.getAllErrors === 'function' ? formErrors.getAllErrors() : []
  return allErrors.filter((e: any) => 
    e.field.includes('schedules') || 
    e.field.includes('working_hours') || 
    e.field === 'working_hours_enabled'
  ).length
})
</script>
