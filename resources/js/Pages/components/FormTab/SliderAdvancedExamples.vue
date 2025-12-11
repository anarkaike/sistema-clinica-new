<template>
  <Card :title="t('components.form.sliderAdvanced.title')" :subtitle="t('components.form.sliderAdvanced.subtitle')" headerIcon="Sliders">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.sliderAdvanced.vertical') }}</div>
        <a-slider v-model:value="v1" vertical :min="0" :max="100" style="height: 140px" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.sliderAdvanced.reverse') }}</div>
        <a-slider v-model:value="v2" :reverse="true" :min="0" :max="100" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const v1 = ref(40)
const v2 = ref(60)
</script>
