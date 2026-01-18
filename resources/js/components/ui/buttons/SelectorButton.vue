<template>
  <GlobalButton v-bind="$attrs" :label="buttonLabel" icon="ListFilter" color="neutral" appearance="soft" popover caret :loading="loading">
    <template #popover>
      <div class="min-w-[240px]">
        <div v-if="filterable" class="mb-2">
          <FieldInput v-model="q" :placeholder="t('filters.searchPlaceholder')" allowClear />
        </div>
        <div class="space-y-1 max-h-[150px] overflow-y-auto">
          <div
            v-for="t in filteredTypes"
            :key="t.value"
            @click="onItemClick(t)"
            :class="['px-3 py-1.5 rounded-lg cursor-pointer flex items-center justify-between', isActive(t) ? 'bg-blue-600 text-white' : 'hover:bg-neutral-100 dark:hover:bg-blue-900 dark:hover:text-white']"
          >
            <span class="text-sm">{{ t.label }}</span>
            <Icon v-if="multiple" name="Check" class="w-4 h-4" :class="isActive(t) ? 'text-white' : 'text-transparent'" />
          </div>
        </div>
        <div class="mt-2">
          <a-button v-if="!multiple" size="middle" class="py-2 rounded-xl w-full" @click="onClear">{{ t('filters.clear') }}</a-button>
          <div v-else class="flex justify-end gap-2">
            <a-button size="middle" class="py-2 rounded-xl" @click="onClear">{{ t('filters.clear') }}</a-button>
            <a-button type="primary" size="middle" class="py-2 rounded-xl" :disabled="pendingKeys.length===0" @click="apply">{{ t('common.apply') }}</a-button>
          </div>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import Icon from '../Icon.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({ label: { type: String, default: '' }, value: { type: [String, Number, Array], default: null }, types: { type: Array, default: () => [] }, multiple: { type: Boolean, default: false }, filterable: { type: Boolean, default: false }, loading: { type: Boolean, default: false }, tooltipPlacement: { type: String, default: 'bottom' } })
const emit = defineEmits(['select'])
const pendingKey = ref(props.value != null && !Array.isArray(props.value) ? String(props.value) : null)
const pendingKeys = ref(Array.isArray(props.value) ? props.value.map(v => String(v)) : [])
watch(() => props.value, v => {
  if (Array.isArray(v)) { pendingKeys.value = v.map(x => String(x)); pendingKey.value = null }
  else { pendingKey.value = v != null ? String(v) : null; pendingKeys.value = [] }
})
const q = ref('')
const filteredTypes = computed(() => {
  const s = q.value.trim().toLowerCase()
  if (!s) return props.types
  return props.types.filter(t => String(t.label).toLowerCase().includes(s))
})
function broadcastClose(){ if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('global-popover-open', { detail: `force-close-${Date.now()}` })) }
function isActive(t){ return props.multiple ? pendingKeys.value.includes(String(t.value)) : String(t.value) === String(pendingKey.value) }
function onItemClick(t){
  const key = String(t.value)
  if (props.multiple) {
    const idx = pendingKeys.value.indexOf(key)
    if (idx === -1) pendingKeys.value.push(key); else pendingKeys.value.splice(idx,1)
  } else {
    pendingKey.value = key; emit('select', key); broadcastClose()
  }
}
function onClear(){ pendingKey.value = null; pendingKeys.value = []; emit('select', props.multiple ? [] : null); broadcastClose() }
function apply(){
  if (props.multiple) emit('select', [...pendingKeys.value])
  else if (pendingKey.value != null) emit('select', pendingKey.value)
  broadcastClose()
}
const currentLabel = computed(() => {
  if (Array.isArray(props.value)) {
    const labels = props.value.map(v => props.types.find(t => String(t.value)===String(v))?.label).filter(Boolean)
    return labels.length ? labels.join(', ') : null
  }
  const found = props.types.find(t => String(t.value) === String(props.value))
  return found?.label
})
const buttonLabel = computed(() => currentLabel.value ? currentLabel.value : (props.label || t('filters.select')))
</script>
