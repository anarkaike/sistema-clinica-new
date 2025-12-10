<template>
  <div class="relative w-full">
    <Icon name="Search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500" />
    <input type="text" :placeholder="t('common.searchPlaceholder')" class="w-full h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-100 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-violet-300" v-model="q" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Icon from './Icon.vue'
const q = ref('')
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
