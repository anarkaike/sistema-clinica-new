<template>
  <Card title="Select Responsivo" subtitle="Largura controlada por container" headerIcon="StretchHorizontal">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Container responsivo</div>
        <div class="w-full md:w-1/2">
          <a-select v-model:value="v1" :options="opts" :dropdownMatchSelectWidth="false" style="width: 100%" />
        </div>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Full width</div>
        <div class="w-full">
          <a-select v-model:value="v2" :options="opts" style="width: 100%" />
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const opts = [ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }, { label: 'Gamma', value: 'c' } ]
const v1 = ref(null)
const v2 = ref(null)
</script>
