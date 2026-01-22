<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import { Sale } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import SaleMainForm from './forms/SaleMainForm.vue'
import SaleMainLine from './forms/SaleMainLine.vue'
import SaleRecommendationsLine from './forms/SaleRecommendationsLine.vue'
import SaleRecommendationsForm from './forms/SaleRecommendationsForm.vue'
import SaleProfessionalsLine from './forms/SaleProfessionalsLine.vue'
import SaleProfessionalsForm from './forms/SaleProfessionalsForm.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateSale, useUpdateSale } from '../data/queries'
import { logger } from '@utils/logger'

const { t }           = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit            = defineEmits(['close'])
const activeFormTab: Ref<string[]> = ref(['main'])
const activeClass     = (tab: string) => (activeFormTab.value||[]).includes(tab) ? '!font-bold' : ''

const panels = {
  main: {
    header: SaleMainLine,
    content: SaleMainForm,
  },
  recommendations: {
    header: SaleRecommendationsLine,
    content: SaleRecommendationsForm,
  },
  professionals: {
    header: SaleProfessionalsLine,
    content: SaleProfessionalsForm,
  },
}

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

const createMutation = useCreateSale()
const updateMutation = useUpdateSale()

const buildDefaultSale = (overrides: Partial<Sale> = {}): Sale => ({
  id: 0,
  business_id: businessId.value || 0,
  name: '',
  description: null,
  image: null,
  price: 0,
  total_amount: 0,
  discount_amount: 0,
  final_amount: 0,
  status: 'draft',
  is_active: false,
  notes: null,
  pre_sale_recommendations: '',
  pos_sale_recommendations: '',
  professionals: [],
  ...overrides,
})

const form = ref<Sale>(buildDefaultSale({
  id: Number(editingEntity.value?.id) || 0,
  business_id: Number(editingEntity.value?.business_id) || businessId.value || 0,
  name: editingEntity.value?.name || '',
  description: editingEntity.value?.description ?? null,
  image: editingEntity.value?.image ?? null,
  price: editingEntity.value?.price ?? 0,
  total_amount: editingEntity.value?.total_amount ?? 0,
  discount_amount: editingEntity.value?.discount_amount ?? 0,
  final_amount: editingEntity.value?.final_amount ?? 0,
  status: editingEntity.value?.status ?? 'draft',
  is_active: editingEntity.value?.is_active ?? false,
  pre_sale_recommendations: editingEntity.value?.pre_sale_recommendations ?? '',
  pos_sale_recommendations: editingEntity.value?.pos_sale_recommendations ?? '',
  professionals: editingEntity.value?.professionals ?? [],
}))

watch(editingEntity, (sale) => {
  if (sale) {
    form.value = buildDefaultSale({
      ...(sale as any),
      id: Number((sale as any)?.id ?? 0),
      business_id: Number((sale as any)?.business_id ?? businessId.value ?? 0),
    })
  } else {
    form.value = buildDefaultSale()
  }
}, { immediate: true })

watch(() => form.value.name, (newName) => {
  logger.log('form.name updated:', newName)
})

const submit = () => {
  const payload: any = {
    ...form.value,
    business_id: Number(form.value.business_id || businessId.value || 0),
  }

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
