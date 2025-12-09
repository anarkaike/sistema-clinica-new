<template>
  <Card title="Transfer Render" subtitle="Renderização customizada" headerIcon="Rows">
    <div class="space-y-2">
      <FieldTransfer v-model:value="val" :dataSource="ds" :render="renderItem" />
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldTransfer from '@components/forms/FieldTransfer.vue'
const ds = Array.from({ length: 8 }).map((_, i) => ({ key: String(i), title: `Item ${i}`, description: `Desc ${i}` }))
const val = ref(['1','3'])
function renderItem(item){ return `${item.title} — ${item.description}` }
</script>
