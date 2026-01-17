export const patientFeedbackKeys = {
    all: ['patient_feedbacks'] as const,
    lists: () => [...patientFeedbackKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...patientFeedbackKeys.lists(), businessId, filters] as const,
    details: () => [...patientFeedbackKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...patientFeedbackKeys.details(), businessId, id] as const,
}
