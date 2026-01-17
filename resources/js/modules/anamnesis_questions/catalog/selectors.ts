import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAnamnesisQuestionsCatalog } from './anamnesisQuestions.store'
import { pinia } from '@/stores'

export function useAnamnesisQuestionsSelectors() {
    const store = useAnamnesisQuestionsCatalog(pinia)
    const { all, count, lastSync, active, required, sortedByOrder } = storeToRefs(store)

    const questionTypeOptions = computed(() => [
        { value: 'text', label: 'Texto' },
        { value: 'number', label: 'Número' },
        { value: 'select', label: 'Seleção Única' },
        { value: 'multiselect', label: 'Seleção Múltipla' },
        { value: 'boolean', label: 'Sim/Não' },
        { value: 'date', label: 'Data' },
        { value: 'textarea', label: 'Texto Longo' },
    ])

    return {
        all,
        count,
        lastSync,
        active,
        required,
        sortedByOrder,
        questionTypeOptions,
        byId: store.byId,
        byType: store.byType,
    }
}
