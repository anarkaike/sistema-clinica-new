<template>
  <Card :title="t('components.form.toggleTitle')" :subtitle="t('components.form.toggleSubtitle')" headerIcon="ToggleLeft">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.checkboxBasic') }}</div>
        <FieldToggle v-model:value="v1" type="checkbox" :label="t('components.form.acceptTerms')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.checkboxDisabled') }}</div>
        <FieldToggle v-model:value="v2" type="checkbox" :label="t('components.form.option')" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.switchBasic') }}</div>
        <FieldToggle v-model:value="v3" type="switch" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.switchWithLabels') }}</div>
        <FieldToggle v-model:value="v4" type="switch" :checked-children="t('components.form.on')" :un-checked-children="t('components.form.off')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.switchSmall') }}</div>
        <FieldToggle v-model:value="v5" type="switch" size="small" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldToggle from '@components/forms/FieldToggle.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const v1 = ref(false)
const v2 = ref(false)
const v3 = ref(true)
const v4 = ref(false)
const v5 = ref(false)
</script>
