<template>
  <a-form class="ctn-service-package-form space-y-3" :form="form">
    <Collapse v-model:activeKey="activeFormTab" :panels="panels" v-model="form" :accordion="false" />
  </a-form>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed, h } from 'vue'
import { ServicePackage } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import ServicePackageMainForm from './forms/ServicePackageMainForm.vue'
import ServicePackageMainLine from './forms/ServicePackageMainLine.vue'
import ServicePackageDescriptionForm from './forms/ServicePackageDescriptionForm.vue'
import ServicePackageDescriptionLine from './forms/ServicePackageDescriptionLine.vue'
import ServicePackageItemsForm from './forms/ServicePackageItemsForm.vue'
import ServicePackageItemsLine from './forms/ServicePackageItemsLine.vue'
import Collapse from '@/components/ui/Collapse.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useCreateServicePackage, useUpdateServicePackage } from '../data/queries'
import { logger } from '@utils/logger'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const emit = defineEmits(['close'])
const activeFormTab: Ref<string[]> = ref(['main', 'description', 'items'])
const activeClass = (tab: string) => (activeFormTab.value || []).includes(tab) ? '!font-bold' : ''

const packageItems = ref<any[]>([])

// Cria componentes wrappers que passam as funções de callback
const ServicePackageMainFormWrapper = {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  setup(props: any, { emit }: any) {
    return () => h(ServicePackageMainForm, {
      modelValue: props.modelValue,
      'onUpdate:modelValue': (val: any) => emit('update:modelValue', val),
    })
  }
}

const ServicePackageDescriptionFormWrapper = {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  setup(props: any, { emit }: any) {
    return () => h(ServicePackageDescriptionForm, {
      modelValue: props.modelValue,
      'onUpdate:modelValue': (val: any) => emit('update:modelValue', val),
    })
  }
}

const ServicePackageItemsFormWrapper = {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  setup(props: any, { emit }: any) {
    const handleItemsChanged = (items: any[]) => {
      packageItems.value = items
    }
    return () => h(ServicePackageItemsForm, {
      modelValue: props.modelValue,
      'onUpdate:modelValue': (val: any) => emit('update:modelValue', val),
      onItemsChanged: handleItemsChanged
    })
  }
}

const ServicePackageItemsLineWrapper = {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  setup(props: any, { emit }: any) {
    return () => h(ServicePackageItemsLine, {
      modelValue: props.modelValue,
      'onUpdate:modelValue': (val: any) => emit('update:modelValue', val),
      itemsCount: packageItems.value.length
    })
  }
}

const panels = {
  main: {
    header: ServicePackageMainLine,
    content: ServicePackageMainFormWrapper,
  },
  description: {
    header: ServicePackageDescriptionLine,
    content: ServicePackageDescriptionFormWrapper,
  },
  items: {
    header: ServicePackageItemsLineWrapper,
    content: ServicePackageItemsFormWrapper,
  },
}

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

const createMutation = useCreateServicePackage()
const updateMutation = useUpdateServicePackage()

const form = ref<ServicePackage>({
  id: Number(editingEntity.value?.id) || 0,
  business_id: Number(editingEntity.value?.business_id) || businessId.value || 0,
  business_unit_id: editingEntity.value?.business_unit_id || null,
  name: editingEntity.value?.name || '',
  description: editingEntity.value?.description || null,
  total_price: editingEntity.value?.total_price || 0,
  discount_amount: editingEntity.value?.discount_amount || 0,
  is_active: editingEntity.value?.is_active !== undefined ? editingEntity.value.is_active : true,
  items_count: editingEntity.value?.items_count || null,
  updated_at: editingEntity.value?.updated_at || null,
})

watch(editingEntity, (servicePackage) => {
  if (servicePackage) {
    form.value = {
      ...(servicePackage as any),
      id: Number((servicePackage as any)?.id ?? (servicePackage as any)?.service_package_id ?? 0),
      business_id: Number((servicePackage as any)?.business_id ?? businessId.value ?? 0),
    } as ServicePackage
  } else {
    form.value = {
      id: 0,
      business_id: businessId.value || 0,
      business_unit_id: null,
      name: '',
      description: null,
      total_price: 0,
      discount_amount: 0,
      is_active: true,
      items_count: null,
      updated_at: null,
    } as ServicePackage
  }
}, { immediate: true })

// handleItemsChanged será definido no wrapper acima

const submit = async () => {
  const payload: any = {
    ...form.value,
    business_id: Number(form.value.business_id || businessId.value || 0),
  }

  try {
    let savedPackageId: number

    if (editingEntity.value) {
      const result = await updateMutation.mutateAsync({ 
        id: Number(editingEntity.value.id), 
        payload 
      })
      savedPackageId = Number(editingEntity.value.id)
    } else {
      const result = await createMutation.mutateAsync(payload)
      savedPackageId = Number(result?.id || result?.service_package_id || 0)
    }

    // Salva os itens do pacote
    if (savedPackageId > 0 && packageItems.value.length > 0) {
      const { useCreateServicePackageItem } = await import('@modules/service_package_items/data/queries')
      const createItemMutation = useCreateServicePackageItem()
      
      // Remove itens existentes primeiro (se estiver editando)
      if (editingEntity.value) {
        const { useRemoveServicePackageItem, useListServicePackageItems } = await import('@modules/service_package_items/data/queries')
        const businessId = auth.business?.business_id || 0
        const listQuery = useListServicePackageItems(businessId, { service_package_id: savedPackageId })
        const currentItems = await listQuery.refetch?.()
        const currentRows = Array.isArray(currentItems?.data?.rows) ? currentItems.data.rows : []
        const currentIds = currentRows.map((i: any) => i.id) || []
        const newIds = packageItems.value.map((i: any) => i.id).filter((id: any) => id > 0)
        const toDelete = currentIds.filter((id: any) => !newIds.includes(id))
        const deleteMutation = useRemoveServicePackageItem()
        for (const id of toDelete) {
          await deleteMutation.mutateAsync(id)
        }
      }

      // Cria novos itens
      for (const item of packageItems.value) {
        if (item.id === 0) {
          // Novo item
          await createItemMutation.mutateAsync({
            service_package_id: savedPackageId,
            service_id: item.service_id,
            quantity: item.quantity,
            unit_price: item.unit_price,
            discount_amount: item.discount_amount || 0,
            total_price: item.total_price,
          })
        }
      }
    }

    emit('close')
    clearEditingEntity()
  } catch (error) {
    logger.error('Erro ao salvar pacote:', error)
  }
}

defineExpose({
  submit
})
</script>
