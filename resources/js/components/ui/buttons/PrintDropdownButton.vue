<template>
  <DropdownButton
    :label="label"
    :icon="icon"
    :variant="variant"
    :buttons="printButtons"
    class="ctn-print-dropdown-button"
  />
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import DropdownButton from './DropdownButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: 'Printer' },
  variant: { type: String, default: 'secondary' },
})

const printButtons = computed(() => [
  {
    label: 'Pré-Visualizar',
    icon: 'Eye',
    onClick: () => {
      logger.log('Botão Imprimir A4 clicado!')
      // Lógica de impressão A4 aqui
    }
  },
  {
    label: 'Imprimir A4',
    icon: 'Printer',
    onClick: () => {
      logger.log('Botão Imprimir A4 clicado!')
      // Lógica de impressão A4 aqui
    }
  },
  {
    label: 'Imprimir Ticket',
    icon: 'Printer',
    onClick: () => {
      logger.log('Botão Imprimir Ticket clicado!')
      // Lógica de impressão de Ticket aqui
    }
  },
  {
    label: 'Baixar Imagem',
    icon: 'Download',
    onClick: () => {
      logger.log('Botão Baixar Imagem clicado!')
      // Lógica de baixar imagem aqui
    }
  }
])
</script>