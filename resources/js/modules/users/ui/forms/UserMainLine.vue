<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.name" class="relative top-[2px] flex items-center gap-2">
      <!-- Nome do usuário ou "Novo Usuário" -->
      <template v-if="isEditMode">
        <span class="font-medium">{{ displayName }}</span>
      </template>
      <template v-else>
        <span>{{ t('users.newUser', 'Novo Usuário') }}</span>
      </template>
      
      <!-- Status com ícone -->
      <span class="text-[10px] flex items-center gap-1" :class="`${localForm.is_active !== false ? '!text-green-500' : '!text-red-500'}`">
        <CheckCircleOutlined v-if="localForm.is_active !== false" class="!text-green-500 w-[10px] h-[10px]" />
        <PauseCircleOutlined v-else class="!text-red-500 w-[10px] h-[10px]" />
        {{ localForm.is_active !== false ? t('common.active') : t('common.inactive') }}
      </span>
    </div>

    <a-tag class="!text-[10px] !hidden md:!block" v-if="localForm.role">
      <UserOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
      {{ roleLabel || t('entities.user.role.placeholder') }}
    </a-tag>

    <div class="flex items-center gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px] flex items-center gap-2">
        <AntBadgeWrap v-if="errorCount > 0" :count="errorCount" :offset="[0, 2]">
          <span class="mr-2"></span>
        </AntBadgeWrap>
        
        <a-tooltip :title="t('users.tooltips.email')">
          <a-tag class="!text-[10px]">
            <MailOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ localForm.email || t('entities.user.email.placeholder') }}</span>
          </a-tag>
        </a-tooltip>

        <a-tooltip :title="t('users.tooltips.phone')" v-if="localForm.phone">
          <a-tag class="!text-[10px]">
            <PhoneOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ localForm.phone }}</span>
          </a-tag>
        </a-tooltip>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, inject, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { User } from '@modules/users/domain/model'
import { CheckCircleOutlined, PauseCircleOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons-vue'
import { useRoleOptions } from '@modules/roles/data/options'
import { useListRoles } from '@modules/roles/data/queries'
import { useAuthStore } from '@stores/auth'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import type { FormErrorsState } from '@/composables/useFormErrors'
import AntBadgeWrap from '@/components/ui/AntBadgeWrap.vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: User
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Busca label do role
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const rolesParams = computed(() => ({
  search: '',
  page: 1,
  per_page: 100,
  filters: {}
}))
const rolesQuery = useListRoles(businessId.value || 1, rolesParams)
const { options: roleOptionsCatalog } = useRoleOptions()

const roleLabel = computed(() => {
  if (!localForm.value.role) return null
  
  // Tenta buscar do catálogo (useRoleOptions)
  const opts = roleOptionsCatalog.value
  let role = Array.isArray(opts) ? opts.find((r: any) => r.value === localForm.value.role || r.id === localForm.value.role) : null
  
  // Se não encontrar, tenta buscar da query (useListRoles)
  if (!role) {
    const queryData = rolesQuery.data?.value
    const queryRows = queryData?.rows || []
    if (Array.isArray(queryRows)) {
      role = queryRows.find((r: any) => r.slug === localForm.value.role || r.id === localForm.value.role || r.role_id === localForm.value.role)
    }
  }
  
  // Se for objeto role direto no form (às vezes acontece)
  if (!role && typeof localForm.value.role === 'object') {
    // @ts-ignore
    return localForm.value.role.role_name || localForm.value.role.label
  }

  return role?.label || (role as any)?.role_name || null
})

// Sanitiza a tradução interpolada para prevenir XSS
const safeUserRegistrationText = safe(computed(() => {
  const displayName = localForm.value.full_name || localForm.value.name
  if (localForm.value.id) {
    return t('users.editingUser', { name: displayName }, `Editando: ${displayName}`)
  }
  return t('users.registeredNewUser', { name: displayName })
}))

// Detecta se está em modo de edição (tem ID)
const isEditMode = computed(() => {
  return !!localForm.value.id
})

// Nome para exibir (prioriza full_name, depois name)
const displayName = computed(() => {
  return localForm.value.full_name || localForm.value.name || localForm.value.email || t('users.unnamed', 'Usuário sem nome')
})

// Injetar formErrors (com fallback seguro)
const formErrors = inject<any>('formErrors', null)

// Contagem de erros da aba principal
const errorCount = computed(() => {
  if (!formErrors) return 0
  const mainFields = ['full_name', 'email', 'phone', 'cpf', 'role', 'status', 'birth_date', 'password', 'password_confirmation']
  const allErrors = typeof formErrors.getAllErrors === 'function' ? formErrors.getAllErrors() : []
  return allErrors.filter((e: any) => mainFields.includes(e.field)).length
})
</script>
