<template>
  <a-form :model="form" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">

    <FormField :name="['name']" id="user_name" :label="t('entities.user.name.label')" theme="dark" icon-left="User"
      v-model:value="form.name" :placeholder="t('entities.user.name.placeholder')" autocomplete="name"
    />
    
    <FormField :name="['email']" id="user_email" :label="t('entities.user.email.label')" theme="dark" icon-left="Mail"
      v-model:value="form.email" :placeholder="t('entities.user.email.placeholder')" autocomplete="email"
    />

    <FormField :name="['password']" id="password" :label="t('entities.user.password.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')" autocomplete="new-password"
    />
    
    <FormField :name="['password_confirmation']" id="password_confirmation" :label="t('entities.user.passwordConfirmation.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="form.password_confirmation" :placeholder="t('entities.user.passwordConfirmation.placeholder')" autocomplete="new-password"
    />

    <p v-if="serverMessage" class="text-red-400 text-xs mt-2">{{ serverMessage }}</p>

    <div class="flex flex-col sm:flex-row mt-7 gap-2">
      <GlobalButton :label="t('auth.backToLogin')" icon="LogIn" class="order-2 sm:order-1 w-full !border-0 !text-white/80 !bg-transparent !pl-1 !md:text-left hover:!text-white" @click="emit('click-back-to-login')" />
      <GlobalButton type="submit" :label="t('auth.register')" icon="UserPlus" class="order-1 sm:order-2 w-full !border-0" :color="registerButtonColor" :button-style="registerButtonStyle ?? undefined" appearance="solid" :loading="isLoading" />
    </div>

  </a-form>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { reactive, computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@stores/auth.js'
import { router } from '@inertiajs/vue3'
import FormField from '@components/forms/FormField.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { registerUser } from '../data/api'

const { t } = useI18n()
const emit = defineEmits(['click-back-to-login'])
const props = defineProps<{
  branding?: {
    slug?: string
  }
  brandingColors?: {
    brand?: string
    primary?: string
    highlight?: string
    secondary?: string
  }
}>()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  business_slug: ''
})

const isLoading = ref(false)
const serverMessage = ref('')

const rules = computed(() => ({
  name: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.name.label') }), trigger: ['change', 'blur'] }
  ],
  email: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.email.label') }), trigger: ['change', 'blur'] },
    { type: 'email', message: t('validation.email'), trigger: ['change', 'blur'] }
  ],
  password: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.password.label') }), trigger: ['change', 'blur'] },
    { min: 8, message: t('validation.minChars', { count: 8 }), trigger: ['change', 'blur'] }
  ],
  password_confirmation: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.passwordConfirmation.label') }), trigger: ['change', 'blur'] },
    { validator: (_: any, value: string) => (value === form.password ? Promise.resolve() : Promise.reject(t('validation.invalid'))), trigger: ['change', 'blur'] }
  ]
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
  const store = useAuthStore()
  isLoading.value = true
  serverMessage.value = ''
  
  // Set business_slug from props if available
  if (props.branding?.slug) {
    form.business_slug = props.branding.slug
  }

  try {
    const session = await registerUser(form)
    if ((session as any)?.token) {
       store.setSession(session as any)
       await createWebSession(form.email, form.password)
       router.visit('/dashboard')
    } else if ((session as any)?.message) {
      serverMessage.value = (session as any).message
    }
  } catch (error: any) {
    logger.error('Registration error:', error)
    if (error.response?.data?.message) {
      serverMessage.value = error.response.data.message
    } else {
      serverMessage.value = t('auth.loginFailed')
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
</style>
