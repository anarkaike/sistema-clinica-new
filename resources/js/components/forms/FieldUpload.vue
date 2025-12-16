<template>
  <a-upload
    v-if="!dragger"
    v-model:fileList="model"
    v-bind="compProps"
    :beforeUpload="auto ? beforeUploadToApi : beforeUpload"
    :style="styleObj"
  >
    <slot>
      <a-button>{{ t('components.form.selectFile') }}</a-button>
    </slot>
  </a-upload>
  <a-upload-dragger
    v-else
    v-model:fileList="model"
    v-bind="compProps"
    :beforeUpload="auto ? beforeUploadToApi : beforeUpload"
    :style="styleObj"
  >
    <slot>
      <p class="ant-upload-drag-icon"><Icon name="Inbox" class="mx-auto w-10 h-10 text-gray-400" /></p>
      <p class="ant-upload-text">{{ t('components.form.draggerClickOrDrag') }}</p>
      <p class="ant-upload-hint">{{ t('components.form.draggerHint') }}</p>
    </slot>
  </a-upload-dragger>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
import { useI18n } from 'vue-i18n'
import { http } from '@/services/http'
import Icon from '@components/ui/Icon.vue'
const { t } = useI18n()
const attrs = useAttrs()

const props = defineProps({
  fileList: { type: Array, default: () => [] },
  listType: { type: String, default: 'text' }, // 'text'|'picture'|'picture-card'
  multiple: { type: Boolean, default: false },
  accept: { type: String, default: '' },
  maxCount: { type: Number, default: undefined },
  action: { type: String, default: '' },
  method: { type: String, default: 'post' },
  name: { type: String, default: 'file' },
  headers: { type: Object, default: () => ({}) },
  data: { type: Object, default: () => ({}) },
  withCredentials: { type: Boolean, default: false },
  showUploadList: { type: [Boolean, Object], default: true },
  disabled: { type: Boolean, default: false },
  openFileDialogOnClick: { type: Boolean, default: true },
  directory: { type: Boolean, default: false },
  customRequest: { type: Function, default: null },
  beforeUpload: { type: Function, default: undefined },
  onChange: { type: Function, default: undefined },
  onPreview: { type: Function, default: undefined },
  onRemove: { type: Function, default: undefined },
  onDownload: { type: Function, default: undefined },
  onDrop: { type: Function, default: undefined },
  onReject: { type: Function, default: undefined },
  dragger: { type: Boolean, default: false },
  minWidth: { type: [String, Number], default: '240px' },
  auto: { type: Boolean, default: false }, // envia para /v1/uploads
  fieldKey: { type: String, default: '' },
})

const emit = defineEmits([
  'update:fileList',
  'uploaded',
  'change',
  'preview',
  'remove',
  'download',
  'drop',
  'reject',
])

const model = computed({
  get(){ return props.fileList },
  set(v){
    emit('update:fileList', v)
    emit('change', v)
    if (typeof props.onChange === 'function') props.onChange(v)
  }
})

const styleObj = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return { minWidth: mw, width: '100%' }
})

const baseProps = computed(() => ({
  listType: props.listType,
  multiple: props.multiple,
  accept: props.accept,
  maxCount: props.maxCount,
  action: props.action,
  method: props.method,
  name: props.name,
  headers: props.headers,
  data: props.data,
  withCredentials: props.withCredentials,
  showUploadList: props.showUploadList,
  disabled: props.disabled,
  openFileDialogOnClick: props.openFileDialogOnClick,
  directory: props.directory,
  customRequest: props.customRequest || attrs.customRequest,
  onPreview: props.onPreview || attrs.onPreview,
  onRemove: props.onRemove || attrs.onRemove,
  onDownload: props.onDownload || attrs.onDownload,
  onDrop: props.onDrop || attrs.onDrop,
  onReject: props.onReject || attrs.onReject,
  ...attrs,
}))

const compProps = computed(() => {
  const p = baseProps.value
  if (props.auto) {
    // Em modo auto, o upload é tratado por beforeUploadToApi
    const { action, customRequest, ...rest } = p
    return rest
  }
  return p
})

async function beforeUploadToApi(file){
  try {
    const uid = file?.uid || String(Date.now())
    const name = file?.name || 'file'
    let blobUrl = ''
    try { blobUrl = URL.createObjectURL(file) } catch {}
    const current = Array.isArray(model.value) ? [...model.value] : []
    current.push({ uid, name, status: 'uploading', url: blobUrl, thumbUrl: blobUrl })
    model.value = current

    const fd = new FormData()
    fd.append('file', file)
    const res = await http.post('/v1/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
    const data = res?.data || {}
    const signed = data.signed_url || ''
    const publicUrl = data.url || ''
    const finalUrl = signed || publicUrl || blobUrl

    // Atualiza item
    const next = (Array.isArray(model.value) ? model.value : []).map((it) => it.uid === uid ? ({ ...it, status: 'done', url: finalUrl, thumbUrl: finalUrl, response: data }) : it)
    model.value = next

    const persisted = publicUrl || data.path || ''
    // Emitir objeto completo para flexibilidade, mas manter compatibilidade se string for esperada
    // Se o pai esperar string, ele pega o primeiro argumento. Se esperar objeto, podemos passar objeto.
    // Vamos emitir o URL como string principal para manter compatibilidade com v-model simples se houver
    if (persisted) {
        emit('uploaded', { url: publicUrl, path: data.path, signed_url: signed }, props.fieldKey)
    }
  } catch (e) {
    const uid = file?.uid || String(Date.now())
    const name = file?.name || 'file'
    const next = (Array.isArray(model.value) ? model.value : []).map((it) => it.uid === uid ? ({ ...it, status: 'error' }) : it)
    if (!next.find((it) => it.uid === uid)) next.push({ uid, name, status: 'error' })
    model.value = next
  }
  return false
}

defineExpose({ beforeUploadToApi })
</script>
