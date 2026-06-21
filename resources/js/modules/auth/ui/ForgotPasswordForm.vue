<template>
  <a-form :model="form" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">

    <FormField name="email" id="email" :label="t('entities.user.email.label')" theme="dark" icon-left="Mail"
      v-model:value="form.email" :placeholder="t('entities.user.email.placeholder')" autocomplete="email"
    />
      
    <GlobalButton type="submit" :label="t('auth.sendResetLink')" icon="Mail" class="w-full !border-0 !mt-1" :color="forgotButtonColor" :button-style="forgotButtonStyle ?? undefined" appearance="solid" />
    <GlobalButton :label="t('auth.backToLogin')" icon="LogIn" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 mt-5 hover:!text-white" @click="emit('click-back-to-login')" />

    <p v-if="message" class="text-white/70 text-xs mt-2">{{ message }}</p>

  </a-form>
</template>

<script setup lang="ts">
import { reactive, ref, computed }          from 'vue'
import { useI18n }                from 'vue-i18n'
import { requestPasswordReset }   from '../data/api'
import FormField                  from '@components/forms/FormField.vue'
import GlobalButton               from '@components/ui/buttons/GlobalButton.vue'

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

const form      = reactive({ email: '' })
const message   = ref('')
const rules     = computed(() => ({
  email: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.email.label') }), trigger: ['change','blur'] },
    { type: 'email', message: t('validation.email'), trigger: ['change','blur'] }
  ]
}))

const forgotButtonColor = computed(() => {
  const color = props.brandingColors?.brand || props.brandingColors?.primary || 'blue'
  if (typeof color === 'string' && color.startsWith('#')) {
    return color
  }
  return color
})

const forgotButtonStyle = computed(() => {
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
  const ok      = await requestPasswordReset(form)
  message.value = ok ? t('auth.resetLinkSent') : t('auth.resetLinkError')
}
</script>

<style>
.ant-input { background-color: #4B5455 !important; color: #ffffff !important; }
.ant-input::placeholder { color: rgba(255,255,255,0.6) !important; }
</style>
