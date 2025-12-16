<template>
  <div class="space-y-2 !w-full">
    <Card :title="t('settings.brandIdentity')" class="!w-full">
      <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-1 gap-4">
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.corporateName') }}</label>
          <input v-model="corporateName" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-2">
          <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
          <a-skeleton-input :active="true" style="width: 100%; height: 36px;" />
        </div>
      </div>
    </Card>
    <Card :title="t('settings.brandColors')" class="!w-full">
      <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField class="order-1 md:order-1" v-model:value="brandColor" id="brandColor" :label="t('settings.color.brand')" type="color" @change="(v)=>onColorChange('brand', v)" />
        <FormField class="order-3 md:order-2" v-model:value="primaryColor" id="primaryColor" :label="t('settings.color.primary')" type="color" @change="(v)=>onColorChange('primary', v)" />
        <FormField class="order-5 md:order-3 row-span-2 !mt-[15px]" v-model:value="bgLoginGradient" id="bgLoginGradient" :label="t('settings.color.bgLogin')" type="gradient" @change="(v)=>onColorChange('bgLogin', v)" />
        <FormField class="order-2 md:order-4" v-model:value="highlightColor" id="highlightColor" :label="t('settings.color.highlight')" type="color" @change="(v)=>onColorChange('highlight', v)" />
        <FormField class="order-4 md:order-5" v-model:value="secondaryColor" id="secondaryColor" :label="t('settings.color.secondary')" type="color" @change="(v)=>onColorChange('secondary', v)" />
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
        <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
        <div class="md:row-span-2">
          <a-skeleton :active="true" :title="false" :paragraph="{ rows: 3 }" />
        </div>
        <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
        <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
      </div>
    </Card>
    <Card :title="t('settings.brandImages')" class="!w-full">
      <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UploadBox :label="t('settings.image.logo')" fieldKey="logo" @uploaded="handleLogoUploaded" />
        <UploadBox :label="t('settings.image.loginBackground')" fieldKey="loginBackground" @uploaded="handleLoginBgUploaded" />
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-2">
          <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
          <a-skeleton-image />
        </div>
        <div class="space-y-2">
          <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
          <a-skeleton-image />
        </div>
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
    businessId: { type: Number, default: 0 },
    loading: { type: Boolean, default: false },
  })

  const auth = useAuthStore(pinia)

  console.log('GeneralSettingsTab:props.business', props.business)
  console.log('GeneralSettingsTab:props.businessId', props.businessId)
  console.log('GeneralSettingsTab:auth.user', auth.user)
  console.log('GeneralSettingsTab:auth.business', auth.business)

  const corporateName = ref(props.business?.name || '')
watch(() => props.business, (b) => { corporateName.value = (b?.name || '') }, { immediate: true, deep: true })

const brandColor = ref('#2377FF')
const primaryColor = ref('#2377FF')
const secondaryColor = ref('#FFFFFF')
const highlightColor = ref('#2377FF')
const textGeneralColor = ref('#000000')
const textSoftColor = ref('#333333')
const bgLoginGradient = ref({ gradient: [ { color: '#000000', position: 0 }, { color: '#1f2937', position: 100 } ], gradientAngle: 0 })
const businessId = computed(() => {
  const id = (
      props.businessId ||
      props.business?.business_id ||
      props.business?.id ||
      auth.user?.business_id ||
      auth.business?.business_id ||
      auth.business?.id ||
      0
    )
  console.log('computed:businessId', Number(id || 0))
  return Number(id || 0)
})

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



let colorDebounceTimer = null
function onColorChange(key, value){

  if (!businessId.value) {
    console.log('onColorChange:businessId is falsy', businessId.value)
    return
  }
  try {
    const prev = (props.business?.colors || {})[key]
    if (prev === value) {
      console.log('onColorChange:valor igual ao atual, não atualiza', key, value)
      return
    }
  } catch {}
  console.log('onColorChange:businessId', businessId.value)
  console.log('onColorChange:data', { key, value })
  const colors = currentColors()
  colors[key] = value
  try { clearTimeout(colorDebounceTimer) } catch {}
  colorDebounceTimer = setTimeout(() => {
    autoModules.businesses.api.update(businessId.value, { colors })
  }, 300)
}

async function confirmAndSaveImage(key, path){
  const res = await openModal({
    component: { name: 'ConfirmText', setup(){ return () => h('div', { class: 'text-sm' }, t('components.notifications.confirmSave') ) } },
    modalProps: { title: t('common.confirm'), subtitle: t('settings.brandImages'), icon: 'Image', size: 'sm' }
  })
  if (res?.action !== 'ok') return
  await autoModules.businesses.api.update(businessId.value, { images: { [key]: path } })
}

function getSavePayload(){
  return {
    bgLogin: { gradient: [...bgLoginGradient.value.gradient], gradientAngle: bgLoginGradient.value.gradientAngle }
  }
}

async function saveAll(){
  if (!businessId.value) return
  const colors = currentColors()
  const payload = { colors }
  try {
    const currentName = props.business?.name || ''
    if ((corporateName.value || '') !== currentName) {
      payload.name = corporateName.value
    }
    console.log('settings:saveAll', { payload, businessId: businessId.value })
  } catch {}
  await autoModules.businesses.api.update(businessId.value, payload)
}

defineExpose({ getSavePayload, saveAll })

function handleLogoUploaded(path){ confirmAndSaveImage('logo', path) }
function handleLoginBgUploaded(path){ confirmAndSaveImage('loginBackground', path) }
</script>
