<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField class="col-span-2" id="name" data-cy="service-package-form-name" :label="t('servicePackages.fields.name')" type="text" v-model:value="localForm.name" />
        <FormField 
          id="status" 
          data-cy="service-package-form-status"
          :label="t('servicePackages.fields.status')" 
          type="select" 
          v-model:value="displayStatus" 
          :options="statusOptions"
        />
        <FormField id="total_price" data-cy="service-package-form-total-price" :label="t('servicePackages.fields.totalPrice')" type="money" v-model:value="localForm.total_price" />
        <FormField id="discount_amount" data-cy="service-package-form-discount" :label="t('servicePackages.fields.discount')" type="money" v-model:value="localForm.discount_amount" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '@modules/service_packages/domain/model'
import { useServicePackageStatusOptions } from '@modules/service_packages/data/lookups'

const { t } = useI18n()

const props = defineProps<{
  modelValue: ServicePackage
  onUpdateModelValue?: (value: ServicePackage) => void
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit('update:modelValue', value)
    if (props.onUpdateModelValue) {
      props.onUpdateModelValue(value)
    }
  },
})

// Busca opções de status dinamicamente
const statusQuery = useServicePackageStatusOptions('value')
const statusOptions = computed(() => {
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

