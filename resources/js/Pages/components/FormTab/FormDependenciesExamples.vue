<template>
  <Card :title="t('components.form.dependenciesTitle')" :subtitle="t('components.form.dependenciesSubtitle')" headerIcon="Link">
    <a-form :model="model" layout="vertical">
      <a-form-item :label="t('components.form.hasPet')" name="hasPet">
        <FieldToggle v-model:value="model.hasPet" type="switch" :checked-children="t('components.form.yes')" :un-checked-children="t('components.form.no')" />
      </a-form-item>

      <a-form-item v-if="model.hasPet" :label="t('components.form.petName')" name="petName" :rules="[{ required: true, message: t('components.form.errorPetName') }]">
        <FieldInput v-model:value="model.petName" type="text" :placeholder="t('components.form.petNamePlaceholder')" />
      </a-form-item>

      <a-form-item :label="t('components.form.petAge')" name="petAge" :rules="petAgeRules">
        <FieldInput v-model:value="model.petAge" type="number" :min="0" :max="40" :disabled="!model.hasPet" />
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldToggle from '@components/forms/FieldToggle.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const model = reactive({ hasPet: false, petName: '', petAge: null })
const petAgeRules = computed(() => model.hasPet ? [{ required: true, type: 'number', message: t('components.form.errorPetAge') }] : [])
</script>
