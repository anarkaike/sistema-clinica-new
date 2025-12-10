<template>
  <div>
    <SessionHeader title="Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <Buttons />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Buttons from '@/Pages/components/ButtonsTab/Buttons.vue'
</script>
