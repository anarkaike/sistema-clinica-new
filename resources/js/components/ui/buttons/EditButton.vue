<template>
  <GlobalButton v-bind="$attrs" :label="labelText" icon="Edit" color="green" :appearance="props.appearance" :loading="props.loading" @click="$emit('click')" />
</template>

<script setup lang="ts">
import GlobalButton from './GlobalButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = withDefaults(defineProps<{ label?: string; loading?: boolean; appearance?: string }>(), { loading: false, appearance: 'solid' })
const labelText = computed(() => props.label ?? t('common.edit'))
defineEmits(['click'])
</script>
