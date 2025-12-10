<template>
  <GlobalButton v-bind="$attrs" :label="labelText" icon="FileText" color="slate" appearance="outline" :loading="props.loading" :onlyicon="props.onlyicon" @click="$emit('click')" />
</template>

<script setup lang="ts">
import GlobalButton from './GlobalButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = withDefaults(defineProps<{ label?: string; loading?: boolean; onlyicon?: boolean }>(), { loading: false, onlyicon: false })
const labelText = computed(() => props.label ?? t('report.label'))
defineEmits(['click'])
</script>
