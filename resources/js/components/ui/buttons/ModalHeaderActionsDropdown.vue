<template>
  <div>
    <div class="hidden md:block space-x-2">
      <PrintDropdownButton appearance="ghost" />
      <SendDropdownButton appearance="ghost" />
      [
      <GlobalButton icon="Send" label="teste" variant="secondary" color="neutral" appearance="soft" />
      <MenuFoldOutlined class="text-lg" />
      ]
    </div>
    <span class="block md:hidden">
      <a-popover trigger="click" placement="bottomRight">
        <template #content>
          <div class="flex flex-col space-y-2 w-40">
            <PrintDropdownButton appearance="ghost" label="Imprimir" class="w-full" />
            <SendDropdownButton appearance="ghost" label="Enviar" class="w-full" />
          </div>
        </template>
        <GlobalButton onlyicon icon="menu" />
        <a-button type="text" class="!p-0 !h-auto !-mt-2 !mb-2">
          <MenuFoldOutlined class="text-lg" />
        </a-button>
      </a-popover>
    </span>
  </div>
</template>

<script setup lang="ts">
import { Popover as APopover, Button as AButton } from 'ant-design-vue'
import { MenuFoldOutlined } from '@ant-design/icons-vue'
import PrintDropdownButton from './PrintDropdownButton.vue'
import SendDropdownButton from './SendDropdownButton.vue'
import GlobalButton from './GlobalButton.vue'

</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>
