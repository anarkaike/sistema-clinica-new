<template>
  <Card title="Transfer" subtitle="Mover itens entre listas" headerIcon="ArrowsLeftRight">
    <div class="space-y-2">
      <FieldTransfer v-model:value="t1" :dataSource="ds" :titles="['Origem','Destino']" :showSearch="true" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">Transfer com itens desabilitados</div>
      <FieldTransfer v-model:value="t2" :dataSource="dsDisabled" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">Transfer sem busca</div>
      <FieldTransfer v-model:value="t3" :dataSource="ds" :showSearch="false" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">Transfer com muitos itens</div>
      <FieldTransfer v-model:value="t4" :dataSource="largeDs" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">Transfer títulos customizados</div>
      <FieldTransfer v-model:value="t5" :dataSource="ds" :titles="['Disponíveis','Selecionados']" />
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldTransfer from '@components/forms/FieldTransfer.vue'
const ds = Array.from({ length: 10 }).map((_, i) => ({ key: String(i), title: `Item ${i}` }))
const dsDisabled = ds.map((x, i) => ({ ...x, disabled: i % 3 === 0 }))
const largeDs = Array.from({ length: 30 }).map((_, i) => ({ key: `L${i}`, title: `Long ${i}` }))
const t1 = ref(['1','2'])
const t2 = ref([])
const t3 = ref([])
const t4 = ref([])
const t5 = ref([])
</script>
