<template>
  <Card title="Switch Avançado" subtitle="Estados e loading" headerIcon="ToggleRight">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Loading</div>
        <FieldToggle v-model:value="v1" type="switch" :loading="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Disabled</div>
        <FieldToggle v-model:value="v2" type="switch" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Tamanho small</div>
        <FieldToggle v-model:value="v3" type="switch" size="small" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Com labels</div>
        <FieldToggle v-model:value="v4" type="switch" checked-children="Sim" un-checked-children="Não" />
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
const v3 = ref(false)
const v4 = ref(true)
</script>
