import { describe, it, expect } from 'vitest'
import { mapPrefsToPayload, buildEmptyChannelPrefs } from '../notifications'

describe('mapPrefsToPayload', () => {
  it('mapeia prefs para payload com flags booleanas', () => {
    const prefs = { email: true, whatsapp: false, reminders: true, marketing: false }
    const payload = mapPrefsToPayload(prefs, buildEmptyChannelPrefs(), 10, 20)
    expect(payload).toEqual({
      business_id: 10,
      business_unit_id: 20,
      user_id: null,
      email_alerts: true,
      msg_alerts: false,
      appointment_reminders: true,
      marketing_emails: false,
      preferences: {
        channels: buildEmptyChannelPrefs(),
      },
    })
  })

  it('normaliza valores truthy/falsy para boolean', () => {
    const prefs = { email: 1 as any, whatsapp: '' as any, reminders: 'yes' as any, marketing: 0 as any }
    const payload = mapPrefsToPayload(prefs as any, buildEmptyChannelPrefs(), 5, 6)
    expect(payload.email_alerts).toBe(true)
    expect(payload.msg_alerts).toBe(false)
    expect(payload.appointment_reminders).toBe(true)
    expect(payload.marketing_emails).toBe(false)
  })
})
