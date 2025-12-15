<template>
  <div class="rounded-lg border border-neutral-200 p-4">
    <div class="flex items-center justify-between">
      <div class="text-sm">{{ label }}</div>
      <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">Enviar arquivo</button>
    </div>
    <div class="mt-3">
      <a-upload :beforeUpload="handleBeforeUpload" accept="image/*" :showUploadList="false">
        <div class="h-32 rounded-md border border-dashed border-neutral-300 text-neutral-400 text-sm flex items-center justify-center cursor-pointer">
          <span>{{ preview ? '' : 'Nenhuma imagem enviada.' }}</span>
          <img v-if="preview" :src="preview" alt="preview" class="max-h-28" />
        </div>
      </a-upload>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({ label: String, fieldKey: { type: String, default: '' } })
const emit = defineEmits(['uploaded'])
const preview = ref('')
function handleBeforeUpload(file){
  try {
    const url = URL.createObjectURL(file)
    preview.value = url
    emit('uploaded', url, props.fieldKey)
  } catch {}
  return false
}
</script>
