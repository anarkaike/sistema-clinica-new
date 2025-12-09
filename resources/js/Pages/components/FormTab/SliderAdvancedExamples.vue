<template>
  <Card title="Slider Avançado" subtitle="Vertical e reverse" headerIcon="Sliders">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Vertical</div>
        <a-slider v-model:value="v1" vertical :min="0" :max="100" style="height: 140px" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Reverse</div>
        <a-slider v-model:value="v2" :reverse="true" :min="0" :max="100" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const v1 = ref(40)
const v2 = ref(60)
</script>
