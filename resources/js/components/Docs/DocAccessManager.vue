<template>
  <div class="space-y-4">
    <div class="border rounded-lg p-4 dark:border-white/20">
      <h3 class="text-lg font-semibold mb-4 dark:text-white">
        {{ t('docs.access.title') }}
      </h3>

      <FormField
        id="visibility_level"
        :name="['visibility_level']"
        :label="t('docs.access.visibilityLevel')"
        type="select"
        :value="form.visibility_level"
        :options="visibilityOptions"
        :disabled="!canEdit"
        @update:value="handleVisibilityChange"
      />

      <div v-if="errors.visibility_level" class="text-red-600 text-sm mt-1 dark:text-red-400">
        {{ errors.visibility_level }}
      </div>

      <!-- Public Token Section -->
      <div v-if="form.visibility_level === 'public_link'" class="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <label class="block text-sm font-medium mb-2 dark:text-white">
              {{ t('docs.access.publicToken') }}
            </label>
            <div v-if="form.public_token" class="flex items-center gap-2">
              <code class="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border rounded text-sm font-mono break-all dark:text-gray-200">
                {{ form.public_token }}
              </code>
              <button
                type="button"
                @click="copyToken"
                class="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                {{ t('common.copy') }}
              </button>
            </div>
            <div v-else class="text-sm text-gray-600 dark:text-gray-400">
              {{ t('docs.access.noTokenGenerated') }}
            </div>
            <p class="text-xs text-gray-500 mt-2 dark:text-gray-400">
              {{ t('docs.access.publicTokenDescription') }}
            </p>
          </div>
        </div>
      </div>

      <!-- Linked Users Section -->
      <div v-if="linkedUsers.length > 0" class="mt-4">
        <label class="block text-sm font-medium mb-2 dark:text-white">
          {{ t('docs.access.linkedUsers') }}
        </label>
        <div class="space-y-2">
          <div
            v-for="user in linkedUsers"
            :key="user.id"
            class="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded border dark:border-white/20"
          >
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm">
                {{ user.name?.charAt(0)?.toUpperCase() }}
              </div>
              <div>
                <div class="font-medium dark:text-white">{{ user.name }}</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">
                  {{ getUserRoleLabel(user.link_type_lookup_id) }}
                </div>
              </div>
            </div>
            <button
              v-if="canEdit"
              type="button"
              @click="removeUser(user.id)"
              class="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              {{ t('common.remove') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import { useLookupsByType } from '@modules/lookups/data/queries'

const { t } = useI18n()

interface Props {
  form: {
    visibility_level: string
    public_token?: string | null
    users?: Array<{
      id: number
      name: string
      link_type_lookup_id: number
    }>
  }
  errors?: Record<string, string>
  canEdit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  errors: () => ({}),
  canEdit: true,
})

const emit = defineEmits<{
  'update:visibility_level': [value: string]
  'update:public_token': [value: string | null]
  'remove-user': [userId: number]
}>()

// Opções de visibilidade
const visibilityOptions = [
  { value: 'private', label: t('docs.access.levels.private') },
  { value: 'unit', label: t('docs.access.levels.unit') },
  { value: 'business', label: t('docs.access.levels.business') },
  { value: 'public_link', label: t('docs.access.levels.publicLink') },
]

// Lookups para papéis de usuários
const docUserRoles = useLookupsByType('doc_user_role', { idMode: 'id' })

const linkedUsers = computed(() => props.form.users || [])

const handleVisibilityChange = (value: string) => {
  emit('update:visibility_level', value)
  
  // Se mudou para public_link e não tem token, gerar
  if (value === 'public_link' && !props.form.public_token) {
    // O token será gerado no backend, apenas emitir evento
    emit('update:public_token', null)
  }
}

const getUserRoleLabel = (lookupId: number): string => {
  const role = docUserRoles.data?.value?.find((r: any) => r.value === lookupId)
  return role?.label || t('docs.access.unknownRole')
}

const copyToken = async () => {
  if (props.form.public_token) {
    try {
      await navigator.clipboard.writeText(props.form.public_token)
      // Poderia usar um toast aqui
      console.log('Token copiado')
    } catch (err) {
      console.error('Erro ao copiar token:', err)
    }
  }
}

const removeUser = (userId: number) => {
  emit('remove-user', userId)
}
</script>

