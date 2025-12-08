<template>
  <GlobalButton v-bind="$attrs" label="Excluir" icon="Trash2" color="red" appearance="solid" confirm :confirmText="confirmText" :loading="loading" :onlyicon="onlyicon" @confirm="$emit('confirm')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ confirmText: { type: String, default: 'Deseja realmente excluir? Esta ação não pode ser desfeita.' }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
defineEmits(['confirm'])
</script>
