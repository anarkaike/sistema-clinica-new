export interface NotificationSetting {
    id: number
    notification_setting_id: number
    business_id: number
    business_unit_id?: number | null
    user_id?: number | null
    email_alerts: boolean
    msg_alerts: boolean
    appointment_reminders: boolean
    marketing_emails: boolean
    preferences?: Record<string, any> | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
}
