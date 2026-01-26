<template>
  <GlobalButton
    :label="label"
    :icon="icon"
    :variant="variant"
    popover
    caret
    v-bind="$attrs"
    ref="globalButtonRef"
  >
    <template #popover>
      <div class="flex flex-col gap-1">
        <GlobalButton
          v-for="(button, index) in buttons"
          :key="index"
          :label="button.label"
          :icon="button.icon"
          :variant="button.variant || 'text'"
          :size="button.size || 'sm'"
          :class="button.class || 'w-full'"
          @click="handleButtonClick(button)"
        />
      </div>
    </template>
  </GlobalButton>
</template>

<script setup lang="ts">
import GlobalButton from './GlobalButton.vue'
import { PropType, ref } from 'vue'

interface DropdownButtonItem {
  label: string;
  icon?: string;
  variant?: string;
  size?: string;
  class?: string;
  onClick: () => void;
}

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: '' },
  variant: { type: String, default: 'secondary' },
  buttons: { type: Array as PropType<DropdownButtonItem[]>, default: () => [] },
})

const globalButtonRef = ref()

const handleButtonClick = (button: DropdownButtonItem) => {
  // Fechar o popover primeiro
  if (globalButtonRef.value && typeof globalButtonRef.value.closeAll === 'function') {
    globalButtonRef.value.closeAll()
  }

  // Executar a ação do botão após um pequeno delay
  // para garantir que o popover feche completamente antes de abrir um modal
  setTimeout(() => {
    button.onClick()
  }, 100) // 100ms é suficiente para o popover fechar visualmente
}

// Os emits print-a4 e print-ticket não são mais necessários, pois as ações são definidas no onClick de cada botão.
// const emit = defineEmits(['print-a4', 'print-ticket'])
</script>

<style>
  :where(.css-dev-only-do-not-override-1p3hq3p).ant-popover .ant-popover-inner {
    background-color: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
  }
</style>
