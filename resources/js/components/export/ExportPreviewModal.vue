<template>
  <AppModal
    v-model:open="isOpen"
    :title="t('common.preview')"
    size="xl"
  >
    <div v-if="loading" class="flex justify-center p-10">
      <a-spin />
    </div>
    <div v-else-if="error" class="text-red-500 text-center p-10">
      {{ error }}
    </div>
    <div v-else class="preview-container border rounded p-4 bg-gray-50 overflow-hidden h-[700px]">
      <iframe 
        v-if="previewHtml" 
        :srcdoc="previewHtml" 
        class="w-full h-full bg-white shadow-lg mx-auto"
        frameborder="0"
      ></iframe>
    </div>

    <template #footer>
      <div class="flex justify-end gap-2 w-full">
        <GlobalButton :label="t('common.close')" @click="close" />
        <GlobalButton :label="t('common.export.pdf_a4', 'Imprimir A4')" icon="Printer" @click="download('pdf_a4')" />
        <GlobalButton :label="t('common.export.pdf_ticket', 'Imprimir Ticket')" icon="Printer" @click="download('pdf_ticket')" />
        <GlobalButton :label="t('common.export.image', 'Baixar Imagem')" icon="Download" @click="download('image_png')" />
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppModal from '@components/ui/AppModal.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import axios from 'axios'
import { Spin as ASpin } from 'ant-design-vue'
import { useExport } from '@composables/useExport'

const props = defineProps<{
  open: boolean
  entityKey: string
  businessId: number
  entityData?: any
}>()

const emit = defineEmits(['update:open'])

const { t } = useI18n()
const { downloadExport } = useExport()

const isOpen = computed({
  get: () => props.open,
  set: (val) => emit('update:open', val)
})

const loading = ref(false)
const error = ref('')
const previewHtml = ref('')

const fetchPreview = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await axios.post(`/api/v1/exports/entity`, {
      key: props.entityKey,
      target: 'html_preview',
      business_id: props.businessId,
      params: props.entityData
    })
    
    previewHtml.value = decodeURIComponent(escape(window.atob(response.data.contents)))
  } catch (e) {
    error.value = 'Failed to load preview'
    console.error('Preview fetch error:', e)
  } finally {
    loading.value = false
  }
}

const download = (target: string) => {
  downloadExport(props.entityKey, target, props.businessId, props.entityData)
}

watch(() => props.open, (val) => {
  if (val) fetchPreview()
})

const close = () => {
  isOpen.value = false
}
</script>

<style scoped>
.preview-container {
  /* Ensure print styles are somewhat respected or at least visible */
}
</style>
