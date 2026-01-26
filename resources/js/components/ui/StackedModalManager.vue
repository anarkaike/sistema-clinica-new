<template>
  <!-- Renderizar todos os modals da pilha para manter o estado e visualização dos anteriores -->
  <template v-for="(modal, index) in modalStack" :key="modal.id">
    <AppModal
      :title="modal.title"
      :subtitle="modal.subtitle"
      :open="true"
      :variant="modal.variant"
      :icon="modal.icon"
      :size="modal.size"
      :placement="modal.placement"
      :z-index="2000 + index * 100"
      @close="closeModal(modal.id)"
    >
      <component
        :is="modal.component"
        v-bind="modal.props"
        @close="closeModal(modal.id)"
        @versionsViewed="handleVersionsViewed"
        ref="componentRef"
      />

      <template #actions v-if="modal.headerActions.length > 0">
        <div class="flex gap-2">
          <component
            v-for="(button, buttonIndex) in modal.headerActions"
            :key="buttonIndex"
            :is="button.component"
            v-bind="button.props"
            appearance="ghost"
            class="-mt-[6px] mb-[6px] px-[5px]!"
            onlyicon
          />
        </div>
      </template>

      <template #footer v-if="modal.buttons.length > 0">
        <div class="flex justify-end gap-2 w-full">
          <component
            v-for="(button, buttonIndex) in modal.buttons"
            :key="buttonIndex"
            :is="button.component"
            v-bind="getButtonProps(button, modal)"
            appearance="outline"
          />
        </div>
      </template>
    </AppModal>
  </template>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { ref, computed, watch } from 'vue'
import { useStackedModal } from '@/composables/useStackedModal'
import AppModal from '@components/ui/AppModal.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { modalStack, closeModal } = useStackedModal()

// Estado para salvar
const isSaving = ref(false)
const componentRef = ref()

// Log para debug da pilha
watch(() => modalStack.value.length, (len) => {
  // Debug removido
}, { immediate: true })

const handleVersionsViewed = () => {
  // Implementar lógica se necessário
}

const handleSave = async (modal: any) => {
  // Lógica de salvamento genérica se necessário
  isSaving.value = true
  try {
    // Tentar encontrar método de save no componente
    // Isso é complexo com componentes dinâmicos, geralmente o botão passa a função
  } finally {
    isSaving.value = false
  }
}

const getButtonProps = (button: any, modal: any) => {
  return {
    ...button.props,
    loading: button.props?.type === 'submit' ? isSaving.value : button.props?.loading,
    disabled: (button.props?.type === 'submit' ? isSaving.value : button.props?.disabled) || button.props?.disabled,
    onClick: button.props?.type === 'submit'
      ? () => {
          handleSave(modal)
          if (button.props?.onClick) {
            button.props.onClick()
          }
        }
      : button.props?.onClick
  }
}
</script>

<style scoped>
/* Garantir que modais sobrepostos tenham z-index corretos */
:deep(.ant-modal) {
  position: relative;
}

:deep(.ant-modal-mask) {
  position: fixed;
}

/* Para modais sobrepostos, máscaras mais escuras */
:deep(.ant-modal-mask:nth-child(n+2)) {
  background-color: rgba(0, 0, 0, 0.3);
}

:deep(.ant-modal-mask:nth-child(n+3)) {
  background-color: rgba(0, 0, 0, 0.4);
}
</style>
