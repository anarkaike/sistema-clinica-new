<template>
  <a-upload v-if="!dragger" v-model:fileList="fileList" v-bind="compProps" :style="styleObj">
    <slot>
      <a-button>Selecionar arquivo</a-button>
    </slot>
  </a-upload>
  <a-upload-dragger v-else v-model:fileList="fileList" v-bind="compProps" :style="styleObj">
    <slot>
      <p class="ant-upload-drag-icon"></p>
      <p class="ant-upload-text">Clique ou arraste arquivos para esta área</p>
      <p class="ant-upload-hint">Suporta upload único ou múltiplo</p>
    </slot>
  </a-upload-dragger>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  fileList: { type: Array, default: () => [] },
  listType: { type: String, default: 'text' }, // 'text'|'picture'|'picture-card'
  multiple: { type: Boolean, default: false },
  accept: { type: String, default: '' },
  maxCount: { type: Number, default: undefined },
  action: { type: String, default: '' },
  dragger: { type: Boolean, default: false },
  minWidth: { type: [String, Number], default: '240px' },
})
const emit = defineEmits(['update:fileList'])
const fileList = computed({
  get(){ return props.fileList },
  set(v){ emit('update:fileList', v) }
})
const compProps = computed(() => ({ listType: props.listType, multiple: props.multiple, accept: props.accept, maxCount: props.maxCount, action: props.action, ...attrs }))
const styleObj = computed(() => {
  if (attrs.style) return attrs.style
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return { minWidth: mw }
})
</script>
