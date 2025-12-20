<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField id="image" label="Imagem" type="image" v-model="localForm.image" imageVariant="circle" class="col-span-full flex justify-center" />
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] !space-y-5 !md:space-y-0 gap-3">
        <FormField class="col-span-2" id="name" label="Nome do Procedimento" type="text" v-model:value="localForm.name" />
        <FormField id="duration" label="Duração (em minutos)" type="number" v-model:value="localForm.duration_minutes" />
        <FormField id="status" label="Status" type="select" v-model:value="displayStatus" />
        <FormField id="price" label="Preço" type="text" v-model:value="localForm.price" />
        <FormField id="price_promotional" label="Preço Promocional" type="text" v-model:value="localForm.price_promotional" />
        <FormField id="category" label="Categoria" type="select" v-model:value="localForm.category_id" />
        <FormField id="is_package_only" label="Só em pacote" type="select" v-model:value="displayIsPackageOnly" />
      </div>
    </div>
    <div class="md:flex mt-3 gap-3">
      <div class="gap-5 !space-y-2.5">
        <FormField id="min_sessions" label="Mínimo de Sessões" type="text" v-model:value="localForm.min_sessions" />
        <FormField id="max_sessions" label="Previsão de Sessões" type="text" v-model:value="localForm.max_sessions" />
      </div>
      <FormField id="description" label="Descrição" class="row-span-2 flex-auto" type="textarea" v-model:value="localForm.description" :rows="4" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Service } from '../../domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})

const displayIsPackageOnly = computed({
  get: () => (localForm.value.is_package_only ? 'true' : 'false'),
  set: (value) => {
    localForm.value.is_package_only = value === 'true'
  },
})
</script>
