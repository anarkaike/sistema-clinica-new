<template>
  <a-form layout="vertical" class="space-y-4">
    <FormField
      id="service_category_name"
      v-model:value="form.name"
      :label="t('common.name')"
      name="name"
      :help="errors?.name"
      :validateStatus="errors?.name ? 'error' : ''"
    />

    <div class="flex items-center gap-2">
      <a-switch v-model:checked="form.is_active" id="service_category_active" />
      <label
        for="service_category_active"
        class="text-sm cursor-pointer select-none"
        @click="form.is_active = !form.is_active"
      >
        {{ form.is_active ? t('common.active') : t('common.inactive') }}
      </label>
    </div>
  </a-form>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'

const { t } = useI18n()

defineProps({
  form: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) }
})
</script>


