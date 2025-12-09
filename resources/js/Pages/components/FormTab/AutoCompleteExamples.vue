<template>
  <Card title="AutoComplete" subtitle="Busca assistida" headerIcon="Search">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Básico</div>
        <FieldInput v-model:value="a1" type="autocomplete" :options="opts" placeholder="Digite" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Com muitas opções</div>
        <FieldInput v-model:value="a2" type="autocomplete" :options="largeOpts" placeholder="Busca" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Sem opções (livre)</div>
        <FieldInput v-model:value="a3" type="autocomplete" placeholder="Digite livremente" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Desabilitado</div>
        <FieldInput v-model:value="a4" type="autocomplete" :options="opts" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Placeholder custom</div>
        <FieldInput v-model:value="a5" type="autocomplete" :options="opts" placeholder="Pesquise tecnologias" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const opts = [ { value: 'JavaScript' }, { value: 'Vue' }, { value: 'Zod' }, { value: 'Ant Design Vue' } ]
const largeOpts = Array.from({ length: 50 }).map((_, i) => ({ value: 'Item ' + i }))
const a1 = ref('')
const a2 = ref('')
const a3 = ref('')
const a4 = ref('')
const a5 = ref('')
</script>
