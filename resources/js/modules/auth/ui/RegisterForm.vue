<template>
  <a-form :model="register" :rules="rules" layout="vertical" class="!space-y-4" @finish="submit">
    
    <a-form-item :name="['business','name']">
      <label for="business_name" class="text-white/30 text-xs pl-2">{{ t('entities.business.name.label') }}</label>
      <FieldInput id="business_name" v-model:value="register.business.name" :placeholder="t('entities.business.name.placeholder')" autocomplete="organization"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="Building"
      />
    </a-form-item>

    <a-form-item :name="['user','name']">
      <label for="user_name" class="text-white/30 text-xs pl-2">{{ t('entities.user.name.label') }}</label>
      <FieldInput id="user_name" v-model:value="register.user.name" :placeholder="t('entities.user.name.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="User"
      />
    </a-form-item>

    <a-form-item :name="['user','email']">
      <label for="user_email" class="text-white/30 text-xs pl-2">{{ t('entities.user.email.label') }}</label>
      <FieldInput id="user_email" v-model:value="register.user.email" :placeholder="t('entities.user.email.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="Mail"
      />
      <p v-if="errors['user.email'] || errors['unit.email'] || errors['email']" class="text-red-400 text-xs mt-1">{{ errors['user.email'] || errors['unit.email'] || errors['email'] }}</p>
    </a-form-item>
    
    <a-form-item :name="['user','password']">
      <label for="password" class="text-white/30 text-xs pl-2">{{ t('entities.user.password.label') }}</label>
      <FieldInput type="password" id="password" autocomplete="new-password" v-model:value="register.user.password" :placeholder="t('entities.user.password.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="Lock"
      />
    </a-form-item>
    
    <a-form-item :name="['user','password_confirmation']">
      <label for="password_confirmation" class="text-white/30 text-xs pl-2">{{ t('entities.user.passwordConfirmation.label') }}</label>
      <FieldInput type="password" id="password_confirmation" autocomplete="new-password" v-model:value="register.user.password_confirmation"
        :placeholder="t('entities.user.passwordConfirmation.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
        icon-left="Lock"
      />
    </a-form-item>

    <div class="flex mt-7 gap-2">
      <GlobalButton :label="t('auth.backToLogin')" icon="LogIn" class="w-full !border-0 !text-white/80 !bg-transparent !pl-1 !text-left hover:!text-white" @click="emit('click-back-to-login')" />
      <GlobalButton type="submit" :label="t('auth.registerBusiness')" icon="UserPlus" class="w-full !border-0" color="blue" appearance="solid" />
    </div>

  </a-form>
</template>

<script setup lang="ts">
import { reactive, computed }         from 'vue'
import { useI18n }          from 'vue-i18n'
import { registerBusiness } from '../data/api'
import { usePage }          from '@inertiajs/vue3'
import { useAuthStore }     from '@/stores/auth.js'
import FieldInput           from '@components/forms/FieldInput.vue'
import GlobalButton         from '@components/ui/buttons/GlobalButton.vue'

const { t }     = useI18n()
const emit      = defineEmits(['click-back-to-login'])

const register  = reactive({
  business:     { name: '', domain: '', slug: '' },
  unit:         { name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user:         { name: '', email: '', password: '', password_confirmation: '' }
})
const errors    = usePage().props.errors ?? {}
const rules     = computed(() => ({
  business: {
    name: [
      { required: true, message: t('validation.requiredField', { field: t('entities.business.name.label') }), trigger: ['change','blur'] }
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

async function submit() {
  const store   = useAuthStore()
  const payload = {
    business:   register.business,
    unit:       { ...register.unit, email: register.user.email },
    user:       register.user
  } as any
  const session = await registerBusiness(payload)
  if ((session as any)?.token) {
    store.setSession(session as any)
  }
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
