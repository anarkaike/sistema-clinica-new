<template>
  <a-form class="ctn-doc-form space-y-3" :form="form">
    <a-form-item :label="t('docs.fields.title')" required>
      <a-input
        v-model:value="form.title"
        :placeholder="t('docs.fields.titlePlaceholder')"
      />
    </a-form-item>

    <a-form-item :label="t('docs.fields.content')">
      <a-textarea
        v-model:value="form.content"
        :rows="10"
        :placeholder="t('docs.fields.contentPlaceholder')"
      />
    </a-form-item>

    <a-form-item :label="t('docs.fields.excerpt')">
      <a-textarea
        v-model:value="form.excerpt"
        :rows="3"
        :placeholder="t('docs.fields.excerptPlaceholder')"
        :maxlength="500"
        show-count
      />
    </a-form-item>

    <DocAccessManager
      :form="{
        visibility_level: form.visibility_level || 'private',
        public_token: form.public_token,
        users: form.users || []
      }"
      @update:visibility_level="(val) => form.visibility_level = val"
      @update:public_token="(val) => form.public_token = val"
      @remove-user="handleRemoveUser"
    />

    <StakeholderSelector
      :stakeholders="form.users || []"
      :businessId="form.business_id || businessId"
      @add-stakeholder="handleAddStakeholder"
      @remove-stakeholder="handleRemoveStakeholder"
    />
  </a-form>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { watch, ref, computed } from 'vue'
import type { Doc } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import DocAccessManager from '@components/Docs/DocAccessManager.vue'
import StakeholderSelector from '@components/Docs/StakeholderSelector.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateDoc, useUpdateDoc } from '../data/queries'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit = defineEmits(['close', 'success'])

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

const createMutation = useCreateDoc()
const updateMutation = useUpdateDoc()

const form = ref<Partial<Doc>>({
  id: Number(editingEntity.value?.id) || 0,
  doc_id: Number(editingEntity.value?.doc_id) || 0,
  business_id: Number(editingEntity.value?.business_id) || businessId.value || 0,
  business_unit_id: editingEntity.value?.business_unit_id || null,
  market_vertical_id: editingEntity.value?.market_vertical_id || null,
  owner_id: editingEntity.value?.owner_id || auth?.user?.id || null,
  title: editingEntity.value?.title || '',
  content: editingEntity.value?.content || null,
  excerpt: editingEntity.value?.excerpt || null,
  visibility_level: editingEntity.value?.visibility_level || 'private',
  public_token: editingEntity.value?.public_token || null,
  is_global: editingEntity.value?.is_global || false,
  users: editingEntity.value?.users || [],
  taxonomies: editingEntity.value?.taxonomies || []
})

watch(editingEntity, (doc) => {
  if (doc) {
    form.value = {
      ...(doc as any),
      id: Number((doc as any)?.id ?? (doc as any)?.doc_id ?? 0),
      doc_id: Number((doc as any)?.doc_id ?? (doc as any)?.id ?? 0),
      business_id: Number((doc as any)?.business_id ?? businessId.value ?? 0),
      owner_id: (doc as any)?.owner_id ?? auth?.user?.id ?? null,
      users: (doc as any)?.users || [],
      taxonomies: (doc as any)?.taxonomies || []
    } as Partial<Doc>
  } else {
    form.value = {
      id: 0,
      doc_id: 0,
      business_id: businessId.value || 0,
      business_unit_id: null,
      market_vertical_id: null,
      owner_id: auth?.user?.id || null,
      title: '',
      content: null,
      excerpt: null,
      visibility_level: 'private',
      public_token: null,
      is_global: false,
      users: [],
      taxonomies: []
    } as Partial<Doc>
  }
}, { immediate: true })

const handleAddStakeholder = (stakeholder: { user_id: number; link_type_lookup_id: number }) => {
  if (!form.value.users) {
    form.value.users = []
  }
  form.value.users.push({
    id: 0,
    user_id: stakeholder.user_id,
    link_type_lookup_id: stakeholder.link_type_lookup_id
  } as any)
}

const handleRemoveStakeholder = (stakeholderId: number) => {
  if (form.value.users) {
    form.value.users = form.value.users.filter((u: any) => u.id !== stakeholderId)
  }
}

const handleRemoveUser = (userId: number) => {
  if (form.value.users) {
    form.value.users = form.value.users.filter((u: any) => u.user_id !== userId)
  }
}

const handleSubmit = async () => {
  try {
    const payload: any = {
      business_id: form.value.business_id,
      business_unit_id: form.value.business_unit_id,
      market_vertical_id: form.value.market_vertical_id,
      owner_id: form.value.owner_id,
      title: form.value.title,
      content: form.value.content,
      excerpt: form.value.excerpt,
      visibility_level: form.value.visibility_level,
      public_token: form.value.public_token,
      is_global: form.value.is_global
    }

    if (form.value.id && form.value.id > 0) {
      await updateMutation.mutateAsync({
        id: form.value.id,
        payload
      })
    } else {
      await createMutation.mutateAsync(payload)
    }

    clearEditingEntity()
    emit('success')
    emit('close')
  } catch (error) {
    console.error('Error saving doc:', error)
  }
}

defineExpose({
  handleSubmit,
  form
})
</script>

