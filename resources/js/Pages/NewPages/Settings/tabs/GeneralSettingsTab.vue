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
        <FormField v-model:value="brandColor" id="brandColor" :label="t('settings.color.brand')" type="color" @change="(v)=>onColorChange('brand', v)" />
        <FormField v-model:value="primaryColor" id="primaryColor" :label="t('settings.color.primary')" type="color" @change="(v)=>onColorChange('primary', v)" />
        <FormField v-model:value="secondaryColor" id="secondaryColor" :label="t('settings.color.secondary')" type="color" @change="(v)=>onColorChange('secondary', v)" />
        <FormField v-model:value="highlightColor" id="highlightColor" :label="t('settings.color.highlight')" type="color" @change="(v)=>onColorChange('highlight', v)" />
        <FormField v-model:value="textGeneralColor" id="textGeneralColor" :label="t('settings.color.textGeneral')" type="color" @change="(v)=>onColorChange('textGeneral', v)" />
        <FormField v-model:value="textSoftColor" id="textSoftColor" :label="t('settings.color.textSoft')" type="color" @change="(v)=>onColorChange('textSoft', v)" />
        <FormField v-model:value="bgLoginGradient" id="bgLoginGradient" :label="t('settings.color.bgLogin')" type="gradient" />
      </div>
    </Card>
    <Card :title="t('settings.brandImages')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UploadBox :label="t('settings.image.logo')" fieldKey="logo" @uploaded="handleLogoUploaded" />
        <UploadBox :label="t('settings.image.loginBackground')" fieldKey="loginBackground" @uploaded="handleLoginBgUploaded" />
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch, h, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FormField from '@components/forms/FormField.vue'
import UploadBox from '@components/ui/UploadBox.vue'
import { useI18n } from 'vue-i18n'
import { openModal } from '@/composables/useAppModal'
import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
const { t } = useI18n()

const props = defineProps({
  business: { type: Object, default: () => null },
  businessUnit: { type: Object, default: () => null },
  businessId: { type: Number, default: 0 }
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

const auth = useAuthStore(pinia)
const businessId = computed(() => {
  const id = (
    props.businessId ??
    props.business?.business_id ??
    props.business?.id ??
    auth.user?.business_id ??
    auth.business?.business_id ??
    auth.business?.id ??
    0
  )
  return Number(id || 0)
})
const updateMutation = autoModules.businesses.queries.useUpdate()

function currentColors(){
  const c = props.business?.colors || {}
  return {
    brand: c.brand || brandColor.value,
    primary: c.primary || primaryColor.value,
    secondary: c.secondary || secondaryColor.value,
    highlight: c.highlight || highlightColor.value,
    textGeneral: c.textGeneral || textGeneralColor.value,
    textSoft: c.textSoft || textSoftColor.value,
    bgLogin: c.bgLogin || { gradient: [...bgLoginGradient.value.gradient], gradientAngle: bgLoginGradient.value.gradientAngle }
  }
}

watch(() => props.business?.colors, (c) => {
  try {
    if (!c) return
    if (c.brand) brandColor.value = c.brand
    if (c.primary) primaryColor.value = c.primary
    if (c.secondary) secondaryColor.value = c.secondary
    if (c.highlight) highlightColor.value = c.highlight
    if (c.textGeneral) textGeneralColor.value = c.textGeneral
    if (c.textSoft) textSoftColor.value = c.textSoft
    if (c.bgLogin?.gradient) bgLoginGradient.value.gradient = [...c.bgLogin.gradient]
    if (typeof c.bgLogin?.gradientAngle === 'number') bgLoginGradient.value.gradientAngle = c.bgLogin.gradientAngle
  } catch {}
}, { immediate: true, deep: true })

watch(businessId, (id) => {
  if (!id) return
  try {
    const colors = currentColors()
    updateMutation.mutateAsync({ id, payload: { colors } }).catch(() => {})
  } catch {}
})

async function confirmAndSaveColors(payload){
  if (!businessId.value) return
  try { console.log('settings:colors:save', { payload, businessId: businessId.value }) } catch {}
  await updateMutation.mutateAsync({ id: businessId.value, payload: { colors: payload } })
}

function onColorChange(key, value){
  const payload = { [key]: value }
  confirmAndSaveColors(payload).catch(() => {})
}

async function confirmAndSaveImage(key, path){
  const res = await openModal({
    component: { name: 'ConfirmText', setup(){ return () => h('div', { class: 'text-sm' }, t('components.notifications.confirmSave') ) } },
    modalProps: { title: t('common.confirm'), subtitle: t('settings.brandImages'), icon: 'Image', size: 'sm' }
  })
  if (res?.action !== 'ok') return
  await updateMutation.mutateAsync({ id: businessId.value, payload: { images: { [key]: path } } })
}

function getSavePayload(){
  return {
    bgLogin: { gradient: [...bgLoginGradient.value.gradient], gradientAngle: bgLoginGradient.value.gradientAngle }
  }
}

async function saveAll(){
  if (!businessId.value) return
  const colors = currentColors()
  try { console.log('settings:saveAll', { colors, businessId: businessId.value, name: corporateName.value }) } catch {}
  await updateMutation.mutateAsync({ id: businessId.value, payload: { name: corporateName.value, colors } })
}

defineExpose({ getSavePayload, saveAll })

watch(brandColor, (v) => onColorChange('brand', v))
watch(primaryColor, (v) => onColorChange('primary', v))
watch(secondaryColor, (v) => onColorChange('secondary', v))
watch(highlightColor, (v) => onColorChange('highlight', v))
watch(textGeneralColor, (v) => onColorChange('textGeneral', v))
watch(textSoftColor, (v) => onColorChange('textSoft', v))

function handleLogoUploaded(path){ confirmAndSaveImage('logo', path) }
function handleLoginBgUploaded(path){ confirmAndSaveImage('loginBackground', path) }
</script>
