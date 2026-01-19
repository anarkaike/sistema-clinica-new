<template>
  <DropdownButton
    :label="label"
    :icon="icon"
    :variant="variant"
    :buttons="printButtons"
    v-bind="$attrs"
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
  icon: { type: String, default: 'Send' },
  variant: { type: String, default: 'secondary' },
})

const printButtons = computed(() => [
  {
    label: 'Enviar via Email',
    icon: 'Printer',
    onClick: () => {
      logger.log('Botão Enviar via Email clicado!')
      // Lógica de envio via Email aqui
    }
  },
  {
    label: 'Enviar via WhatsApp',
    icon: 'Printer',
    onClick: () => {
      logger.log('Botão Enviar via WhatsApp clicado!')
      // Lógica de envio via WhatsApp aqui
    }
  },
  {
    label: 'Copiar Link',
    icon: 'Copy',
    onClick: () => {
      logger.log('Botão Copiar Link clicado!')
      // Lógica de copiar link aqui
    }
  },
  {
    label: 'Copiar Dados',
    icon: 'Copy',
    onClick: () => {
      logger.log('Botão Copiar Dados clicado!')
      // Lógica de copiar dados aqui
    }
  }
])
</script>