<template>
  <div>
    <DropdownButton
      :label="label"
      :icon="icon"
      :variant="variant"
      :buttons="printButtons"
      class="ctn-print-dropdown-button"
    />
    <ExportPreviewModal
      v-model:open="showPreview"
      :entityKey="entityKey"
      :businessId="businessId"
      :entityData="getCompleteEntityData()"
    />
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import DropdownButton from './DropdownButton.vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useAuthStore } from '@stores/auth'
import { useEditingEntity } from '@/composables/useEditingEntity'
import ExportPreviewModal from '@/components/export/ExportPreviewModal.vue'
import { useExport } from '@/composables/useExport'

const { t } = useI18n()
const authStore = useAuthStore()
const { editingEntity } = useEditingEntity()
const { downloadExport } = useExport()

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: 'Printer' },
  variant: { type: String, default: 'secondary' },
  entityKey: { type: String, default: 'user' }
})

const showPreview = ref(false)
const businessId = computed(() => Number(authStore.user?.business_id || 0))

// Função para garantir dados completos para exportação
const getCompleteEntityData = () => {
  const entity = editingEntity.value || {}
  return {
    ...entity,
    // Garantir que campos importantes sejam incluídos
    full_name: entity.full_name || '',
    email: entity.email || '',
    phone: entity.phone || '',
    cpf: entity.cpf || '',
    role: entity.role || '',
    status: entity.status || 'active',
    is_active: entity.is_active !== false,
    birth_date: entity.birth_date || '',
    avatar_url: entity.avatar_url || ''
  }
}

const printButtons = computed(() => [
  {
    label: t('common.preview', 'Pré-Visualizar'),
    icon: 'Eye',
    onClick: () => {
      logger.log('Pré-visualizar impressão!')
      logger.log('Dados enviados para preview:', getCompleteEntityData())
      showPreview.value = true
    }
  },
  {
    label: t('common.export.pdf_a4', 'Imprimir A4'),
    icon: 'Printer',
    onClick: () => {
      downloadExport(props.entityKey, 'pdf_a4', businessId.value, getCompleteEntityData())
    }
  },
  {
    label: t('common.export.pdf_ticket', 'Imprimir Ticket'),
    icon: 'Printer',
    onClick: () => {
      downloadExport(props.entityKey, 'pdf_ticket', businessId.value, getCompleteEntityData())
    }
  },
  {
    label: t('common.export.image', 'Baixar Imagem'),
    icon: 'Download',
    onClick: () => {
      downloadExport(props.entityKey, 'image_png', businessId.value, getCompleteEntityData())
    }
  }
])
</script>
