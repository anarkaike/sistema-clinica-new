<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-neutral-900">{{ t('settings.anamnesis.unit.title') }}</h3>
      <p class="text-sm text-neutral-500 mt-1">{{ t('settings.anamnesis.unit.subtitle') }}</p>
    </div>

    <!-- TODO: Implementar formulário de criação/personalização -->
    <div class="text-center py-8 text-neutral-500">
      {{ t('settings.anamnesis.unit.comingSoon') }}
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})
</script>






