<template>
  <Card title="Input" subtitle="Input, Number, Date/Time e AutoComplete" headerIcon="Input">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Texto</div>
        <FieldInput v-model:value="i1" type="text" placeholder="Digite" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Senha</div>
        <FieldInput v-model:value="i2" type="password" placeholder="Senha" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Textarea</div>
        <FieldInput v-model:value="i3" type="textarea" :rows="4" placeholder="Descreva" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Número</div>
        <FieldInput v-model:value="i4" type="number" :min="0" :max="100" :step="5" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Data</div>
        <FieldInput v-model:value="i5" type="date" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Data/Hora</div>
        <FieldInput v-model:value="i6" type="datetime" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Hora</div>
        <FieldInput v-model:value="i7" type="time" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">AutoComplete</div>
        <FieldInput v-model:value="i8" type="autocomplete" :options="acOpts" placeholder="Buscar" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const i1 = ref('')
const i2 = ref('')
const i3 = ref('')
const i4 = ref(10)
const i5 = ref(null)
const i6 = ref(null)
const i7 = ref(null)
const acOpts = [ { value: 'JavaScript' }, { value: 'Vue' }, { value: 'Ant Design Vue' } ]
const i8 = ref('')
</script>
