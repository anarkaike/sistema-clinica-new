<template>
  <div>
    <SessionHeader title="Modais" subtitle="Encapsulamentos e variações de Modal/Drawer" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <ModalExamplesCard />
      <ModalVariantsCard />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import ModalExamplesCard from './ModalExamplesCard.vue'
import ModalVariantsCard from './ModalVariantsCard.vue'
</script>
