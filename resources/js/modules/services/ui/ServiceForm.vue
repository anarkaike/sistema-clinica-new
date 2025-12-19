<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <a-collapse v-model:activeKey="activeFormTab" ghost force-render accordion>

      <a-collapse-panel :key="panelKey">
        <template #header>  <ServiceMainLine v-model="form" :class="activeClass('1')" />  </template>
        <ServiceMainForm           v-model="form" />
      </a-collapse-panel>

      <a-collapse-panel key="2">
        <template #header>  <ServiceRecommendationsLine v-model="form" :class="activeClass('2')" /> </template>
        <ServiceRecommendationsForm v-model="form" />
      </a-collapse-panel>

    </a-collapse>
  </a-form>
</template>

<script lang="ts" setup>
import { useForm } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import { Service } from '../domain/model'
import { useEditingEntity } from '@/composables/useEditingEntity'
import ServiceMainForm from './forms/ServiceMainForm.vue'
import ServiceMainLine from './forms/ServiceMainLine.vue'
import ServiceRecommendationsLine from './forms/ServiceRecommendationsLine.vue'
import ServiceRecommendationsForm from './forms/ServiceRecommendationsForm.vue'



const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const panelKey = computed(() => editingEntity.value?.id || 'new')


const emit = defineEmits(['close'])
const activeFormTab: Ref<string> = ref('1')
const activeClass = (tab: string) => activeFormTab.value === tab ? 'font-bold' : ''

const form = useForm<Service>({
  id: Number(editingEntity.value?.id) || 0,
  business_id: Number(editingEntity.value?.business_id) || 0,
  name: editingEntity.value?.name || '',
  image: editingEntity.value?.image || null,
  description: editingEntity.value?.description || null,
  duration_minutes: editingEntity.value?.duration_minutes || 0,
  price: editingEntity.value?.price || 0,
  price_promotional: editingEntity.value?.price_promotional || null,
  is_active: editingEntity.value?.is_active || false,
  is_package_only: editingEntity.value?.is_package_only || false,
  category_id: editingEntity.value?.category_id || null,
  min_sessions: editingEntity.value?.min_sessions || null,
  max_sessions: editingEntity.value?.max_sessions || null,
  session_frequency_notes: editingEntity.value?.session_frequency_notes || '',
  pre_service_recommendations: editingEntity.value?.pre_service_recommendations || '',
  pos_service_recommendations: editingEntity.value?.pos_service_recommendations || '',
})

watch(editingEntity, (service) => {
  if (service) {
    form.defaults(service as Service)
    form.reset()
  } else {
    form.reset()
  }
}, { immediate: true })

watch(() => form.name, (newName) => {
  console.log('form.name updated:', newName)
})

const submit = () => {
  const options = {
    onSuccess: () => {
      emit('close')
      clearEditingEntity()
    },
  }

  if (editingEntity.value) {
    form.put(`/services/${editingEntity.value.id}`, options)
  } else {
    form.post('/services', options)
  }
}

defineExpose({
  submit
})
</script>

<style lang="scss">
.ctn-service-form {
  .ant-tabs-nav .ant-tabs-tab {
    padding: 0px 5px 5px 0px !important;
  }
  .ant-collapse-header {
    padding: 0 !important;
      padding-left: 10px !important;
      padding-top: 5px !important;
      padding-bottom:5px !important;
  }
  > .ant-collapse-content {
    
  }
  .ant-collapse-item-active {
    > .ant-collapse-header {
      background-color: rgba(0, 0, 0, 0.05);
      border: 0 !important;
      -webkit-border-top-left-radius: 5px !important;
      -webkit-border-top-right-radius: 5px !important;
      -moz-border-radius-topleft: 5px !important;
      -moz-border-radius-topright: 5px !important;
      border-top-left-radius: 5px !important;
      border-top-right-radius: 5px !important;

      -webkit-border-bottom-left-radius: 0 !important;
      -webkit-border-bottom-right-radius: 0 !important;
      -moz-border-radius-bottomleft: 0 !important;
      -moz-border-radius-bottomright: 0 !important;
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
    }
    > .ant-collapse-content {
      background-color: rgba(0, 0, 0, 0.03);
      -webkit-border-bottom-left-radius: 5px !important;
      -webkit-border-bottom-right-radius: 5px !important;
      -moz-border-radius-bottomleft: 5px !important;
      -moz-border-radius-bottomright: 5px !important;
      border-bottom-left-radius: 5px !important;
      border-bottom-right-radius: 5px !important;
    }
  }
}
</style>
