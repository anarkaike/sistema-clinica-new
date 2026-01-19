<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-neutral-900">{{ t('settings.anamnesis.active.title') }}</h3>
      <p class="text-sm text-neutral-500 mt-1">{{ t('settings.anamnesis.active.subtitle') }}</p>
    </div>

    <div v-if="isLoading" class="text-center py-8">
      <span class="text-neutral-500">{{ t('Commons.text.carregando') }}</span>
    </div>

    <div v-else-if="questions.length === 0" class="text-center py-8 text-neutral-500">
      {{ t('settings.anamnesis.active.empty') }}
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="(question, index) in questions"
        :key="question.id"
        draggable="true"
        @dragstart="onDragStart($event, index)"
        @dragover.prevent
        @dragenter.prevent
        @drop="onDrop($event, index)"
        class="flex items-center gap-3 p-4 bg-white border border-neutral-200 rounded-lg hover:shadow-sm transition-shadow"
      >
        <!-- Drag Handle -->
        <div class="cursor-grab active:cursor-grabbing text-neutral-400 hover:text-neutral-600">
          <Icon name="GripVertical" class="w-5 h-5" />
        </div>

        <!-- Question Info -->
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-sm font-medium text-neutral-900">{{ question.question_text }}</span>
            <span
              v-if="question.is_required"
              class="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700"
            >
              * {{ t('settings.anamnesis.required') }}
            </span>
            <span
              v-else
              class="text-xs px-2 py-0.5 rounded bg-neutral-100 text-neutral-600"
            >
              {{ t('settings.anamnesis.optional') }}
            </span>
          </div>
          <div class="text-xs text-neutral-500">
            {{ getQuestionTypeLabel(question.question_type) }}
            <span v-if="question.options && question.options.length > 0">
              • {{ question.options.length }} {{ t('settings.anamnesis.options') }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { logger } from '@/utils/logger'
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@components/ui/Icon.vue'
import { getJSON } from '@services/http'
import { currentBusiness, currentBusinessUnit } from '@modules/auth/domain/model'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

const { t } = useI18n()
const auth = useAuthStore(pinia)

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})

const questions = ref([])
const isLoading = ref(true)
const draggedIndex = ref(null)

const businessId = computed(() => currentBusiness()?.business_id || auth.business?.business_id || 0)
const businessUnitId = computed(() => props.businessUnit?.business_unit_id || currentBusinessUnit()?.business_unit_id || auth.businessUnit?.business_unit_id || null)

const getQuestionTypeLabel = (type) => {
  const types = {
    'text': t('settings.anamnesis.types.text'),
    'textarea': t('settings.anamnesis.types.longText'),
    'yes_no': t('settings.anamnesis.types.yesNo'),
    'single_select': t('settings.anamnesis.types.singleSelect'),
    'multiple_select': t('settings.anamnesis.types.multipleSelect'),
  }
  return types[type] || type
}

const onDragStart = (event, index) => {
  draggedIndex.value = index
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.dropEffect = 'move'
}

const onDrop = async (event, targetIndex) => {
  if (draggedIndex.value === null || draggedIndex.value === targetIndex) return

  const item = questions.value.splice(draggedIndex.value, 1)[0]
  questions.value.splice(targetIndex, 0, item)

  draggedIndex.value = null

  // Salvar nova ordem no backend
  const orderData = questions.value.map((q, index) => ({ id: q.id, order: index + 1 }))
  try {
    await fetch('/api/v1/anamnesis-questions/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questions: orderData })
    })
  } catch (error) {
    logger.error('Error saving order:', error)
  }
}

const loadQuestions = async () => {
  try {
    isLoading.value = true
    const headers = {}
    if (businessUnitId.value) {
      headers['X-Business-Unit-Id'] = String(businessUnitId.value)
    }

    const data = await getJSON('/api/v1/anamnesis-questions/active', {
      headers,
      params: { business_id: businessId.value }
    })

    questions.value = data?.data || []
  } catch (error) {
    logger.error('Error loading active questions:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadQuestions()
})
</script>
