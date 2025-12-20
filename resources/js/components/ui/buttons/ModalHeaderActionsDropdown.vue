<template>
  <div>
    <div class="hidden md:block space-x-2">
      <PrintDropdownButton appearance="ghost" />
      <SendDropdownButton appearance="ghost" />
    </div>
    <span class="block md:hidden">
      <a-popover trigger="click" placement="bottomRight">
        <template #content>
          <div class="flex flex-col space-y-2 w-40">
            <PrintDropdownButton appearance="ghost" label="Imprimir" class="w-full" />
            <SendDropdownButton appearance="ghost" label="Enviar" class="w-full" />
          </div>
        </template>
        <GlobalButton onlyicon icon="Menu" />
      </a-popover>
    </span>
  </div>
</template>

<script setup lang="ts">
import { Popover as APopover, Button as AButton } from 'ant-design-vue'
import PrintDropdownButton from './PrintDropdownButton.vue'
import SendDropdownButton from './SendDropdownButton.vue'
import GlobalButton from './GlobalButton.vue'

</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>
