<template>
  <GlobalButton :label="buttonLabel" icon="ListFilter" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <a-menu :selectedKeys="selectedKeys" @click="onClick">
        <a-menu-item v-for="t in types" :key="t.value">
          {{ t.label }}
        </a-menu-item>
      </a-menu>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import { computed } from 'vue'
const props = defineProps({ label: { type: String, default: 'Selecionar tipo' }, value: { type: [String, Number], default: null }, types: { type: Array, default: () => [] } })
const emit = defineEmits(['select'])
const selectedKeys = computed(() => (props.value != null) ? [String(props.value)] : [])
function onClick({ key }){ emit('select', key) }
const currentLabel = computed(() => {
  const found = props.types.find(t => String(t.value) === String(props.value))
  return found?.label
})
const buttonLabel = computed(() => currentLabel.value ? `Selecionar tipo • ${currentLabel.value}` : props.label)
</script>
