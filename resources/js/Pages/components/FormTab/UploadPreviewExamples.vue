<template>
  <Card title="Upload Preview" subtitle="Preview de imagens" headerIcon="Image">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Picture list com preview</div>
        <a-upload v-model:fileList="files" list-type="picture" :onPreview="handlePreview">
          <a-button>Selecionar</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Picture-card com preview</div>
        <a-upload v-model:fileList="files2" list-type="picture-card" :onPreview="handlePreview">
          <div>Upload</div>
        </a-upload>
      </div>
    </div>
    <AppModal v-model:open="previewOpen" title="Preview" size="sm">
      <img :src="previewImage" alt="preview" class="max-w-full" />
      <template #footer>
        <div class="flex justify-end w-full"><a-button @click="previewOpen=false">Fechar</a-button></div>
      </template>
    </AppModal>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
const files = ref([])
const files2 = ref([])
const previewOpen = ref(false)
const previewImage = ref('')
function handlePreview(file){
  previewImage.value = file?.url || file?.thumbUrl || ''
  previewOpen.value = !!previewImage.value
}
</script>
