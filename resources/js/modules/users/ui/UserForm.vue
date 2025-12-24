<template>
  <a-form class="ctn-user-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import { User } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import UserMainForm from './forms/UserMainForm.vue'
import UserMainLine from './forms/UserMainLine.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateUser, useUpdateUser } from '../data/queries'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit = defineEmits(['close'])
const activeFormTab: Ref<string[]> = ref(['main'])
const activeClass = (tab: string) => (activeFormTab.value || []).includes(tab) ? '!font-bold' : ''

const panels = {
  main: {
    header: UserMainLine,
    content: UserMainForm,
  },
}

const auth = useAuthStore(pinia)
// ⚠️ NOTA: business_id vem do auth.user (injetado pelo middleware para contexto de sessão)
// Mas users NÃO têm business_id diretamente - é usado apenas para criar membership
const businessId = computed(() => {
  // Tenta obter do auth.user (injetado pelo middleware)
  if (auth?.user?.business_id) {
    return Number(auth.user.business_id)
  }
  // Fallback: tenta obter do membership do auth
  if (auth?.membership?.business_id) {
    return Number(auth.membership.business_id)
  }
  // Fallback: tenta obter do business do auth
  if (auth?.business?.business_id) {
    return Number(auth.business.business_id)
  }
  return 0
})

const createMutation = useCreateUser()
const updateMutation = useUpdateUser()

const form = ref<User>({
  id: Number(editingEntity.value?.id) || 0,
  name: editingEntity.value?.name || '',
  email: editingEntity.value?.email || '',
  password: null,
  password_confirmation: null,
  phone: editingEntity.value?.phone || null,
  full_name: editingEntity.value?.full_name || null,
  cpf: editingEntity.value?.cpf || null,
  birth_date: editingEntity.value?.birth_date || null,
  avatar_url: editingEntity.value?.avatar_url || null,
  is_active: editingEntity.value?.is_active !== undefined ? editingEntity.value.is_active : true,
  role: editingEntity.value?.role || null,
  membership: editingEntity.value?.membership || null,
})

watch(editingEntity, (user) => {
  if (user) {
    form.value = {
      ...(user as any),
      id: Number((user as any)?.id ?? 0),
      password: null,
      password_confirmation: null,
    } as User
  } else {
    form.value = {
      id: 0,
      name: '',
      email: '',
      password: null,
      password_confirmation: null,
      phone: null,
      full_name: null,
      cpf: null,
      birth_date: null,
      avatar_url: null,
      is_active: true,
      role: null,
      membership: null,
    } as User
  }
}, { immediate: true, deep: true })

const submit = () => {
  // ⚠️ IMPORTANTE: business_id é necessário para criar membership (via UserObserver)
  // Mas não faz parte do objeto User - é enviado separadamente
  const payload: any = {
    ...form.value,
    business_id: businessId.value || 0, // Necessário para criar membership
  }

  // Remove password_confirmation do payload (não é enviado ao backend)
  delete payload.password_confirmation

  // Se estiver editando e não forneceu senha, remove do payload
  if (editingEntity.value && !payload.password) {
    delete payload.password
  }

  if (editingEntity.value) {
    updateMutation.mutate(
      { id: Number(editingEntity.value.id), payload },
      {
        onSuccess: () => {
          emit('close')
          clearEditingEntity()
        },
      }
    )
  } else {
    createMutation.mutate(payload, {
      onSuccess: () => {
        emit('close')
        clearEditingEntity()
      },
    })
  }
}

defineExpose({
  submit
})
</script>

<style scoped>
/* Garantir que os campos no formulário de usuários tenham cores corretas no modo claro */
.ctn-user-form :deep(.ant-input),
.ctn-user-form :deep(.ant-input-affix-wrapper),
.ctn-user-form :deep(.ant-input-number),
.ctn-user-form :deep(.ant-picker),
.ctn-user-form :deep(.ant-select .ant-select-selector),
.ctn-user-form :deep(.ant-textarea) {
  color: #1f2937 !important;
  background-color: #ffffff !important;
}

.ctn-user-form :deep(.ant-input-affix-wrapper .ant-input),
.ctn-user-form :deep(.ant-input-affix-wrapper input) {
  color: #1f2937 !important;
  background-color: transparent !important;
}

.ctn-user-form :deep(.ant-input::placeholder),
.ctn-user-form :deep(.ant-select-selection-placeholder),
.ctn-user-form :deep(.ant-picker-input input::placeholder) {
  color: #9ca3af !important;
}

.ctn-user-form :deep(.ant-select-arrow),
.ctn-user-form :deep(.ant-picker-suffix),
.ctn-user-form :deep(.anticon) {
  color: #6b7280 !important;
}

.ctn-user-form :deep(.ant-select-selection-item),
.ctn-user-form :deep(.ant-select-selection-search-input) {
  color: #1f2937 !important;
}
</style>

