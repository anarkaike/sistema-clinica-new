<template>
  <GlobalButton label="Excluir" icon="Trash2" color="red" appearance="outline" confirm :confirmText="confirmText" :loading="loading" @confirm="$emit('confirm')" />
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
defineProps({ confirmText: { type: String, default: 'Deseja realmente excluir? Esta ação não pode ser desfeita.' }, loading: { type: Boolean, default: false } })
defineEmits(['confirm'])
</script>

