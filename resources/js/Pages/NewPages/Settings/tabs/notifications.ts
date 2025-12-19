export type NotificationPrefs = {
  email: boolean
  whatsapp: boolean
  reminders: boolean
  marketing: boolean
}

export function mapPrefsToPayload(prefs: NotificationPrefs, business_id: number, business_unit_id: number) {
  return {
    business_id,
    business_unit_id,
    user_id: null,
    email_alerts: !!prefs.email,
    msg_alerts: !!prefs.whatsapp,
    appointment_reminders: !!prefs.reminders,
    marketing_emails: !!prefs.marketing
  }
}
