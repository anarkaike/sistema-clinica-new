<template>
  <div>
    <FormField
      id="description"
      data-cy="service-package-form-description"
      :label="t('servicePackages.fields.description')"
      class="flex-auto"
      type="richtext"
      v-model:value="(localForm.description ?? undefined)"
    />
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '@modules/service_packages/domain/model'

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
</script>

