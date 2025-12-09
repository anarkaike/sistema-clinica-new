<template>
  <Card title="Select largura/virtual" subtitle="dropdownMatchSelectWidth e virtual" headerIcon="Columns">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">dropdownMatchSelectWidth=false</div>
        <a-select v-model:value="v1" :options="opts" :dropdownMatchSelectWidth="false" style="width: 240px" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">virtual=false</div>
        <a-select v-model:value="v2" :options="largeOpts" :virtual="false" style="width: 240px" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const opts = [ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }, { label: 'Gamma', value: 'c' } ]
const largeOpts = Array.from({ length: 200 }).map((_, i) => ({ label: 'Item ' + i, value: 'i' + i }))
const v1 = ref(null)
const v2 = ref(null)
</script>
