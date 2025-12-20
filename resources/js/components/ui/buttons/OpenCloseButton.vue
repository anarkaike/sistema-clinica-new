<template>
  <GlobalButton v-bind="$attrs" :label="currentLabel" :icon="currentIcon" color="slate" appearance="outline" :onlyicon="onlyicon" :loading="loading" @click="toggle" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({ state: { type: String, default: 'closed' }, onlyicon: { type: Boolean, default: false }, loading: { type: Boolean, default: false }, tooltipPlacement: { type: String, default: 'bottom' } })
const emit = defineEmits(['update:state'])
const currentLabel = computed(() => props.state === 'open' ? t('common.close') : t('common.show'))
const currentIcon = computed(() => props.state === 'open' ? 'EyeOff' : 'Eye')
function toggle(){ emit('update:state', props.state === 'open' ? 'closed' : 'open') }
</script>
