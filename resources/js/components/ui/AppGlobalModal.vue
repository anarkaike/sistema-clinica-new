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
    <component
      :is="modalComponent"
      v-bind="modalProps"
      @close="handleClose"
      @versionsViewed="handleVersionsViewed"
      ref="componentInstance"
    />

    <template #actions>
      <div class="flex gap-2">
        <component
          v-for="(button, index) in modalHeaderActions"
          :key="index"
          :is="button.component"
          v-bind="button.props"
          appearance="ghost"
          class="-mt-[6px] mb-[6px] !px-[5px]"
          onlyicon
        />
      </div>
    </template> 
    <template #footer>
      <div class="flex justify-end gap-2 w-full">
        <component
          v-for="(button, index) in modalButtons"
          :key="index"
          :is="button.component"
          v-bind="{
            ...button.props,
            loading: button.props?.type === 'submit' ? isSaving : button.props?.loading,
            disabled: (button.props?.type === 'submit' ? isSaving : button.props?.disabled) || button.props?.disabled,
            onClick: button.props?.type === 'submit' 
              ? () => {
                  handleSave()
                  // Também chama onClick original se existir
                  if (button.props?.onClick) {
                    button.props.onClick()
                  }
                }
              : button.props?.onClick
          }"
          appearance="outline"
        />
        <SecondaryButton
          v-if="modalButtons.length === 0"
          :label="$t('common.close')"
          @click="handleClose"
        />
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { ref, computed } from 'vue'
import { useModal } from '@composables/useModal'
import AppModal from '@components/ui/AppModal.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import { useI18n } from 'vue-i18n'
import { useChangelog } from '@composables/useChangelog'
import ChangelogModal from '@/components/ChangelogModal.vue'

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
  modalButtons,
  modalHeaderActions,
} = useModal()

const { markModalAsClosed } = useChangelog()

// Verifica se o modal atual é o ChangelogModal
// Como o componente é marcado com markRaw, precisamos verificar pelo nome
const isChangelogModal = computed(() => {
  if (!modalComponent.value) return false
  // Verifica pelo nome do componente ou pelo título
  const componentName = (modalComponent.value as any)?.__name || (modalComponent.value as any)?.name || ''
  return componentName === 'ChangelogModal' || modalTitle.value === 'Changelog'
})

const componentInstance = ref<any>(null)
const isSaving = ref(false)

const handleSave = async () => {
  if (componentInstance.value && typeof componentInstance.value.submit === 'function') {
    isSaving.value = true
    try {
      await componentInstance.value.submit()
    } finally {
      isSaving.value = false
    }
  } else {
    logger.warn('The modal content component does not expose a "submit" method.')
  }
}

const handleClose = () => {
  // Se for o ChangelogModal, marca versões como vistas antes de fechar
  if (componentInstance.value && typeof componentInstance.value.markVersionsAsViewed === 'function') {
    componentInstance.value.markVersionsAsViewed()
  }
  
  // Se for o ChangelogModal, marca que foi fechado para evitar reabertura imediata
  if (isChangelogModal.value) {
    markModalAsClosed()
  }
  
  // Remove parâmetro changelog da URL ao fechar
  try {
    const url = new URL(window.location.href)
    if (url.searchParams.get('changelog') === 'open') {
      url.searchParams.delete('changelog')
      // Mantém changelog_expanded para permitir reabrir com os mesmos cards expandidos
      window.history.replaceState({}, '', url.toString())
    }
  } catch (err) {
    logger.error('Erro ao atualizar URL:', err)
  }
  
  closeModal()
}

const handleVersionsViewed = (versions: string[]) => {
  // Atualiza o contador de versões não vistas
  if (componentInstance.value && typeof componentInstance.value.fetchChangelog === 'function') {
    setTimeout(() => {
      componentInstance.value.fetchChangelog()
    }, 500)
  }
}
</script>
