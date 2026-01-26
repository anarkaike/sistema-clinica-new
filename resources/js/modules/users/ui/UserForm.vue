<template>
  <a-form class="ctn-user-form space-y-3" :form="form" autocomplete="off">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { ref, Ref, provide } from 'vue'
import UserMainContent from './forms/UserMainContent.vue'
import UserMainLine from './forms/UserMainLine.vue'
import UserWorkingHoursLine from './forms/UserWorkingHoursLine.vue'
import UserWorkingHoursContent from './forms/UserWorkingHoursContent.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useUserForm } from '../composables/useUserForm'

const props = defineProps({
  editingEntity: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const { form, formErrors, submit, editingEntity, validateField } = useUserForm(emit)

// Prover formErrors para componentes filhos
provide('formErrors', formErrors)
provide('validateField', validateField)

const activeFormTab: Ref<string[]> = ref(['main'])

const panels = {
  main: {
    header: UserMainLine,
    content: UserMainContent,
  },
  workingHours: {
    header: UserWorkingHoursLine,
    content: UserWorkingHoursContent,
  },
}

defineExpose({
  submit
})
</script>

<style scoped>
/* Garantir que os campos no formulário de usuários tenham cores corretas no modo claro */
.ctn-user-form :deep(.ant-input),
.ctn-user-form :deep(.ant-input-affix-wrapper),
.ctn-user-form :deep(.ant-input-number),
.ctn-user-form :deep(.ant-picker),
.ctn-user-form :deep(.ant-select .ant-select-selector),
.ctn-user-form :deep(.ant-textarea) {
  color: #1f2937 !important;
  background-color: #ffffff !important;
}

.ctn-user-form :deep(.ant-input-affix-wrapper .ant-input),
.ctn-user-form :deep(.ant-input-affix-wrapper input) {
  color: #1f2937 !important;
  background-color: transparent !important;
}

.ctn-user-form :deep(.ant-input::placeholder),
.ctn-user-form :deep(.ant-select-selection-placeholder),
.ctn-user-form :deep(.ant-picker-input input::placeholder) {
  color: #9ca3af !important;
}

.ctn-user-form :deep(.ant-select-arrow),
.ctn-user-form :deep(.ant-picker-suffix),
.ctn-user-form :deep(.anticon) {
  color: #6b7280 !important;
}

.ctn-user-form :deep(.ant-select-selection-item),
.ctn-user-form :deep(.ant-select-selection-search-input) {
  color: #1f2937 !important;
}
</style>
