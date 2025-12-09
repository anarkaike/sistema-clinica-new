<template>
  <Menu as="div" class="relative">
    <MenuButton class="h-9 w-9 rounded-full bg-neutral-200 text-neutral-700 dark:bg-slate-800 dark:text-slate-950 flex items-center justify-center">
      <span class="text-sm font-medium">{{ initials }}</span>
    </MenuButton>
    <MenuItems class="absolute right-0 mt-2 w-64 rounded-md bg-white shadow border border-neutral-200 overflow-hidden">
      <div class="px-3 py-3">
        <div class="text-sm font-medium">{{ user?.name || 'Usuário' }}</div>
        <div class="text-xs text-neutral-500">{{ user?.email || '—' }}</div>
        <div class="text-xs text-neutral-500 mt-1">Demo Clinic</div>
      </div>
      <div class="border-t border-neutral-100">
        <MenuItem v-slot="{ active }">
          <button @click="$emit('go-profile')" :class="['w-full text-left px-3 py-2 text-sm', active ? 'bg-neutral-100' : '']">Perfil</button>
        </MenuItem>
        <MenuItem v-slot="{ active }">
          <button @click="$emit('go-settings')" :class="['w-full text-left px-3 py-2 text-sm', active ? 'bg-neutral-100' : '']">Configurações</button>
        </MenuItem>
        <MenuItem v-slot="{ active }">
          <button @click="$emit('logout')" :class="['w-full text-left px-3 py-2 text-sm text-red-600', active ? 'bg-neutral-100' : '']">Sair</button>
        </MenuItem>
      </div>
    </MenuItems>
  </Menu>
</template>

<script setup>
import { computed } from 'vue'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
const props = defineProps({ user: Object })
const initials = computed(() => {
  const n = (typeof props.user?.name === 'string' ? props.user.name : 'Usuário').trim()
  const parts = n.split(' ')
  const a = (parts[0]?.[0] || 'U') + (parts[1]?.[0] || '')
  return a.toUpperCase()
})
</script>
