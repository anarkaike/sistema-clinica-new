export const anamnesisAnswerKeys = {
    all: ['anamnesis_answers'] as const,
    lists: () => [...anamnesisAnswerKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...anamnesisAnswerKeys.lists(), businessId, filters] as const,
    byPatient: (businessId: number, patientId: number) => [...anamnesisAnswerKeys.all, 'patient', businessId, patientId] as const,
    details: () => [...anamnesisAnswerKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...anamnesisAnswerKeys.details(), businessId, id] as const,
}
