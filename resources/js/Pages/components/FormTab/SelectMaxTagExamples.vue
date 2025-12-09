<template>
  <Card title="Select maxTag" subtitle="Limites de tags" headerIcon="Tag">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">maxTagCount=2</div>
        <a-select v-model:value="m1" :options="opts" mode="multiple" :maxTagCount="2" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">maxTagTextLength=4</div>
        <a-select v-model:value="m2" :options="opts" mode="multiple" :maxTagTextLength="4" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">maxTagPlaceholder</div>
        <a-select v-model:value="m3" :options="opts" mode="multiple" :maxTagCount="1" :maxTagPlaceholder="() => '+ mais'" style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const opts = [ { label: 'Alpha', value: 'alpha' }, { label: 'Beta', value: 'beta' }, { label: 'Gamma', value: 'gamma' }, { label: 'Delta', value: 'delta' } ]
const m1 = ref(['alpha','beta'])
const m2 = ref(['alpha','gamma'])
const m3 = ref(['alpha','beta','gamma'])
</script>
