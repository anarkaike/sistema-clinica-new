<template>
  <Card title="Ícones Disponíveis">
    <div class="space-y-3">
      <a-input v-model:value="iconQuery" placeholder="Buscar ícone..." allowClear />
      <div class="max-h-[calc(100vh-350px)] overflow-y-auto">
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mr-3">
          <button v-for="name in filteredIcons" :key="name" class="flex items-center overflow-hidden gap-2 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50" @click="copyIcon(name)">
            <Icon :name="name" class="w-10 h-10" />
            <span class="text-sm overflow-hidden whitespace-nowrap">{{ name }}</span>
          </button>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import Icon from '@components/ui/Icon.vue'
import * as LucideIcons from 'lucide-vue-next'
import { message } from 'ant-design-vue'
import { ref, computed } from 'vue'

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
  message.success(`Copiado: ${name}`)
}
</script>
