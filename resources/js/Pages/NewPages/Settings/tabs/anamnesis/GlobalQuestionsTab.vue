<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-neutral-900">{{ t('settings.anamnesis.global.title') }}</h3>
      <p class="text-sm text-neutral-500 mt-1">{{ t('settings.anamnesis.global.subtitle') }}</p>
    </div>

    <div v-if="isLoading" class="text-center py-8">
      <span class="text-neutral-500">{{ t('Commons.text.carregando') }}</span>
    </div>

    <div v-else-if="questions.length === 0" class="text-center py-8 text-neutral-500">
      {{ t('settings.anamnesis.global.empty') }}
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="question in questions"
        :key="question.id"
        class="p-4 bg-white border border-neutral-200 rounded-lg"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="text-sm font-medium text-neutral-900 mb-1">{{ question.question_text }}</div>
            <div class="text-xs text-neutral-500">
              {{ getQuestionTypeLabel(question.question_type) }}
            </div>
          </div>
          <div class="flex items-center gap-4">
            <!-- Ativar para Business -->
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                :name="`scope-${question.id}`"
                :checked="getScopeForQuestion(question.id) === 'business'"
                @change="updateScope(question.id, 'business')"
                class="text-primary-600"
              />
              <span class="text-sm text-neutral-700">{{ t('settings.anamnesis.activateForBusiness') }}</span>
            </label>
            <!-- Ativar para BusinessUnit -->
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                :name="`scope-${question.id}`"
                :checked="getScopeForQuestion(question.id) === 'unit'"
                @change="updateScope(question.id, 'unit')"
                class="text-primary-600"
              />
              <span class="text-sm text-neutral-700">{{ t('settings.anamnesis.activateForUnit') }}</span>
            </label>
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
import { getJSON, postJSON } from '@services/http'
import { currentBusiness } from '@modules/auth/domain/model'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'

const { t } = useI18n()
const auth = useAuthStore(pinia)

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})

const questions = ref([])
const scopes = ref([])
const isLoading = ref(true)

const businessId = computed(() => currentBusiness()?.business_id || auth.business?.business_id || 0)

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

const getScopeForQuestion = (questionId) => {
  const scope = scopes.value.find(s => s.question_id === questionId)
  if (!scope) return null
  return scope.business_unit_id ? 'unit' : 'business'
}

const updateScope = async (questionId, scopeType) => {
  try {
    const scopeData = {
      question_id: questionId,
      scope: scopeType,
      business_unit_id: scopeType === 'unit' ? props.businessUnit?.business_unit_id : null
    }
    await postJSON('/api/v1/anamnesis-questions/scope', scopeData)
    // Update local scopes
    const existing = scopes.value.find(s => s.question_id === questionId)
    if (existing) {
      existing.business_unit_id = scopeData.business_unit_id
    } else {
      scopes.value.push(scopeData)
    }
  } catch (error) {
    logger.error('Error updating scope:', error)
  }
}

const loadQuestions = async () => {
  try {
    isLoading.value = true
    const data = await getJSON('/api/v1/anamnesis-questions/globals')
    questions.value = data?.data || []
  } catch (error) {
    logger.error('Error loading global questions:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadQuestions()
})
</script>






