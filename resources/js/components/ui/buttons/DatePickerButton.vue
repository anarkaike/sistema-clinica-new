<template>
  <GlobalButton v-bind="$attrs" :label="buttonLabel" icon="Calendar" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="space-y-2">
        <a-date-picker class="w-full" :value="valueDayjs" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" :allowClear="false" @change="onChange" />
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
import { computed } from 'vue'
const props = defineProps({ value: { type: String, default: '' }, modelValue: { type: String, default: '' } })
const emit = defineEmits(['update:value','update:modelValue','clear'])
const currentValue = computed(() => props.modelValue || props.value)
const valueDayjs = computed(() => (typeof currentValue.value === 'string' && currentValue.value) ? dayjs(currentValue.value) : null)
function onChange(date){ const v = date ? date.format('YYYY-MM-DD') : ''; emit('update:value', v); emit('update:modelValue', v); window.dispatchEvent(new CustomEvent('global-popover-open', { detail: 'force-close' })) }
const buttonLabel = computed(() => valueDayjs.value ? valueDayjs.value.format('DD/MM/YYYY') : 'Selecionar data')
</script>
