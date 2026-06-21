<template>
  <div class="space-y-4">
    <div>
      <h3 class="text-lg font-semibold mb-4 dark:text-white">
        {{ t('docs.participants.title') }}
      </h3>

      <div class="space-y-4">
        <!-- Formulário para adicionar novo participante -->
        <div class="flex flex-col md:flex-row gap-4 items-end">
          <div class="flex-1">
            <FormField
              id="user_id"
              :name="['user_id']"
              :label="t('docs.participants.selectUser')"
              type="select"
              :value="newParticipant.user_id ?? undefined"
              :options="userOptions"
              :disabled="!canEdit"
              placeholder=""
              @update:value="(val) => newParticipant.user_id = val"
            />
          </div>

          <div class="flex-1">
            <FormField
              id="link_type_lookup_id"
              :name="['link_type_lookup_id']"
              :label="t('docs.participants.selectRole')"
              type="select"
              :value="newParticipant.link_type_lookup_id ?? undefined"
              :options="roleOptions"
              :disabled="!canEdit"
              placeholder=""
              @update:value="(val) => newParticipant.link_type_lookup_id = val"
            />
          </div>

          <div>
            <button
              v-if="canEdit"
              type="button"
              @click="addParticipant"
              :disabled="!canAddParticipant"
              class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600 whitespace-nowrap"
            >
              {{ t('docs.participants.add') }}
            </button>
          </div>
        </div>

        <div v-if="errors.user_id || errors.link_type_lookup_id" class="text-red-600 text-sm dark:text-red-400">
          <div v-if="errors.user_id">{{ errors.user_id }}</div>
          <div v-if="errors.link_type_lookup_id">{{ errors.link_type_lookup_id }}</div>
        </div>

        <!-- Lista de participantes existentes -->
        <div v-if="participants.length > 0" class="mt-4">
          <label class="block text-sm font-medium mb-2 dark:text-white">
            {{ t('docs.participants.currentParticipants') }}
          </label>
          <div class="space-y-2">
            <div
              v-for="(participant, index) in participants"
              :key="participant.id || `participant-${participant.user_id}-${participant.link_type_lookup_id}-${index}`"
              class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded border dark:border-white/20"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                  {{ participant.user?.name?.charAt(0)?.toUpperCase() }}
                </div>
                <div>
                  <div class="font-medium dark:text-white">
                    {{ participant.user?.name }}
                  </div>
                  <div class="text-xs text-gray-500 dark:text-gray-400">
                    {{ participant.user?.email }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm">
                  {{ getRoleLabel(participant.link_type_lookup_id) }}
                </span>
                <button
                  v-if="canEdit"
                  type="button"
                  @click="removeParticipant(participant.id)"
                  class="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  {{ t('common.remove') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
          {{ t('docs.participants.noParticipants') }}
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

interface Participant {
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
  participants: Participant[]
  businessId: number
  errors?: Record<string, string>
  canEdit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  errors: () => ({}),
  canEdit: true,
})

const emit = defineEmits<{
  'add-participant': [participant: { user_id: number; link_type_lookup_id: number }]
  'remove-participant': [participantId: number]
}>()

// Novo participante sendo adicionado
const newParticipant = ref({
  user_id: null as number | null,
  link_type_lookup_id: null as number | null,
})

// Lookups para papéis
const docUserRoles = useLookupsByType('doc_user_role', { idMode: 'id' })
const roleOptions = vueComputed(() => {
  const roles = docUserRoles.data?.value || []
  // O formato já está correto (value, label) do mapper, mas garantimos
  return roles.map((role: any) => ({
    value: role.value ?? role.id,
    label: role.label ?? 'Desconhecido'
  }))
})

// Lista de usuários - só busca se businessId for válido
const usersQueryParams = vueComputed(() => {
  if (!props.businessId || props.businessId <= 0) {
    return { page: 1, per_page: 0 } // Retorna params vazios ao invés de null
  }
  return { page: 1, per_page: 100 }
})

const usersQuery = useListUsers(props.businessId, usersQueryParams)
const userOptions = vueComputed(() => {
  if (!props.businessId || props.businessId <= 0) {
    return []
  }
  
  const data = usersQuery.data?.value
  if (!data) {
    return []
  }
  
  // A API retorna { items: users, meta }
  const users = data?.rows || []
  const options = users
    .map((user: any) => ({
      value: user.id,
      label: `${user.name || ''} (${user.email || ''})`.trim(),
    }))
    .filter((opt: any) => opt.label && opt.label !== '()')
  
  return options
})

// Verifica se pode adicionar participante
// Permite que o mesmo usuário tenha múltiplos papéis
const canAddParticipant = computed(() => {
  if (!newParticipant.value.user_id || !newParticipant.value.link_type_lookup_id) {
    return false
  }
  
  // Verifica se a combinação usuário + papel já existe na lista
  const alreadyExists = props.participants.some(
    p => p.user_id === newParticipant.value.user_id && 
         p.link_type_lookup_id === newParticipant.value.link_type_lookup_id
  )
  
  return !alreadyExists
})

const getRoleLabel = (lookupId: number): string => {
  // Como idMode é 'id', o value será o lookup_id
  const role = roleOptions.value.find((r: any) => r.value === lookupId || r.id === lookupId)
  return role?.label || t('docs.participants.unknownRole')
}

const addParticipant = () => {
  if (!canAddParticipant.value) {
    return
  }

  emit('add-participant', {
    user_id: newParticipant.value.user_id!,
    link_type_lookup_id: newParticipant.value.link_type_lookup_id!,
  })

  // Limpar formulário
  newParticipant.value = {
    user_id: null,
    link_type_lookup_id: null,
  }
}

const removeParticipant = (participantId: number) => {
  emit('remove-participant', participantId)
}
</script>

