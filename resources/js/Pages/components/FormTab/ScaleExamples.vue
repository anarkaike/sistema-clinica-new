<template>
  <Card title="Escala" subtitle="Rate e Slider" headerIcon="Scale">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Rate básico</div>
        <FieldScale v-model:value="ra1" type="rate" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Rate com meio</div>
        <FieldScale v-model:value="ra2" type="rate" :allowHalf="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Slider básico</div>
        <FieldScale v-model:value="sl1" type="slider" :min="0" :max="100" :step="10" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Slider range</div>
        <FieldScale v-model:value="sl2" type="slider" :range="true" :min="0" :max="100" :step="5" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Slider com marks</div>
        <FieldScale v-model:value="sl3" type="slider" :marks="marks" :min="0" :max="100" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldScale from '@components/forms/FieldScale.vue'
const ra1 = ref(3)
const ra2 = ref(2.5)
const sl1 = ref(50)
const sl2 = ref([20, 80])
const sl3 = ref(25)
const marks = { 0: '0', 25: '25', 50: '50', 75: '75', 100: '100' }
</script>
