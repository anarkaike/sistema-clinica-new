<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField id="image" data-cy="service-form-image" label="Imagem" type="image" v-model="localForm.image" imageVariant="circle" class="col-span-full flex justify-center" />
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField class="col-span-2" id="name" data-cy="service-form-name" label="Nome do Procedimento" type="text" v-model:value="localForm.name" />
        <FormField id="duration" data-cy="service-form-duration" label="Duração (em minutos)" type="number" v-model:value="(localForm.duration_minutes ?? undefined)" />
        <FormField 
          id="status" 
          data-cy="service-form-status"
          label="Status" 
          type="select" 
          v-model:value="displayStatus" 
          :options="statusOptions"
        />
        <FormField id="price" data-cy="service-form-price" label="Preço" type="money" v-model:value="(localForm.price ?? undefined)" />
        <FormField id="price_promotional" data-cy="service-form-price-promotional" label="Preço Promocional" type="money" v-model:value="(localForm.price_promotional ?? undefined)" />
        <FormField 
          id="category" 
          data-cy="service-form-category"
          label="Categoria" 
          type="select" 
          v-model:value="(localForm.category_id ?? undefined)"
          :options="categoryOptions"
        />
        <FormField 
        class="!mt-[21px]"
          id="is_package_only" data-cy="service-form-package-only" label="Só em pacote" type="switch" 
          v-model:value="localForm.is_package_only" label-position="right" 
        />
      </div>
    </div>
    <div class="md:flex mt-3 gap-3">
      <div class="min-w-[200px] gap-5 space-y-2.5!">
        <FormField id="min_sessions" data-cy="service-form-min-sessions" label="Mínimo de Sessões" type="number" :onlyNumbers="true" v-model:value="(localForm.min_sessions ?? undefined)" />
        <FormField id="max_sessions" data-cy="service-form-max-sessions" label="Previsão de Sessões" type="number" :onlyNumbers="true" v-model:value="(localForm.max_sessions ?? undefined)" />
      </div>
      <FormField id="description" data-cy="service-form-description" label="Descrição" class="row-span-2 flex-auto" type="richtext" v-model:value="(localForm.description ?? undefined)" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Service } from '@modules/services/domain/model'
import { useServiceStatusOptions, useServiceCategoryOptions } from '@modules/services/data/lookups'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Service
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
const statusQuery = useServiceStatusOptions('value')
const statusOptions = computed(() => {
  // deduplicatedData já é um computed que retorna array, então acessamos .value
  const data = statusQuery.data?.value
  const result = Array.isArray(data) ? data : []
  return result
})

// Busca opções de categoria dinamicamente
const categoryQuery = useServiceCategoryOptions(businessId)
const categoryOptions = computed(() => {
  const opts = categoryQuery.options?.value
  const result = Array.isArray(opts) ? opts : []
  return result
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})
</script>
