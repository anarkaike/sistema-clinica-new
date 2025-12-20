<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField id="image" :label="t('services.fields.image')" type="image" v-model="localForm.image" imageVariant="circle" class="col-span-full" />
      <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] space-y-0 gap-3">
        <FormField class="col-span-2" id="name" :label="t('services.fields.name')" type="text" v-model:value="localForm.name" />
        <FormField id="duration" :label="t('services.fields.duration')" type="number" v-model:value="localForm.duration_minutes" />
        <FormField id="status" :label="t('services.fields.status')" type="select" v-model:value="displayStatus" />
        <FormField id="price" :label="t('services.fields.price')" type="text" v-model:value="localForm.price" />
        <FormField id="price_promotional" :label="t('services.fields.pricePromotional')" type="text" v-model:value="localForm.price_promotional" />
        <FormField id="category" :label="t('services.fields.category')" type="select" v-model:value="localForm.category_id" />
        <FormField id="is_package_only" :label="t('services.fields.packageOnly')" type="select" v-model:value="displayIsPackageOnly" />
      </div>
    </div>
    <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] space-y-0 gap-3 mt-3">
      <FormField id="min_sessions" :label="t('services.fields.minSessions')" type="text" v-model:value="localForm.min_sessions" />
      <FormField id="description" :label="t('services.fields.description')" class="row-span-2" type="textarea" v-model:value="localForm.description" :rows="4" />
      <FormField id="max_sessions" :label="t('services.fields.maxSessions')" type="text" v-model:value="localForm.max_sessions" />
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
