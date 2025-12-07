<template>
  <GlobalButton :label="buttonLabel" icon="Clock" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="space-y-2">
        <a-time-picker class="w-full" :value="valueDayjs" :allowClear="false" format="HH:mm" @change="onChange" />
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
const valueDayjs = computed(() => (typeof props.value === 'string' && props.value) ? dayjs(props.value, 'HH:mm') : null)
function onChange(date){ emit('update:value', date ? date.format('HH:mm') : '') }
const buttonLabel = computed(() => valueDayjs.value ? `Selecionar horário • ${valueDayjs.value.format('HH:mm')}` : 'Selecionar horário')
</script>
