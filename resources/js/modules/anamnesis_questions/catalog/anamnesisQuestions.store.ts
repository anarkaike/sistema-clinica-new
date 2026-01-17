import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AnamnesisQuestion } from '../domain/model'

export const useAnamnesisQuestionsCatalog = defineStore('anamnesis-questions-catalog', () => {
    const records = ref<Map<number, AnamnesisQuestion>>(new Map())
    const lastSync = ref<string | null>(null)

    const all = computed(() => Array.from(records.value.values()))
    const byId = (id: number) => records.value.get(id)
    const count = computed(() => records.value.size)

    const active = computed(() => all.value.filter((q) => q.is_active !== false))
    const required = computed(() => all.value.filter((q) => q.is_required === true))

    const byType = (type: string) => all.value.filter((q) => q.question_type === type)

    const sortedByOrder = computed(() =>
        [...all.value].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
    )

    function upsert(question: AnamnesisQuestion) {
        const id = question.id || question.anamnesis_question_id
        if (id) {
            records.value.set(id, { ...question, id })
        }
    }

    function upsertMany(questions: AnamnesisQuestion[]) {
        questions.forEach(upsert)
    }

    function remove(id: number) {
        records.value.delete(id)
    }

    function clear() {
        records.value.clear()
        lastSync.value = null
    }

    function setLastSync(time: string) {
        lastSync.value = time
    }

    return {
        records,
        lastSync,
        all,
        byId,
        byType,
        active,
        required,
        sortedByOrder,
        count,
        upsert,
        upsertMany,
        remove,
        clear,
        setLastSync,
    }
})
