<template>
  <a-tag :color="color" :closable="closable" @close="onClose"><slot>{{ text }}</slot></a-tag>
</template>

<script setup>
defineProps({ color: { type: [String], default: undefined }, closable: { type: Boolean, default: false }, text: { type: String, default: '' } })
const emit = defineEmits(['close'])
function onClose(e){ emit('close', e) }
</script>
