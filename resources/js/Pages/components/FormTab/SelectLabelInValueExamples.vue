<template>
  <Card title="Select labelInValue" subtitle="Valores com label acoplado" headerIcon="Tag">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Single com labelInValue</div>
        <a-select v-model:value="s1" :options="opts" labelInValue style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Multiple com labelInValue</div>
        <a-select v-model:value="s2" :options="opts" labelInValue mode="multiple" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Busca por label</div>
        <a-select v-model:value="s3" :options="opts" showSearch optionFilterProp="label" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Busca por value</div>
        <a-select v-model:value="s4" :options="opts" showSearch optionFilterProp="value" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Com allowClear</div>
        <a-select v-model:value="s5" :options="opts" allowClear style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const opts = [ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }, { label: 'Gamma', value: 'c' } ]
const s1 = ref(null)
const s2 = ref([])
const s3 = ref(null)
const s4 = ref(null)
const s5 = ref(null)
</script>
