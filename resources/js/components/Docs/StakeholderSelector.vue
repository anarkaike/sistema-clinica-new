<template>
  <div class="space-y-4">
    <div class="border rounded-lg p-4 dark:border-white/20">
      <h3 class="text-lg font-semibold mb-4 dark:text-white">
        {{ t('docs.stakeholders.title') }}
      </h3>

      <div class="space-y-4">
        <!-- Formulário para adicionar novo stakeholder -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            id="user_id"
            :name="['user_id']"
            :label="t('docs.stakeholders.selectUser')"
            type="select"
            :value="newStakeholder.user_id"
            :options="userOptions"
            :disabled="!canEdit"
            placeholder=""
            @update:value="(val) => newStakeholder.user_id = val"
          />

          <FormField
            id="link_type_lookup_id"
            :name="['link_type_lookup_id']"
            :label="t('docs.stakeholders.selectRole')"
            type="select"
            :value="newStakeholder.link_type_lookup_id"
            :options="roleOptions"
            :disabled="!canEdit"
            placeholder=""
            @update:value="(val) => newStakeholder.link_type_lookup_id = val"
          />
        </div>

        <div v-if="errors.user_id || errors.link_type_lookup_id" class="text-red-600 text-sm dark:text-red-400">
          <div v-if="errors.user_id">{{ errors.user_id }}</div>
          <div v-if="errors.link_type_lookup_id">{{ errors.link_type_lookup_id }}</div>
        </div>

        <button
          v-if="canEdit"
          type="button"
          @click="addStakeholder"
          :disabled="!canAddStakeholder"
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          {{ t('docs.stakeholders.add') }}
        </button>

        <!-- Lista de stakeholders existentes -->
        <div v-if="stakeholders.length > 0" class="mt-4">
          <label class="block text-sm font-medium mb-2 dark:text-white">
            {{ t('docs.stakeholders.currentStakeholders') }}
          </label>
          <div class="space-y-2">
            <div
              v-for="stakeholder in stakeholders"
              :key="stakeholder.id"
              class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded border dark:border-white/20"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                  {{ stakeholder.user?.name?.charAt(0)?.toUpperCase() }}
                </div>
                <div>
                  <div class="font-medium dark:text-white">
                    {{ stakeholder.user?.name }}
                  </div>
                  <div class="text-xs text-gray-500 dark:text-gray-400">
                    {{ stakeholder.user?.email }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm">
                  {{ getRoleLabel(stakeholder.link_type_lookup_id) }}
                </span>
                <button
                  v-if="canEdit"
                  type="button"
                  @click="removeStakeholder(stakeholder.id)"
                  class="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  {{ t('common.remove') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
          {{ t('docs.stakeholders.noStakeholders') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import { useLookupsByType } from '@modules/lookups/data/queries'
import { useListUsers } from '@modules/users/data/queries'
import { computed as vueComputed } from 'vue'

const { t } = useI18n()

interface Stakeholder {
  id: number
  user_id: number
  link_type_lookup_id: number
  user?: {
    id: number
    name: string
    email: string
  }
}

interface Props {
  stakeholders: Stakeholder[]
  businessId: number
  errors?: Record<string, string>
  canEdit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  errors: () => ({}),
  canEdit: true,
})

const emit = defineEmits<{
  'add-stakeholder': [stakeholder: { user_id: number; link_type_lookup_id: number }]
  'remove-stakeholder': [stakeholderId: number]
}>()

// Novo stakeholder sendo adicionado
const newStakeholder = ref({
  user_id: null as number | null,
  link_type_lookup_id: null as number | null,
})

// Lookups para papéis
const docUserRoles = useLookupsByType('doc_user_role', { idMode: 'id' })
const roleOptions = vueComputed(() => docUserRoles.data?.value || [])

// Lista de usuários
const usersQuery = useListUsers(props.businessId, vueComputed(() => ({ page: 1, per_page: 100 })))
const userOptions = vueComputed(() => {
  const users = usersQuery.data?.value?.items || []
  return users.map((user: any) => ({
    value: user.id,
    label: `${user.name} (${user.email})`,
  }))
})

// Verifica se pode adicionar stakeholder
const canAddStakeholder = computed(() => {
  if (!newStakeholder.value.user_id || !newStakeholder.value.link_type_lookup_id) {
    return false
  }
  
  // Verifica se o usuário já está na lista
  const alreadyExists = props.stakeholders.some(
    s => s.user_id === newStakeholder.value.user_id
  )
  
  return !alreadyExists
})

const getRoleLabel = (lookupId: number): string => {
  const role = roleOptions.value.find((r: any) => r.value === lookupId)
  return role?.label || t('docs.stakeholders.unknownRole')
}

const addStakeholder = () => {
  if (!canAddStakeholder.value) {
    return
  }

  emit('add-stakeholder', {
    user_id: newStakeholder.value.user_id!,
    link_type_lookup_id: newStakeholder.value.link_type_lookup_id!,
  })

  // Limpar formulário
  newStakeholder.value = {
    user_id: null,
    link_type_lookup_id: null,
  }
}

const removeStakeholder = (stakeholderId: number) => {
  emit('remove-stakeholder', stakeholderId)
}
</script>

