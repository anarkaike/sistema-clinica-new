<template>
  <div class="rounded-lg border border-neutral-200 px-2">
    <div class="flex items-center justify-between">
      <div class="text-sm">{{ label }}</div>
      <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">{{ t('common.upload') }}</button>
    </div>
    <div class="mt-3">
      <a-upload :beforeUpload="handleBeforeUpload" accept="image/*" :showUploadList="false">
        <div class="h-32 rounded-md border border-dashed border-neutral-300 text-neutral-400 text-sm flex items-center justify-center cursor-pointer">
          <span>{{ preview ? '' : t('common.none') }}</span>
          <img v-if="preview" :src="preview" :key="preview" alt="preview" crossorigin="anonymous" class="max-h-28" @error="onImageError" />
        </div>
      </a-upload>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { http } from '@/services/http'
const props = defineProps({ label: String, fieldKey: { type: String, default: '' }, modelValue: { type: String, default: '' } })
const emit = defineEmits(['uploaded', 'update:modelValue'])
const preview = ref('')
const { t } = useI18n()

watch(() => props.modelValue, (val) => {
  try {
    const url = String(val || '')
    if (url && !url.startsWith('blob:')) preview.value = url
  } catch {}
}, { immediate: true })

function onImageError(){ try { preview.value = '' } catch {} }

function handleBeforeUpload(file){
  try {
    const url = URL.createObjectURL(file)
    preview.value = url
    const fd = new FormData()
    fd.append('file', file)
    http.post('/v1/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => {
        const signed = res?.data?.signed_url || ''
        const publicUrl = res?.data?.url || ''
        const finalPreview = signed || publicUrl || url
        if (finalPreview) preview.value = finalPreview
        const persistedUrl = publicUrl || url
        emit('uploaded', persistedUrl, props.fieldKey)
        emit('update:modelValue', finalPreview)
      })
      .catch(() => {
        emit('uploaded', url, props.fieldKey)
        emit('update:modelValue', url)
      })
  } catch {}
  return false
}
</script>
