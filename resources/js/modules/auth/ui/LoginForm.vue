<template>
  <form class="space-y-2" @submit.prevent="submit">
    <div>
      <label for="username" class="text-white/30 text-xs pl-2">{{ t('entities.user.email.label') }}</label>
      <FieldInput id="username" v-model:value="form.username" :placeholder="t('entities.user.email.placeholder')" autocomplete="username"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/70 placeholder-white-500 "
      />
    </div>
    <div>
      <label for="password" class="text-white/30 text-xs pl-2">{{ t('entities.user.password.label') }}</label>
      <FieldInput type="password" id="password" v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')" autocomplete="current-password"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
    </div>
    <GlobalButton type="submit" :label="t('auth.login')" class="w-full !border-0 mt-4" color="blue" appearance="solid" />

    <div class="flex gap-2 mt-3"> 
      <GlobalButton @click="emit('click-forgot-password')" :label="t('auth.forgotPassword')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 hover:!text-white" />
      <GlobalButton @click="emit('click-register')" :label="t('auth.register')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 hover:!text-white" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive }       from 'vue'
import { useI18n }        from 'vue-i18n'
import { login }          from '../data/api'
import { useAuthStore }   from '@/stores/auth.js'
import FieldInput         from '@components/forms/FieldInput.vue'
import GlobalButton       from '@components/ui/buttons/GlobalButton.vue'

const { t }       = useI18n()
const emit        = defineEmits(['click-forgot-password', 'click-register'])

const form        = reactive({ username: '', password: '' })

async function submit()   {
  const store     = useAuthStore()
  const session   = await login(form)
  if ((session as any)?.token) {
    store.setSession(session as any)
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
