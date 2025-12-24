<template>
  <div class="flex gap-5" v-bind="$attrs">
    <FormField
      :label="t('services.fields.professionals')" 
      id="professionals" type="select" mode="tags" class="w-full" 
      v-model:value="localForm.professionals" :options="professionalsOptions" 
      
    />
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Service } from '@modules/services/domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Service
}>()

const professionalsOptions = computed(() => {
  const professionals = props.modelValue?.professionals || []
  return professionals.map((professional) => ({
    label: professional.name,
    value: professional.id,
  }))
})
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