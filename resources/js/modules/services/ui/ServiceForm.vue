<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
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
import ServiceProfessionalsLine from './forms/ServiceProfessionalsLine.vue'
import ServiceProfessionalsForm from './forms/ServiceProfessionalsForm.vue'
import Collapse from '@/components/ui/Collapse.vue'

const { t }           = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit            = defineEmits(['close'])
const activeFormTab: Ref<string[]> = ref(['main'])
const activeClass     = (tab: string) => (activeFormTab.value||[]).includes(tab) ? '!font-bold' : ''

const panels = {
  main: {
    header: ServiceMainLine,
    content: ServiceMainForm,
  },
  recommendations: {
    header: ServiceRecommendationsLine,
    content: ServiceRecommendationsForm,
  },
  professionals: {
    header: ServiceProfessionalsLine,
    content: ServiceProfessionalsForm,
  },
}

const form = useForm<Service>({
  id:                           Number(editingEntity.value?.id) || 0,
  business_id:                  Number(editingEntity.value?.business_id) || 0,
  name:                         editingEntity.value?.name || '',
  image:                        editingEntity.value?.image || null,
  description:                  editingEntity.value?.description || null,
  duration_minutes:             editingEntity.value?.duration_minutes || 0,
  price:                        editingEntity.value?.price || 0,
  price_promotional:            editingEntity.value?.price_promotional || null,
  is_active:                    editingEntity.value?.is_active || false,
  is_package_only:              editingEntity.value?.is_package_only || false,
  category_id:                  editingEntity.value?.category_id || null,
  min_sessions:                 editingEntity.value?.min_sessions || null,
  max_sessions:                 editingEntity.value?.max_sessions || null,
  session_frequency_notes:      editingEntity.value?.session_frequency_notes || '',
  pre_service_recommendations:  editingEntity.value?.pre_service_recommendations || '',
  pos_service_recommendations:  editingEntity.value?.pos_service_recommendations || '',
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