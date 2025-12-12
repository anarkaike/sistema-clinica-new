<template>
  <form class="space-y-4" @submit.prevent="submit">
    <div>
      <label for="username" class="text-white/30 text-xs pl-2">{{ t('entities.user.email.label') }}</label>
      <FieldInput id="username" v-model:value="form.username" :placeholder="t('auth.username')" autocomplete="username"
        class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white/50 !focus:text-white !border-white/20 !focus:border-white/40"
      />
    </div>
    <div>
      <label for="username" class="text-white/30 text-xs pl-2">{{ t('entities.user.password.label') }}</label>
      <FieldInput id="password" type="password" v-model:value="form.password" :placeholder="t('entities.user.password.placeholder')"
        class="!bg-neutral-50/20 !hover:bg-neutral-50/30 !text-white/50 !hover:text-white !border-white/20 !hover:border-white/40"
      />
    </div>
    <GlobalButton v-if="!isRegister" type="submit"  :label="t('auth.login')" class="w-full !border-0 mt-4" color="blue" appearance="solid" />
    <div class="flex gap-2 mt-3">
      <GlobalButton @click="emit('click-forgot-password')" :label="t('auth.forgotPassword')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5" />
      <GlobalButton @click="emit('click-register')" :label="t('auth.register')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5" />
    </div>
  </form>
</template>

<script setup>
import { reactive, ref }    from 'vue';
import { useI18n }          from 'vue-i18n'
import { router, usePage }  from '@inertiajs/vue3';
import { useAuthStore }     from '@/stores/auth.js';
import FieldInput           from '@/components/forms/FieldInput.vue'
import GlobalButton         from '@/components/ui/buttons/GlobalButton.vue'

const { t }                 = useI18n()
const emit                  = defineEmits(['click-forgot-password', 'click-register'])

const form                  = reactive({ username: '', password: '' });
const register              = reactive({
  business:     { name: '', domain: '', slug: '' },
  unit:         { email: '', name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user:         { name: '', email: '', password: '', password_confirmation: '' },
});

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
