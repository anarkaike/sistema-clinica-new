<script setup lang="ts">
import { computed } from 'vue'
import FormField from '@components/forms/FormField.vue'
import { useAppointmentStatusOptions, useAppointmentSourceOptions } from '@modules/appointments/data/lookups'
import type { Appointment } from '@modules/appointments/domain/model'

interface Props {
  modelValue: Partial<Appointment>
  errors?: Record<string, string[]>
  disabled?: boolean
  isEditing?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  errors: () => ({}),
  disabled: false,
  isEditing: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: Partial<Appointment>]
}>()

const formData = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Lookups
const { data: statusOptions } = useAppointmentStatusOptions()
const { data: sourceOptions } = useAppointmentSourceOptions()

function update(field: keyof Appointment, value: any) {
  emit('update:modelValue', { ...formData.value, [field]: value })
}

const errorFor = (field: string) => props.errors?.[field]?.[0]
</script>

<template>
  <div class="appointment-main-form space-y-4">
    <!-- Datas e Horários -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        id="start_time"
        label="Data/Hora Início"
        type="datetime"
        :modelValue="formData.start_time"
        @update:modelValue="update('start_time', $event)"
        :error="errorFor('start_time')"
        :disabled="disabled"
        required
      />

      <FormField
        id="end_time"
        label="Data/Hora Fim"
        type="datetime"
        :modelValue="formData.end_time"
        @update:modelValue="update('end_time', $event)"
        :error="errorFor('end_time')"
        :disabled="disabled"
        required
      />
    </div>

    <!-- Horários de Serviço (opcional) -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        id="service_start_time"
        label="Início do Atendimento"
        type="datetime"
        :modelValue="formData.service_start_time"
        @update:modelValue="update('service_start_time', $event)"
        :error="errorFor('service_start_time')"
        :disabled="disabled"
      />

      <FormField
        id="service_end_time"
        label="Fim do Atendimento"
        type="datetime"
        :modelValue="formData.service_end_time"
        @update:modelValue="update('service_end_time', $event)"
        :error="errorFor('service_end_time')"
        :disabled="disabled"
      />
    </div>

    <!-- Status e Fonte -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        id="status_lookup_id"
        label="Status"
        type="select"
        :modelValue="formData.status_lookup_id"
        @update:modelValue="update('status_lookup_id', $event)"
        :options="statusOptions || []"
        :error="errorFor('status_lookup_id')"
        :disabled="disabled"
        placeholder="Selecione o status"
      />

      <FormField
        id="source"
        label="Origem"
        type="select"
        :modelValue="formData.source"
        @update:modelValue="update('source', $event)"
        :options="sourceOptions || []"
        :error="errorFor('source')"
        :disabled="disabled"
        placeholder="Selecione a origem"
      />
    </div>

    <!-- Notas -->
    <FormField
      id="notes_private"
      label="Notas Privadas"
      type="textarea"
      :modelValue="formData.notes_private"
      @update:modelValue="update('notes_private', $event)"
      :error="errorFor('notes_private')"
      :disabled="disabled"
      placeholder="Notas visíveis apenas para a equipe"
      :rows="3"
    />

    <FormField
      id="notes_public"
      label="Notas Públicas"
      type="textarea"
      :modelValue="formData.notes_public"
      @update:modelValue="update('notes_public', $event)"
      :error="errorFor('notes_public')"
      :disabled="disabled"
      placeholder="Notas visíveis para o paciente"
      :rows="3"
    />
  </div>
</template>

<style scoped>
.appointment-main-form {
  width: 100%;
}
</style>
