<template>

  <a-form :model="register" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit" data-cy="register-form">
    <FormField :name="['business','name']" id="business_name" data-cy="register-business-name" :label="t('entities.business.name.label')" theme="dark" icon-left="Building"
      v-model:value="register.business.name" :placeholder="t('entities.business.name.placeholder')" autocomplete="organization"
    />
    <p v-if="serverErrors['business.name']" class="text-red-400 text-xs mt-1">{{ serverErrors['business.name'][0] }}</p>
    <FormField :name="['business','market_vertical_id']" id="market_vertical_id" data-cy="register-market-vertical" :label="t('entities.marketVertical.label')" theme="dark" type="select" icon-left="Building"
      v-model:value="register.business.market_vertical_id" :placeholder="t('entities.marketVertical.placeholder')" :options="mvOptions" :searchable="false"
    />
    <FormField :name="['user','name']" id="user_name" data-cy="register-user-name" :label="t('entities.user.name.label')" theme="dark" icon-left="User"
      v-model:value="register.user.name" :placeholder="t('entities.user.name.placeholder')"
    />
    <FormField :name="['user','email']" id="user_email" data-cy="register-user-email" :label="t('entities.user.email.label')" theme="dark" icon-left="Mail"
      v-model:value="register.user.email" :placeholder="t('entities.user.email.placeholder')"
    />
    <p v-if="errors['user.email'] || errors['unit.email'] || errors['email']" class="text-red-400 text-xs mt-1">{{ errors['user.email'] || errors['unit.email'] || errors['email'] }}</p>
    <p v-if="serverErrors['unit.email']" class="text-red-400 text-xs mt-1">{{ serverErrors['unit.email'][0] }}</p>
    <p v-if="serverErrors['user.email']" class="text-red-400 text-xs mt-1">{{ serverErrors['user.email'][0] }}</p>

    <FormField :name="['user','password']" id="password" data-cy="register-password" :label="t('entities.user.password.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="register.user.password" :placeholder="t('entities.user.password.placeholder')" autocomplete="new-password"
    />
    <FormField :name="['user','password_confirmation']" id="password_confirmation" data-cy="register-password-confirmation" :label="t('entities.user.passwordConfirmation.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="register.user.password_confirmation" :placeholder="t('entities.user.passwordConfirmation.placeholder')" autocomplete="new-password"
    />

    <p v-if="serverErrors['business.slug']" class="text-red-400 text-xs mt-1">{{ serverErrors['business.slug'][0] }}</p>
    <p v-if="serverMessage" class="text-red-400 text-xs mt-2">{{ serverMessage }}</p>

    <div class="flex flex-col sm:flex-row mt-7 gap-2">
      <GlobalButton data-cy="register-back-to-login" :label="t('auth.backToLogin')" icon="LogIn" class="order-2 sm:order-1 w-full !border-0 !text-white/80 !bg-transparent !pl-1 !md:text-left hover:!text-white" @click="emit('click-back-to-login')" />
      <GlobalButton type="submit" data-cy="register-submit" :label="t('auth.registerBusiness')" icon="UserPlus" class="order-1 sm:order-2 w-full !border-0" :color="registerButtonColor" :button-style="registerButtonStyle ?? undefined" appearance="solid" :loading="isLoading" />
    </div>

    </a-form>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { reactive, computed, ref }         from 'vue'
import { useI18n }          from 'vue-i18n'
import { registerBusiness, getSessionContext } from '../data/api'
import { usePage, router }  from '@inertiajs/vue3'
import { useAuthStore }     from '@stores/auth.js'
import FormField           from '@components/forms/FormField.vue'
import GlobalButton         from '@components/ui/buttons/GlobalButton.vue'
import { useListMarketVerticals } from '@modules/market_verticals/data/queries'
import { slugify } from '@utils/slugify'

const { t }     = useI18n()
const emit      = defineEmits(['click-back-to-login'])
const props       = defineProps<{
  brandingColors?: {
    brand?: string
    primary?: string
    highlight?: string
    secondary?: string
  }
}>()

const register  = reactive({
  business:     { name: '', domain: '', slug: '', market_vertical_id: null as any },
  unit:         { name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user:         { name: '', email: '', password: '', password_confirmation: '' }
})
const isLoading = ref(false)
const serverErrors = ref<Record<string, string[]>>({})
const serverMessage = ref('')
const mvParams = computed(() => ({ search: '', page: 1, per_page: 100 }))
const mvQuery  = useListMarketVerticals(0, mvParams)
const mvOptions = computed(() => (mvQuery.data?.value?.rows || []).map((v: any) => ({ label: v.name, value: v.id })))
if (import.meta.env.MODE === 'test') {
  register.business.name              = 'Clinica'
  register.business.market_vertical_id = 1 as any
  register.user.name                  = 'Alice'
  register.user.email                 = 'a@a.com'
  register.user.password              = '12345678'
  register.user.password_confirmation = '12345678'
}
const errors    = usePage().props.errors ?? {}
const rules     = computed(() => ({
  business: {
    name: [
      { required: true, message: t('validation.requiredField', { field: t('entities.business.name.label') }), trigger: ['change','blur'] }
    ],
    market_vertical_id: [
      { required: true, message: t('validation.requiredField', { field: t('entities.marketVertical.label') }), trigger: ['change','blur'] }
    ],
  },
  user: {
    name: [
      { required: true, message: t('validation.requiredField', { field: t('entities.user.name.label') }), trigger: ['change','blur'] }
    ],
    email: [
      { required: true, message: t('validation.requiredField', { field: t('entities.user.email.label') }), trigger: ['change','blur'] },
      { type: 'email', message: t('validation.email'), trigger: ['change','blur'] }
    ],
    password: [
      { required: true, message: t('validation.requiredField', { field: t('entities.user.password.label') }), trigger: ['change','blur'] },
      { min: 8, message: t('validation.minChars', { count: 8 }), trigger: ['change','blur'] }
    ],
    password_confirmation: [
      { required: true, message: t('validation.requiredField', { field: t('entities.user.passwordConfirmation.label') }), trigger: ['change','blur'] },
      { validator: (_: any, value: string) => (value === register.user.password ? Promise.resolve() : Promise.reject(t('validation.invalid'))), trigger: ['change','blur'] }
    ],
  },
}))

const registerButtonColor = computed(() => {
  const color = props.brandingColors?.brand || props.brandingColors?.primary || 'blue'
  if (typeof color === 'string' && color.startsWith('#')) {
    return color
  }
  return color
})

const registerButtonStyle = computed(() => {
  const color = props.brandingColors?.brand || props.brandingColors?.primary || 'blue'
  if (typeof color === 'string' && color.startsWith('#')) {
    return {
      backgroundColor: color,
      borderColor: color,
      color: 'white'
    }
  }
  return null
})

async function submit() {
  const store   = useAuthStore()
  register.business.slug = slugify(register.business.name || '')
  const payload = {
    business:   register.business,
    unit:       { ...register.unit, email: register.user.email },
    user:       register.user
  } as any
  try {
    isLoading.value = true
    serverErrors.value = {}
    serverMessage.value = ''
    const session = await registerBusiness(payload)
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
      await createWebSession(register.user.email, register.user.password)
      if (import.meta.env.MODE !== 'test') {
        router.visit('/dashboard')
      }
    } else if ((session as any)?.errors) {
      serverErrors.value = (session as any).errors || {}
      serverMessage.value = (session as any).message || ''
    }
  } catch (error: any) {
    logger.error('Registration error:', error)
    // Tratar erro de validação
    if (error.response?.data?.errors) {
      serverErrors.value = error.response.data.errors
      serverMessage.value = error.response.data.message || 'Erro ao registrar business'
    } else if (error.response?.data?.detail) {
      serverMessage.value = error.response.data.detail
    } else {
      serverMessage.value = 'Erro ao registrar business. Tente novamente.'
    }
  } finally {
    isLoading.value = false
  }
}

async function createWebSession(email: string, password: string) {
  try {
    function getCookie(name: string) {
      const value = `; ${document.cookie}`
      const parts = value.split(`; ${name}=`)
      if (parts.length === 2) return parts.pop()!.split(';').shift() || ''
      return ''
    }
    await fetch('/sanctum/csrf-cookie', { method: 'GET', credentials: 'same-origin' })
    const xsrf = typeof document !== 'undefined' ? decodeURIComponent(getCookie('XSRF-TOKEN')) : ''
    await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf || '', 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ username: email, password })
    })
  } catch {}
}
</script>

<style>
.ant-input-password .anticon { color: #FFF !important; }
.ant-input,
.ant-input-affix-wrapper .ant-input { background-color: #4B5455 !important; color: #ffffff !important; }
.ant-input-affix-wrapper { background-color: #4B5455 !important; }
.ant-input::placeholder { color: rgba(255,255,255,0.6) !important; }
.ant-input:-webkit-autofill,
.ant-input-affix-wrapper input:-webkit-autofill,
input[type="text"]:-webkit-autofill,
input[type="email"]:-webkit-autofill,
input[type="password"]:-webkit-autofill,
.ant-input:-webkit-autofill:hover,
.ant-input-affix-wrapper input:-webkit-autofill:hover,
input[type="text"]:-webkit-autofill:hover,
input[type="email"]:-webkit-autofill:hover,
input[type="password"]:-webkit-autofill:hover,
.ant-input:-webkit-autofill:focus,
.ant-input-affix-wrapper input:-webkit-autofill:focus,
input[type="text"]:-webkit-autofill:focus,
input[type="email"]:-webkit-autofill:focus,
input[type="password"]:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #4B5455 inset !important;
  -webkit-text-fill-color: #ffffff !important;
  transition: background-color 5000s ease-in-out 0s;
}
</style>
