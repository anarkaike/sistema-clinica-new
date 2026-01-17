export const anamnesisQuestionKeys = {
    all: ['anamnesis_questions'] as const,
    lists: () => [...anamnesisQuestionKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...anamnesisQuestionKeys.lists(), businessId, filters] as const,
    details: () => [...anamnesisQuestionKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...anamnesisQuestionKeys.details(), businessId, id] as const,
}
