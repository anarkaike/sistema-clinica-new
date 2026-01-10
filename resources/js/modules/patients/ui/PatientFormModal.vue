<template>
  <div class="pt-1">
    <PatientForm v-model="form" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import PatientForm from './PatientForm.vue'
import type { Patient } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import { useCreatePatient, useUpdatePatient } from '../data/queries'

const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit = defineEmits(['close'])

const defaultForm = (): Patient => ({
  id: 0,
  user_id: 0,
  emergency_contact_name: null,
  emergency_contact_phone: null,
  notes_private: null,
  notes_public: null,
  origin: null,
  origin_lookup_id: null,
  address_street: null,
  address_number: null,
  address_complement: null,
  address_neighborhood: null,
  address_city: null,
  address_state: null,
  address_zip_code: null,
})

const form = ref<Patient>(defaultForm())

watch(
  editingEntity,
  (patient) => {
    if (patient) {
      form.value = {
        ...defaultForm(),
        ...(patient as any),
        id: Number((patient as any)?.id ?? 0),
        user_id: Number((patient as any)?.user_id ?? 0),
      } as Patient
    } else {
      form.value = defaultForm()
    }
  },
  { immediate: true, deep: true }
)

const createMutation = useCreatePatient()
const updateMutation = useUpdatePatient()

const submit = () => {
  const payload = { ...form.value }

  if (editingEntity.value) {
    updateMutation.mutate(
      { id: Number(editingEntity.value.id), payload },
      {
        onSuccess: () => {
          emit('close')
          clearEditingEntity()
        },
      }
    )
  } else {
    createMutation.mutate(payload, {
      onSuccess: () => {
        emit('close')
        clearEditingEntity()
      },
    })
  }
}

defineExpose({
  submit,
})
</script>
