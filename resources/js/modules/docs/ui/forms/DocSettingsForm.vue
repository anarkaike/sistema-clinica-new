<template>
  <div>
    <DocAccessManager
      :form="{
        visibility_level: localForm.visibility_level || 'private',
        public_token: localForm.public_token,
        users: localForm.users?.map((docUser) => ({
          id: docUser.id,
          name: docUser.user?.name || '',
          link_type_lookup_id: docUser.link_type_lookup_id,
        })) || [],
      }"
      @update:visibility_level="(val: 'business' | 'unit' | 'private' | 'public_link') => localForm.visibility_level = val"
      @update:public_token="(val) => localForm.public_token = val"
      @remove-user="handleRemoveUser"
    />

    <ParticipantSelector
      :participants="localForm.users || []"
      :businessId="businessId"
      @add-participant="handleAddParticipant"
      @remove-participant="handleRemoveParticipant"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Doc } from '../../domain/model'
import DocAccessManager from '@components/Docs/DocAccessManager.vue'
import ParticipantSelector from '@components/Docs/ParticipantSelector.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Partial<Doc>
}>()

const emit = defineEmits(['update:modelValue'])

const auth = useAuthStore(pinia)
const businessId = computed(() => {
  // Tenta obter business_id de múltiplas fontes
  return Number(
    auth?.business?.business_id || 
    auth?.membership?.business_id || 
    auth?.user?.business_id || 
    0
  )
})

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const handleAddParticipant = (participant: { user_id: number; link_type_lookup_id: number }) => {
  if (!localForm.value.users) {
    localForm.value.users = []
  }
  localForm.value.users.push({
    id: 0,
    user_id: participant.user_id,
    link_type_lookup_id: participant.link_type_lookup_id
  } as any)
}

const handleRemoveParticipant = (participantId: number) => {
  if (localForm.value.users) {
    localForm.value.users = localForm.value.users.filter((u: any) => u.id !== participantId)
  }
}

const handleRemoveUser = (userId: number) => {
  if (localForm.value.users) {
    localForm.value.users = localForm.value.users.filter((u: any) => u.user_id !== userId)
  }
}
</script>

