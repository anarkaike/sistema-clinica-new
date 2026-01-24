<template>
  <a-form class="ctn-appointment-form space-y-3" :form="form" autocomplete="off">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { ref, Ref, provide } from 'vue'
import AppointmentMainForm from './AppointmentMainForm.vue'
import AppointmentMainLine from './AppointmentMainLine.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAppointmentForm } from '../../composables/useAppointmentForm'

const props = defineProps({
  editingEntity: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const { form, formErrors, submit, editingEntity, validateField } = useAppointmentForm(emit)

// Prover formErrors para componentes filhos
provide('formErrors', formErrors)
provide('validateField', validateField)

const activeFormTab: Ref<string[]> = ref(['main'])

const panels = {
  main: {
    header: AppointmentMainLine,
    content: AppointmentMainForm,
  },
}

defineExpose({
  submit
})
</script>

<style scoped>
/* Garantir que os campos no formulário tenham cores corretas no modo claro */
.ctn-appointment-form :deep(.ant-input),
.ctn-appointment-form :deep(.ant-input-affix-wrapper),
.ctn-appointment-form :deep(.ant-input-number),
.ctn-appointment-form :deep(.ant-picker),
.ctn-appointment-form :deep(.ant-select .ant-select-selector),
.ctn-appointment-form :deep(.ant-textarea) {
  color: #1f2937 !important;
  background-color: #ffffff !important;
}

.ctn-appointment-form :deep(.ant-input-affix-wrapper .ant-input),
.ctn-appointment-form :deep(.ant-input-affix-wrapper input) {
  color: #1f2937 !important;
  background-color: transparent !important;
}

.ctn-appointment-form :deep(.ant-input::placeholder),
.ctn-appointment-form :deep(.ant-select-selection-placeholder),
.ctn-appointment-form :deep(.ant-picker-input input::placeholder) {
  color: #9ca3af !important;
}

.ctn-appointment-form :deep(.ant-select-arrow),
.ctn-appointment-form :deep(.ant-picker-suffix),
.ctn-appointment-form :deep(.anticon) {
  color: #6b7280 !important;
}

.ctn-appointment-form :deep(.ant-select-selection-item),
.ctn-appointment-form :deep(.ant-select-selection-search-input) {
  color: #1f2937 !important;
}
</style>
