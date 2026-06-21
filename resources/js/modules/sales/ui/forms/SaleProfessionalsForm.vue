<template>
  <div class="flex gap-5" v-bind="$attrs">
    <FormField
      :label="t('sales.fields.professionals')" 
      id="professionals" type="select" mode="tags" class="w-full" 
      v-model:value="(localForm.professionals as any) ?? undefined" :options="professionalsOptions"
      
    />
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Sale } from '@modules/sales/domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Sale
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
</script>