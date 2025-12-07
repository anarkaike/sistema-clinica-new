<template>
  <GlobalButton :label="label" :icon="icon" color="neutral" appearance="ghost" :loading="loading" :onlyicon="onlyicon" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, required: true }, icon: { type: String, default: null }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
</script>
