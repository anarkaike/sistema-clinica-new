<template>
  <Card :title="t('components.form.switchAdvancedTitle')" :subtitle="t('components.form.switchAdvancedSubtitle')" headerIcon="ToggleRight">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.loading') }}</div>
        <FieldToggle v-model:value="v1" type="switch" :loading="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.disabled') }}</div>
        <FieldToggle v-model:value="v2" type="switch" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.sizeSmall') }}</div>
        <FieldToggle v-model:value="v3" type="switch" size="small" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.withLabels') }}</div>
        <FieldToggle v-model:value="v4" type="switch" :checked-children="t('components.form.yes')" :un-checked-children="t('components.form.no')" />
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
const v3 = ref(false)
const v4 = ref(true)
</script>
