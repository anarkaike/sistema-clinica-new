<template>
  <div 
    class="relative w-full max-w-md overflow-hidden rounded-xl border shadow-lg transition-all duration-300 pointer-events-auto z-[9999] backdrop-blur-xl"
    :class="containerClasses"
  >
    <div class="flex p-2">
      <!-- Icon Section -->
      <div class="flex-shrink-0 mr-3">
        <div 
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 shadow-sm ring-1 ring-inset pb-0.5"
          :class="iconContainerClasses"
        >
          <component :is="iconComponent" class="h-5 w-5" :class="iconClasses" />
        </div>
      </div>

      <!-- Content Section -->
      <div class="flex-1 pt-0.5">
        <h3 class="text-md font-semibold leading-5" :class="titleClasses">
          {{ message }}
        </h3>
        <div v-if="description" class="mt-1 text-xs leading-3 text-gray-700">
          <component :is="description" v-if="isVNode(description)" />
          <span v-else>{{ description }}</span>
        </div>
      </div>

      <!-- Close Button -->
      <div class="ml-4 flex flex-shrink-0 items-start">
        <button
          v-if="onClose"
          type="button"
          class="inline-flex rounded-md p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer transition-colors"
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
  // console.log('[ToastNotification] Mounted with message:', props.message)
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
    case 'success': return 'bg-gradient-to-br from-green-200/100 via-green-100/60 to-green-100/40 border-white'
    case 'error': return 'bg-gradient-to-br from-red-300/100 via-red-200/60 to-red-100/40 border-white'
    case 'warning': return 'bg-gradient-to-br from-amber-200/100 via-amber-100/60 to-amber-100/40 border-white'
    case 'info': return 'bg-gradient-to-br from-blue-200/100 via-blue-100/60 to-blue-100/40 border-white'
    default: return 'bg-white/60 border-white'
  }
})

const iconContainerClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'ring-green-200'
    case 'error': return 'ring-red-200'
    case 'warning': return 'ring-amber-200'
    case 'info': return 'ring-blue-200'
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

const titleClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'text-green-900'
    case 'error': return 'text-red-900'
    case 'warning': return 'text-amber-900'
    case 'info': return 'text-blue-900'
    default: return 'text-gray-900'
  }
})

const focusRingClasses = computed(() => {
  switch (props.type) {
    case 'success': return 'focus:ring-green-500'
    case 'error': return 'focus:ring-red-500'
    case 'warning': return 'focus:ring-amber-500'
    case 'info': return 'focus:ring-blue-500'
    default: return 'focus:ring-gray-500'
  }
})
</script>
