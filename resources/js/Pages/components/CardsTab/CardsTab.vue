<template>
  <div class="space-y-6">
    <SessionHeader title="Cards & Estatisticas" subtitle="Variações e tipos de cards de estatisticas reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
    <Cards />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Cards from '@/Pages/components/CardsTab/Cards.vue'
</script>
