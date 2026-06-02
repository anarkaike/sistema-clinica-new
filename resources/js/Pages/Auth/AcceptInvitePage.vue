<template>
  <div class="min-h-svh flex items-center justify-center p-[10px] bg-gradient-to-b from-[#000000] to-[#0B3131]">
    <div class="w-full md:w-[400px]">
      <div class="p-3 pt-5 md:pt-10 pb-7 md:p-8 rounded-2xl bg-neutral-600/30 backdrop-blur shadow-2xl border border-white/10">
        <LocaleSwitcher fullWidth size="large" icon-only-closed class="!absolute !top-4 !right-4" />

        <div class="flex flex-col items-center space-y-2 mb-6">
          <div class="h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center shadow">
            <Icon name="UserPlus" class="h-6 w-6 text-white" />
          </div>
          <h1 class="text-white text-xl font-semibold">{{ t('invite.title') }}</h1>
          <p class="text-white/60 text-sm text-center">
            {{ businessName ? t('invite.subtitle', { business: businessName }) : t('invite.subtitleGeneric') }}
          </p>
          <p v-if="email" class="text-white/80 text-sm">{{ email }}</p>
        </div>

        <template v-if="!valid">
          <div class="text-center space-y-4">
            <p class="text-red-400 text-sm">{{ t('invite.invalid') }}</p>
            <GlobalButton :label="t('invite.toLogin')" icon="LogIn" color="blue" appearance="solid" class="w-full !border-0" @click="goToLogin" />
          </div>
        </template>

        <a-form v-else :model="form" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">
          <FormField name="name" id="name" :label="t('entities.user.name.label')" theme="dark" type="text" icon-left="User"
            v-model:value="form.name" :placeholder="t('entities.user.name.placeholder')" :error="errors.name" autocomplete="name" />
          <FormField name="password" id="password" :label="t('entities.user.password.label')" theme="dark" type="password" icon-left="Lock"
            v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')" :error="errors.password" autocomplete="new-password" />
          <FormField name="password_confirmation" id="password_confirmation" :label="t('entities.user.passwordConfirmation.label')" theme="dark" type="password" icon-left="Lock"
            v-model:value="form.password_confirmation" :placeholder="t('entities.user.passwordConfirmation.placeholder')" autocomplete="new-password" />

          <GlobalButton type="submit" :label="t('invite.accept')" icon="Check" color="blue" appearance="solid" class="w-full !border-0" :loading="isLoading" />

          <p v-if="message" class="text-red-400 text-xs mt-2">{{ message }}</p>
          <p v-if="success" class="text-green-400 text-xs mt-2">{{ t('invite.success') }}</p>
        </a-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { acceptInvitation } from '@modules/auth/data/api'
import FormField from '@components/forms/FormField.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import LocaleSwitcher from '@/components/ui/LocaleSwitcher.vue'
import Icon from '@components/ui/Icon.vue'

const props = defineProps<{
  token: string
  email?: string | null
  businessName?: string | null
  valid: boolean
}>()

const { t } = useI18n()

const form = reactive({ name: '', password: '', password_confirmation: '' })
const errors = reactive<{ name?: string; password?: string }>({})
const message = ref('')
const success = ref(false)
const isLoading = ref(false)

const rules = computed(() => ({
  name: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.name.label') }), trigger: ['change', 'blur'] },
  ],
  password: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.password.label') }), trigger: ['change', 'blur'] },
    { min: 8, message: t('validation.minChars', { count: 8 }), trigger: ['change', 'blur'] },
  ],
  password_confirmation: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.passwordConfirmation.label') }), trigger: ['change', 'blur'] },
    { validator: (_: any, value: string) => (value === form.password ? Promise.resolve() : Promise.reject(t('validation.invalid'))), trigger: ['change', 'blur'] },
  ],
}))

async function submit(): Promise<void> {
  isLoading.value = true
  message.value = ''
  errors.name = undefined
  errors.password = undefined
  try {
    await acceptInvitation(props.token, { ...form })
    success.value = true
    setTimeout(() => router.visit('/login'), 1500)
  } catch (e: any) {
    const fieldErrors = e?.response?.data?.errors
    if (fieldErrors) {
      errors.name = fieldErrors.name?.[0]
      errors.password = fieldErrors.password?.[0] || fieldErrors.token?.[0]
    }
    message.value = e?.response?.data?.message || (t('invite.error') as string)
  } finally {
    isLoading.value = false
  }
}

function goToLogin(): void {
  router.visit('/login')
}
</script>
