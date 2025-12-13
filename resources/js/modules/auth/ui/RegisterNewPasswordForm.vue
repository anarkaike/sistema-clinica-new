<template>
  <a-form :model="form" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">

    <div class="text-white/80 text-sm">
      <div>{{ t('entities.business.name.label') }}: {{ info.businessName }}</div>
      <div>{{ t('entities.user.name.label') }}: {{ info.userName }}</div>
    </div>

    <FormField name="password" id="password" :label="t('entities.user.password.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')" autocomplete="new-password" />
    <FormField name="password_confirmation" id="password_confirmation" :label="t('entities.user.passwordConfirmation.label')" theme="dark" type="password" icon-left="Lock"
      v-model:value="form.password_confirmation" :placeholder="t('entities.user.passwordConfirmation.placeholder')" autocomplete="new-password" />

    <div class="flex flex-col sm:flex-row mt-4 gap-2">
      <GlobalButton @click="onCancel" :label="t('common.cancel')" icon="X" class="order-2 sm:order-1 w-full !border-0 !text-white/80 !bg-transparent !pl-1 !md:text-left hover:!text-white" />
      <GlobalButton type="submit" :label="t('common.save')" icon="Save" class="order-1 sm:order-2 w-full !border-0" color="blue" appearance="solid" :loading="isLoading" />
    </div>

    <p v-if="message" class="text-red-400 text-xs mt-2">{{ message }}</p>
  </a-form>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth.js'
import { router } from '@inertiajs/vue3'
import { verifyPasswordReset, resetPassword, cancelPasswordReset } from '../data/api'
import FormField from '@components/forms/FormField.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'

const { t } = useI18n()

const form = reactive({ password: '', password_confirmation: '' })
const info = reactive({ email: '', token: '', userName: '', businessName: '' })
const message = ref('')
const isLoading = ref(false)

function readParams() {
  try {
    const url = new URL(window.location.href)
    info.email = url.searchParams.get('email') || ''
    info.token = url.searchParams.get('token') || ''
  } catch {}
}

onMounted(async () => {
  readParams()
  try {
    const res = await verifyPasswordReset({ email: info.email, token: info.token })
    info.userName = res?.user?.name || res?.user?.email || ''
    info.businessName = res?.business?.name || ''
  } catch (e: any) {
    message.value = t('passwords.token') as string
  }
})

const rules = computed(() => ({
  password: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.password.label') }), trigger: ['change','blur'] },
    { min: 8, message: t('validation.minChars', { count: 8 }), trigger: ['change','blur'] }
  ],
  password_confirmation: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.passwordConfirmation.label') }), trigger: ['change','blur'] },
    { validator: (_: any, value: string) => (value === form.password ? Promise.resolve() : Promise.reject(t('validation.invalid'))), trigger: ['change','blur'] }
  ],
}))

async function submit() {
  isLoading.value = true
  message.value = ''
  try {
    const res = await resetPassword({ email: info.email, token: info.token, password: form.password, password_confirmation: form.password_confirmation })
    if ((res as any)?.token) {
      const store = useAuthStore()
      const u = (res as any)?.user || null
      const business = (res as any)?.business || null
      const businessUnit = (res as any)?.businessUnit || null
      store.setSession({ token: (res as any)?.token, user: u, business, businessUnit, expiresAt: (res as any)?.expiresAt } as any)
      await createWebSession(info.email, form.password)
      router.visit('/dashboard')
    } else {
      message.value = t('auth.resetLinkError') as string
    }
  } finally {
    isLoading.value = false
  }
}

async function onCancel() {
  try { await cancelPasswordReset({ email: info.email, token: info.token }) } catch {}
  router.visit('/login')
}

async function createWebSession(email: string, password: string) {
  try {
    const token = typeof document !== 'undefined' ? (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement | null)?.content : ''
    await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token || '' },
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

