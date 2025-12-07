<template>
  <GlobalButton :label="buttonLabel" icon="ListFilter" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="min-w-[240px] p-1">
        <a-menu :selectedKeys="pendingSelectedKeys" @click="onMenuClick">
          <a-menu-item v-for="t in types" :key="t.value">{{ t.label }}</a-menu-item>
        </a-menu>
        <div class="flex justify-end mt-2">
          <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="apply">Aplicar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import { computed, ref } from 'vue'
const props = defineProps({ label: { type: String, default: 'Selecionar tipo' }, value: { type: [String, Number], default: null }, types: { type: Array, default: () => [] } })
const emit = defineEmits(['select'])
const pendingKey = ref(props.value != null ? String(props.value) : null)
const pendingSelectedKeys = computed(() => (pendingKey.value != null) ? [String(pendingKey.value)] : [])
function onMenuClick({ key }){ pendingKey.value = key }
function apply(){
  if (pendingKey.value != null) emit('select', pendingKey.value)
  // força fechar dropdown via broadcast global
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('global-popover-open', { detail: `force-close-${Date.now()}` }))
}
const currentLabel = computed(() => {
  const found = props.types.find(t => String(t.value) === String(props.value))
  return found?.label
})
const buttonLabel = computed(() => currentLabel.value ? currentLabel.value : props.label)
</script>
