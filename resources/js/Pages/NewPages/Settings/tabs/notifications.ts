export type NotificationPrefs = {
  email: boolean
  whatsapp: boolean
  reminders: boolean
  marketing: boolean
}

export const CHANNELS = ['email', 'whatsapp', 'push'] as const
export type ChannelKey = typeof CHANNELS[number]

export const NOTIFICATION_EVENTS = [
  { key: 'appointments.booking-created', label: 'Agendamento criado' },
  { key: 'appointments.booking-updated', label: 'Agendamento atualizado' },
  { key: 'appointments.booking-cancelled', label: 'Agendamento cancelado' },
  { key: 'system.generic', label: 'Eventos gerais do sistema' },
]

export type ChannelPreferenceMap = Record<ChannelKey, Record<string, boolean>>

export function buildEmptyChannelPrefs(): ChannelPreferenceMap {
  return CHANNELS.reduce((acc, channel) => {
    acc[channel] = NOTIFICATION_EVENTS.reduce((eventsAcc, event) => {
      eventsAcc[event.key] = channel === 'email'
      return eventsAcc
    }, {} as Record<string, boolean>)

    return acc
  }, {} as ChannelPreferenceMap)
}

export function mergeChannelPrefs(rawPrefs?: Record<string, Record<string, boolean>>): ChannelPreferenceMap {
  const base = buildEmptyChannelPrefs()
  if (!rawPrefs) {
    return base
  }

  CHANNELS.forEach((channel) => {
    const incoming = rawPrefs[channel] || {}
    NOTIFICATION_EVENTS.forEach((event) => {
      if (typeof incoming[event.key] === 'boolean') {
        base[channel][event.key] = incoming[event.key]
      }
    })
  })

  return base
}

export function mapPrefsToPayload(
  prefs: NotificationPrefs,
  channelPrefs: ChannelPreferenceMap,
  business_id: number,
  business_unit_id: number
) {
  return {
    business_id,
    business_unit_id,
    user_id: null,
    email_alerts: !!prefs.email,
    msg_alerts: !!prefs.whatsapp,
    appointment_reminders: !!prefs.reminders,
    marketing_emails: !!prefs.marketing,
    preferences: {
      channels: channelPrefs,
    },
  }
}
