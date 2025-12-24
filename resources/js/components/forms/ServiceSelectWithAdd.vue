<template>
  <div class="space-y-2">
    <div class="flex items-center gap-2">
      <div class="flex-1">
        <FormField
          id="service-select"
          :label="label"
          type="select"
          v-model:value="selectedServiceId"
          :options="serviceOptions"
          :placeholder="t('services.selectService')"
          :searchable="true"
          :loading="isLoading"
        />
      </div>
      <CreateUpdateButton
        :label="t('servicePackages.addService')"
        icon="Plus"
        appearance="default"
        @click="handleOpenAddModal"
        :tooltip="t('servicePackages.addNewService')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { useListServices } from '@modules/services/data/queries'
import { useServicesCatalog } from '@modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { serviceMatches, scopeByBusiness } from '@modules/services/utils/filter'
import { useCreateService } from '@modules/services/data/queries'
import { openModal } from '@composables/useAppModal'
import ServiceForm from '@modules/services/ui/ServiceForm.vue'

const { t } = useI18n()

const props = defineProps<{
  businessId: number
  modelValue: number | null
  label?: string
}>()

const emit = defineEmits(['update:modelValue', 'service-added'])

const label = computed(() => props.label || t('servicePackages.fields.service'))

const search = ref('')
const page = ref(1)
const perPage = ref(20)
const businessIdRef = computed(() => props.businessId)

const params = computed(() => ({
  business_id: props.businessId,
  search: search.value,
  page: page.value,
  per_page: perPage.value,
  filters: { is_active: true }
}))

const query = useListServices(props.businessId, params)
const isLoading = computed(() => query.isLoading?.value || false)

const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef,
  searchRef: search,
  pageRef: page,
  perPageRef: perPage,
  matchFn: serviceMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

const serviceOptions = computed(() => {
  return (items.value || []).map((s: any) => ({
    value: s.id || s.service_id,
    label: `${s.name}${s.code ? ` (${s.code})` : ''}`,
    id: s.id || s.service_id
  }))
})

const selectedServiceId = ref<number | null>(props.modelValue || null)

watch(selectedServiceId, (v) => {
  emit('update:modelValue', v)
})

watch(() => props.modelValue, (v) => {
  if (Number(v || 0) !== Number(selectedServiceId.value || 0)) {
    selectedServiceId.value = Number(v || 0)
  }
})

const createMutation = useCreateService()

const handleOpenAddModal = async () => {
  try {
    const result = await openModal({
      component: ServiceForm,
      modalProps: {
        title: t('services.newService'),
        subtitle: t('servicePackages.creatingNewService'),
        width: '800px',
        okText: t('common.save'),
        cancelText: t('common.cancel')
      }
    })

    if (result?.action === 'ok' && result?.data) {
      // O ServiceForm já cria o serviço via mutation
      // Aguardamos um pouco para o catálogo atualizar
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Recarrega a lista de serviços
      await query.refetch?.()
      
      // Emite evento para o componente pai
      emit('service-added', result.data)
      
      // Seleciona automaticamente o novo serviço se tiver ID
      if (result.data?.id || result.data?.service_id) {
        const newId = result.data.id || result.data.service_id
        selectedServiceId.value = Number(newId)
      }
    }
  } catch (error) {
    console.error('Erro ao abrir modal de cadastro de serviço:', error)
  }
}
</script>

