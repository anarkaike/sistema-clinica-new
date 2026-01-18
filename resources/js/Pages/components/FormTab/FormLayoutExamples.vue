<template>
  <Card :title="t('components.form.formLayout.title')" :subtitle="t('components.form.formLayout.subtitle')" headerIcon="PanelsTop">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <div class="text-sm mb-2">{{ t('components.form.formLayout.horizontal') }}</div>
        <a-form layout="horizontal" :labelCol="{ span: 6 }" :wrapperCol="{ span: 18 }">
          <a-form-item :label="t('components.form.name')">
            <FieldInput v-model="h1" />
          </a-form-item>
          <a-form-item :label="t('components.form.email')">
            <FieldInput v-model="h2" />
          </a-form-item>
        </a-form>
      </div>
      <div>
        <div class="text-sm mb-2">{{ t('components.form.formLayout.inline') }}</div>
        <a-form layout="inline">
          <a-form-item :label="t('components.form.formLayout.search')">
            <FieldInput v-model="i1" :placeholder="t('components.form.textPlaceholder')" />
          </a-form-item>
          <a-form-item :label="t('components.form.status')">
            <a-select v-model:value="i2" style="width: 160px">
              <a-select-option value="ativo">{{ t('components.form.formLayout.active') }}</a-select-option>
              <a-select-option value="inativo">{{ t('components.form.formLayout.inactive') }}</a-select-option>
            </a-select>
          </a-form-item>
          <a-form-item>
            <a-button type="primary">{{ t('components.form.formLayout.filter') }}</a-button>
          </a-form-item>
        </a-form>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const h1 = ref('')
const h2 = ref('')
const i1 = ref('')
const i2 = ref('ativo')
</script>
