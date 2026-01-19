<template>
  <div>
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
            data-cy="service-package-items-service-select"
            :businessId="businessId"
            v-model="newItem.service_id"
            @service-added="handleServiceAdded"
          />
        </div>
        <div>
          <FormField
            id="unit_price"
            data-cy="service-package-items-price"
            :label="t('servicePackages.items.fields.price')"
            type="money"
            v-model:value="newItem.unit_price"
          />
        </div>
        <div>
          <FormField
            id="sessions_included"
            data-cy="service-package-items-sessions"
            :label="t('servicePackages.items.fields.sessions')"
            type="number"
            v-model:value="newItem.sessions_included"
            :min="1"
          />
        </div>
      </div>
      <div class="flex items-center gap-3 mt-3">
        <CreateUpdateButton
          data-cy="service-package-items-add-button"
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
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import ServiceSelectWithAdd from '@components/forms/ServiceSelectWithAdd.vue'
import ListServicePackageItems from '@modules/service_package_items/ui/ListServicePackageItems.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '@modules/service_packages/domain/model'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import type { ServicePackageItem } from '@modules/service_package_items/domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: ServicePackage
  onItemsChanged?: (items: ServicePackageItem[]) => void
  onUpdateModelValue?: (value: ServicePackage) => void
}>()

const emit = defineEmits(['update:modelValue', 'items-changed'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit('update:modelValue', value)
    if (props.onUpdateModelValue) {
      props.onUpdateModelValue(value)
    }
  },
})

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

// Gerenciamento de itens do pacote
const packageItems = ref<ServicePackageItem[]>([])
const newItem = ref({
  service_id: null as number | null,
  unit_price: 0,
  sessions_included: 1,
  quantity: 1
})

const packageId = computed(() => localForm.value.id)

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

