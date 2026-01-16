<template>
  <GlobalButton v-bind="$attrs" :label="labelText" :icon="props.icon" color="green" appearance="solid" :loading="props.loading" @click="$emit('click')" />
</template>

<script setup lang="ts">
import GlobalButton from './GlobalButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = withDefaults(defineProps<{ label?: string; loading?: boolean; icon?: string }>(), { loading: false, icon: 'Save' })
const labelText = computed(() => props.label ?? t('common.save'))
defineEmits(['click'])
</script>
