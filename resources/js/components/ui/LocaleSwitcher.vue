<template>
  <a-select :value="locale" size="small" style="width: 140px" @change="onChange">
    <a-select-option value="pt-BR">Português (Brasil)</a-select-option>
    <a-select-option value="en-US">English (US)</a-select-option>
  </a-select>
  
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLocaleStore } from '../../stores/locale'

const store = useLocaleStore()
const locale = computed(() => store.locale)
async function onChange(val: 'pt-BR' | 'en-US') {
  try {
    await fetch('/locale', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ locale: val }) })
  } catch {}
  store.setLocale(val)
}
</script>
