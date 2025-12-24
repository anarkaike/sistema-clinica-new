<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row gap-3">
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField class="col-span-2" id="name" data-cy="service-package-form-name" :label="t('servicePackages.fields.name')" type="text" v-model:value="localForm.name" />
        <FormField 
          id="status" 
          data-cy="service-package-form-status"
          :label="t('servicePackages.fields.status')" 
          type="select" 
          v-model:value="displayStatus" 
          :options="statusOptions"
        />
        <FormField id="total_price" data-cy="service-package-form-total-price" :label="t('servicePackages.fields.totalPrice')" type="money" v-model:value="localForm.total_price" />
        <FormField id="discount_amount" data-cy="service-package-form-discount" :label="t('servicePackages.fields.discount')" type="money" v-model:value="localForm.discount_amount" />
      </div>
    </div>
    <div class="md:flex mt-3 gap-3">
      <FormField id="description" data-cy="service-package-form-description" :label="t('servicePackages.fields.description')" class="row-span-2 flex-auto" type="richtext" v-model:value="localForm.description" />
    </div>

    <!-- Seção de Itens do Pacote -->
    <div class="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
      <div class="text-sm font-semibold mb-4">{{ t('servicePackages.items.title') }}</div>
      
      <!-- Lista de Itens -->
      <ListServicePackageItems
        :items="packageItems"
        :businessId="businessId"
        @item-removed="handleItemRemoved"
      />

      <!-- Formulário para Adicionar Item -->
      <div class="mt-4 p-4 border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-lg">
        <div class="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
          {{ t('servicePackages.items.addPrompt') }}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div class="md:col-span-2">
            <ServiceSelectWithAdd
              :businessId="businessId"
              v-model="newItem.service_id"
              @service-added="handleServiceAdded"
            />
          </div>
          <div>
            <FormField
              id="unit_price"
              :label="t('servicePackages.items.fields.price')"
              type="money"
              v-model:value="newItem.unit_price"
            />
          </div>
          <div>
            <FormField
              id="sessions_included"
              :label="t('servicePackages.items.fields.sessions')"
              type="number"
              v-model:value="newItem.sessions_included"
              :min="1"
            />
          </div>
        </div>
        <div class="flex items-center gap-3 mt-3">
          <CreateUpdateButton
            :label="t('servicePackages.items.addButton')"
            icon="Plus"
            @click="handleAddItem"
            :disabled="!canAddItem"
          />
          <span v-if="newItem.unit_price > 0" class="text-sm text-neutral-600 dark:text-neutral-400">
            {{ t('servicePackages.items.itemTotal') }}: R$ {{ (newItem.unit_price * (newItem.sessions_included || 1)).toFixed(2) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import ServiceSelectWithAdd from '@components/forms/ServiceSelectWithAdd.vue'
import ListServicePackageItems from '@modules/service_package_items/ui/ListServicePackageItems.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '@modules/service_packages/domain/model'
import { useServicePackageStatusOptions } from '@modules/service_packages/data/lookups'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useListServicePackageItems } from '@modules/service_package_items/data/queries'
import { useServicePackageItemsCatalog } from '@modules/service_package_items/catalog/service_package_items.store'
import { storeToRefs } from 'pinia'
import type { ServicePackageItem } from '@modules/service_package_items/domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: ServicePackage
  onItemsChanged?: (items: ServicePackageItem[]) => void
}>()

const emit = defineEmits(['update:modelValue', 'items-changed'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

// Busca opções de status dinamicamente
const statusQuery = useServicePackageStatusOptions('value')
const statusOptions = computed(() => {
  const data = statusQuery.data?.value
  const result = Array.isArray(data) ? data : []
  return result
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})

// Gerenciamento de itens do pacote
const packageItems = ref<ServicePackageItem[]>([])
const newItem = ref({
  service_id: null as number | null,
  unit_price: 0,
  sessions_included: 1,
  quantity: 1
})

// Carrega itens do pacote quando o pacote tem ID
const packageId = computed(() => localForm.value.id)
const itemsStore = useServicePackageItemsCatalog(pinia)
const { records: itemsRecords } = storeToRefs(itemsStore)

watch(packageId, async (id) => {
  if (id && id > 0) {
    // Carrega itens do pacote
    const params = computed(() => ({
      business_id: businessId.value,
      filters: { service_package_id: id }
    }))
    const query = useListServicePackageItems(businessId.value, params.value)
    watch(() => query.data?.value, (data) => {
      if (data?.rows) {
        packageItems.value = data.rows as ServicePackageItem[]
      }
    }, { immediate: true })
  } else {
    packageItems.value = []
  }
}, { immediate: true })

// Observa mudanças nos itens do catálogo
watch(() => Array.from(itemsRecords.value.values()), (allItems) => {
  if (packageId.value && packageId.value > 0) {
    packageItems.value = allItems.filter((item: any) => 
      Number(item.service_package_id || 0) === packageId.value
    ) as ServicePackageItem[]
  }
}, { deep: true })

const canAddItem = computed(() => {
  return newItem.value.service_id !== null && 
         newItem.value.service_id > 0 && 
         newItem.value.unit_price > 0 &&
         newItem.value.sessions_included > 0
})

const handleAddItem = () => {
  if (!canAddItem.value) {
    return
  }

  const item: ServicePackageItem = {
    id: 0, // Será gerado pelo backend
    service_package_id: packageId.value || 0,
    service_id: newItem.value.service_id!,
    quantity: newItem.value.quantity,
    unit_price: newItem.value.unit_price,
    discount_amount: 0,
    total_price: newItem.value.unit_price * (newItem.value.sessions_included || 1),
    sessions_included: newItem.value.sessions_included
  }

  packageItems.value.push(item)
  emit('items-changed', packageItems.value)
  if (props.onItemsChanged) {
    props.onItemsChanged(packageItems.value)
  }

  // Limpa o formulário
  newItem.value = {
    service_id: null,
    unit_price: 0,
    sessions_included: 1,
    quantity: 1
  }
}

const handleItemRemoved = (itemId: number) => {
  packageItems.value = packageItems.value.filter(item => item.id !== itemId)
  emit('items-changed', packageItems.value)
  if (props.onItemsChanged) {
    props.onItemsChanged(packageItems.value)
  }
}

const handleServiceAdded = (service: any) => {
  // Quando um novo serviço é adicionado, pode preencher automaticamente o preço
  if (service?.price) {
    newItem.value.unit_price = Number(service.price)
  }
}
</script>

