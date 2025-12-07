<template>
  <GlobalButton :label="buttonLabel" icon="Calendar" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="space-y-2">
        <a-date-picker class="w-full" :value="valueDayjs" :allowClear="false" @change="onChange" />
        <div class="flex justify-end">
          <a-button size="middle" class="py-2 rounded-xl" @click="$emit('clear')">Limpar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import dayjs from 'dayjs'
import { computed } from 'vue'
const props = defineProps({ value: { type: String, default: '' } })
const emit = defineEmits(['update:value','clear'])
const valueDayjs = computed(() => (typeof props.value === 'string' && props.value) ? dayjs(props.value) : null)
function onChange(date){ emit('update:value', date ? date.format('YYYY-MM-DD') : '') }
const buttonLabel = computed(() => valueDayjs.value ? `Selecionar data • ${valueDayjs.value.format('DD/MM/YYYY')}` : 'Selecionar data')
</script>
