<template>
  <div class="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700/50 mt-2 text-sm">
    <h4 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
      {{ $t('users.details.title', 'Detalhes do Usuário') }}
    </h4>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- ID & Status -->
      <div class="space-y-1">
        <label class="text-xs text-gray-400">ID</label>
        <div class="font-mono text-gray-700 dark:text-gray-300">#{{ user.id }}</div>
      </div>

      <!-- Data de Criação -->
      <div class="space-y-1">
        <label class="text-xs text-gray-400">{{ $t('common.created_at', 'Criado em') }}</label>
        <div class="text-gray-700 dark:text-gray-300">
          {{ formatDate(user.created_at) }}
        </div>
      </div>

      <!-- Perfil / Role -->
      <div class="space-y-1">
        <label class="text-xs text-gray-400">{{ $t('users.fields.role', 'Perfil') }}</label>
        <div>
          <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            {{ user.role || 'N/A' }}
          </span>
        </div>
      </div>

      <!-- Email -->
      <div class="space-y-1 col-span-1 md:col-span-2">
        <label class="text-xs text-gray-400">Email</label>
        <div class="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <span class="truncate">{{ user.email }}</span>
          <span v-if="user.email_verified_at" class="text-green-500" :title="$t('common.verified', 'Verificado')">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </span>
        </div>
      </div>

      <!-- Telefone -->
      <div class="space-y-1" v-if="user.phone">
        <label class="text-xs text-gray-400">{{ $t('users.fields.phone', 'Telefone') }}</label>
        <div class="text-gray-700 dark:text-gray-300">{{ user.phone }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const formatDate = (dateString) => {
  if (!dateString) return '-'
  return new Date(dateString).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
