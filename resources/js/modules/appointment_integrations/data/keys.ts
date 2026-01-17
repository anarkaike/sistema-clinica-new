export const appointmentIntegrationKeys = {
    all: ['appointment_integrations'] as const,
    lists: () => [...appointmentIntegrationKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...appointmentIntegrationKeys.lists(), businessId, filters] as const,
    byAppointment: (businessId: number, appointmentId: number) => [...appointmentIntegrationKeys.all, 'appointment', businessId, appointmentId] as const,
    details: () => [...appointmentIntegrationKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...appointmentIntegrationKeys.details(), businessId, id] as const,
}
