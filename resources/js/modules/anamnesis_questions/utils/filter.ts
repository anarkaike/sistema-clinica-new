import type { AnamnesisQuestion } from '../domain/model'

export function normalize(val: any) {
    return String(val || '').toLowerCase()
}

export function anamnesisQuestionMatches(question: AnamnesisQuestion, term: string) {
    const t = normalize(term)
    if (!t) return true
    const text = normalize(question?.question_text)
    const type = normalize(question?.question_type)
    return text.includes(t) || type.includes(t)
}

export function filterAnamnesisQuestions(questions: AnamnesisQuestion[], term: any) {
    if (!term) return questions
    return questions.filter((question) => anamnesisQuestionMatches(question, term))
}
