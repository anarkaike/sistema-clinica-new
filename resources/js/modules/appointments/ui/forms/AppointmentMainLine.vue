<script setup lang="ts">
import { computed } from 'vue'
import type { Appointment } from '@modules/appointments/domain/model'

interface Props {
  appointment?: Appointment
  modelValue?: Appointment
  showStatus?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showStatus: true,
})

const appointment = computed(() => props.modelValue || props.appointment || {} as Appointment)

function formatDateTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formattedStartTime = computed(() => {
  return appointment.value.start_time ? formatDateTime(appointment.value.start_time) : '-'
})

const formattedEndTime = computed(() => {
  return appointment.value.end_time ? formatDateTime(appointment.value.end_time) : '-'
})

const duration = computed(() => {
  if (!appointment.value.start_time || !appointment.value.end_time) return '-'
  const start = new Date(appointment.value.start_time)
  const end = new Date(appointment.value.end_time)
  const diff = (end.getTime() - start.getTime()) / 1000 / 60
  if (diff < 60) return `${Math.round(diff)} min`
  const hours = Math.floor(diff / 60)
  const minutes = Math.round(diff % 60)
  return minutes > 0 ? `${hours}h ${minutes}min` : `${hours}h`
})
</script>

<template>
  <div class="appointment-main-line flex items-center gap-4 py-2">
    <div class="flex-1">
      <div class="font-medium">{{ formattedStartTime }} - {{ formattedEndTime }}</div>
      <div class="text-sm text-gray-500 dark:text-gray-400">
        Duração: {{ duration }}
      </div>
    </div>

    <div v-if="showStatus && appointment.status_lookup_id" class="flex-shrink-0">
      <span class="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
        Status #{{ appointment.status_lookup_id }}
      </span>
    </div>

    <div v-if="appointment.source" class="flex-shrink-0 text-sm text-gray-400">
      {{ appointment.source }}
    </div>
  </div>
</template>

<style scoped>
.appointment-main-line {
  border-bottom: 1px solid var(--color-border, #e5e7eb);
}

.appointment-main-line:last-child {
  border-bottom: none;
}
</style>
