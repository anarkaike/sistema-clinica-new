<template>
  <Card :title="t('components.form.advancedTitle')" :subtitle="t('components.form.advancedSubtitle')" headerIcon="ShieldCheck">
    <a-form ref="formRef" :model="model" :rules="rules" layout="vertical">
      <a-form-item :label="t('components.form.user')" name="user">
        <FieldInput v-model:value="model.user" type="text" :placeholder="t('components.form.user')" />
      </a-form-item>
      <a-form-item :label="t('components.form.email')" name="mail">
        <FieldInput v-model:value="model.mail" type="text" :placeholder="t('components.form.emailPlaceholder')" />
      </a-form-item>
      <a-form-item :label="t('components.form.password')" name="pass">
        <FieldInput v-model:value="model.pass" type="password" :placeholder="t('components.form.password')" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="submit">{{ t('components.form.validate') }}</a-button>
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const formRef = ref()
const model = reactive({ user: '', mail: '', pass: '' })
const rules = {
  user: [{ required: true, message: t('components.form.errorUser') }],
  mail: [{ type: 'email', required: true, message: t('components.form.errorEmail') }],
  pass: [{ required: true, min: 6, message: t('components.form.errorPassMin6') }],
}
function submit(){
  formRef.value?.validate().then(() => message.success(t('components.form.formValid'))).catch(() => message.error(t('components.form.fixErrors')))
}
</script>
