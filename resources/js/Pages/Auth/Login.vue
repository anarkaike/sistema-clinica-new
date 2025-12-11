<template>
  <div class="min-h-svh bg-gradient-to-b from-black via-[#061a1a] to-[#052324] flex items-center justify-center p-4">
    <div class="w-full max-w-sm rounded-2xl bg-neutral-900/80 backdrop-blur shadow-2xl border border-white/5">
      <div class="p-6">
        <div class="flex flex-col items-center space-y-2">
          <div class="h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center shadow">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" class="h-7 w-7">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M7 8h8M7 12h8M7 16h5" />
            </svg>
          </div>
          <h1 class="text-white text-xl font-semibold">
            {{ t('app.welcome') }}
          </h1>
          <p class="text-white/60 text-sm">
            {{ t('app.title') }}
          </p>
          <div class="w-full mt-4">
            <LocaleSwitcher fullWidth size="large" />
          </div>
        </div>

        <form class="mt-6 space-y-4" @submit.prevent="submit">
          <div>
            <label class="sr-only" for="username">
              {{ t('auth.username') }}
            </label>
            <input
              id="username"
              type="text"
              v-model="form.username"
              class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
              :placeholder="t('auth.username')"
              autocomplete="username"
              v-if="!isRegister"
            />
          </div>

          <div class="relative" v-if="!isRegister">
            <label class="sr-only" for="password">
              {{ t('auth.password') }}
            </label>
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              v-model="form.password"
              class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2 pr-10"
              :placeholder="t('auth.password')"
              autocomplete="current-password"
            />
            <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
              <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.01 9.964 7.178.07.207.07.437 0 .644C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.01-9.964-7.178z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.32 16.168 7.258 19.178 11.898 19.178c1.602 0 3.126-.314 4.503-.887M6.594 6.594A10.504 10.504 0 0111.898 4.822c4.64 0 8.577 3.01 9.964 7.178a1.013 1.013 0 010 .644c-.45 1.325-1.197 2.515-2.17 3.496M3 3l18 18" />
              </svg>
            </button>
          </div>

          <div v-if="isRegister" class="space-y-3">
            <div>
              <label class="sr-only" for="business_name">{{ t('auth.registerClinic') }}</label>
              <input id="business_name" type="text" v-model="register.business.name" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2" :placeholder="t('auth.registerClinic')" />
              <p v-if="errors['business.name']" class="text-red-400 text-xs mt-1">{{ errors['business.name'] }}</p>
            </div>
            <div class="grid grid-cols-1 gap-3">
              <div>
                <label class="sr-only" for="unit_email">{{ t('auth.unitEmail') }}</label>
                <input id="unit_email" type="email" v-model="register.unit.email" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2" :placeholder="t('auth.unitEmail')" />
                <p v-if="errors['unit.email']" class="text-red-400 text-xs mt-1">{{ errors['unit.email'] }}</p>
              </div>
              <div>
                <label class="sr-only" for="user_name">{{ t('auth.yourName') }}</label>
                <input id="user_name" type="text" v-model="register.user.name" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2" :placeholder="t('auth.yourName')" />
                <p v-if="errors['user.name']" class="text-red-400 text-xs mt-1">{{ errors['user.name'] }}</p>
              </div>
              <div>
                <label class="sr-only" for="user_email">{{ t('auth.yourEmail') }}</label>
                <input id="user_email" type="email" v-model="register.user.email" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2" :placeholder="t('auth.yourEmail')" />
                <p v-if="errors['user.email']" class="text-red-400 text-xs mt-1">{{ errors['user.email'] }}</p>
              </div>
              <div class="relative">
                <label class="sr-only" for="user_password">{{ t('auth.password') }}</label>
                <input :type="showPassword ? 'text' : 'password'" id="user_password" v-model="register.user.password" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2 pr-10" :placeholder="t('auth.password')" autocomplete="new-password" />
                <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
                  <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.01 9.964 7.178.07.207.07.437 0 .644C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.01-9.964-7.178z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.32 16.168 7.258 19.178 11.898 19.178c1.602 0 3.126-.314 4.503-.887M6.594 6.594A10.504 10.504 0 0111.898 4.822c4.64 0 8.577 3.01 9.964 7.178a1.013 1.013 0 010 .644c-.45 1.325-1.197 2.515-2.17 3.496M3 3l18 18" /></svg>
                </button>
                <div class="mt-2 h-1.5 w-full bg-neutral-700/50 rounded">
                  <div :class="['h-full rounded', strengthColorClass]" :style="{ width: strengthPercent + '%' }"></div>
                </div>
              </div>
              <div>
                <label class="sr-only" for="user_password_confirmation">{{ t('auth.passwordConfirm') }}</label>
                <input :type="showPassword ? 'text' : 'password'" id="user_password_confirmation" v-model="register.user.password_confirmation" class="w-full rounded-md bg-neutral-800 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2" :placeholder="t('auth.passwordConfirm')" autocomplete="new-password" />
                <p v-if="errors['user.password']" class="text-red-400 text-xs mt-1">{{ errors['user.password'] }}</p>
              </div>
            </div>
          </div>

          <button v-if="!isRegister" type="submit" class="w-full rounded-md bg-blue-600 hover:bg-blue-500 text-white font-medium py-2">{{ t('auth.login') }}</button>
          <button v-else type="submit" class="w-full rounded-md bg-blue-600 hover:bg-blue-500 text-white font-medium py-2">{{ t('auth.register') }}</button>
          <button type="button" class="w-full bg-transparent text-white/90 hover:text-white font-medium py-2" @click="toggleMode">{{ isRegister ? t('auth.backToLogin') : t('auth.registerClinic') }}</button>
        </form>

        <div class="mt-6 text-center text-white/60 text-xs">{{ t('app.title') }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue';
import { useI18n } from 'vue-i18n'
import { router, usePage } from '@inertiajs/vue3';
import { useAuthStore } from '@/stores/auth.js';
import { getPasswordScore, getStrengthColor, getStrengthPercent } from '@/utils/passwordStrength.js';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher.vue'

const { t } = useI18n()

const form = reactive({ username: '', password: '' });
const register = reactive({
  business: { name: '', domain: '', slug: '' },
  unit: { email: '', name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user: { name: '', email: '', password: '', password_confirmation: '' },
});
const showPassword = ref(false);
const isRegister = ref(false);
const errors = usePage().props.errors ?? {};

const strengthScore = computed(() => getPasswordScore(register.user.password));
const strengthPercent = computed(() => getStrengthPercent(strengthScore.value));
const strengthColorClass = computed(() => getStrengthColor(strengthScore.value));

function submit() {
  const store = useAuthStore();
  if (!isRegister.value) {
    router.post('/login', form, {
      onSuccess: () => {
        const page = usePage();
        const session = page.props.auth;
        if (session?.token) {
          store.setSession(session);
        }
      },
    });
  } else {
    router.post('/register/clinic', register, {
      onSuccess: () => {
        const page = usePage();
        const session = page.props.auth;
        if (session?.token) {
          store.setSession(session);
        }
      },
      onError: () => {
        // atualiza referência para exibir mensagens recebidas do servidor
      },
    });
  }
}

function toggleMode() {
  isRegister.value = !isRegister.value;
}
</script>
