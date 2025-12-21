<template>
    <ServiceCategoryList :businessUnit="businessUnit" />
</template>

<script setup>
import ServiceCategoryList from '@/modules/service_categories/ui/ServiceCategoryList.vue'
import { ref, onBeforeMount } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
defineProps({ businessUnit: { type: Object, default: () => null } })
const activeTab = ref('list')

onBeforeMount(() => {
  activeTab.value = 'list'
})
</script>
