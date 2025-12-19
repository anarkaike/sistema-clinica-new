<template>
  <GlobalButton v-bind="$attrs" :label="buttonLabel" icon="Calendar" color="neutral" appearance="soft" popover caret :loading="loading">
    <template #popover>
      <div class="space-y-2">
        <a-date-picker class="w-full" v-model:open="dpOpen" v-model:value="innerValue" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" :allowClear="false" @change="onChange" />
        <div class="flex justify-end mt-2 w-full">
          <a-button size="middle" class="py-2 rounded-xl w-full" @click="$emit('clear')">Limpar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
dayjs.extend(customParseFormat)
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({ value: { type: String, default: '' }, modelValue: { type: String, default: '' }, loading: { type: Boolean, default: false }, tooltipPlacement: { type: String, default: 'bottom' } })
const emit = defineEmits(['update:value','update:modelValue','clear'])
const currentValue = computed(() => props.modelValue || props.value)
const innerValue = ref('')
watch(currentValue, (v) => { innerValue.value = v || '' }, { immediate: true })
const valueDayjs = computed(() => (typeof currentValue.value === 'string' && currentValue.value) ? dayjs(currentValue.value, 'YYYY-MM-DD') : null)
const dpOpen = ref(true)
function onChange(date){ const v = (typeof date === 'string') ? date : (date ? date.format('YYYY-MM-DD') : ''); emit('update:value', v); emit('update:modelValue', v); dpOpen.value = false; window.dispatchEvent(new CustomEvent('global-popover-open', { detail: 'force-close' })) }
const buttonLabel = computed(() => (valueDayjs.value && valueDayjs.value.isValid()) ? valueDayjs.value.format('DD/MM/YYYY') : t('date.selectLabel'))
</script>
