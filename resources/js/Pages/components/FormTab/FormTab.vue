<template>
  <div>
    <SessionHeader :title="t('components.form.formTab.title')" :subtitle="t('components.form.formTab.subtitle')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <FormPlayground />
      <ToggleExamples />
      <SelectExamples />
      <InputExamples />
      <DateExamples />
      <TimeExamples />
      <AutoCompleteExamples />
      <CascaderExamples />
      <TreeSelectExamples />
      <ChoiceExamples />
      <ScaleExamples />
      <UploadExamples />
      <UploadDraggerExamples />
      <UploadPreviewExamples />
      <UploadBeforeExamples />
      <UploadProgressExamples />
      <TransferExamples />
      <SelectAdvancedExamples />
      <SelectLabelInValueExamples />
      <SelectDropdownRenderExamples />
      <FormValidationExamples />
      <SelectTagRenderExamples />
      <TransferRenderExamples />
      <DateAdvancedExamples />
      <FormValidationAdvancedExamples />
      <UploadErrorExamples />
      <FormDependenciesExamples />
      <FormFeedbackExamples />
      <SelectResponsiveWidthExamples />
      <SelectWidthVirtualExamples />
      <SelectMaxTagExamples />
      <TreeSelectAdvancedExamples />
      <CascaderAdvancedExamples />
      <SliderAdvancedExamples />
      <SwitchAdvancedExamples />
      <RateAdvancedExamples />
      <FormLayoutExamples />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import FormPlayground from './FormPlayground.vue'
import ToggleExamples from './ToggleExamples.vue'
import SelectExamples from './SelectExamples.vue'
import InputExamples from './InputExamples.vue'
import DateExamples from './DateExamples.vue'
import TimeExamples from './TimeExamples.vue'
import AutoCompleteExamples from './AutoCompleteExamples.vue'
import CascaderExamples from './CascaderExamples.vue'
import TreeSelectExamples from './TreeSelectExamples.vue'
import ChoiceExamples from './ChoiceExamples.vue'
import ScaleExamples from './ScaleExamples.vue'
import UploadExamples from './UploadExamples.vue'
import UploadDraggerExamples from './UploadDraggerExamples.vue'
import UploadPreviewExamples from './UploadPreviewExamples.vue'
import UploadBeforeExamples from './UploadBeforeExamples.vue'
import UploadProgressExamples from './UploadProgressExamples.vue'
import TransferExamples from './TransferExamples.vue'
import SelectAdvancedExamples from './SelectAdvancedExamples.vue'
import SelectLabelInValueExamples from './SelectLabelInValueExamples.vue'
import SelectDropdownRenderExamples from './SelectDropdownRenderExamples.vue'
import FormValidationExamples from './FormValidationExamples.vue'
import SelectTagRenderExamples from './SelectTagRenderExamples.vue'
import TransferRenderExamples from './TransferRenderExamples.vue'
import DateAdvancedExamples from './DateAdvancedExamples.vue'
import FormValidationAdvancedExamples from './FormValidationAdvancedExamples.vue'
import UploadErrorExamples from './UploadErrorExamples.vue'
import FormDependenciesExamples from './FormDependenciesExamples.vue'
import FormFeedbackExamples from './FormFeedbackExamples.vue'
import SelectResponsiveWidthExamples from './SelectResponsiveWidthExamples.vue'
import SelectWidthVirtualExamples from './SelectWidthVirtualExamples.vue'
import SelectMaxTagExamples from './SelectMaxTagExamples.vue'
import TreeSelectAdvancedExamples from './TreeSelectAdvancedExamples.vue'
import CascaderAdvancedExamples from './CascaderAdvancedExamples.vue'
import SliderAdvancedExamples from './SliderAdvancedExamples.vue'
import SwitchAdvancedExamples from './SwitchAdvancedExamples.vue'
import RateAdvancedExamples from './RateAdvancedExamples.vue'
import FormLayoutExamples from './FormLayoutExamples.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
