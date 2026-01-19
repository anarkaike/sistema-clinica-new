<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.proceduresCategory')" class="w-full!">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600">
          <span v-if="isLoading">{{ t('common.loading') }}</span>
          <span v-else>{{ t('common.total_records', { count: meta.total }) }}</span>
        </div>

        <GlobalButton
          color="blue"
          appearance="solid"
          icon="Plus"
          :label="t('settings.proceduresCategory.create_button')"
          data-cy="settings-service-category-create"
          @click="openCreate"
        />
      </div>

      <ListCard
        :items="items"
        key-field="id"
        v-model:expandedMap="expanded"
        :emptyState="emptyStateConfig"
        @edit-click="openEdit"
        @delete-click="handleDelete"
      >
        <template #item="{ item: c }">
          <div class="flex items-center gap-3">
            <!-- Avatar com foto ou iniciais -->
            <div class="relative h-10 w-10 shrink-0">
              <div
                v-if="c.image"
                class="h-10 w-10 rounded-full overflow-hidden border border-neutral-300 cursor-pointer bg-neutral-200"
                @click="openImageModal(c.image)"
              >
                <img
                  :src="getImageUrl(c.image)"
                  :alt="c.name"
                  class="w-full h-full object-cover"
                  @load="onImageLoad($event, c)"
                  @error="onImageError"
                />
                <div
                  v-if="c.icon"
                  class="absolute inset-0 flex items-center justify-center"
                  :style="{ color: getIconColor(c) }"
                >
                  <Icon :name="c.icon" class="w-5 h-5" />
                </div>
              </div>
              <div
                v-else
                class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300"
              >
                <Icon v-if="c.icon" :name="c.icon" class="w-6 h-6 text-neutral-600" />
                <span v-else class="text-sm font-medium text-neutral-600">{{ initials(c) }}</span>
              </div>
            </div>

            <!-- Ícone e cor antes do nome -->
            <div class="flex items-center gap-2 flex-1">
              <Icon v-if="c.icon" :name="c.icon" class="w-4 h-4 text-neutral-500 shrink-0" />
              <div
                v-if="c.color"
                class="w-3 h-3 rounded-full shrink-0 border border-neutral-300"
                :style="{ backgroundColor: c.color }"
              />
              <div class="flex-1 min-w-0">
                <div class="font-bold truncate">
                  {{ c.name }}
                </div>
                <div class="text-sm text-neutral-600">
                  {{ formatSubtitle(c) }}
                </div>
              </div>
            </div>
          </div>
        </template>
        <template #item-expanded="{ item: c }">
          <div v-if="c.description" class="text-sm text-neutral-600 whitespace-pre-wrap">
            {{ c.description }}
          </div>
          <div v-else class="text-xs text-neutral-500">
            {{ t('Commons.text.sem_detalhes') }}
          </div>
        </template>
        <template #empty-actions>
          <GlobalButton
            color="blue"
            appearance="solid"
            icon="Plus"
            :label="t('settings.proceduresCategory.create_button')"
            @click="openCreate"
          />
        </template>
      </ListCard>

      <PaginationBar
        v-if="meta.total > 0"
        class="mt-3 px-2"
        v-model:page="page"
        v-model:pageSize="perPage"
        :pages="pages"
      />
    </Card>

    <AppModal
      v-model:open="modalOpen"
      :title="editingId ? t('settings.proceduresCategory.edit_title') : t('settings.proceduresCategory.create_title')"
      :subtitle="editingId ? t('settings.proceduresCategory.edit_subtitle') : t('settings.proceduresCategory.create_subtitle')"
      @ok="handleSave"
    >
      <ServiceCategoryForm :key="formKey" :form="form" :errors="errors" />

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <SecondaryButton :label="t('common.cancel')" icon="X" :disabled="saving" @click="modalOpen = false" />
          <PrimaryButton :label="t('common.save')" icon="Check" :loading="saving" @click="handleSave" />
        </div>
      </template>
    </AppModal>

    <!-- Modal para ampliar imagem -->
    <AppModal
      v-model:open="imageModalOpen"
      :title="t('common.image')"
      size="lg"
    >
      <div class="flex justify-center">
        <img
          :src="imageModalUrl"
          alt="Preview"
          class="max-w-full max-h-[70vh] object-contain rounded-lg"
        />
      </div>
      <template #footer>
        <div class="flex justify-end w-full">
          <SecondaryButton :label="t('common.close')" @click="imageModalOpen = false" />
        </div>
      </template>
    </AppModal>
  </div>
</template>

<script setup>
import { logger } from '@/utils/logger'
import { computed, ref, reactive, watch, nextTick } from 'vue'
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
import { useI18n } from 'vue-i18n'
import ServiceCategoryForm from './ServiceCategoryForm.vue'

import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import Icon from '@components/ui/Icon.vue'

import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { computePages } from '@common/lists/pagination'
import { useListServiceCategories, useCreateServiceCategory, useUpdateServiceCategory, useRemoveServiceCategory } from '../data/queries'
import { useServiceCategoriesCatalog } from '../catalog/service_categories.store'
import { serviceCategoryMatches, scopeByBusinessUnit } from '../utils/filter'
import { http } from '@services/http'

const { t } = useI18n()

const props = defineProps({ businessUnit: { type: Object, default: () => null } })

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth.business?.business_id || auth.user?.business_id || 0))
const businessUnitId = computed(() => Number(props.businessUnit?.id ?? props.businessUnit?.business_unit_id ?? 0))

const search = ref('')
const page = ref(1)
const perPage = ref(50)

// Queries
const listParams = computed(() => ({
  page: page.value,
  per_page: perPage.value,
  filters: businessUnitId.value ? { business_unit_id: businessUnitId.value } : {}
}))

const listQuery = useListServiceCategories(businessId.value, listParams)
const isLoading = computed(() => !!listQuery.isLoading?.value)

const store = useServiceCategoriesCatalog(pinia)
const { records } = storeToRefs(store)

const expanded = ref({})
const formKey = ref(0)
const imageModalOpen = ref(false)
const imageModalUrl = ref('')
const imageBrightness = ref({})

const { items, meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: perPage,
  matchFn: serviceCategoryMatches,
  scopeFn: (arr, bid) => scopeByBusinessUnit(arr, bid, businessUnitId.value),
})

const pages = computed(() => computePages(meta.value.total, perPage.value))

const emptyStateConfig = computed(() => ({
  title: t('common.no_records'),
  description: t('common.click_create_to_start'),
  icon: 'List',
}))

function initials(c) {
  const name = String(c?.name || '').trim()
  return name ? name.slice(0, 2).toUpperCase() : '--'
}

function formatSubtitle(c) {
  const id = c?.id != null ? `#${c.id}` : null
  const status = c?.is_active ? t('common.active') : t('common.inactive')
  return [id, status].filter(Boolean).join(' • ')
}

function getImageUrl(imagePath) {
  if (!imagePath) return ''
  if (typeof imagePath === 'string' && (imagePath.startsWith('http://') || imagePath.startsWith('https://'))) {
    return imagePath
  }
  // Se for um path do S3, pode precisar de URL assinada
  // Por enquanto, retornar como está - pode precisar ajustar conforme configuração do S3
  return imagePath
}

function openImageModal(imageUrl) {
  imageModalUrl.value = getImageUrl(imageUrl)
  imageModalOpen.value = true
}

function onImageLoad(event, category) {
  const img = event.target
  if (!img || !img.complete) return

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Limitar tamanho do canvas para performance
  const maxSize = 100
  let width = img.naturalWidth || img.width
  let height = img.naturalHeight || img.height

  if (width > maxSize || height > maxSize) {
    const ratio = Math.min(maxSize / width, maxSize / height)
    width = Math.floor(width * ratio)
    height = Math.floor(height * ratio)
  }

  canvas.width = width
  canvas.height = height
  ctx.drawImage(img, 0, 0, width, height)

  try {
    const imageData = ctx.getImageData(0, 0, width, height)
    const data = imageData.data
    let brightness = 0
    let count = 0

    // Amostrar pixels para performance (a cada 4 pixels = RGBA)
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      // Calcular luminância relativa (0-1)
      brightness += (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
      count++
    }

    const avgBrightness = count > 0 ? brightness / count : 0.5
    imageBrightness.value[category.id] = avgBrightness
  } catch (e) {
    // Fallback: assumir imagem média
    imageBrightness.value[category.id] = 0.5
  }
}

function onImageError() {
  // Ignorar erros de carregamento
}

function getIconColor(category) {
  if (!category.image) {
    return '#000000' // Preto quando não há imagem (fundo cinza)
  }
  const brightness = imageBrightness.value[category.id] ?? 0.5
  return brightness > 0.6 ? '#000000' : '#ffffff' // Preto se claro, branco se escuro
}

// Mutations
const createMutation = useCreateServiceCategory()
const updateMutation = useUpdateServiceCategory()
const removeMutation = useRemoveServiceCategory()

// Modal & Form State
const modalOpen = ref(false)
const editingId = ref(null)
const saving = ref(false)
const form = reactive({
  name: '',
  image: '',
  color: '',
  icon: '',
  description: '',
  is_active: true
})
const errors = reactive({ name: '' })

function resetForm() {
  editingId.value = null
  errors.name = ''
  // Resetar todos os campos explicitamente para garantir que campos reativos como richtext sejam limpos
  form.name = ''
  form.image = ''
  form.color = ''
  form.icon = ''
  form.description = ''
  form.is_active = true
  // Forçar recriação do formulário para garantir reset completo do Quill Editor
  formKey.value++
}

function openCreate() {
  resetForm()
  // Usar nextTick para garantir que o reset aconteça antes de abrir o modal
  nextTick(() => {
    modalOpen.value = true
  })
}

function openEdit(category) {
  editingId.value = category?.id ?? null
  errors.name = ''
  // Atualizar todos os campos de forma reativa
  Object.assign(form, {
    name: category?.name || '',
    image: category?.image || '',
    color: category?.color || '',
    icon: category?.icon || '',
    description: category?.description || '',
    is_active: !!category?.is_active
  })
  modalOpen.value = true
}

watch(modalOpen, (open) => {
  if (!open) {
    // Resetar quando o modal fechar
    nextTick(() => {
      resetForm()
    })
  }
})

watch(
  () => form.name,
  (val) => {
    if (errors.name && String(val || '').trim()) {
      errors.name = ''
    }
  }
)

async function handleSave() {
  if (saving.value) return
  const name = String(form.name || '').trim()
  if (!name) {
    errors.name = t('validation.required')
    return
  }

  try {
    saving.value = true

    // Processar upload de imagem se for um File
    let imageUrl = form.image
    if (form.image instanceof File) {
      const formData = new FormData()
      formData.append('file', form.image)
      const uploadResponse = await http.post('/v1/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      imageUrl = uploadResponse.data?.url || uploadResponse.data?.path || null
    } else if (form.image) {
      imageUrl = String(form.image).trim() || null
    } else {
      imageUrl = null
    }

    const description = form.description ? String(form.description).trim() : null
    const color = form.color ? String(form.color).trim() : null
    const icon = form.icon ? String(form.icon).trim() : null

    if (editingId.value) {
      await updateMutation.mutateAsync({
        id: Number(editingId.value),
        payload: {
          name,
          image: imageUrl,
          color,
          icon,
          description,
          is_active: !!form.is_active
        }
      })
    } else {
      const payload = {
        name,
        image: imageUrl,
        color,
        icon,
        description,
        is_active: !!form.is_active,
        business_id: businessId.value,
        ...(businessUnitId.value ? { business_unit_id: businessUnitId.value } : {})
      }
      await createMutation.mutateAsync(payload)
    }

    modalOpen.value = false
    // Resetar o formulário imediatamente após fechar o modal
    resetForm()
    await listQuery.refetch()
  } catch (error) {
    // As notificações padrão já são tratadas no onError do mutation
    logger.error(error)
  } finally {
    saving.value = false
  }
}

async function handleDelete(category) {
  const id = Number(category?.id ?? category)
  if (!id) {
    return
  }

  try {
    await removeMutation.mutateAsync(id)
    // A mutation já atualiza o catálogo automaticamente
    // Refetch para garantir dados atualizados
    await listQuery.refetch()
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    logger.error('Erro ao excluir categoria:', error)
  }
}
</script>


