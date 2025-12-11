<template>
  <Card :title="t('components.form.validation')" :subtitle="t('components.form.validationSubtitle')" headerIcon="FileCheck">
    <FormWrapper :model="model" :rules="rules" layout="vertical">
      <a-form-item :label="t('components.form.name')" name="name">
        <FieldInput v-model:value="model.name" type="text" :placeholder="t('components.form.yourName')" />
      </a-form-item>
      <a-form-item :label="t('components.form.email')" name="email">
        <FieldInput v-model:value="model.email" type="text" :placeholder="t('components.form.emailPlaceholder')" />
      </a-form-item>
      <a-form-item :label="t('components.form.age')" name="age">
        <FieldInput v-model:value="model.age" type="number" :min="0" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="submit">{{ t('common.submit') }}</a-button>
      </a-form-item>
    </FormWrapper>
  </Card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FormWrapper from '@components/forms/FormWrapper.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const model = reactive({ name: '', email: '', age: null })

const rules = computed(() => ({
  name: [{ required: true, message: t('components.form.errorName') }],
  email: [{ type: 'email', required: true, message: t('components.form.errorEmail') }],
  age: [{ type: 'number', required: true, message: t('components.form.errorAge') }],
}))

function submit(){
  // AntD valida via form context; para demo, deixamos o envio acoplado ao botão
}
</script>
