<template>
  <Card title="Toggle" subtitle="Checkbox e Switch" headerIcon="ToggleLeft">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Checkbox básico</div>
        <FieldToggle v-model:value="v1" type="checkbox" label="Aceito termos" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Checkbox desabilitado</div>
        <FieldToggle v-model:value="v2" type="checkbox" label="Opção" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Switch básico</div>
        <FieldToggle v-model:value="v3" type="switch" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Switch com rótulos</div>
        <FieldToggle v-model:value="v4" type="switch" checked-children="On" un-checked-children="Off" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Switch pequeno</div>
        <FieldToggle v-model:value="v5" type="switch" size="small" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldToggle from '@components/forms/FieldToggle.vue'
const v1 = ref(false)
const v2 = ref(false)
const v3 = ref(true)
const v4 = ref(false)
const v5 = ref(false)
</script>
