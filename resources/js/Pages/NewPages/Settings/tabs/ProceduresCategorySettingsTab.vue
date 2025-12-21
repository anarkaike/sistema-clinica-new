<template>
  <ServiceCategoryList :businessUnit="businessUnit" />
</template>

<script setup>
import ServiceCategoryList from './ServiceCategoryList.vue'

defineProps({ businessUnit: { type: Object, default: () => null } })
</script>
