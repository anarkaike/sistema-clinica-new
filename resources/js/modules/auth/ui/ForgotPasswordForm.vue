<template>
  <a-form :model="form" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">

    <a-form-item name="email">
      <label for="email" class="text-white/30 text-xs pl-2">{{ t('entities.user.email.label') }}</label>
      <FieldInput id="email" v-model:value="form.email" :placeholder="t('entities.user.email.placeholder')" autocomplete="email"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="Mail"
      /> 
    </a-form-item>
      
    <GlobalButton type="submit" :label="t('auth.sendResetLink')" icon="Mail" class="w-full !border-0 !mt-1" color="blue" appearance="solid" />
    <GlobalButton :label="t('auth.backToLogin')" icon="LogIn" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 mt-5 hover:!text-white" @click="emit('click-back-to-login')" />

    <p v-if="message" class="text-white/70 text-xs mt-2">{{ message }}</p>

  </a-form>
</template>

<script setup lang="ts">
import { reactive, ref, computed }          from 'vue'
import { useI18n }                from 'vue-i18n'
import { requestPasswordReset }   from '../data/api'
import FieldInput                 from '@components/forms/FieldInput.vue'
import GlobalButton               from '@components/ui/buttons/GlobalButton.vue'

const { t }     = useI18n()
const emit      = defineEmits(['click-back-to-login'])

const form      = reactive({ email: '' })
const message   = ref('')
const rules     = computed(() => ({
  email: [
    { required: true, message: t('validation.requiredField', { field: t('entities.user.email.label') }), trigger: ['change','blur'] },
    { type: 'email', message: t('validation.email'), trigger: ['change','blur'] }
  ]
}))

async function submit() {
  const ok      = await requestPasswordReset(form)
  message.value = ok ? t('auth.resetLinkSent') : t('auth.resetLinkError')
}
</script>

<style>
.ant-input { background-color: #4B5455 !important; color: #ffffff !important; }
.ant-input::placeholder { color: rgba(255,255,255,0.6) !important; }
</style>
