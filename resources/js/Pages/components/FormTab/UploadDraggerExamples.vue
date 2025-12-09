<template>
  <Card title="Upload Dragger" subtitle="Arrastar e soltar" headerIcon="CloudUpload">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Dragger simples</div>
        <FieldUpload v-model:fileList="d1" dragger :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Dragger múltiplo</div>
        <FieldUpload v-model:fileList="d2" dragger multiple :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Dragger com accept</div>
        <FieldUpload v-model:fileList="d3" dragger accept="image/*" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Dragger com maxCount</div>
        <FieldUpload v-model:fileList="d4" dragger :maxCount="3" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Dragger com lista picture</div>
        <FieldUpload v-model:fileList="d5" dragger listType="picture" :action="'/upload'" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
const d1 = ref([])
const d2 = ref([])
const d3 = ref([])
const d4 = ref([])
const d5 = ref([])
</script>
