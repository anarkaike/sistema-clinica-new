<template>
  <a-form class="ctn-user-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed, provide } from 'vue'
import { User } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import UserMainForm from './forms/UserMainForm.vue'
import UserMainLine from './forms/UserMainLine.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateUser, useUpdateUser } from '../data/queries'
import { storeToRefs } from 'pinia'
import { useFormErrors } from '@/composables/useFormErrors'
import { useValidationNotification } from '@/composables/useValidationNotification'

const props = defineProps({
  editingEntity: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const formErrors = useFormErrors()
const validationNotification = useValidationNotification()

// Prover formErrors para componentes filhos
provide('formErrors', formErrors)

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const activeFormTab: Ref<string[]> = ref(['main'])
const activeClass = (tab: string) => (activeFormTab.value || []).includes(tab) ? '!font-bold' : ''

const panels = {
  main: {
    header: UserMainLine,
    content: UserMainForm,
  },
}

const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

const createMutation = useCreateUser()
const updateMutation = useUpdateUser()

const form = ref<User>({
  id: Number(editingEntity.value?.id) || 0,
  business_id: Number(editingEntity.value?.business_id || businessId.value) || 0,
  name: editingEntity.value?.name || '',
  email: editingEntity.value?.email || '',
  password: '',
  password_confirmation: '',
  phone: editingEntity.value?.phone || null,
  full_name: editingEntity.value?.full_name || null,
  cpf: editingEntity.value?.cpf || null,
  birth_date: editingEntity.value?.birth_date || '',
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
      password: '',
      password_confirmation: '',
    } as User
  } else {
    form.value = {
      id: 0,
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      phone: null,
      full_name: null,
      cpf: null,
      birth_date: '',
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

  if (typeof payload.full_name === 'string' && (!payload.name || payload.name.trim().length === 0)) {
    const trimmed = payload.full_name.trim()
    payload.name = trimmed ? trimmed.split(/\s+/)[0] : ''
  }

  if (typeof payload.cpf === 'string') {
    const digitsOnly = payload.cpf.replace(/\D/g, '')
    payload.cpf = digitsOnly.length ? digitsOnly : null
  }

  // Remove password_confirmation do payload (não é enviado ao backend)
  delete payload.password_confirmation

  // Se estiver editando e não forneceu senha, remove do payload
  if (editingEntity.value && !payload.password) {
    delete payload.password
  }

  // Limpar erros anteriores antes de submeter
  formErrors.clearAll()

  if (editingEntity.value) {
    updateMutation.mutate(
      { id: Number(editingEntity.value.id), payload },
      {
        onSuccess: () => {
          emit('close')
          clearEditingEntity()
        },
        onError: (error: any) => {
          // Verificar se é erro de validação Zod (frontend)
          if (error?.issues) {
            formErrors.fromZodError(error)
            const allErrors = formErrors.getAllErrors()
            validationNotification.showValidationErrors(allErrors, {
              title: '❌ Erro de Validação (Frontend)',
              persistent: true
            })
            return
          }

          // Erro da API (backend)
          formErrors.fromApiError(error)
          const allErrors = formErrors.getAllErrors()
          if (allErrors.length > 0) {
            validationNotification.showValidationErrors(allErrors, {
              title: '❌ Erro ao Atualizar Usuário (Backend)',
              persistent: true
            })
          }
        }
      }
    )
  } else {
    createMutation.mutate(payload, {
      onSuccess: () => {
        emit('close')
        clearEditingEntity()
      },
      onError: (error: any) => {
        // Verificar se é erro de validação Zod (frontend)
        if (error?.issues) {
          formErrors.fromZodError(error)
          const allErrors = formErrors.getAllErrors()
          validationNotification.showValidationErrors(allErrors, {
            title: '❌ Erro de Validação (Frontend)',
            persistent: true
          })
          return
        }

        // Erro da API (backend)
        formErrors.fromApiError(error)
        const allErrors = formErrors.getAllErrors()
        if (allErrors.length > 0) {
          validationNotification.showValidationErrors(allErrors, {
            title: '❌ Erro ao Criar Usuário (Backend)',
            persistent: true
          })
        }
      }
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
