<template>
  <GlobalButton :label="currentLabel" :icon="currentIcon" color="neutral" appearance="soft" @click="toggle" />
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import { computed } from 'vue'
const props = defineProps({ state: { type: String, default: 'closed' } })
const emit = defineEmits(['update:state'])
const currentLabel = computed(() => props.state === 'open' ? 'Fechar' : 'Abrir')
const currentIcon = computed(() => props.state === 'open' ? 'DoorClosed' : 'DoorOpen')
function toggle(){ emit('update:state', props.state === 'open' ? 'closed' : 'open') }
</script>

