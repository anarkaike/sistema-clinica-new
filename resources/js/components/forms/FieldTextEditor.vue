<template>
  <div :class="containerClass" :data-field-text-editor="true" class="rounded-xl overflow-hidden">
    <QuillEditor
      ref="quillEditorRef"
      v-model:content="content"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :theme="editorTheme"
      :content-type="props.contentType"
      :toolbar="toolbarOptions"
      :class="editorClass"
      @update:content="handleUpdate"
      @blur="handleBlur"
      @ready="onQuillReady"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const props = withDefaults(defineProps<{
  value?: string
  placeholder?: string
  disabled?: boolean
  theme?: string
  contentType?: 'html' | 'text' | 'delta'
  toolbar?: string | any[]
}>(), {
  value: '',
  placeholder: '',
  disabled: false,
  theme: 'light',
  contentType: 'html',
  toolbar: 'full',
})


const emit = defineEmits(['update:value', 'change'])

const content = ref(props.value || '')
const isUpdatingFromProp = ref(false)
const quillReady = ref(false)
const quillEditorRef = ref<InstanceType<typeof QuillEditor> | null>(null)

const onQuillReady = () => {
  quillReady.value = true
}

// Observa mudanças externas no valor
watch(() => props.value, (newValue) => {
  if (!isUpdatingFromProp.value && newValue !== content.value) {
    content.value = newValue || ''
  }
})

// Toolbar padrão completa
const defaultToolbar = [
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  ['bold', 'italic', 'underline', 'strike'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  [{ script: 'sub' }, { script: 'super' }],
  [{ indent: '-1' }, { indent: '+1' }],
  [{ direction: 'rtl' }],
  [{ color: [] }, { background: [] }],
  [{ font: [] }],
  [{ align: [] }],
  ['clean'],
  ['link', 'image'],
]

// Toolbar simplificada
const simpleToolbar = [
  ['bold', 'italic', 'underline'],
  [{ list: 'ordered' }, { list: 'bullet' }],
  ['link'],
]

const toolbarOptions = computed(() => {
  if (Array.isArray(props.toolbar)) {
    return props.toolbar
  }
  if (props.toolbar === 'simple') {
    return simpleToolbar
  }
  return defaultToolbar
})

const editorTheme = computed(() => 'snow' as const)

const handleUpdate = (value: string | any) => {
  // O Quill pode retornar HTML string ou Delta object dependendo do contentType
  const contentValue = typeof value === 'string' ? value : (value?.html || value || '')
  isUpdatingFromProp.value = true
  content.value = contentValue
  emit('update:value', contentValue)
  emit('change', contentValue)
  // Reset flag após watcher cycle
  setTimeout(() => { isUpdatingFromProp.value = false }, 0)
}

const handleBlur = () => {
  emit('change', content.value)
}

const containerClass = computed(() => {
  return props.theme === 'dark' ? 'formfield-dark' : ''
})

const editorClass = computed(() => {
  const base = 'quill-editor'
  const theme = props.theme === 'dark' ? 'quill-editor-dark' : 'quill-editor-light'
  return [base, theme].filter(Boolean).join(' ')
})
</script>

<style scoped>
.quill-editor {
  width: 100%;
}

:deep(.quill-editor-light .ql-container) {
  background-color: #ffffff;
  color: #1f2937;
  border-color: #e5e7eb;
  border-radius: 0 0 0.75rem 0.75rem;
}

:deep(.quill-editor-light .ql-toolbar) {
  background-color: #ffffff;
  border-color: #e5e7eb;
  border-radius: 0.75rem 0.75rem 0 0;
  border-bottom: none;
}

:deep(.quill-editor-light .ql-editor) {
  color: #1f2937;
}

:deep(.quill-editor-light .ql-editor.ql-blank::before) {
  color: #9ca3af;
  font-style: normal;
}

:deep(.quill-editor-light .ql-stroke) {
  stroke: #6b7280;
}

:deep(.quill-editor-light .ql-fill) {
  fill: #6b7280;
}

:deep(.quill-editor-light .ql-picker-label:hover),
:deep(.quill-editor-light .ql-picker-label.ql-active),
:deep(.quill-editor-light .ql-picker-item:hover),
:deep(.quill-editor-light .ql-picker-item.ql-selected) {
  color: #3b82f6;
}

:deep(.quill-editor-light .ql-toolbar button:hover),
:deep(.quill-editor-light .ql-toolbar button.ql-active) {
  color: #3b82f6;
}

:deep(.quill-editor-dark .ql-container) {
  background-color: #4B5455;
  color: #ffffff;
  border-color: rgb(255 255 255 / 0.2);
  border-radius: 0 0 0.75rem 0.75rem;
}

:deep(.quill-editor-dark .ql-toolbar) {
  background-color: #4B5455;
  border-color: rgb(255 255 255 / 0.2);
  border-radius: 0.75rem 0.75rem 0 0;
  border-bottom: none;
}

:deep(.quill-editor-dark .ql-editor) {
  color: #ffffff;
}

:deep(.quill-editor-dark .ql-editor.ql-blank::before) {
  color: rgba(255, 255, 255, 0.5);
  font-style: normal;
}

:deep(.quill-editor-dark .ql-stroke) {
  stroke: rgba(255, 255, 255, 0.7);
}

:deep(.quill-editor-dark .ql-fill) {
  fill: rgba(255, 255, 255, 0.7);
}

:deep(.quill-editor-dark .ql-picker-label:hover),
:deep(.quill-editor-dark .ql-picker-label.ql-active),
:deep(.quill-editor-dark .ql-picker-item:hover),
:deep(.quill-editor-dark .ql-picker-item.ql-selected) {
  color: rgb(255 255 255 / 0.9);
}

:deep(.quill-editor-dark .ql-toolbar button:hover),
:deep(.quill-editor-dark .ql-toolbar button.ql-active) {
  color: rgb(255 255 255 / 0.9);
}

:deep(.quill-editor .ql-container) {
  font-size: 14px;
  min-height: 150px;
}

:deep(.quill-editor .ql-editor) {
  min-height: 150px;
}
</style>

