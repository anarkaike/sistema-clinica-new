<template>
  <div>
    <div class="space-y-2">
      <SessionHeader :title="t('components.icons.title')" :subtitle="t('components.icons.subtitle')" />
      <div class="border border-neutral-200 rounded-lg p-2 bg-white dark:bg-black dark:border-slate-800">
        <FieldInput v-model="iconQuery" :placeholder="t('components.icons.search')" allowClear />
      </div>
      <div class="bg-white p-0.5 pr-0 rounded-lg border border-neutral-200 dark:bg-black dark:border-slate-800">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-[calc(100vh-400px)] overflow-y-auto p-1.5 pr-2">
          <button v-for="name in filteredIcons" :key="name" class="flex items-center overflow-hidden gap-2 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 dark:bg-black dark:border-slate-800 dark:hover:bg-neutral-900" @click="copyIcon(name)">
            <Icon :name="name" class="w-10 h-10 dark:text-white" />
            <span class="text-sm overflow-hidden whitespace-nowrap dark:text-white">{{ name }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Icon from '@components/ui/Icon.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import * as LucideIcons from 'lucide-vue-next'
import { message } from 'ant-design-vue'
import { ref, computed } from 'vue'
import SessionHeader from '@components/layout/SessionHeader.vue'



const iconQuery = ref('')
const iconNames = Object.entries(LucideIcons)
  .filter(([n, comp]) => comp && (typeof comp === 'object' || typeof comp === 'function'))
  .filter(([n]) => n !== 'Icon' && n !== 'createLucideIcon' && n !== 'default')
  .filter(([n]) => !n.endsWith('Icon'))
  .map(([n]) => n)
const filteredIcons = computed(() => {
  const q = iconQuery.value.trim().toLowerCase()
  return q ? iconNames.filter(n => n.toLowerCase().includes(q)) : iconNames
})
function copyIcon(name){
  navigator.clipboard?.writeText(name)
  message.success(String(t('components.icons.copied', { name })))
}
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
