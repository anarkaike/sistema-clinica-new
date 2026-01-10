<template>
  <a-form ref="formRef" :model="form" :rules="rules" layout="vertical" @submit.prevent @keydown.enter.prevent="submit" class="!space-y-4">

    <FormField name="email" id="email" data-cy="login-email" :label="t('entities.user.email.label')" theme="dark" icon-left="Mail"
      v-model:value="form.email" :placeholder="t('entities.user.email.placeholder')" autocomplete="email" @keydown.enter.prevent
    />
    <div v-if="localErrors.email" class="text-red-500 text-sm">{{ localErrors.email }}</div>
    <FormField name="password" id="password" data-cy="login-password" :label="t('entities.user.password.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')" autocomplete="current-password" @keydown.enter.prevent
    />
    <div v-if="localErrors.password" class="text-red-500 text-sm">{{ localErrors.password }}</div>
    <GlobalButton type="button" data-cy="login-submit" @click="submit" :label="t('auth.login')" icon="LogIn" class="w-full !border-0 !mt-2" :color="loginButtonColor" :button-style="loginButtonStyle" appearance="solid" :loading="loading" :disabled="loading" />

    <div class="md:flex space-y-5 md:space-y-0 gap-2 mt-5">
      <GlobalButton data-cy="login-forgot-password" @click.stop="emit('click-forgot-password')" :label="t('auth.forgotPassword')" icon="KeyRound" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 hover:!text-white" />
      <GlobalButton data-cy="login-register-link" @click.stop="emit('click-register')" :label="t('auth.register')" icon="UserPlus" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 hover:!text-white" />
    </div>
    <p v-if="error" class="text-red-400 text-xs mt-2" data-cy="login-error">{{ error }}</p>
  </a-form>
</template>

<script setup lang="ts">
import { reactive, computed, ref }       from 'vue'
import { useI18n }        from 'vue-i18n'
import { login, getSessionContext }          from '../data/api'
import { useAuthStore }   from '@stores/auth.js'
import { router }         from '@inertiajs/vue3'
import FormField          from '@components/forms/FormField.vue'
import GlobalButton       from '@components/ui/buttons/GlobalButton.vue'
import { useBusinessesCatalog } from '@modules/businesses/catalog/businesses.store'
import { useBusinessUnitsCatalog } from '@modules/business_units/catalog/business_units.store'
import { pinia } from '@/stores'

const { t }       = useI18n()
const emit        = defineEmits(['click-forgot-password', 'click-register'])
const props       = defineProps<{
  brandingColors?: {
    brand?: string
    primary?: string
    highlight?: string
    secondary?: string
  }
  slug?: string
  errors?: any
}>()

const formRef     = ref()
interface LoginFormState {
  email: string
  password: string
}

interface LoginFormErrors {
  email?: string
  password?: string
}

const form        = reactive<LoginFormState>({ email: '', password: '' })
const localErrors = ref<LoginFormErrors>({})
const loading     = ref(false)
const error       = ref('')
const rules       = computed(() => ({
  email: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.email.label') }), trigger: ['change','blur'] },
    // { type: 'email', message: t('validation.email'), trigger: ['change','blur'] }
  ],
  password: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.password.label') }), trigger: ['change','blur'] },
    { min: 8, message: t('validation.minChars', { count: 8 }), trigger: ['change','blur'] }
  ]
}))

const loginButtonColor = computed(() => {
  // Na tela de login (branding), priorizamos a cor da marca.
  // Se não houver, usamos a primária, e por fim o fallback 'blue'.
  const color = props.brandingColors?.brand || props.brandingColors?.primary || 'blue'

  // Se for uma cor hexadecimal (começa com #), usar estilo inline
  if (typeof color === 'string' && color.startsWith('#')) {
    return color
  }

  // Senão, retornar nome da cor predefinida
  return color
})

const loginButtonStyle = computed(() => {
  const color = props.brandingColors?.brand || props.brandingColors?.primary || 'blue'

  // Se for hexadecimal, aplicar estilo inline
  if (typeof color === 'string' && color.startsWith('#')) {
    return {
      backgroundColor: color,
      borderColor: color,
      color: 'white'
    }
  }

  // Senão, retornar null para que o GlobalButton calcule os estilos de classe
  return null
})

async function submit()   {
  const store     = useAuthStore()
  error.value     = ''
  loading.value   = true
  try {
    try { await (formRef.value as any)?.validate() } catch { return }
    let session: any
    try {
      session = await login({ username: form.email, password: form.password })
    } catch (loginErr: any) {
      // Captura erros da API (401, 422, etc)
      const msg = loginErr?.response?.data?.message || loginErr?.response?.data?.error || loginErr?.message
      error.value = msg || (t('auth.loginFailed') as string)
      return
    }
    // Verifica se a API retornou success: false (sem lançar exceção)
    if ((session as any)?.success === false) {
      error.value = (session as any)?.message || (t('auth.loginFailed') as string)
      return
    }
    if ((session as any)?.token) {
      store.setSession(session as any)
      try {
        const bid = Number(((session as any)?.business?.business_id) ?? ((session as any)?.user?.business_id) ?? 0) || undefined
        const ctx = await getSessionContext(bid)
        const u = (ctx as any)?.user || null
        const biz = (ctx as any)?.business || null
        const bu = (ctx as any)?.business_unit || null
        const mem = (ctx as any)?.membership || null
        const business = biz && (biz.business_id != null) ? { business_id: Number(biz.business_id), name: biz.name } : undefined
        const businessUnit = bu && (bu.business_unit_id != null) ? { business_unit_id: Number(bu.business_unit_id), business_id: Number(bu.business_id ?? u?.business_id ?? 0), name: bu.name } : undefined
        store.setSession({ user: u, business, businessUnit, membership: mem } as any)
      } catch {}
      try {
        const bizStore = useBusinessesCatalog(pinia)
        const buStore  = useBusinessUnitsCatalog(pinia)
        const biz = (session as any)?.business
        const bu  = (session as any)?.business_unit
        if (biz && (biz.business_id != null)) {
          bizStore.upsert({ id: Number(biz.business_id), ...biz })
        }
        if (bu && (bu.business_unit_id != null)) {
          buStore.upsert({ id: Number(bu.business_unit_id), business_id: Number(bu.business_id ?? store.user?.business_id ?? 0), ...bu })
        }
        await Promise.all([bizStore.persistNow(), buStore.persistNow()].map(p => p.catch(() => {})))
      } catch {}
      error.value = ''
      // Criar sessão web e navegar para dashboard
      const webSessionCreated = await createWebSession(form.email, form.password, props.slug)
      if (webSessionCreated) {
        // Se createWebSession seguiu o redirect, não precisamos fazer nada
        // Caso contrário, forçar navegação
        if (window.location.pathname !== '/dashboard') {
          router.visit('/dashboard')
        }
      } else {
        // Fallback: sempre tentar navegar
        router.visit('/dashboard')
      }
    } else {
      error.value = t('auth.loginFailed') as string
    }
  } finally {
    loading.value = false
  }
}

function resolveBackendUrl() {
  const envUrl = (import.meta.env as any)?.VITE_BACKEND_URL
  if (typeof envUrl === 'string' && envUrl.trim().length > 0) {
    return envUrl.replace(/\/$/, '')
  }
  if (typeof window !== 'undefined') {
    const origin = window.location.origin
    if (origin.includes(':5173')) return origin.replace(':5173', ':8000')
    return origin
  }
  return 'http://localhost:8000'
}

async function createWebSession(email: string, password: string, slug?: string): Promise<boolean> {
  try {
    function getCookie(name: string) {
      const value = `; ${document.cookie}`
      const parts = value.split(`; ${name}=`)
      if (parts.length === 2) return parts.pop()!.split(';').shift() || ''
      return ''
    }
    const backendUrl = resolveBackendUrl()
    const baseHeaders = { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' }
    await fetch(`${backendUrl}/sanctum/csrf-cookie`, { method: 'GET', credentials: 'include', headers: baseHeaders })
    const xsrf = typeof document !== 'undefined' ? decodeURIComponent(getCookie('XSRF-TOKEN')) : ''
    const response = await fetch(`${backendUrl}/login`, {
      method: 'POST',
      headers: { ...baseHeaders, 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf || '' },
      credentials: 'include',
      redirect: 'manual', // Não seguir redirects automaticamente
      body: JSON.stringify({ username: email, password, slug })
    })

    // Verificar se houve redirect (302)
    if (response.type === 'opaqueredirect' || response.status === 302) {
      return true // Sessão web criada com sucesso
    }

    return response.ok
  } catch (e) {
    console.error('[LoginForm] Erro em createWebSession:', e)
    return false
  }
}
</script>

<style>
.ant-input-password .anticon {
  color: #FFF !important;
}
input[type="text"]:-webkit-autofill,
input[type="email"]:-webkit-autofill,
input[type="password"]:-webkit-autofill,
input[type="text"]:-webkit-autofill:hover,
input[type="email"]:-webkit-autofill:hover,
input[type="password"]:-webkit-autofill:hover,
input[type="text"]:-webkit-autofill:focus,
input[type="email"]:-webkit-autofill:focus,
input[type="password"]:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #4B5455 inset !important;
  -webkit-text-fill-color: #ffffff !important;
}
</style>
