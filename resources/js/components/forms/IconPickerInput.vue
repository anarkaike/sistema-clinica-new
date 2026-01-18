<template>
  <div class="relative w-full">
    <a-popover v-model:open="popoverOpen" placement="bottomLeft" trigger="click" :overlayClassName="'icon-picker-popover'">
      <template #content>
        <div class="w-[400px] max-h-[400px] overflow-y-auto bg-white">
          <FieldInput
            v-model="searchQuery"
            :placeholder="t('components.icons.search')"
            class="mb-3 bg-white"
            allowClear
          />
          <div class="grid grid-cols-6 gap-2">
            <button
              v-for="iconName in filteredIcons"
              :key="iconName"
              :class="[
                'flex items-center justify-center p-2 rounded-lg border transition-colors',
                selectedIcon === iconName
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'border-neutral-200 hover:bg-neutral-50 dark:border-slate-800 dark:hover:bg-neutral-900'
              ]"
              @click="selectIcon(iconName)"
              :title="iconName"
            >
              <Icon :name="iconName" class="w-5 h-5" />
            </button>
          </div>
        </div>
      </template>
      <div
        class="w-10 h-10 border border-neutral-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-neutral-50 dark:border-slate-800 dark:hover:bg-neutral-900 transition-colors"
        :class="{ 'bg-neutral-100 dark:bg-neutral-800': !selectedIcon }"
      >
        <Icon v-if="selectedIcon" :name="selectedIcon" class="w-6 h-6" />
        <Icon v-else name="Circle" class="w-6 h-6 text-neutral-400" />
      </div>
    </a-popover>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Icon from '@components/ui/Icon.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import * as LucideIcons from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

const popoverOpen = ref(false)
const searchQuery = ref('')
const selectedIcon = ref(props.modelValue || '')

const iconNames = Object.entries(LucideIcons)
  .filter(([n, comp]) => comp && (typeof comp === 'object' || typeof comp === 'function'))
  .filter(([n]) => n !== 'Icon' && n !== 'createLucideIcon' && n !== 'default')
  .filter(([n]) => !n.endsWith('Icon'))
  .map(([n]) => n)
  .sort()

const filteredIcons = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return q ? iconNames.filter(n => n.toLowerCase().includes(q)) : iconNames
})

function selectIcon(iconName) {
  selectedIcon.value = iconName
  emit('update:modelValue', iconName)
  popoverOpen.value = false
}

watch(() => props.modelValue, (v) => {
  selectedIcon.value = v || ''
})
</script>

<style scoped>
:deep(.icon-picker-popover .ant-popover-inner) {
  padding: 12px;
  background-color: white;
}

:deep(.icon-picker-popover .ant-input) {
  background-color: white;
  border-color: #d9d9d9;
}
</style>

