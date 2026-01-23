<template>
  <div 
    class="relative w-full max-w-md overflow-hidden rounded-xl border shadow-lg transition-all duration-300 pointer-events-auto z-[9999]"
    :class="containerClasses"
  >
    <div class="flex p-4">
      <!-- Icon Section -->
      <div class="flex-shrink-0 mr-4">
        <div 
          class="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-inset"
          :class="iconContainerClasses"
        >
          <component :is="iconComponent" class="h-5 w-5" :class="iconClasses" />
        </div>
      </div>

      <!-- Content Section -->
      <div class="flex-1 pt-0.5">
        <h3 class="text-sm font-semibold leading-5 text-gray-900">
          {{ message }}
        </h3>
        <div v-if="description" class="mt-1 text-sm leading-5 text-gray-500">
          <component :is="description" v-if="isVNode(description)" />
          <span v-else>{{ description }}</span>
        </div>
      </div>

      <!-- Close Button -->
      <div class="ml-4 flex flex-shrink-0">
        <button
          v-if="onClose"
          type="button"
          class="inline-flex rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2"
          :class="focusRingClasses"
          @click="onClose"
        >
          <span class="sr-only">Fechar</span>
          <X class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, isVNode, onMounted } from 'vue'
import { 
  CheckCircle, 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  X 
} from 'lucide-vue-next'

onMounted(() => {
  console.log('[ToastNotification] Mounted with message:', props.message)
})

const props = defineProps<{
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  description?: string | object // string or VNode
  onClose?: () => void
}>()

const iconComponent = computed(() => {
  switch (props.type) {
    case 'success': return CheckCircle
    case 'error': return AlertTriangle
    case 'warning': return AlertCircle
    case 'info': return Info
    default: return Info
  }
})

const containerClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'bg-emerald-50 border-emerald-100'
    case 'error': return 'bg-rose-50 border-rose-100'
    case 'warning': return 'bg-amber-50 border-amber-100'
    case 'info': return 'bg-blue-50 border-blue-100'
    default: return 'bg-white border-gray-200'
  }
})

const iconContainerClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'ring-emerald-100'
    case 'error': return 'ring-rose-100'
    case 'warning': return 'ring-amber-100'
    case 'info': return 'ring-blue-100'
    default: return 'ring-gray-200'
  }
})

const iconClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'text-emerald-500'
    case 'error': return 'text-rose-500'
    case 'warning': return 'text-amber-500'
    case 'info': return 'text-blue-500'
    default: return 'text-gray-500'
  }
})

const focusRingClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'focus:ring-emerald-500'
    case 'error': return 'focus:ring-rose-500'
    case 'warning': return 'focus:ring-amber-500'
    case 'info': return 'focus:ring-blue-500'
    default: return 'focus:ring-gray-500'
  }
})
</script>
