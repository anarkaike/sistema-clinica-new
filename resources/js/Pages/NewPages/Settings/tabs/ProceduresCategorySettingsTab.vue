<template>
  <ServiceCategoryList :businessUnit="businessUnit" />
</template>

<script setup>
import ServiceCategoryList from '@/modules/service_categories/ui/ServiceCategoryList.vue'

defineProps({ businessUnit: { type: Object, default: () => null } })
</script>
