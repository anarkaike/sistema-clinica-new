<template>
  <form class="space-y-2" @submit.prevent="submit">
    <div>
      <label for="business_name" class="text-white/30 text-xs pl-2">
        {{ t('entities.business.name.label') }}
      </label>
      <FieldInput
        id="business_name"
        v-model:value="register.business.name"
        :placeholder="t('entities.business.name.placeholder')"
        autocomplete="username"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
      <p v-if="errors['business.name']" class="text-red-400 text-xs mt-1">{{ errors['business.name'] }}</p>
    </div>
    <div>
      <label for="business_name" class="text-white/30 text-xs pl-2">
        {{ t('entities.user.name.label') }}
      </label>
      <FieldInput
        id="unit_email"
        v-model:value="register.business.email"
        :placeholder="t('entities.user.name.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
      <p v-if="errors['unit.email']" class="text-red-400 text-xs mt-1">{{ errors['unit.email'] }}</p>
    </div>
    <div>
      <label for="business_name" class="text-white/30 text-xs pl-2">
        {{ t('entities.user.email.label') }}
      </label>
      <FieldInput
        id="unit_email"
        v-model:value="register.business.email"
        :placeholder="t('entities.user.email.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
      <p v-if="errors['unit.email']" class="text-red-400 text-xs mt-1">{{ errors['unit.email'] }}</p>
    </div>
    <div>
      <label for="business_name" class="text-white/30 text-xs pl-2 flex">
        {{ t('entities.user.password.label') }}

        <div class="mt-1.5 h-1 w-[calc(100%-20px)] mx-[10px] bg-neutral-700/50 rounded">
          <div :class="['h-full rounded', strengthColorClass]" :style="{ width: strengthPercent + '%' }"></div>
        </div>
      </label>
      <FieldInput
        type="password"
        id="password"
        autocomplete="new-password"
        v-model:value="register.user.password"
        :placeholder="t('entities.user.password.placeholder')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
    </div>
    <div>
      <label for="business_name" class="text-white/30 text-xs pl-2">
        {{ t('entities.user.passwordConfirmation.label') }}
      </label>
      <FieldInput
        type="password"
        id="password_confirmation"
        autocomplete="new-password"
        v-model:value="register.user.password_confirmation"
        :placeholder="t('entities.user.passwordConfirmation.placeholder')"
        @click="emit('click')"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white !focus:text-white !border-white/20 !focus:border-white/40 placeholder-white-500"
      />
    </div>
    <GlobalButton type="submit"  :label="t('auth.login')" class="w-full !border-0 mt-4" color="blue" appearance="solid" />
    <GlobalButton :label="t('auth.backToLogin')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5 mt-5" @click="emit('click-back-to-login')" />
  </form>
</template>

<script setup>
import { reactive, ref, computed }  from 'vue';
import { useI18n }                  from 'vue-i18n'
import { router, usePage }          from '@inertiajs/vue3';
import { useAuthStore }             from '@/stores/auth.js';
import { getPasswordScore, getStrengthColor, getStrengthPercent } from '@/utils/passwordStrength.js';
import FieldInput                   from '@components/forms/FieldInput.vue'
import GlobalButton                 from '@components/ui/buttons/GlobalButton.vue'

const { t } = useI18n()
const emit  = defineEmits(['click'])

const form      = reactive({ username: '', password: '' });
const register  = reactive({
  business: { name: '', domain: '', slug: '' },
  unit:     { email: '', name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user:     { name: '', email: '', password: '', password_confirmation: '' } 
});
const showPassword        = ref(false);
const isRegister          = ref(false);
const errors              = usePage().props.errors ?? {};

const strengthScore       = computed(() => getPasswordScore(register.user.password));
const strengthPercent     = computed(() => getStrengthPercent(strengthScore.value));
const strengthColorClass  = computed(() => getStrengthColor(strengthScore.value));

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
</script>

<style>
.ant-input-password .anticon { color: #FFF !important; }

/* Fundo e cor do input interno do Ant Design */
.ant-input,
.ant-input-affix-wrapper .ant-input {
  background-color: #4B5455 !important;
  color: #ffffff !important;
}

/* Wrapper com ícone (olho) */
.ant-input-affix-wrapper {
  background-color: #4B5455 !important;
}

/* Placeholder coerente no tema escuro */
.ant-input::placeholder { color: rgba(255,255,255,0.6) !important; }

/* Autofill do Chrome/Safari aplicado ao input interno */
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
