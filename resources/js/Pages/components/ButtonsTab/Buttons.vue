<template>
  <div>
    <SessionHeader title="Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <SpecializedButtonCard />
      <DefaultButtonCard />
      <ButtonColorPaletteCard appearance="solid" />
      <ButtonColorPaletteCard appearance="outline" />
      <ButtonColorPaletteCard appearance="soft" />
      <ButtonColorPaletteCard appearance="ghost" />
    </div>
  </div>
</template>

<script setup>
import SpecializedButtonCard from './SpecializedButtonCard.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import ButtonColorPaletteCard from './ButtonColorPaletteCard.vue'
import DefaultButtonCard from './DefaultButtonCard.vue'
import { ref } from 'vue'
</script>
