<template>
  <Card title="Select Avançado" subtitle="Busca remota e estados" headerIcon="ListFilter">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Filtro remoto</div>
        <a-select v-model:value="r1" showSearch :filterOption="false" :notFoundContent="loading ? 'Carregando...' : 'Nenhum'" @search="onSearch">
          <a-select-option v-for="opt in remote" :key="opt.value" :value="opt.value">{{ opt.label }}</a-select-option>
        </a-select>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Estado erro</div>
        <FieldInput v-model:value="e1" type="text" status="error" placeholder="Campo com erro" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Estado aviso</div>
        <FieldInput v-model:value="w1" type="text" status="warning" placeholder="Campo com aviso" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Input com addons</div>
        <a-input v-model:value="i1" addon-before="http://" addon-after=".com" placeholder="site" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Input com prefix/suffix</div>
        <a-input v-model:value="i2" allowClear placeholder="valor">
          <template #prefix>R$</template>
          <template #suffix>,00</template>
        </a-input>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const r1 = ref(null)
const remote = ref([])
const loading = ref(false)
function onSearch(q){
  loading.value = true
  setTimeout(() => {
    remote.value = Array.from({ length: 5 }).map((_, i) => ({ label: `${q} ${i}`, value: `${q}-${i}` }))
    loading.value = false
  }, 400)
}
const e1 = ref('')
const w1 = ref('')
const i1 = ref('')
const i2 = ref('')
</script>
