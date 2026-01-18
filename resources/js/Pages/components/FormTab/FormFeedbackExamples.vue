<template>
  <Card :title="t('components.form.feedbackTitle')" :subtitle="t('components.form.feedbackSubtitle')" headerIcon="Info">
    <a-form :model="model" layout="vertical">
      <a-form-item :label="t('components.form.user')" :validateStatus="userStatus" :help="userHelp">
        <FieldInput v-model="model.user" :placeholder="t('components.form.user')" />
      </a-form-item>
      <a-form-item :label="t('components.form.email')" :validateStatus="emailStatus" :help="emailHelp">
        <FieldInput v-model="model.email" :placeholder="t('components.form.emailPlaceholder')" />
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const model = reactive({ user: '', email: '' })
const userStatus = computed(() => model.user.length < 3 ? 'error' : 'success')
const userHelp = computed(() => model.user.length < 3 ? t('components.form.min3') : t('components.form.ok'))
const emailStatus = computed(() => (/^[^@]+@[^@]+\.[^@]+$/.test(model.email) ? 'success' : 'warning'))
const emailHelp = computed(() => (/^[^@]+@[^@]+\.[^@]+$/.test(model.email) ? t('components.form.ok') : t('components.form.emailSuggested')))
</script>
