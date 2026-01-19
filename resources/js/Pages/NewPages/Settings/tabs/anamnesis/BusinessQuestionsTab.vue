<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-neutral-900">{{ t('settings.anamnesis.business.title') }}</h3>
      <p class="text-sm text-neutral-500 mt-1">{{ t('settings.anamnesis.business.subtitle') }}</p>
    </div>

    <!-- Formulário de criação/personalização -->
    <form @submit.prevent="onSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-1">Pergunta</label>
        <input v-model="question" class="w-full h-10 px-3 rounded-md border" required>
      </div>
      <button type="submit" class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">Salvar</button>
    </form>
  </div>
</template>

<script setup>
import { logger } from '@/utils/logger'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const question = ref('')

const onSubmit = () => {
  logger.log('Submit question:', question.value)
}

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})
</script>






