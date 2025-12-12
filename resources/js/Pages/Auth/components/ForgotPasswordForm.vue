<template>
  <form class="space-y-4" @submit.prevent="submit">
    <div>
      <label for="username" class="text-white/30 text-xs pl-2">{{ t('entities.user.email.label') }}</label>
      <FieldInput id="username" v-model:value="form.username" :placeholder="t('entities.user.email.placeholder')" autocomplete="username"
          class="!bg-neutral-50/20 !focus:bg-neutral-50/30 !text-white/50 !focus:text-white !border-white/20 !focus:border-white/40"
      />
    </div>
    <GlobalButton type="submit"  :label="t('auth.login')" class="w-full !border-0" color="blue" appearance="solid" />
    <GlobalButton :label="t('auth.backToLogin')" class="w-full !border-0 !text-white/80 !bg-transparent !py-0 !h-5" @click="emit('click-back-to-login')" />
  </form>
</template>

<script setup>
import { reactive, ref }      from 'vue';
import { useI18n }            from 'vue-i18n'
import { router, usePage }    from '@inertiajs/vue3';
import { useAuthStore }       from '@/stores/auth.js';
import FieldInput             from '@/components/forms/FieldInput.vue'
import GlobalButton           from '@/components/ui/buttons/GlobalButton.vue'

const { t }                   = useI18n()
const emit                    = defineEmits(['click-back-to-login'])



const form                    = reactive({ username: '', password: '' });
const register                = reactive({
  business:   { name: '', domain: '', slug: '' },
  unit:       { email: '', name: 'Matriz', timezone: 'America/Sao_Paulo' },
  user:       { name: '', email: '', password: '', password_confirmation: '' },
});
const isRegister = ref(false);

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
