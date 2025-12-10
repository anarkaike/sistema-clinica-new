<template>
    <Card class="rounded-sm radius col-span-4 ">
      <div class="flex items-center gap-4">
        <div class="flex-1">
          Nome do Tema:
          <a-input v-model:value="configs[activeTheme].theme.name" />
        </div>
        <div class="flex-3">
          Descrição do Tema
          <a-input v-model:value="configs[activeTheme].theme.description" />
        </div>
        <div class="flex-1">
          Nome do Tema:
          <a-select v-model:value="configs[activeTheme].theme.status" class="w-full">
            <a-select-option :value="1">Ativo</a-select-option>
            <a-select-option :value="0">Inativo</a-select-option>
          </a-select>
        </div>
        <div class="flex-1">
          Cor Principal:
          <input type="color" v-model="localPrimary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Secundária:
          <input type="color" v-model="configs[activeTheme].theme.color.secondary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Brilhante:
          <input type="color" v-model="configs[activeTheme].theme.color.bright" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Brilhante:
          <input type="color" v-model="configs[activeTheme].theme.color.background" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          <a-button type="primary" class="w-full" @click="onReset">Resetar</a-button>
        </div>
      </div>
    </Card>
</template>
<script setup lang="ts">
import Card from '@components/ui/Card.vue'
import { computed } from 'vue'
const activeTheme = defineModel('activeTheme', {
  type: String,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
const emit = defineEmits<{(e: 'reset'): void}>()
const onReset = () => { emit('reset') }

const DEFAULT_COLORS = { background: '#FAFAFA', primary: '#0069A9', secondary: '#DBE9FE', bright: '#0036e6' }
const ensureThemePath = () => {
  if (typeof (configs as any).value === 'string') {
    try { (configs as any).value = JSON.parse(((configs as any).value as string) || '{}') } catch { (configs as any).value = {} }
  }
  const key = (activeTheme as any).value || 'light'
  if (!(configs as any).value[key]) (configs as any).value[key] = { theme: { color: { ...DEFAULT_COLORS } } }
  const theme = (configs as any).value[key].theme || ((configs as any).value[key].theme = { color: { ...DEFAULT_COLORS } })
  const color = theme.color || (theme.color = { ...DEFAULT_COLORS })
  Object.keys(DEFAULT_COLORS).forEach(k => { if (!color[k as keyof typeof DEFAULT_COLORS]) (color[k as keyof typeof DEFAULT_COLORS] = (DEFAULT_COLORS as any)[k]) })
}

const localPrimary = computed<string>({
  get() {
    ensureThemePath()
    const key = (activeTheme as any).value || 'light'
    return (configs as any).value[key].theme.color.primary
  },
  set(v: string) {
    ensureThemePath()
    const key = (activeTheme as any).value || 'light'
    ;(configs as any).value[key].theme.color.primary = v
  }
})
</script>
