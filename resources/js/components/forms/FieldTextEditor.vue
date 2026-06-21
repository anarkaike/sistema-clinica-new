<template>
  <div :class="containerClass" :data-field-text-editor="true" class="rounded-xl overflow-hidden">
    <div v-if="editor" class="tiptap-wrapper">
      <!-- Toolbar -->
      <div v-if="showToolbar" :class="toolbarClass">
        <button
          v-for="action in toolbarActions"
          :key="action.name"
          type="button"
          @click="action.command"
          :class="[
            'toolbar-button',
            { 'is-active': action.isActive?.() }
          ]"
          :title="action.title"
        >
          {{ action.icon }}
        </button>
      </div>
      
      <!-- Editor -->
      <editor-content :editor="editor" :class="editorClass" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, onBeforeUnmount } from 'vue'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import Placeholder from '@tiptap/extension-placeholder'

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

// Configurar editor TipTap
const editor = useEditor({
  content: props.value || '',
  extensions: [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3, 4, 5, 6],
      },
    }),
    Link.configure({
      openOnClick: false,
      HTMLAttributes: {
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    }),
    Image,
    TextStyle,
    Color,
    Placeholder.configure({
      placeholder: props.placeholder,
    }),
  ],
  editable: !props.disabled,
  onUpdate: ({ editor }) => {
    const html = editor.getHTML()
    emit('update:value', html)
    emit('change', html)
  },
  onBlur: ({ editor }) => {
    const html = editor.getHTML()
    emit('change', html)
  },
})

// Observar mudanças no valor externo
watch(() => props.value, (newValue) => {
  if (editor.value && newValue !== editor.value.getHTML()) {
    editor.value.commands.setContent(newValue || '')
  }
})

// Observar mudanças no disabled
watch(() => props.disabled, (disabled) => {
  if (editor.value) {
    editor.value.setEditable(!disabled)
  }
})

// Toolbar actions
const toolbarActions = computed(() => {
  const actions: { name: string; icon: string; title: string; command: () => void; isActive: () => boolean | undefined }[] = []
  
  if (props.toolbar === 'simple') {
    // Toolbar simplificada
    actions.push(
      { name: 'bold', icon: 'B', title: 'Bold', command: () => editor.value?.chain().focus().toggleBold().run(), isActive: () => editor.value?.isActive('bold') },
      { name: 'italic', icon: 'I', title: 'Italic', command: () => editor.value?.chain().focus().toggleItalic().run(), isActive: () => editor.value?.isActive('italic') },
      { name: 'underline', icon: 'U', title: 'Underline', command: () => editor.value?.chain().focus().toggleUnderline().run(), isActive: () => editor.value?.isActive('underline') },
      { name: 'bulletList', icon: '•', title: 'Bullet List', command: () => editor.value?.chain().focus().toggleBulletList().run(), isActive: () => editor.value?.isActive('bulletList') },
      { name: 'orderedList', icon: '1.', title: 'Ordered List', command: () => editor.value?.chain().focus().toggleOrderedList().run(), isActive: () => editor.value?.isActive('orderedList') },
      { name: 'link', icon: '🔗', title: 'Link', command: () => setLink(), isActive: () => editor.value?.isActive('link') },
    )
  } else {
    // Toolbar completa
    actions.push(
      { name: 'h1', icon: 'H1', title: 'Heading 1', command: () => editor.value?.chain().focus().toggleHeading({ level: 1 }).run(), isActive: () => editor.value?.isActive('heading', { level: 1 }) },
      { name: 'h2', icon: 'H2', title: 'Heading 2', command: () => editor.value?.chain().focus().toggleHeading({ level: 2 }).run(), isActive: () => editor.value?.isActive('heading', { level: 2 }) },
      { name: 'h3', icon: 'H3', title: 'Heading 3', command: () => editor.value?.chain().focus().toggleHeading({ level: 3 }).run(), isActive: () => editor.value?.isActive('heading', { level: 3 }) },
      { name: 'bold', icon: 'B', title: 'Bold', command: () => editor.value?.chain().focus().toggleBold().run(), isActive: () => editor.value?.isActive('bold') },
      { name: 'italic', icon: 'I', title: 'Italic', command: () => editor.value?.chain().focus().toggleItalic().run(), isActive: () => editor.value?.isActive('italic') },
      { name: 'underline', icon: 'U', title: 'Underline', command: () => editor.value?.chain().focus().toggleUnderline().run(), isActive: () => editor.value?.isActive('underline') },
      { name: 'strike', icon: 'S', title: 'Strike', command: () => editor.value?.chain().focus().toggleStrike().run(), isActive: () => editor.value?.isActive('strike') },
      { name: 'bulletList', icon: '•', title: 'Bullet List', command: () => editor.value?.chain().focus().toggleBulletList().run(), isActive: () => editor.value?.isActive('bulletList') },
      { name: 'orderedList', icon: '1.', title: 'Ordered List', command: () => editor.value?.chain().focus().toggleOrderedList().run(), isActive: () => editor.value?.isActive('orderedList') },
      { name: 'link', icon: '🔗', title: 'Link', command: () => setLink(), isActive: () => editor.value?.isActive('link') },
      { name: 'image', icon: '🖼️', title: 'Image', command: () => addImage(), isActive: () => false },
    )
  }
  
  return actions
})

const showToolbar = computed(() => props.toolbar !== 'none')

const setLink = () => {
  const previousUrl = editor.value?.getAttributes('link').href
  const url = window.prompt('URL', previousUrl)

  if (url === null) {
    return
  }

  if (url === '') {
    editor.value?.chain().focus().extendMarkRange('link').unsetLink().run()
    return
  }

  editor.value?.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
}

const addImage = () => {
  const url = window.prompt('Image URL')

  if (url) {
    editor.value?.chain().focus().setImage({ src: url }).run()
  }
}

const containerClass = computed(() => {
  return props.theme === 'dark' ? 'formfield-dark' : ''
})

const toolbarClass = computed(() => {
  const base = 'tiptap-toolbar'
  const theme = props.theme === 'dark' ? 'tiptap-toolbar-dark' : 'tiptap-toolbar-light'
  return [base, theme].filter(Boolean).join(' ')
})

const editorClass = computed(() => {
  const base = 'tiptap-editor'
  const theme = props.theme === 'dark' ? 'tiptap-editor-dark' : 'tiptap-editor-light'
  return [base, theme].filter(Boolean).join(' ')
})

// Cleanup
onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<style scoped>
.tiptap-wrapper {
  width: 100%;
}

/* Toolbar Styles */
.tiptap-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 8px;
  border-bottom: 1px solid;
}

.tiptap-toolbar-light {
  background-color: #ffffff;
  border-color: #e5e7eb;
  border-radius: 0.75rem 0.75rem 0 0;
}

.tiptap-toolbar-dark {
  background-color: #4B5455;
  border-color: rgb(255 255 255 / 0.2);
  border-radius: 0.75rem 0.75rem 0 0;
}

.toolbar-button {
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s;
}

.tiptap-toolbar-light .toolbar-button {
  color: #6b7280;
}

.tiptap-toolbar-light .toolbar-button:hover {
  background-color: #f3f4f6;
  color: #3b82f6;
}

.tiptap-toolbar-light .toolbar-button.is-active {
  background-color: #3b82f6;
  color: #ffffff;
}

.tiptap-toolbar-dark .toolbar-button {
  color: rgba(255, 255, 255, 0.7);
}

.tiptap-toolbar-dark .toolbar-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: rgb(255 255 255 / 0.9);
}

.tiptap-toolbar-dark .toolbar-button.is-active {
  background-color: rgba(255, 255, 255, 0.2);
  color: rgb(255 255 255 / 0.9);
}

/* Editor Styles */
.tiptap-editor {
  width: 100%;
}

:deep(.tiptap-editor-light .ProseMirror) {
  background-color: #ffffff;
  color: #1f2937;
  border: 1px solid #e5e7eb;
  border-radius: 0 0 0.75rem 0.75rem;
  padding: 12px;
  min-height: 150px;
  font-size: 14px;
}

:deep(.tiptap-editor-light .ProseMirror:focus) {
  outline: none;
  border-color: #3b82f6;
}

:deep(.tiptap-editor-light .ProseMirror p.is-editor-empty:first-child::before) {
  color: #9ca3af;
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
}

:deep(.tiptap-editor-dark .ProseMirror) {
  background-color: #4B5455;
  color: #ffffff;
  border: 1px solid rgb(255 255 255 / 0.2);
  border-radius: 0 0 0.75rem 0.75rem;
  padding: 12px;
  min-height: 150px;
  font-size: 14px;
}

:deep(.tiptap-editor-dark .ProseMirror:focus) {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
}

:deep(.tiptap-editor-dark .ProseMirror p.is-editor-empty:first-child::before) {
  color: rgba(255, 255, 255, 0.5);
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
}

/* Content Styles */
:deep(.ProseMirror h1) {
  font-size: 2em;
  font-weight: bold;
  margin: 0.67em 0;
}

:deep(.ProseMirror h2) {
  font-size: 1.5em;
  font-weight: bold;
  margin: 0.75em 0;
}

:deep(.ProseMirror h3) {
  font-size: 1.17em;
  font-weight: bold;
  margin: 0.83em 0;
}

:deep(.ProseMirror ul),
:deep(.ProseMirror ol) {
  padding-left: 1.5em;
  margin: 0.5em 0;
}

:deep(.ProseMirror a) {
  color: #3b82f6;
  text-decoration: underline;
  cursor: pointer;
}

:deep(.ProseMirror img) {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
}
</style>
