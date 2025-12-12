<template>
  <div class="min-h-svh bg-gradient-to-b from-black via-[#061a1a] to-[#052324] flex items-center justify-center p-4">

    <LocaleSwitcher fullWidth size="large" icon-only-closed class="!absolute !top-4 !right-4" />

    <div>
      <div class="p-8 w-[400px] rounded-2xl bg-neutral-600/30 backdrop-blur shadow-2xl border border-white/10">

        <div class="flex flex-col items-center space-y-2">
          <div class="h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center shadow">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" class="h-7 w-7">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M7 8h8M7 12h8M7 16h5" />
              </svg>
          </div>
            <h1 class="text-white text-xl font-semibold">{{ t('app.welcome') }}</h1>
            <p class="text-white/60 text-sm">{{ t('app.title') }}</p>
        </div>

        <LoginForm v-if="activeLoginPage" @click-forgot-password="toPageForgotPassword" @click-register="toPageRegister" />
        <RegisterForm v-else-if="activeRegisterPage" @click-back-to-login="toPageLogin" />
        <ForgotPasswordForm v-else-if="activeForgotPasswordPage" @click-back-to-login="toPageLogin" />

<!--        <GlobalButton :label="t('auth.forgotPassword')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5" />-->
<!--        <GlobalButton v-if="!isRegister" type="submit"  :label="t('auth.login')" class="w-full !border-0" color="blue" appearance="solid" />-->
<!--        <GlobalButton v-else="!isRegister" type="submit"  :label="t('auth.register')" class="w-full !border-0" color="blue" appearance="ghost" />-->

<!--        <GlobalButton :label="isRegister ? t('auth.backToLogin') : t('auth.registerClinic')" class="w-full !border-0 !text-white/80 !bg-transparent" @click="toggleMode" />-->

      </div>


      <div class="mt-6 text-center text-white/60 text-xs">
        {{ t('app.footer') }}
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
import ForgotPasswordForm from '@/Pages/Auth/components/ForgotPasswordForm.vue'
import { computed, ref }  from 'vue'
import { useI18n }        from 'vue-i18n'
import LocaleSwitcher     from '@/components/ui/LocaleSwitcher.vue'
import GlobalButton       from '@/components/ui/buttons/GlobalButton.vue'
import LoginForm          from '@/Pages/Auth/components/LoginForm.vue'
import RegisterForm       from '@/Pages/Auth/components/RegisterForm.vue'

const { t }       = useI18n()
enum PAGES {
  LOGIN           = 'login',
  REGISTER        = 'register',
  FORGOT_PASSWORD = 'forgot_password'
}
const activePage = ref(PAGES.LOGIN)
const changePage = (page: PAGES) => activePage.value = page

const activeLoginPage           = computed(() => activePage.value === PAGES.LOGIN)
const activeRegisterPage        = computed(() => activePage.value === PAGES.REGISTER)
const activeForgotPasswordPage  = computed(() => activePage.value === PAGES.FORGOT_PASSWORD)

const toPageLogin               = () => changePage(PAGES.LOGIN)
const toPageRegister            = () => changePage(PAGES.REGISTER)
const toPageForgotPassword      = () => changePage(PAGES.FORGOT_PASSWORD)
</script>


<style>
.ant-input-password .anticon {
  color: #FFF !important;
}
/* Seleciona campos de texto e senha para o truque de anulação do autofill */
input[type="text"]:-webkit-autofill,
input[type="email"]:-webkit-autofill,
input[type="password"]:-webkit-autofill,

/* Garante a aplicação para todos os estados (hover, focus) */
input[type="text"]:-webkit-autofill:hover,
input[type="email"]:-webkit-autofill:hover,
input[type="password"]:-webkit-autofill:hover,
input[type="text"]:-webkit-autofill:focus,
input[type="email"]:-webkit-autofill:focus,
input[type="password"]:-webkit-autofill:focus {

    /* 1. ANULAR O FUNDO BRANCO/AMARELO */
    /* Substitua #2c2c2c pela cor de fundo exata do seu campo de input. */
    -webkit-box-shadow: 0 0 0px 1000px #4B5455 inset !important;

    /* 2. ANULAR A COR DO TEXTO PADRÃO (PRETO) */
    /* Força o texto para branco ou a cor de texto desejada. */
    -webkit-text-fill-color: #ffffff !important;

    /* 3. Previne o flash de cor durante a transição */
    transition: background-color 5000s ease-in-out 0s;
}
</style>
