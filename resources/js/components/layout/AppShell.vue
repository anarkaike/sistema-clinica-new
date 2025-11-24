<template>
  <div class="min-h-svh bg-[#f6f7fb] text-neutral-900">
    <div class="flex w-full h-svh">
      <Sidebar :items="menuItems" v-model:collapsed="collapsed" />
      <div class="flex-1 flex flex-col min-w-0">
        <HeaderBar
          :collapsed="collapsed"
          @toggle-sidebar="collapsed = !collapsed"
          :user="user"
          @logout="onLogout"
          @go-profile="onGoProfile"
          @go-settings="onGoSettings"
        />
        <main class="p-6 space-y-6 overflow-auto">
          <slot />
        </main>
        <footer class="px-6 py-3 text-xs text-neutral-500">2025 Demo Clinic</footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Sidebar from './Sidebar.vue'
import HeaderBar from './HeaderBar.vue'
import { usePage, router } from '@inertiajs/vue3'

const page = usePage()
const user = computed(() => page.props.auth?.user || { name: 'Usuário' })

const STORAGE_KEY = 'ui:sidebarCollapsed'
const initial = localStorage.getItem(STORAGE_KEY)
const collapsed = ref(initial ? JSON.parse(initial) : false)

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collapsed.value))
}

function onLogout() {
  router.post('/logout')
}

function onGoProfile() {
  router.visit('/profile')
}

function onGoSettings() {
  router.visit('/settings')
}

const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/dashboard' },
  { key: 'agenda', label: 'Agenda', icon: 'Calendar', href: '/agenda' },
  { key: 'comandas', label: 'Comandas', icon: 'ReceiptText', href: '/comandas' },
  { key: 'pacientes', label: 'Pacientes', icon: 'Users', href: '/pacientes' },
  {
    key: 'config', label: 'Configurações', icon: 'Settings', children: [
      { key: 'config-geral', label: 'Geral', href: '/settings' },
      { key: 'config-pacotes', label: 'Pacotes', href: '/settings/pacotes' },
      { key: 'config-proced', label: 'Procedimentos', href: '/settings/procedimentos' },
      { key: 'config-usuarios', label: 'Usuários', href: '/users' },
      { key: 'config-api', label: 'API Reference', href: '/settings/api' },
    ]
  }
]

persist()
</script>