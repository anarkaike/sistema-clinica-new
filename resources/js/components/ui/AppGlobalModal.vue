<template>
  <AppModal
    :title="modalTitle"
    :subtitle="modalSubtitle"
    v-model:open="isModalOpen"
    :variant="modalVariant"
    :icon="modalIcon"
    :size="modalSize"
    :placement="modalPlacement"
    @close="closeModal"
  >
    <component :is="modalComponent" v-bind="modalProps" @close="closeModal" ref="componentInstance" />

    <template #footer>
      <div class="flex justify-end gap-2 w-full">
        <a-button @click="closeModal">{{ t('common.cancel') }}</a-button>
        <a-button type="primary" @click="handleSave">{{ t('common.save') }}</a-button>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useModal } from '@/composables/useModal'
import AppModal from '@components/ui/AppModal.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const {
  isModalOpen,
  modalComponent,
  modalProps,
  modalTitle,
  modalSubtitle,
  modalVariant,
  modalIcon,
  modalSize,
  modalPlacement,
  closeModal,
} = useModal()

const componentInstance = ref<any>(null)

const handleSave = () => {
  if (componentInstance.value && typeof componentInstance.value.submit === 'function') {
    componentInstance.value.submit()
  } else {
    console.warn('The modal content component does not expose a "submit" method.')
  }
}
</script>
