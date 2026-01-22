<template>
  <a-form class="ctn-doc-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import type { Doc } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import DocMainForm from './forms/DocMainForm.vue'
import DocMainLine from './forms/DocMainLine.vue'
import DocSettingsForm from './forms/DocSettingsForm.vue'
import DocSettingsLine from './forms/DocSettingsLine.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateDoc, useUpdateDoc } from '../data/queries'
import { logger } from '@utils/logger'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit = defineEmits(['close', 'success'])
const activeFormTab: Ref<string[]> = ref(['main'])

const panels = {
  main: {
    header: DocMainLine,
    content: DocMainForm,
  },
  settings: {
    header: DocSettingsLine,
    content: DocSettingsForm,
  },
}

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

const submit = async () => {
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
    logger.error('Error saving doc:', error)
  }
}

defineExpose({
  submit
})
</script>
