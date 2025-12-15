<template>
  <div class="space-y-2 !w-full">
    <Card :title="t('settings.brandIdentity')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.corporateName') }}</label>
          <input v-model="corporateName" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
      </div>
    </Card>
    <Card :title="t('settings.brandColors')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField v-model:value="brandColor" id="brandColor" :label="t('settings.color.brand')" type="color" />
        <FormField v-model:value="primaryColor" id="primaryColor" :label="t('settings.color.primary')" type="color" />
        <FormField v-model:value="secondaryColor" id="secondaryColor" :label="t('settings.color.secondary')" type="color" />
        <FormField v-model:value="highlightColor" id="highlightColor" :label="t('settings.color.highlight')" type="color" />
        <FormField v-model:value="textGeneralColor" id="textGeneralColor" :label="t('settings.color.textGeneral')" type="color" />
        <FormField v-model:value="textSoftColor" id="textSoftColor" :label="t('settings.color.textSoft')" type="color" />
        <FormField v-model:value="bgLoginGradient" id="bgLoginGradient" :label="t('settings.color.bgLogin')" type="gradient" />
      </div>
    </Card>
    <Card :title="t('settings.brandImages')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UploadBox :label="t('settings.image.logo')" />
        <UploadBox :label="t('settings.image.loginBackground')" />
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Card from '@components/ui/Card.vue'
import FormField from '@components/forms/FormField.vue'
import UploadBox from '@components/ui/UploadBox.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  business: { type: Object, default: () => null },
  businessUnit: { type: Object, default: () => null }
})

const corporateName = ref(props.business?.name || '')
watch(() => props.business, (b) => { corporateName.value = (b?.name || '') }, { immediate: true, deep: true })

const brandColor = ref('#000000')
const primaryColor = ref('#000000')
const secondaryColor = ref('#000000')
const highlightColor = ref('#000000')
const textGeneralColor = ref('#000000')
const textSoftColor = ref('#000000')
const bgLoginGradient = ref({ gradient: [ { color: '#000000', position: 0 }, { color: '#1f2937', position: 100 } ], gradientAngle: 0 })

function getSavePayload(){
  return {
    bgLogin: { gradient: [...bgLoginGradient.value.gradient], gradientAngle: bgLoginGradient.value.gradientAngle }
  }
}

defineExpose({ getSavePayload })
</script>
