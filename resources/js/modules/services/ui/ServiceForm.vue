<template>
  <a-form class="ctn-service-form space-y-3" :form="form" ref="formRef">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import { Service } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import ServiceMainForm from './forms/ServiceMainForm.vue'
import ServiceMainLine from './forms/ServiceMainLine.vue'
import ServiceRecommendationsLine from './forms/ServiceRecommendationsLine.vue'
import ServiceRecommendationsForm from './forms/ServiceRecommendationsForm.vue'
import ServiceProfessionalsLine from './forms/ServiceProfessionalsLine.vue'
import ServiceProfessionalsForm from './forms/ServiceProfessionalsForm.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateService, useUpdateService } from '../data/queries'
import { logger } from '@utils/logger'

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

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

const createMutation = useCreateService()
const updateMutation = useUpdateService()

const form = ref<Service>({
  id:                           Number(editingEntity.value?.id) || 0,
  business_id:                  Number(editingEntity.value?.business_id) || businessId.value || 0,
  name:                         editingEntity.value?.name || '',
  image:                        editingEntity.value?.image || null,
  description:                  editingEntity.value?.description || null,
  duration_minutes:             editingEntity.value?.duration_minutes || 0,
  price:                        editingEntity.value?.price || 0,
  price_promotional:            editingEntity.value?.price_promotional || null,
  is_active:                    editingEntity.value?.is_active || false,
  is_package_only:              editingEntity.value?.is_package_only || false,
  // compat: backend usa service_categorie_id, UI usa category_id
  category_id:                  (editingEntity.value as any)?.category_id ?? (editingEntity.value as any)?.service_categorie_id ?? null,
  min_sessions:                 editingEntity.value?.min_sessions || null,
  max_sessions:                 editingEntity.value?.max_sessions || null,
  session_frequency_notes:      editingEntity.value?.session_frequency_notes || '',
  pre_service_recommendations:  editingEntity.value?.pre_service_recommendations || '',
  // compat: backend usa post_service_recommendations, UI usa pos_service_recommendations
  pos_service_recommendations:  (editingEntity.value as any)?.pos_service_recommendations ?? (editingEntity.value as any)?.post_service_recommendations ?? '',
})

watch(editingEntity, (service) => {
  if (service) {
    form.value = {
      ...(service as any),
      id: Number((service as any)?.id ?? (service as any)?.service_id ?? 0),
      business_id: Number((service as any)?.business_id ?? businessId.value ?? 0),
      category_id: (service as any)?.category_id ?? (service as any)?.service_categorie_id ?? null,
      pos_service_recommendations: (service as any)?.pos_service_recommendations ?? (service as any)?.post_service_recommendations ?? '',
    } as Service
  } else {
    form.value = {
      id: 0,
      business_id: businessId.value || 0,
      name: '',
      image: null,
      description: null,
      duration_minutes: 0,
      price: 0,
      price_promotional: null,
      is_active: false,
      is_package_only: false,
      category_id: null,
      min_sessions: null,
      max_sessions: null,
      session_frequency_notes: '',
      pre_service_recommendations: '',
      pos_service_recommendations: '',
    } as Service
  }
}, { immediate: true })

watch(() => form.value.name, (newName) => {
  logger.log('form.name updated:', newName)
})

const submit = () => {
  const payload: any = {
    ...form.value,
    business_id: Number(form.value.business_id || businessId.value || 0),
    service_categorie_id: form.value.category_id ?? null,
    post_service_recommendations: (form.value as any).pos_service_recommendations ?? '',
  }
  delete payload.category_id
  delete payload.pos_service_recommendations

  if (editingEntity.value) {
    updateMutation.mutate(
      { id: Number(editingEntity.value.id), payload },
      {
        onSuccess: (data) => {
          emit('close', data)
          clearEditingEntity()
        },
      }
    )
  } else {
    createMutation.mutate(payload, {
      onSuccess: (data) => {
        emit('close', data)
        clearEditingEntity()
      },
    })
  }
}

defineExpose({
  submit
})
</script>
