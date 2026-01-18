<template>
    <Card class="rounded-sm radius col-span-4 ">
      <div class="flex items-center gap-4">
        <div class="flex-1">
          {{ t('themeBuilder.main.name') }}
          <FieldInput v-model="localThemeName" />
        </div>
        <div class="flex-3">
          {{ t('themeBuilder.main.description') }}
          <FieldInput v-model="localThemeDescription" />
        </div>
        <div class="flex-1">
          {{ t('themeBuilder.main.status') }}
          <a-select v-model:value="localThemeStatus" class="w-full">
            <a-select-option :value="1">{{ t('themeBuilder.main.active') }}</a-select-option>
            <a-select-option :value="0">{{ t('themeBuilder.main.inactive') }}</a-select-option>
          </a-select>
        </div>
        <div class="flex-1">
          {{ t('themeBuilder.main.primary') }}
          <input type="color" v-model="localPrimary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          {{ t('themeBuilder.main.secondary') }}
          <input type="color" v-model="localSecondary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          {{ t('themeBuilder.main.bright') }}
          <input type="color" v-model="localBright" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          {{ t('themeBuilder.main.background') }}
          <input type="color" v-model="localBackground" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          <a-button type="primary" class="w-full" @click="onReset">{{ t('themeBuilder.main.reset') }}</a-button>
        </div>
      </div>
    </Card>
</template>
<script setup lang="ts">
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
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
const getCfgObj = () => {
  const c: any = configs as any
  if (typeof c.value === 'string') {
    try { c.value = JSON.parse((c.value as string) || '{}') } catch { c.value = {} }
  }
  return (typeof c.value !== 'undefined') ? c.value : c
}
const getActiveKey = () => {
  const a: any = activeTheme as any
  return (typeof a?.value !== 'undefined' ? a.value : a) || 'light'
}
const ensureThemePath = () => {
  const obj = getCfgObj()
  const key = getActiveKey()
  if (!obj[key]) obj[key] = { theme: { color: { ...DEFAULT_COLORS }, name: '', description: '', status: 1 } }
  const theme = obj[key].theme || (obj[key].theme = { color: { ...DEFAULT_COLORS }, name: '', description: '', status: 1 })
  const color = theme.color || (theme.color = { ...DEFAULT_COLORS })
  Object.keys(DEFAULT_COLORS).forEach(k => { if (!color[k as keyof typeof DEFAULT_COLORS]) (color[k as keyof typeof DEFAULT_COLORS] = (DEFAULT_COLORS as any)[k]) })
}

const localPrimary = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.color.primary
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.color.primary = v
  }
})

const localSecondary = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.color.secondary
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.color.secondary = v
  }
})

const localBright = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.color.bright
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.color.bright = v
  }
})

const localBackground = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.color.background
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.color.background = v
  }
})

const localThemeName = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.name ?? ''
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.name = v
  }
})

const localThemeDescription = computed<string>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.description ?? ''
  },
  set(v: string) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.description = v
  }
})

const localThemeStatus = computed<number>({
  get() {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    return obj[key].theme.status ?? 1
  },
  set(v: number) {
    ensureThemePath()
    const obj = getCfgObj()
    const key = getActiveKey()
    obj[key].theme.status = v
  }
})
</script>
