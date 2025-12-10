<template>
  <div>
    <SessionHeader 
      :title="`Cor <b>'${currentColorData.label||''}'</b> com aparência <b>'${currentAppearance}'</b>`" 
      :subtitle="t('themeBuilder.componentExamples.subtitle')"
    />

    
    <div class="mt-4">
      <ColorPalettePoints v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subconfigs" />
    </div>

    <div class="flex gap-2 mt-10">
      <GlobalButtonNew :color="currentColorData.valor||''" :appearance="currentAppearance" :label="currentColorData.label||''" icon="Bolt" />
      <GlobalButtonNew :color="currentColorData.valor||''" :appearance="currentAppearance" icon="Bolt" onlyicon />
      <CardColorNew :variant="currentColorData.valor||''" :appearance="currentAppearance" :title="t('themeBuilder.componentExamples.cardTitle')" :subtitle="t('themeBuilder.componentExamples.cardSubtitle')">
        {{ t('themeBuilder.componentExamples.cardContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardOtherContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardOtherContent') }}
      </CardColorNew>
    </div>


    <div v-if="1!==1" class="rounded-md border !mt-10" :style="{ backgroundColor: screenForm.activeColorData?.valor || '#ffffff' }">
      <div class="flex items-center justify-between">
        <div class="font-semibold">{{ currentColorData.label || '' }}</div>
        <div class="text-xs">{{ currentColorData.tonalidade || '' }} • {{ currentColorData.valor || '' }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import GlobalButtonNew from '../NewComponents/GlobalButtonNew.vue'
import CardColorNew from '../NewComponents/CardNew.vue'
import ColorPalettePoints from '../ColorPalettePoints.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
const subconfigs = defineModel('subconfigs', {
  type: Object,
  default: () => ({})
})

const sf = () => (typeof screenForm?.value !== 'undefined' ? screenForm.value : screenForm)
const currentColorData = computed(() => (sf()?.activeColorData) || {})
const currentAppearance = computed(() => (sf()?.activeAppearance) || 'solid')
</script>
