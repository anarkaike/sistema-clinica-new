<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import type { UserProfessional } from '../domain/model'
import { userProfessionalSchema, CreateUserProfessionalInput, UpdateUserProfessionalInput } from '../domain/validation'
import BaseInput from '../../../common/components/BaseInput.vue'
import BaseTextarea from '../../../common/components/BaseTextarea.vue'

const props = defineProps({
  initialData: { type: Object as () => UserProfessional | null, default: null },
  isEdit: { type: Boolean, default: false },
})

const emit = defineEmits(['submit', 'cancel'])

const { t } = useI18n()

const validationSchema = computed(() => {
  return props.isEdit
    ? toTypedSchema(UpdateUserProfessionalInput)
    : toTypedSchema(CreateUserProfessionalInput)
})

const { defineField, handleSubmit, resetForm, errors } = useForm({
  validationSchema: validationSchema,
  initialValues: props.initialData || { specialization: '', license_number: '', bio: '' },
})

const [specialization, specializationAttrs] = defineField('specialization')
const [license_number, licenseNumberAttrs] = defineField('license_number')
const [bio, bioAttrs] = defineField('bio')

watch(() => props.initialData, (newData) => {
  if (newData) {
    resetForm({ values: newData })
  } else {
    resetForm({ values: { specialization: '', license_number: '', bio: '' } })
  }
}, { deep: true })

const onSubmit = handleSubmit((values) => {
  emit('submit', values)
})

const onCancel = () => {
  emit('cancel')
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <BaseInput
      v-model="specialization"
      v-bind="specializationAttrs"
      :label="t('userProfessionals.specialization')"
      :error="errors.specialization"
      class="mb-4"
    />
    <BaseInput
      v-model="license_number"
      v-bind="licenseNumberAttrs"
      :label="t('userProfessionals.licenseNumber')"
      :error="errors.license_number"
      class="mb-4"
    />
    <BaseTextarea
      v-model="bio"
      v-bind="bioAttrs"
      :label="t('userProfessionals.bio')"
      :error="errors.bio"
      class="mb-4"
    />

    <div class="flex justify-end space-x-2">
      <button type="button" @click="onCancel" class="btn btn-secondary">
        {{ t('common.cancel') }}
      </button>
      <button type="submit" class="btn btn-primary">
        {{ isEdit ? t('common.saveChanges') : t('common.create') }}
      </button>
    </div>
  </form>
</template>
