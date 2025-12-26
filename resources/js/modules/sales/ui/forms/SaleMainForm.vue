<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField id="image" data-cy="sale-form-image" label="Imagem" type="image" v-model="localForm.image" imageVariant="circle" class="col-span-full flex justify-center" />
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField class="col-span-2" id="name" data-cy="sale-form-name" label="Nome da Venda" type="text" v-model:value="localForm.name" />
        <FormField 
          id="status" 
          data-cy="sale-form-status"
          label="Status" 
          type="select" 
          v-model:value="displayStatus" 
          :options="statusOptions"
        />
        <FormField id="price" data-cy="sale-form-price" label="Preço" type="money" v-model:value="localForm.price" />
      </div>
    </div>
    <div class="md:flex mt-3 gap-3">
      <FormField id="description" data-cy="sale-form-description" label="Descrição" class="row-span-2 flex-auto" type="richtext" v-model:value="localForm.description" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Sale } from '@modules/sales/domain/model'
import { useSaleStatusOptions, useSaleCategoryOptions } from '@modules/sales/data/lookups'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Sale
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Obtém businessId para buscar categorias
const auth = useAuthStore(pinia)
const businessId = computed(() => {
  // Tenta obter business_id de múltiplas fontes (fallback)
  return Number(
    auth?.business?.business_id || 
    auth?.membership?.business_id || 
    auth?.user?.business_id || 
    0
  )
})

// Busca opções de status dinamicamente
const statusQuery = useSaleStatusOptions('value')
const statusOptions = computed(() => {
  // deduplicatedData já é um computed que retorna array, então acessamos .value
  const data = statusQuery.data?.value
  const result = Array.isArray(data) ? data : []
  return result
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})
</script>