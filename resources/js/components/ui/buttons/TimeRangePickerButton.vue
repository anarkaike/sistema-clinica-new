<template>
  <GlobalButton :label="buttonLabel" icon="Timer" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="space-y-2">
        <div class="grid grid-cols-2 gap-2">
          <a-time-picker class="w-full" :value="startDayjs" :allowClear="false" format="HH:mm" @change="onStartChange" />
          <a-time-picker class="w-full" :value="endDayjs" :allowClear="false" format="HH:mm" @change="onEndChange" />
        </div>
        <div class="flex justify-end gap-2">
          <a-button size="middle" class="py-2 rounded-xl" @click="$emit('clear')">Limpar</a-button>
          <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="$emit('apply')">Aplicar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import dayjs from 'dayjs'
import { computed } from 'vue'
const props = defineProps({ start: { type: String, default: '' }, end: { type: String, default: '' } })
const emit = defineEmits(['update:start','update:end','clear','apply'])
const startDayjs = computed(() => (typeof props.start === 'string' && props.start) ? dayjs(props.start, 'HH:mm') : null)
const endDayjs = computed(() => (typeof props.end === 'string' && props.end) ? dayjs(props.end, 'HH:mm') : null)
function onStartChange(date){ emit('update:start', date ? date.format('HH:mm') : '') }
function onEndChange(date){ emit('update:end', date ? date.format('HH:mm') : '') }
const buttonLabel = computed(() => {
  if (startDayjs.value && endDayjs.value) return `Selecionar intervalo • ${startDayjs.value.format('HH:mm')} - ${endDayjs.value.format('HH:mm')}`
  if (startDayjs.value) return `Selecionar intervalo • ${startDayjs.value.format('HH:mm')} - --:--`
  return 'Selecionar intervalo'
})
</script>
