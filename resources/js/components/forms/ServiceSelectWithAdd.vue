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
import { computed, ref, watch, onMounted } from 'vue'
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

const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const businessIdRef = computed(() => props.businessId)

// Carrega serviços da API primeiro para garantir dados
const params = computed(() => ({
  business_id: props.businessId,
  search: '',
  page: 1,
  per_page: 100,
  filters: { is_active: true }
}))

const query = useListServices(props.businessId, params.value)

// Garante que os serviços sejam carregados quando o componente for montado
onMounted(() => {
  if (props.businessId > 0) {
    query.refetch?.()
  }
})

// Usa o mesmo padrão do ServiceSelect que funciona - busca do catálogo
const searchRef = ref('')
const pageRef = ref(1)
const perPageRef = ref(1000)

const { items } = useFilteredPagedList(records, {
  businessIdRef,
  searchRef,
  pageRef,
  perPageRef,
  matchFn: serviceMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

// Combina serviços do catálogo e da API, filtrando apenas ativos
const serviceOptions = computed(() => {
  // Prioriza catálogo, mas usa API se catálogo estiver vazio
  const catalogServices = (items.value || []).filter((s: any) => {
    const isActive = s?.is_active !== false
    const matchesBusiness = !props.businessId || Number(s?.business_id || 0) === props.businessId
    return isActive && matchesBusiness
  })
  
  const apiServices = (query.data?.value?.rows || []).filter((s: any) => s?.is_active !== false)
  
  // Usa catálogo se tiver dados, senão usa API
  const sourceServices = catalogServices.length > 0 ? catalogServices : apiServices
  
  // Remove duplicatas
  const uniqueServices = new Map()
  
  sourceServices.forEach((s: any) => {
    const id = s.id || s.service_id
    if (id && !uniqueServices.has(id)) {
      uniqueServices.set(id, s)
    }
  })
  
  return Array.from(uniqueServices.values()).map((s: any) => {
    const id = s.id || s.service_id
    const name = String(s?.name || '').trim()
    const code = String(s?.code || '').trim()
    
    if (!name || name === 'null') return null
    
    return {
      value: id,
      label: code ? `${name} (${code})` : name,
      id: id
    }
  }).filter((opt: any) => opt !== null && opt.label && opt.label !== 'null')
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

    // Após fechar o modal, aguarda um pouco e recarrega a lista
    // para incluir o novo serviço (se foi criado)
    await new Promise(resolve => setTimeout(resolve, 1000))
    await query.refetch?.()
    
    // Emite evento para o componente pai
    emit('service-added', result?.data)
  } catch (error) {
    console.error('Erro ao abrir modal de cadastro de serviço:', error)
  }
}
</script>

