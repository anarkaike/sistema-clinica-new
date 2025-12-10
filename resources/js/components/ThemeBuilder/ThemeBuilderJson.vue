<template>
  <div>
    <SessionHeader title="JSON de Configuração" />
    <a-tabs v-model:activeKey="screenForm.activeJson" class="w-full">
      <a-tab-pane key="full" tab="Completo">
        <div class="overflow-y-auto h-[calc(100vh-480px)]">
          <pre class="!text-[10px]">{{ formattedFullJson }}</pre>
        </div>
      </a-tab-pane>
      <a-tab-pane key="partial" tab="Parcial">
        <div class="overflow-y-auto h-[calc(100vh-480px)]">
          <pre class="!text-[10px]">{{ formattedThemeJson }}</pre>
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import SessionHeader from '@components/layout/SessionHeader.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
  default: () => ({
    activeJson: 'partial',
    activeTheme: 'light'
  })
});

const props = defineProps({
  json: {
    type: Object,
    required: true
  },
});

const formatJson = (json) => {
  if (typeof json === 'string') {
    try {
      const parsed = JSON.parse(json);
      return JSON.stringify(parsed, null, 2);
    } catch (e) {
      return json; // if it's not a valid json string, show as is
    }
  }
  return JSON.stringify(json, null, 2);
}

const formattedFullJson = computed(() => formatJson(props.json));

const filteredPartial = computed(() => {
  const themeKey = screenForm.value?.activeTheme || 'light'
  const colorKey = screenForm.value?.activeColor || 'red'
  const subKey = screenForm.value?.activeSubKey || 'default'
  const base = typeof props.json === 'string' ? (() => { try { return JSON.parse(props.json || '{}') } catch { return {} } })() : (props.json || {})
  const themeData = base?.[themeKey] || {}
  const colorsData = themeData?.colors || {}
  const pickedColor = colorsData?.[colorKey]
  const next = { [themeKey]: { ...themeData } }
  if (pickedColor) {
    const cm = pickedColor?.colorMain
    if (cm && typeof cm === 'object') {
      next[themeKey].colors = { [colorKey]: { ...pickedColor, colorMain: cm?.[subKey] ? { [subKey]: cm[subKey] } : cm } }
    } else {
      next[themeKey].colors = { [colorKey]: pickedColor }
    }
  }
  return next
})

const formattedThemeJson = computed(() => formatJson(filteredPartial.value));
</script>

<style scoped>
pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
