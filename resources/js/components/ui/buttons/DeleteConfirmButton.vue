<template>
  <GlobalButton v-bind="$attrs" :label="t('common.delete')" icon="Trash2" color="red" appearance="solid" confirm :confirmText="confirmTextComputed" :loading="props.loading" :onlyicon="props.onlyicon" @confirm="$emit('confirm')" />
</template>

<script setup lang="ts">
import GlobalButton from './GlobalButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = withDefaults(defineProps<{ confirmText?: string; loading?: boolean; onlyicon?: boolean }>(), { loading: false, onlyicon: false })
const confirmTextComputed = computed(() => props.confirmText ?? t('common.confirmDeletePermanent'))
defineEmits(['confirm'])
</script>
