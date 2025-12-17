<template>
  <div class="flex flex-col md:flex-row gap-6 w-full">
    <!-- Coluna da Esquerda: Configurações -->
    <div class="w-full md:w-1/2 space-y-4">
      <Card :title="t('settings.brandIdentity')" class="!w-full">
        <div v-if="!loading" class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="md:col-span-1">
            <label class="text-xs text-neutral-500">{{ t('settings.corporateName') }}</label>
            <input v-model="formData.business.name" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
            <p v-if="serverErrors['business.name']" class="text-red-400 text-xs mt-1">{{ serverErrors['business.name'][0] }}</p>
          </div>
          <div class="md:col-span-1">
            <label class="text-xs text-neutral-500">{{ t('settings.domain') }}</label>
            <input v-model="formData.business.domain" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
            <p v-if="serverErrors['business.domain']" class="text-red-400 text-xs mt-1">{{ serverErrors['business.domain'][0] }}</p>
          </div>
          <div class="md:col-span-2">
            <p v-if="serverErrors['business.market_vertical_id']" class="text-red-400 text-xs mt-1 mb-1">{{ serverErrors['business.market_vertical_id'][0] }}</p>
            <FormField name="market_vertical_id" id="market_vertical_id" :label="t('entities.marketVertical.label')" type="select" icon-left="Building"
              v-model:value="formData.business.market_vertical_id" :placeholder="t('entities.marketVertical.placeholder')" :options="mvOptions" :searchable="false"
            />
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
          <FormField class="order-1 md:order-1" v-model:value="formData.business.colors.brand" id="brandColor" :label="t('settings.color.brand')" type="color" />
          <FormField class="order-3 md:order-2" v-model:value="formData.business.colors.primary" id="primaryColor" :label="t('settings.color.primary')" type="color" />
          <FormField class="order-2 md:order-4" v-model:value="formData.business.colors.highlight" id="highlightColor" :label="t('settings.color.highlight')" type="color" />
          <FormField class="order-4 md:order-5" v-model:value="formData.business.colors.secondary" id="secondaryColor" :label="t('settings.color.secondary')" type="color" />

<FormField class="order-5 md:order-3 row-span-2 !mt-[15px]" v-model:value="formData.business.colors.bgLogin" id="bgLoginGradient" :label="t('settings.color.bgLogin')" type="gradient" />
          <div class="order-6 md:order-6 col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 p-3 bg-neutral-50 rounded border border-neutral-100">
             <div>
                <label class="text-xs text-neutral-500 block mb-1">{{ t('settings.color.gradientOpacity') }}</label>
                <div class="flex items-center gap-3">
                    <input type="range" min="0" max="100" v-model="formData.business.colors.bgLogin.opacity" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600" />
                    <span class="text-xs w-8 text-right font-medium text-neutral-600">{{ formData.business.colors.bgLogin.opacity }}%</span>
                </div>
             </div>
             <div>
                <label class="text-xs text-neutral-500 block mb-1">{{ t('settings.color.blendMode') }}</label>
                <select v-model="formData.business.colors.bgLogin.blendMode" class="w-full h-9 rounded-md border border-neutral-300 px-3 text-sm bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none">
                   <option value="normal">{{ t('settings.color.blendModes.normal') }}</option>
                   <option value="overlay">{{ t('settings.color.blendModes.overlay') }}</option>
                   <option value="multiply">{{ t('settings.color.blendModes.multiply') }}</option>
                   <option value="screen">{{ t('settings.color.blendModes.screen') }}</option>
                   <option value="soft-light">{{ t('settings.color.blendModes.soft-light') }}</option>
                   <option value="hard-light">{{ t('settings.color.blendModes.hard-light') }}</option>
                   <option value="darken">{{ t('settings.color.blendModes.darken') }}</option>
                   <option value="lighten">{{ t('settings.color.blendModes.lighten') }}</option>
                   <option value="color-dodge">{{ t('settings.color.blendModes.color-dodge') }}</option>
                   <option value="color-burn">{{ t('settings.color.blendModes.color-burn') }}</option>
                </select>
             </div>
          </div>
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
        <div v-if="!loading" class="flex gap-4">
          <div class="space-y-2 !h-[calc(100%-30px)] w-1/2">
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
          <div class="space-y-2 !h-[calc(100%-30px)] w-1/2">
            <label class="text-xs text-neutral-500">{{ t('settings.image.loginBackground') }}</label>
            <div v-show="loginBgFiles.length > 0" class="relative group w-full h-32 border border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all bg-cover bg-center bg-no-repeat"
                 :style="{ backgroundImage: loginBgFiles[0] ? `url(${loginBgFiles[0].blob || loginBgFiles[0].url || loginBgFiles[0].thumbUrl})` : 'none' }"
                 :class="{ 'opacity-50': loginBgFiles[0]?.status === 'uploading' }">
              <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" v-if="loginBgFiles[0]?.status !== 'uploading'">
                <button type="button" @click="handleRemoveLoginBg" class="bg-white text-red-500 rounded-full p-1 shadow-md hover:bg-red-50 focus:outline-none transition-colors border border-gray-200">
                  <Icon name="X" class="w-4 h-4" />
                </button>
              </div>
              <div v-if="loginBgFiles[0]?.status === 'uploading'" class="absolute inset-0 flex items-center justify-center bg-white/50">
                 <Icon name="Loader2" class="w-6 h-6 animate-spin text-primary-500" />
              </div>
            </div>
            <FieldUpload
              v-show="loginBgFiles.length === 0"
              class="w-full"
              v-model:fileList="loginBgFiles"
              :dragger="true"
              :accept="'image/*'"
              :maxCount="1"
              :showUploadList="false"
              :auto="true"
              fieldKey="loginBackground"
              @uploaded="handleLoginBgUploaded"
            >
              <div class="py-2 px-2">
                <Icon name="Inbox" class="mx-auto w-8 h-8 text-gray-400 mb-2" />
                <p class="text-sm font-medium text-gray-600 mb-1 leading-tight">{{ t('components.form.draggerClickOrDrag') }}</p>
                <p class="text-xs text-gray-400 leading-tight">{{ t('components.form.draggerHint') }}</p>
              </div>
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

    <!-- Coluna da Direita: Preview -->
    <div class="w-full md:w-1/2">
      <Card :title="t('settings.loginScreenPreview') || 'Pré-visualização da Tela de Login'" class="!w-full h-full">
        <div class="w-full h-[calc(100vh-500px)] min-h-[600px] rounded-lg overflow-hidden relative border border-neutral-200 shadow-sm sticky top-4">
          <LoginPage 
              :preview="true" 
              :branding="{
                  logo: logoFiles[0] ? (logoFiles[0].blob || logoFiles[0].url || logoFiles[0].thumbUrl) : '',
                  backgroundStyle: loginPreviewStyle
              }"
          />
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, h, computed, createVNode, reactive } from 'vue'
import { Modal } from 'ant-design-vue'
import LoginPage from '@/Pages/Auth/LoginPage.vue'
import Card from '@components/ui/Card.vue'
import FormField from '@components/forms/FormField.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
import Icon from '@components/ui/Icon.vue'
import { http } from '@/services/http'
import { useI18n } from 'vue-i18n'
import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { useQuery } from '@tanstack/vue-query'
import { getJSON } from '@/services/http'

const { t } = useI18n()

const props = defineProps({
    business: { type: Object, default: () => null },
    businessId: { type: Number, default: 0 },
    loading: { type: Boolean, default: false },
  })

const auth = useAuthStore(pinia)
const serverErrors = ref({})

// Estrutura reativa centralizada conforme solicitado
const formData = ref({
  business: {
    name: '',
    market_vertical_id: null,
    colors: {
      brand: '#2377FF',
      primary: '#2377FF',
      secondary: '#FFFFFF',
      highlight: '#2377FF',
      textGeneral: '#000000',
      textSoft: '#333333',
      bgLogin: { 
        gradient: [ { color: '#000000', position: 0 }, { color: '#1f2937', position: 100 } ], 
        gradientAngle: 0,
        opacity: 90,
        blendMode: 'overlay'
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

function hexToRgba(hex, alpha) {
  let c = hex.substring(1).split('');
  if(c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
  c = '0x' + c.join('');
  return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
}

const logoFiles = ref([])
const loginBgFiles = ref([])

const loginPreviewStyle = computed(() => {
  let styles = {
     backgroundSize: 'cover',
     backgroundPosition: 'center',
     backgroundRepeat: 'no-repeat'
  }
  
  let gradient = ''
  let image = ''
  
  // Gradient logic
  const bg = formData.value.business.colors.bgLogin
  if (bg && bg.gradient && bg.gradient.length > 0) {
    const opacity = (bg.opacity !== undefined ? bg.opacity : 90) / 100
    const stops = bg.gradient.map(g => {
        // Ensure color is hex before converting, fallback if not
        const color = g.color.startsWith('#') ? hexToRgba(g.color, opacity) : g.color
        return `${color} ${g.position}%`
    }).join(', ')
    const angle = bg.gradientAngle !== undefined ? bg.gradientAngle : 0
    gradient = `linear-gradient(${angle}deg, ${stops})`
  }

  // Blend mode
  if (bg && bg.blendMode) {
     styles.backgroundBlendMode = bg.blendMode
  }
  
  // Image logic
  const bgImage = loginBgFiles.value[0]
  if (bgImage) {
     const url = bgImage.blob || bgImage.url || bgImage.thumbUrl
     image = `url(${url})`
  }
  
  // Combine: Gradient first (top), Image second (bottom)
  if (gradient && image) {
      styles.backgroundImage = `${gradient}, ${image}`
  } else if (image) {
      styles.backgroundImage = image
  } else if (gradient) {
      styles.backgroundImage = gradient
  } else {
      styles.background = '#1f2937'
  }
  
  return styles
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
    console.warn('Sign preview failed, using original url', e)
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
            console.log('Ignoring stale prop update for logo (local blob exists)')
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
            console.log('Ignoring stale prop update for loginBackground (local blob exists)')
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
  formData.value.business.market_vertical_id = b.market_vertical_id || null
  
  // Cores
  const c = b.colors || {}
  formData.value.business.colors.brand = c.brand || '#2377FF'
  formData.value.business.colors.primary = c.primary || '#2377FF'
  formData.value.business.colors.secondary = c.secondary || '#FFFFFF'
  formData.value.business.colors.highlight = c.highlight || '#2377FF'
  formData.value.business.colors.textGeneral = c.textGeneral || '#000000'
  formData.value.business.colors.textSoft = c.textSoft || '#333333'
  
  if (c.bgLogin) {
    formData.value.business.colors.bgLogin = {
      gradient: [...(c.bgLogin.gradient || [])],
      gradientAngle: c.bgLogin.gradientAngle ?? 0,
      opacity: c.bgLogin.opacity ?? 90,
      blendMode: c.bgLogin.blendMode || 'overlay'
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
const debouncedSave = debounce(async () => {
  if (!businessId.value) return
  serverErrors.value = {}
  
  try {
    const payload = { ...formData.value.business }
    // Limpeza ou formatação se necessário antes do envio
    await autoModules.businesses.api.update(businessId.value, payload)
    console.log('AutoSave: success', payload)
  } catch (e) {
    console.error('AutoSave: error', e)
    if (e.response?.status === 422 && e.response?.data?.errors) {
      serverErrors.value = e.response.data.errors
    }
  }
}, 700)

watch(() => formData.value.business, (newVal, oldVal) => {
  debouncedSave()
}, { deep: true })


// Handlers de Upload
function handleLogoUploaded(payload) {
  let url = payload
  if (typeof payload === 'object' && payload !== null) {
    url = payload.url || payload.path || ''
  }
  console.log('handleLogoUploaded', url)
  
  formData.value.business.images.logo = url
  // Ensure we save immediately after upload completion
  debouncedSave()
}

function handleLoginBgUploaded(payload) {
  let url = payload
  if (typeof payload === 'object' && payload !== null) {
    url = payload.url || payload.path || ''
  }
  console.log('handleLoginBgUploaded', url)
  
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
  console.warn('Image load error', file)
  if (file && (file.url || file.thumbUrl) && e.target.src !== (file.url || file.thumbUrl)) {
     // Fallback to url if blob failed
     e.target.src = file.url || file.thumbUrl
  }
}
</script>
