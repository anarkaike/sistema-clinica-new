<template>
  <div :class="['image-upload-field', `variant-${variant}`]">
    <label :for="id" class="upload-area">
      <input type="file" :id="id" @change="handleFileChange" accept="image/*" style="display: none;" />
      <div v-if="imageUrl" class="image-preview">
        <img :src="imageUrl" alt="Image Preview" />
      </div>
      <div v-else class="placeholder">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
      </div>
    </label>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, default: '' },
  value: { type: [String, File], default: null },
  variant: { type: String, default: 'inline', validator: (value: string) => ['inline', 'square', 'circle'].includes(value) },
})

const emit = defineEmits(['update:value'])

const imageUrl = ref<string | null>(null)

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]
    emit('update:value', file)
    const reader = new FileReader()
    reader.onload = (e) => {
      imageUrl.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  } else {
    emit('update:value', null)
    imageUrl.value = null
  }
}

watch(() => props.value, (newValue) => {
  if (newValue instanceof File) {
    const reader = new FileReader()
    reader.onload = (e) => {
      imageUrl.value = e.target?.result as string
    }
    reader.readAsDataURL(newValue)
  } else if (typeof newValue === 'string' && newValue) {
    imageUrl.value = newValue
  } else {
    imageUrl.value = null
  }
}, { immediate: true })
</script>

<style scoped>
.image-upload-field {
  width: 100%;
  height: 100%;
  text-align: center;
  display: flex !important;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
}
.image-upload-field .upload-area {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px dashed #d9d9d9;
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.3s ease;
  background-color: #fafafa;
}

.image-upload-field .upload-area:hover {
  border-color: #4096ff;
}

.image-upload-field .image-preview,
.image-upload-field .placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.image-upload-field .image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-upload-field .placeholder svg {
  width: 15px;
  height: 15px;
  color: #999;
}

/* Variantes */
.image-upload-field.variant-inline .upload-area {
  height: 32px; /* Altura de um campo de formulário padrão - 5px */
}

.image-upload-field.variant-square .upload-area {
  width: 100px; /* Largura para formar um quadrado */
  height: 100px; /* Altura de dois campos de formulário padrão (aprox. 2 * 40px + espaçamento) */
}

.image-upload-field.variant-circle .upload-area {
  width: 100px; /* Largura para formar um círculo */
  height: 100px; /* Altura para formar um círculo */
  border-radius: 50%; /* Transforma em círculo */
}
</style>
