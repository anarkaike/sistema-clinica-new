<template>
  <div class="flex flex-col md:flex-row gap-6 w-full">
    <!-- Coluna da Esquerda: Configurações -->
    <div class="w-full md:w-1/2 space-y-4">
      <Card :title="t('settings.brandIdentity')" class="!w-full ">
        <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="md:col-span-1">
            <FormField
              name="business.name"
              id="business_name"
              :label="t('settings.corporateName')"
              type="text"
              theme="light"
              icon-left="Building"
              v-model:value="formData.business.name"
              :help="serverErrors['business.name']?.[0]"
              :validateStatus="serverErrors['business.name'] ? 'error' : ''"
              :min-width="0"
            />
          </div>
          <div class="md:col-span-1">
            <FormField
              name="business.domain"
              id="business_domain"
              :label="t('settings.domain')"
              type="text"
              theme="light"
              icon-left="Globe"
              v-model:value="formData.business.domain"
              :help="serverErrors['business.domain']?.[0]"
              :validateStatus="serverErrors['business.domain'] ? 'error' : ''"
              :min-width="0"
            />
          </div>
          <div class="md:col-span-1">
            <FormField name="market_vertical_id" id="market_vertical_id" :label="t('entities.marketVertical.label')" type="select" icon-left="Store"
              theme="light"
              v-model:value="formData.business.market_vertical_id" :placeholder="t('entities.marketVertical.placeholder')" :options="mvOptions" :searchable="true"
              :help="serverErrors['business.market_vertical_id']?.[0]"
              :validateStatus="serverErrors['business.market_vertical_id'] ? 'error' : ''"
              :min-width="0"
            />
          </div>
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="space-y-2">
            <a-skeleton :active="true" :title="false" :paragraph="{ rows: 1 }" />
            <a-skeleton-input :active="true" style="width: 100%; height: 36px;" />
          </div>
        </div>
      </Card>

      <Card :title="t('settings.brandColors')" class="!w-full">
        <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField class="order-1 md:order-1" v-model:value="formData.business.colors.brand" id="brandColor" :label="t('settings.color.brand')" type="color" />
          <FormField class="order-3 md:order-2" v-model:value="formData.business.colors.primary" id="primaryColor" :label="t('settings.color.primary')" type="color" />
          <FormField class="order-2 md:order-4" v-model:value="formData.business.colors.highlight" id="highlightColor" :label="t('settings.color.highlight')" type="color" />
          <FormField class="order-4 md:order-5" v-model:value="formData.business.colors.secondary" id="secondaryColor" :label="t('settings.color.secondary')" type="color" />
        </div>
      </Card>

      <Card :title="t('settings.brandImages')" class="!w-full">
        <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2 flex-auto">
            <label class="text-xs text-neutral-500">{{ t('settings.image.logo') }}</label>
            <div v-show="logoFiles.length > 0" class="relative group w-full p-2 h-32 border border-dashed border-gray-300 rounded-lg flex items-center justify-center px-4 bg-gray-50 hover:bg-gray-100 transition-colors">
              <img v-if="logoFiles[0]" :key="logoFiles[0].uid + '-' + logoFiles[0].status" :src="logoFiles[0].blob || logoFiles[0].url || logoFiles[0].thumbUrl" @error="(e) => handleImageError(e, logoFiles[0])" class="h-auto w-auto max-h-full max-w-full object-contain" :class="{ 'opacity-50': logoFiles[0].status === 'uploading' }" />
              <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" v-if="logoFiles[0]?.status !== 'uploading'">
                <button type="button" @click="handleRemoveLogo" class="bg-white text-red-500 rounded-full p-1 shadow-md hover:bg-red-50 focus:outline-none transition-colors border border-gray-200">
                  <Icon name="X" class="w-4 h-4" />
                </button>
              </div>
              <div v-if="logoFiles[0]?.status === 'uploading'" class="absolute inset-0 flex items-center justify-center bg-white/50">
                 <Icon name="Loader2" class="w-6 h-6 animate-spin text-primary-500" />
              </div>
            </div>
            <FieldUpload
              v-show="logoFiles.length === 0"
              class="w-full"
              v-model:fileList="logoFiles"
              :dragger="true"
              :accept="'image/*'"
              :maxCount="1"
              :showUploadList="false"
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
          <div class="space-y-4" :class="formData.business.colors.bgLoginClasses">
              <div class="order-3 space-y-2">
                <label class="text-xs text-neutral-500">{{$t('NewPages.Settings.Tabs.GeneralSettingsTab.label.fundo_do_login')}}</label>
                <BackgroundPicker
                    v-model:modelValue="formData.business.colors.bgLogin"
                    v-model:fileList="loginBgFiles"
                    v-model:modalClasses="formData.business.colors.bgLoginClasses"
                />
              </div>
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
      <Card class="text-right">
        <CreateUpdateButton :loading="saving" :disabled="saving" @click="onSave" />
      </Card>
    </div>

    <!-- Coluna da Direita: Preview -->
    <div class="w-full md:w-1/2">
      <Card :title="t('settings.loginScreenPreview') || 'Pré-visualização da Tela de Login'" class="!w-full h-full">
        <div class="w-full !min-h-[600px] !max-h-[800px] rounded-lg overflow-hidden relative border border-neutral-200 shadow-sm sticky top-4">
          <LoginPage
            class="py-10 !min-h-[600px]"
            :preview="true"
            :branding="{
                logo: logoFiles[0] ? (logoFiles[0].blob || logoFiles[0].url || logoFiles[0].thumbUrl) : '',
                backgroundStyle: loginPreviewStyle,
                colors: formData.business.colors
            }"
          />
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { logger } from '@/utils/logger'
import { ref, watch, h, computed, createVNode, reactive } from 'vue'
import { Modal } from 'ant-design-vue'
import { router, usePage } from '@inertiajs/vue3'
import LoginPage from '@pages/Auth/LoginPage.vue'
import Card from '@components/ui/Card.vue'
import CreateUpdateButton from '@buttons/CreateUpdateButton.vue'
import FormField from '@components/forms/FormField.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
import BackgroundPicker from '@components/ThemeBuilder/components/BackgroundPicker.vue'
import Icon from '@components/ui/Icon.vue'
import { http } from '@services/http'
import { useI18n } from 'vue-i18n'
import { autoModules } from '@modules/auto/entities'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useQuery } from '@tanstack/vue-query'
import { getJSON } from '@services/http'

const { t } = useI18n()
const page = usePage()

const props = defineProps({
    business: { type: Object, default: () => null },
    businessId: { type: Number, default: 0 },
    loading: { type: Boolean, default: false },
    saving: { type: Boolean, default: false },
  })

const emit = defineEmits(['save'])
const auth = useAuthStore(pinia)
const serverErrors = ref({})
let skipNextAutoSave = false

// Estrutura reativa centralizada conforme solicitado
const formData = ref({
  business: {
    name: '',
    domain: '',
    market_vertical_id: null,
    colors: {
      brand: '#2377FF',
      primary: '#2377FF',
      secondary: '#FFFFFF',
      highlight: '#2377FF',
      textGeneral: '#000000',
      textSoft: '#333333',
      bgLogin: {
        type: 'gradient',
        gradientType: 'linear',
        angle: 90,
        stops: [
          { color: '#4f46e5', stop: 0 },
          { color: '#7c3aed', stop: 100 }
        ],
        opacity: 100
      }
    },
    images: {
      logo: '',
      loginBackground: ''
    }
  }
})

const { data: mvList } = useQuery({
  queryKey: ['market_verticals'],
  queryFn: async () => {
    const res = await getJSON('/v1/market-verticals')
    return res?.data || []
  },
  staleTime: 1000 * 60 * 60
})

const mvOptions = computed(() => {
  return (mvList.value || []).map(m => ({
    label: m.name,
    value: m.id ?? m.market_vertical_id
  }))
})

const businessId = computed(() => {
  return Number(
    props.businessId ||
    props.business?.business_id ||
    props.business?.id ||
    auth.user?.business_id ||
    auth.business?.business_id ||
    auth.business?.id ||
    0
  )
})

import { generateBackgroundCSS, hexToRgba } from '@utils/backgroundStyle';

const logoFiles = ref([])
const loginBgFiles = ref([])

const loginPreviewStyle = computed(() => {
  const bgColor = formData.value.business?.colors?.bgLogin || {}

  // Debug Log
  logger.log('[GeneralSettingsTab] loginPreviewStyle re-computing', JSON.parse(JSON.stringify(bgColor)));

  return generateBackgroundCSS(bgColor, loginBgFiles.value);
})

function makeFile(url, name){
  const n = name || 'image'
  const uid = n + ':' + String(Date.now())
  return [{ uid, name: n, status: 'done', url, thumbUrl: url }]
}

async function refreshSignedPreview(key, url){
  try {
    // Se a URL já for pública (http), usamos direto sem assinar,
    // pois o bucket é publico e assinar pode ser lento ou falhar.
    if (url && url.startsWith('http')) {
       if (key === 'logo') logoFiles.value = makeFile(url, 'logo')
       if (key === 'loginBackground') loginBgFiles.value = makeFile(url, 'loginBackground')
       return
    }

    const res = await http.post('/v1/uploads/sign', { url })
    const signed = res?.signed_url || res?.data?.signed_url || ''
    const finalUrl = signed || url
    if (key === 'logo') logoFiles.value = makeFile(finalUrl, 'logo')
    if (key === 'loginBackground') loginBgFiles.value = makeFile(finalUrl, 'loginBackground')
  } catch (e) {
    // Fallback: use original url if signing fails
    logger.warn('Sign preview failed, using original url', e)
    if (key === 'logo') logoFiles.value = makeFile(url, 'logo')
    if (key === 'loginBackground') loginBgFiles.value = makeFile(url, 'loginBackground')
  }
}

function updatePreviews(imgs){
  const logoPersisted = String(imgs?.logo || '')
  const bgPersisted = String(imgs?.loginBackground || '')

  // Logo
  const currentLogo = logoFiles.value[0]
  const hasLogoBlob = !!currentLogo?.blob

  if (logoPersisted) {
    // Se temos um blob local e a URL difere, assumimos que a prop está obsoleta (stale)
    // e mantemos a versão local recém-upada.
    // Só atualizamos se NÃO tiver blob ou se as URLs coincidirem (embora se coincidirem, o if abaixo já trataria)

    // Condição original: if (logoFiles.value.length === 0 || logoFiles.value[0].url !== logoPersisted)

    const urlMismatch = !currentLogo || currentLogo.url !== logoPersisted

    if (urlMismatch) {
        if (!hasLogoBlob) {
            refreshSignedPreview('logo', logoPersisted)
        } else {
            logger.log('Ignoring stale prop update for logo (local blob exists)')
        }
    }
  } else {
    // Se prop está vazia, mas temos blob local, não limpamos.
    if (!hasLogoBlob) {
        logoFiles.value = []
    }
  }

  // Login Background
  const currentBg = loginBgFiles.value[0]
  const hasBgBlob = !!currentBg?.blob

  if (bgPersisted) {
     const urlMismatch = !currentBg || currentBg.url !== bgPersisted
     if (urlMismatch) {
        if (!hasBgBlob) {
            refreshSignedPreview('loginBackground', bgPersisted)
        } else {
            logger.log('Ignoring stale prop update for loginBackground (local blob exists)')
        }
     }
  } else {
    if (!hasBgBlob) {
        loginBgFiles.value = []
    }
  }
}

// Inicialização do formData
watch(() => props.business, (b) => {
  if (!b) return

  // Mapeamento inicial
  formData.value.business.name = b.name || ''
  formData.value.business.domain = b.domain || ''
  formData.value.business.market_vertical_id = b.market_vertical_id || null

  // Cores
  const c = b.colors || {}
  formData.value.business.colors.brand = c.brand || '#2377FF'
  formData.value.business.colors.primary = c.primary || '#2377FF'
  formData.value.business.colors.secondary = c.secondary || '#FFFFFF'
  formData.value.business.colors.highlight = c.highlight || '#2377FF'
  formData.value.business.colors.textGeneral = c.textGeneral || '#000000'
  formData.value.business.colors.textSoft = c.textSoft || '#333333'

  // Inicializa bgLogin com o formato correto para o BackgroundPicker
  if (c.bgLogin) {
    if (typeof c.bgLogin === 'string' || (c.bgLogin.color && !c.bgLogin.type)) {
      // Formato antigo (string ou objeto com color) - converter para o novo formato
      formData.value.business.colors.bgLogin = {
        type: 'solid',
        color: typeof c.bgLogin === 'string' ? c.bgLogin : c.bgLogin.color,
        opacity: c.bgLogin.opacity ?? 100,
        blendMode: c.bgLogin.blendMode || 'normal'
      }
    } else if (c.bgLogin.type === 'gradient') {
      // Já está no formato novo de gradiente
      formData.value.business.colors.bgLogin = { ...c.bgLogin }
    } else if (c.bgLogin.type === 'composite') {
      // Formato composite (multi-layer)
      formData.value.business.colors.bgLogin = { ...c.bgLogin }
    } else {
      // Valor padrão se não for reconhecido
      formData.value.business.colors.bgLogin = {
        type: 'gradient',
        gradientType: 'linear',
        angle: 90,
        stops: [
          { color: '#4f46e5', stop: 0 },
          { color: '#7c3aed', stop: 100 }
        ],
        opacity: 100,
        blendMode: 'normal'
      }
    }
  } else {
    // Se não existir, inicializa com valores padrão
    formData.value.business.colors.bgLogin = {
      type: 'gradient',
      gradientType: 'linear',
      angle: 90,
      stops: [
        { color: '#4f46e5', stop: 0 },
        { color: '#7c3aed', stop: 100 }
      ],
      opacity: 100,
      blendMode: 'normal'
    }
  }

  // Imagens
  const i = b.images || {}
  formData.value.business.images.logo = i.logo || ''
  formData.value.business.images.loginBackground = i.loginBackground || ''

  // Atualiza previews
  updatePreviews(i)
}, { immediate: true })

// Debounce Utility
function debounce(func, wait) {
  let timeout
  return function(...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

// Auto Save Watcher
async function saveAll() {
  if (!businessId.value) return
  serverErrors.value = {}

  const payload = { ...formData.value.business }
  // Limpeza ou formatação se necessário antes do envio
  await autoModules.businesses.api.update(businessId.value, payload)
  logger.log('Save: success', payload)
  if (typeof window !== 'undefined' && router?.reload) {
    router.reload({ only: ['branding'], preserveScroll: true, preserveState: true })
  } else {
    logger.debug('Skipping router.reload outside browser environment')
  }
}

async function runSaveWithHandling() {
  try {
    await saveAll()
  } catch (e) {
    logger.error('AutoSave: error', e)
    if (e.response?.status === 422 && e.response?.data?.errors) {
      serverErrors.value = e.response.data.errors
    }
  }
}

const debouncedSave = debounce(runSaveWithHandling, 700)
const debouncedColorSave = debounce(runSaveWithHandling, 300)

watch(() => formData.value.business, (newVal, oldVal) => {
  if (page.props.branding) {
    if (newVal.colors) page.props.branding.colors = { ...newVal.colors }
    if (newVal.name) page.props.branding.name = newVal.name
  }
  if (skipNextAutoSave) {
    skipNextAutoSave = false
    return
  }
  debouncedSave()
}, { deep: true })

function onColorChange(colorKey, nextValue) {
  const colors = formData.value.business.colors || {}
  if (!colorKey || typeof colors[colorKey] === 'undefined') return
  if (colors[colorKey] === nextValue) return

  colors[colorKey] = nextValue
  skipNextAutoSave = true
  debouncedColorSave()
}

function onSave() {
  emit('save')
}

defineExpose({ saveAll, onColorChange })

// Handlers de Upload
function handleLogoUploaded(payload) {
  let url = payload
  if (typeof payload === 'object' && payload !== null) {
    url = payload.url || payload.path || ''
  }
  logger.log('handleLogoUploaded', url)

  formData.value.business.images.logo = url
  // Ensure we save immediately after upload completion
  debouncedSave()
}

function handleLoginBgUploaded(payload) {
  let url = payload
  if (typeof payload === 'object' && payload !== null) {
    url = payload.url || payload.path || ''
  }
  logger.log('handleLoginBgUploaded', url)

  formData.value.business.images.loginBackground = url
  // Ensure we save immediately after upload completion
  debouncedSave()
}

function handleRemoveLogo() {
  Modal.confirm({
    title: t('components.form.confirmDeleteTitle') || 'Tem certeza?',
    icon: createVNode(Icon, { name: 'AlertCircle', class: 'text-red-500' }),
    content: t('components.form.confirmDeleteMessage') || 'Deseja realmente remover esta imagem?',
    okText: t('common.yes') || 'Sim',
    okType: 'danger',
    cancelText: t('common.no') || 'Não',
    onOk() {
      formData.value.business.images.logo = ''
      logoFiles.value = []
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
      formData.value.business.images.loginBackground = ''
      loginBgFiles.value = []
    }
  })
}

function handleImageError(e, file) {
  logger.warn('Image load error', file)
  if (file && (file.url || file.thumbUrl) && e.target.src !== (file.url || file.thumbUrl)) {
     // Fallback to url if blob failed
     e.target.src = file.url || file.thumbUrl
  }
}
</script>
