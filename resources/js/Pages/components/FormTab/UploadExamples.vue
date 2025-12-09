<template>
  <Card title="Upload" subtitle="Variações de upload" headerIcon="Upload">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Upload simples (botão)</div>
        <FieldUpload v-model:fileList="f1" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Upload múltiplo</div>
        <FieldUpload v-model:fileList="f2" multiple :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Upload picture-card</div>
        <FieldUpload v-model:fileList="f3" listType="picture-card" :action="'/upload'">
          <div>Upload</div>
        </FieldUpload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Upload com accept</div>
        <FieldUpload v-model:fileList="f4" accept="image/*" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Upload com maxCount</div>
        <FieldUpload v-model:fileList="f5" :maxCount="2" :action="'/upload'" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
const f1 = ref([])
const f2 = ref([])
const f3 = ref([])
const f4 = ref([])
const f5 = ref([])
</script>
