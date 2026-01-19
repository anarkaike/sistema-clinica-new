<template>
  <div class="real-time-updates">
    <!-- Connection Status -->
    <div class="connection-status" :class="connectionClass">
      <Icon :name="statusIcon" />
      <span>{{ statusText }}</span>
    </div>

    <!-- Notifications -->
    <div v-if="notifications.length > 0" class="notifications">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        class="notification"
        :class="notification.type"
      >
        <Icon :name="getNotificationIcon(notification)" />
        <span>{{ notification.message }}</span>
        <button @click="dismissNotification(notification.id)" class="dismiss">
          <Icon name="X" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { usePage } from '@inertiajs/vue3'
import Icon from '@components/ui/Icon.vue'

interface Notification {
  id: string
  type: 'appointment' | 'patient' | 'dashboard' | 'info'
  message: string
  timestamp: string
}

interface Props {
  businessId?: number
  channels?: string[]
  autoReconnect?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  channels: () => ['dashboard'],
  autoReconnect: true
})

const emit = defineEmits<{
  appointmentUpdate: [data: any]
  patientUpdate: [data: any]
  dashboardUpdate: [data: any]
  connected: []
  disconnected: []
}>()

// State
const eventSource = ref<EventSource | null>(null)
const connectionStatus = ref<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected')
const notifications = ref<Notification[]>([])
const lastEventId = ref(0)
const reconnectAttempts = ref(0)
const maxReconnectAttempts = 5

// Computed
const connectionClass = computed(() => `status-${connectionStatus.value}`)

const statusIcon = computed(() => {
  switch (connectionStatus.value) {
    case 'connecting': return 'Loader2'
    case 'connected': return 'Wifi'
    case 'disconnected': return 'WifiOff'
    case 'error': return 'AlertCircle'
    default: return 'WifiOff'
  }
})

const statusText = computed(() => {
  switch (connectionStatus.value) {
    case 'connecting': return 'Conectando...'
    case 'connected': return 'Conectado'
    case 'disconnected': return 'Desconectado'
    case 'error': return 'Erro de conexão'
    default: return 'Desconectado'
  }
})

const getNotificationIcon = (notification: Notification) => {
  switch (notification.type) {
    case 'appointment': return 'Calendar'
    case 'patient': return 'User'
    case 'dashboard': return 'LayoutDashboard'
    case 'info': default: return 'Info'
  }
}

// Methods
const connect = () => {
  if (eventSource.value) {
    eventSource.value.close()
  }

  connectionStatus.value = 'connecting'

  try {
    const url = buildSseUrl()
    eventSource.value = new EventSource(url, {
      withCredentials: true
    })

    setupEventHandlers()
  } catch (error) {
    logger.error('SSE connection error:', error)
    connectionStatus.value = 'error'
    handleReconnect()
  }
}

const buildSseUrl = () => {
  const params = new URLSearchParams()

  if (props.businessId) {
    params.set('businessId', props.businessId.toString())
  }

  if (lastEventId.value > 0) {
    params.set('lastEventId', lastEventId.value.toString())
  }

  const baseUrl = '/api/v1/sse'
  const channel = props.channels.includes('dashboard') && props.businessId
    ? `dashboard/${props.businessId}`
    : props.channels.includes('appointments') && props.businessId
    ? `appointments/${props.businessId}`
    : 'stream'

  return `${baseUrl}/${channel}?${params.toString()}`
}

const setupEventHandlers = () => {
  if (!eventSource.value) return

  eventSource.value.onopen = () => {
    connectionStatus.value = 'connected'
    reconnectAttempts.value = 0
    emit('connected')

    addNotification({
      type: 'info',
      message: 'Atualizações em tempo real ativadas',
      timestamp: new Date().toISOString()
    })
  }

  eventSource.value.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data)
      const rawId = event.lastEventId
      lastEventId.value = rawId ? Number(rawId) : Date.now()

      handleSseEvent(data)
    } catch (error) {
      logger.error('Error parsing SSE message:', error)
    }
  }

  eventSource.value.onerror = () => {
    connectionStatus.value = 'error'
    emit('disconnected')

    if (props.autoReconnect) {
      handleReconnect()
    }
  }
}

const handleSseEvent = (data: any) => {
  switch (data.type) {
    case 'appointment_update':
      emit('appointmentUpdate', data)
      addNotification({
        type: 'appointment',
        message: formatAppointmentMessage(data),
        timestamp: data.timestamp
      })
      break

    case 'patient_update':
      emit('patientUpdate', data)
      addNotification({
        type: 'patient',
        message: formatPatientMessage(data),
        timestamp: data.timestamp
      })
      break

    case 'dashboard_update':
    case 'dashboard_initial':
      emit('dashboardUpdate', data)
      break

    case 'heartbeat':
      // Just keep connection alive
      break

    default:
      logger.log('Unknown SSE event type:', data.type)
  }
}

const formatAppointmentMessage = (data: any) => {
  const action = data.action || 'atualizado'
  const appointmentId = data.data?.id || 'desconhecido'
  return `Agendamento #${appointmentId} ${action}`
}

const formatPatientMessage = (data: any) => {
  const action = data.action || 'atualizado'
  const patientId = data.data?.id || 'desconhecido'
  return `Paciente #${patientId} ${action}`
}

const addNotification = (notification: Omit<Notification, 'id'>) => {
  const id = Date.now().toString()
  notifications.value.unshift({
    ...notification,
    id
  })

  // Keep only last 10 notifications
  if (notifications.value.length > 10) {
    notifications.value = notifications.value.slice(0, 10)
  }

  // Auto-dismiss after 5 seconds
  setTimeout(() => {
    dismissNotification(id)
  }, 5000)
}

const dismissNotification = (id: string) => {
  const index = notifications.value.findIndex(n => n.id === id)
  if (index > -1) {
    notifications.value.splice(index, 1)
  }
}

const handleReconnect = () => {
  if (reconnectAttempts.value >= maxReconnectAttempts) {
    addNotification({
      type: 'info',
      message: 'Não foi possível reconectar. Verifique sua conexão.',
      timestamp: new Date().toISOString()
    })
    return
  }

  reconnectAttempts.value++
  const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.value), 30000)

  setTimeout(() => {
    if (connectionStatus.value !== 'connected') {
      connect()
    }
  }, delay)
}

const disconnect = () => {
  if (eventSource.value) {
    eventSource.value.close()
    eventSource.value = null
  }
  connectionStatus.value = 'disconnected'
}

// Lifecycle
onMounted(() => {
  connect()
})

onUnmounted(() => {
  disconnect()
})

// Expose methods
defineExpose({
  connect,
  disconnect,
  reconnect: () => {
    reconnectAttempts.value = 0
    connect()
  }
})
</script>

<style scoped>
.real-time-updates {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  max-width: 400px;
}

.connection-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 12px;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.status-connecting {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
  color: #3b82f6;
}

.status-connected {
  background: rgba(34, 197, 94, 0.1);
  border-color: rgba(34, 197, 94, 0.3);
  color: #22c55e;
}

.status-disconnected,
.status-error {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

.notifications {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notification {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 0, 0, 0.1);
  animation: slideIn 0.3s ease-out;
}

.notification.appointment {
  border-left: 4px solid #3b82f6;
}

.notification.patient {
  border-left: 4px solid #22c55e;
}

.notification.dashboard {
  border-left: 4px solid #f59e0b;
}

.notification.info {
  border-left: 4px solid #6b7280;
}

.dismiss {
  margin-left: auto;
  background: none;
  border: none;
  padding: 4px;
  border-radius: 4px;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.dismiss:hover {
  opacity: 1;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .connection-status,
  .notification {
    background: rgba(0, 0, 0, 0.8);
    border-color: rgba(255, 255, 255, 0.1);
    color: white;
  }
}
</style>
