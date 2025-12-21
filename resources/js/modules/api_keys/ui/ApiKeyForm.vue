<template>
  <a-form :model="form" :rules="rules" layout="vertical" class="space-y-4">
    <div class="flex flex-col md:flex-row gap-4">
      <FormField
        id="api_key_name"
        v-model:value="form.name"
        :label="t('api_keys.form.name')"
        name="name"
        type="text"
        :placeholder="t('api_keys.form.namePlaceholder')"
        class="flex-1"
      />

      <FormField
        id="api_key_expires_at"
        v-model:value="form.expires_at"
        :label="t('api_keys.form.expiresAt')"
        name="expires_at"
        type="datetime"
        :help="t('api_keys.form.expiresAtHelp')"
        class="flex-1"
      />
    </div>
  </a-form>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { watch, reactive, computed } from 'vue'
import { useEditingEntity } from '@/composables/useEditingEntity'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import FormField from '@components/forms/FormField.vue'
import type { ApiKey } from '../domain/model'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.business?.business_id || 0))

const rules = computed(() => ({
  name: [
    { required: true, message: t('validation.requiredField', { field: t('api_keys.form.name') }), trigger: ['change', 'blur'] }
  ]
}))

const form = reactive<{
  id: number
  business_id: number
  name: string
  expires_at: string | null
}>({
  id: Number(editingEntity.value?.id) || 0,
  business_id: Number(editingEntity.value?.business_id) || businessId.value || 0,
  name: (editingEntity.value as ApiKey)?.name || '',
  expires_at: (editingEntity.value as ApiKey)?.expires_at || null,
})

watch([editingEntity, businessId], ([apiKey, bid]) => {
  if (apiKey) {
    const key = apiKey as ApiKey
    form.id = Number(key.id) || 0
    form.business_id = Number(key.business_id) || bid || 0
    form.name = key.name || ''
    form.expires_at = key.expires_at || null
  } else {
    form.id = 0
    form.business_id = bid || 0
    form.name = ''
    form.expires_at = null
  }
}, { immediate: true })

const getFormData = () => {
  return {
    id: form.id,
    business_id: form.business_id,
    name: form.name.trim(),
    expires_at: form.expires_at || null,
  }
}

defineExpose({
  getFormData
})
</script>

