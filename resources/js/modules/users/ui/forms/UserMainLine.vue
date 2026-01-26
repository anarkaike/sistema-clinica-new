<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.name" class="relative top-[2px]">
      <template v-if="localForm.name || localForm.full_name">
        <span v-html="safeUserRegistrationText"></span>
      </template>
      <template v-else>
        {{ t('users.newUser') }}
      </template>
      <span class="text-[10px] relative -top-[0.5px]" :class="`${localForm.is_active !== false ? '!text-green-500' : '!text-red-500'}`">
        <span class=" relative top-[0.3px] ml-1 relative">
          <CheckCircleOutlined v-if="localForm.is_active !== false" class="!text-green-500 w-[10px] h-[10px]" />
          <PauseCircleOutlined v-else class="!text-red-500 w-[10px] h-[10px]" />
        </span>
        {{ localForm.is_active !== false ? t('common.active') : t('common.inactive') }}
      </span>
    </div>

    <a-tag class="!text-[10px] !hidden md:!block" v-if="localForm.role">
      <UserOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
      {{ roleLabel || t('entities.user.role.placeholder') }}
    </a-tag>

    <div class="flex gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px]">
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
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { User } from '@modules/users/domain/model'
import { CheckCircleOutlined, PauseCircleOutlined, UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons-vue'
import { useRoleOptions } from '@modules/roles/data/options'
import { useSanitize } from '@composables/useSanitize'
import { useListRoles } from '@modules/roles/data/queries'
import { useAuthStore } from '@stores/auth'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'

const { t } = useI18n()
const { safe } = useSanitize()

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

</script>
