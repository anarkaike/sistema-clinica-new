<template>
  <div class="bg-business-bg-login" :class="[preview ? 'h-full w-full' : 'min-h-svh', 'flex items-center justify-center p-[10px]', !hasBackground ? 'bg-gradient-to-br from-[#0a0a0a] to-[#0f172a]' : 'bg-cover bg-center bg-no-repeat']">
    <component :is="'style'">
      .bg-business-bg-login {
        {{ cssString }}
      }
    </component>
    <div class="w-full !w-max-[100%] md:w-[400px] ">
      <div class="p-3 pt-5 md:pt-10 pb-7 md:p-8 rounded-2xl bg-neutral-600/30 backdrop-blur shadow-2xl border border-white/10">
        <LocaleSwitcher fullWidth size="large" icon-only-closed class="!absolute !top-4 !right-4" />
        <div class="flex flex-col items-center space-y-2 mb-6">
          <img v-if="branding?.logo" :src="branding.logo" class="h-16 w-auto object-contain mb-2" />
          <div v-else class="h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center shadow">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" class="h-7 w-7">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M7 8h8M7 12h8M7 16h5" />
              </svg>
          </div>
          <h1 class="text-white text-xl font-semibold">{{ t('app.welcome') }}</h1>
          <p class="text-white/60 text-sm">{{ branding?.name || t('app.title') }}</p>
        </div>
        <LoginForm          v-if="activeLoginPage"                :branding-colors="branding?.colors" :slug="branding?.slug" @click-forgot-password="toPageForgotPassword" @click-register="toPageRegister" />
        <UserForm           v-else-if="activeRegisterPage && branding?.slug" :branding="branding" :branding-colors="branding?.colors" @click-back-to-login="toPageLogin" />
        <RegisterForm       v-else-if="activeRegisterPage"        :branding-colors="branding?.colors" @click-back-to-login="toPageLogin" />
        <ForgotPasswordForm v-else-if="activeForgotPasswordPage"  :branding-colors="branding?.colors" @click-back-to-login="toPageLogin" />
        <RegisterNewPasswordForm v-else-if="activeForgotNewPasswordPage" />
      </div>
      <div class="mt-6 text-center text-white/60 text-xs">{{ branding?.name || t('app.footer') }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted }        from 'vue'
import { useI18n }              from 'vue-i18n'
import LocaleSwitcher           from '@/components/ui/LocaleSwitcher.vue'
import LoginForm                from '@/modules/auth/ui/LoginForm.vue'
import RegisterForm             from '@/modules/auth/ui/RegisterForm.vue'
import UserForm                 from '@/modules/auth/ui/UserForm.vue'
import ForgotPasswordForm       from '@/modules/auth/ui/ForgotPasswordForm.vue'
import RegisterNewPasswordForm  from '@/modules/auth/ui/RegisterNewPasswordForm.vue'
import { generateBackgroundCSS } from '@/utils/backgroundStyle'

const props = defineProps<{
  preview?: boolean
  branding?: {
    name?: string
    slug?: string
    logo?: string
    backgroundStyle?: any
    colors?: {
      brand?: string
      primary?: string
      highlight?: string
      secondary?: string
      bgLogin?: any
    }
  }
}>()

const computedBackgroundStyle = computed(() => {
    const style = props.branding?.backgroundStyle;
    if (!style) return {};
    
    // Check if it's already a CSS object (has standard CSS properties)
    // The preview component sends an object with 'backgroundImage' etc.
    if (style.backgroundImage || style.backgroundColor || style.background) {
        return style;
    }
    
    // Otherwise, assume it's the raw config object and generate CSS
    return generateBackgroundCSS(style);
})

const cssString = computed(() => {
    const style = computedBackgroundStyle.value;
    return Object.entries(style)
        .map(([key, value]) => `${key.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${value};`)
        .join(' ');
})

const hasBackground = computed(() => {
    const style = computedBackgroundStyle.value;
    return !!(style.backgroundImage || style.backgroundColor || style.background);
})

const { t }                     = useI18n()
enum PAGES {
  LOGIN                         = 'login',
  REGISTER                      = 'register',
  FORGOT_PASSWORD               = 'forgot_password',
  FORGOT_NEW_PASSWORD           = 'forgot-new-password'
}

function readPageFromUrl(): PAGES | null {
  try {
    const url = new URL(window.location.href)
    const p = url.searchParams.get('page') || ''
    if (p === PAGES.LOGIN) return PAGES.LOGIN
    if (p === PAGES.REGISTER) return PAGES.REGISTER
    if (p === PAGES.FORGOT_PASSWORD) return PAGES.FORGOT_PASSWORD
    if (p === PAGES.FORGOT_NEW_PASSWORD) return PAGES.FORGOT_NEW_PASSWORD
  } catch {}
  return null
}

onMounted(() => {
    // Persistência e Recuperação do Contexto do Business
    if (props.branding?.slug) {
        // Se a URL/Branding trouxe um slug explicitamente, atualizamos o localStorage imediatamente
        // para garantir que o contexto do usuário esteja sincronizado com o acesso atual.
        const currentStored = localStorage.getItem('last_business_slug');
        if (currentStored !== props.branding.slug) {
             localStorage.setItem('last_business_slug', props.branding.slug);
        }
    } else if (!props.preview && window.location.pathname === '/login') {
        // Se não identificou business e estamos na rota genérica, tentar recuperar do localStorage
        const lastSlug = localStorage.getItem('last_business_slug');
        if (lastSlug) {
            window.location.href = `/${lastSlug}/login${window.location.search}`;
        }
    }
})

function writePageToUrl(page: PAGES) {
  try {
    const url = new URL(window.location.href)
    url.searchParams.set('page', page)
    window.history.replaceState({}, '', url)
  } catch {}
}

const initialPage               = readPageFromUrl()
const activePage                = ref(initialPage || PAGES.LOGIN)
const changePage                = (page: PAGES) => { activePage.value = page; writePageToUrl(page) }
onMounted(() => { writePageToUrl(activePage.value) })

const activeLoginPage           = computed(() => activePage.value === PAGES.LOGIN)
const activeRegisterPage        = computed(() => activePage.value === PAGES.REGISTER)
const activeForgotPasswordPage  = computed(() => activePage.value === PAGES.FORGOT_PASSWORD)
const activeForgotNewPasswordPage  = computed(() => activePage.value === PAGES.FORGOT_NEW_PASSWORD)

const toPageLogin               = () => changePage(PAGES.LOGIN)
const toPageRegister            = () => changePage(PAGES.REGISTER)
const toPageForgotPassword      = () => changePage(PAGES.FORGOT_PASSWORD)
const toPageForgotNewPassword   = () => changePage(PAGES.FORGOT_NEW_PASSWORD)
</script>
