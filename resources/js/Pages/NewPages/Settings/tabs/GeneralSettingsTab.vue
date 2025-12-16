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
        <div class="space-y-2 !h-[calc(100%-30px)] ">
          <label class="text-xs text-neutral-500">{{ t('settings.image.logo') }}</label>
          <div v-if="logoFiles.length > 0" class="relative group w-full h-32 border border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
            <img :src="logoFiles[0].url || logoFiles[0].thumbUrl" class="max-h-full max-w-full object-contain p-2" />
            <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button type="button" @click="handleRemoveLogo" class="bg-white text-red-500 rounded-full p-1 shadow-md hover:bg-red-50 focus:outline-none transition-colors border border-gray-200">
                <Icon name="X" class="w-4 h-4" />
              </button>
            </div>
          </div>
          <FieldUpload
            v-else
            class="w-full"
            v-model:fileList="logoFiles"
            :dragger="true"
            :accept="'image/*'"
            :maxCount="1"
            :showUploadList="true"
            :auto="true"
            fieldKey="logo"
            @uploaded="handleLogoUploaded"
          >
            <div class="py-2 px-2">
              <Icon name="Inbox" class="mx-auto w-8 h-8 text-gray-400 mb-2" />
              <p class="text-sm font-medium text-gray-600 mb-1 leading-tight">{{ t('components.form.draggerClickOrDrag') }}</p>
              <p class="text-xs text-gray-400 leading-tight">{{ t('components.form.draggerHint') }}</p>
            </div>
          </FieldUpload>
        </div>
        <div class="space-y-2 !h-[calc(100%-30px)] ">
          <label class="text-xs text-neutral-500">{{ t('settings.image.loginBackground') }}</label>
          <div v-if="loginBgFiles.length > 0" class="relative group w-full h-32 border border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors">
            <img :src="loginBgFiles[0].url || loginBgFiles[0].thumbUrl" class="max-h-full max-w-full object-contain p-2" />
            <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button type="button" @click="handleRemoveLoginBg" class="bg-white text-red-500 rounded-full p-1 shadow-md hover:bg-red-50 focus:outline-none transition-colors border border-gray-200">
                <Icon name="X" class="w-4 h-4" />
              </button>
            </div>
          </div>
          <FieldUpload
            v-else
            class="w-full"
            v-model:fileList="loginBgFiles"
            :dragger="true"
            :accept="'image/*'"
            :maxCount="1"
            :showUploadList="true"
            :auto="true"
            fieldKey="loginBackground"
            @uploaded="handleLoginBgUploaded"
          >
            <p class="ant-upload-drag-icon"><Icon name="Inbox" class="mx-auto w-10 h-10 text-gray-400" /></p>
            <p class="ant-upload-text">{{ t('components.form.draggerClickOrDrag') }}</p>
            <p class="ant-upload-hint">{{ t('components.form.draggerHint') }}</p>
          </FieldUpload>
        </div>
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
import { ref, watch, h, computed, createVNode } from 'vue'
import { Modal } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
import FormField from '@components/forms/FormField.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
import Icon from '@components/ui/Icon.vue'
import { http } from '@/services/http'
import { useI18n } from 'vue-i18n'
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

const logoFiles = ref([])
const loginBgFiles = ref([])
watch(() => props.business?.images, (imgs) => {
  try {
    const logoPersisted = String(imgs?.logo || '')
    const bgPersisted = String(imgs?.loginBackground || '')
    if (logoPersisted) refreshSignedPreview('logo', logoPersisted)
    else logoFiles.value = []
    if (bgPersisted) refreshSignedPreview('loginBackground', bgPersisted)
    else loginBgFiles.value = []
  } catch {}
}, { immediate: true, deep: true })

function makeFile(url, name){
  const n = name || 'image'
  const uid = n + ':' + String(Date.now())
  return [{ uid, name: n, status: 'done', url, thumbUrl: url }]
}

async function refreshSignedPreview(key, url){
  try {
    const res = await http.post('/v1/uploads/sign', { url })
    const signed = res?.signed_url || res?.data?.signed_url || ''
    const finalUrl = signed || url
    if (key === 'logo') logoFiles.value = makeFile(finalUrl, 'logo')
    if (key === 'loginBackground') loginBgFiles.value = makeFile(finalUrl, 'loginBackground')
  } catch {}
}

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
  try {
    if (!businessId.value) return
    const url = String(path || '')
    if (url.startsWith('blob:')) return
    await autoModules.businesses.api.update(businessId.value, { images: { [key]: url } })
  } catch {}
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

function handleRemoveLogo() {
  Modal.confirm({
    title: t('components.form.confirmDeleteTitle') || 'Tem certeza?',
    icon: createVNode(Icon, { name: 'AlertCircle', class: 'text-red-500' }),
    content: t('components.form.confirmDeleteMessage') || 'Deseja realmente remover esta imagem?',
    okText: t('common.yes') || 'Sim',
    okType: 'danger',
    cancelText: t('common.no') || 'Não',
    onOk() {
      logoFiles.value = []
      confirmAndSaveImage('logo', '')
    }
  })
}

function handleRemoveLoginBg() {
  Modal.confirm({
    title: t('components.form.confirmDeleteTitle') || 'Tem certeza?',
    icon: createVNode(Icon, { name: 'AlertCircle', class: 'text-red-500' }),
    content: t('components.form.confirmDeleteMessage') || 'Deseja realmente remover esta imagem?',
    okText: t('common.yes') || 'Sim',
    okType: 'danger',
    cancelText: t('common.no') || 'Não',
    onOk() {
      loginBgFiles.value = []
      confirmAndSaveImage('loginBackground', '')
    }
  })
}
</script>
