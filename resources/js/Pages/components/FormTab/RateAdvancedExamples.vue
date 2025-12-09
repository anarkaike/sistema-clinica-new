<template>
  <Card title="Rate Avançado" subtitle="Tooltips e count" headerIcon="Star">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Tooltips custom</div>
        <FieldScale v-model:value="r1" type="rate" :tooltips="['péssimo','ruim','ok','bom','excelente']" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Count=10</div>
        <FieldScale v-model:value="r2" type="rate" :count="10" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldScale from '@components/forms/FieldScale.vue'
const r1 = ref(3)
const r2 = ref(8)
</script>
