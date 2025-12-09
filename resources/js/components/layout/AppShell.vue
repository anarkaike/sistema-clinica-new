<template>
  <div class="min-h-svh bg-neutral-50 text-neutral-900 dark:bg-slate-950 dark:text-neutral-100">
  <div class="flex w-full h-svh">
      <Sidebar :items="menuItems" v-model:collapsed="collapsed" @animating="sidebarAnimating = $event" @logout="onLogout" />
      <div v-if="(!collapsed || sidebarAnimating)" class="fixed inset-0 bg-black/40 md:hidden z-40" @click="collapsed = true"></div>
      <div :class="[contentBase, contentShift]">
        <HeaderBar
          :collapsed="collapsed"
          @toggle-sidebar="collapsed = !collapsed"
          :user="user"
          @logout="onLogout"
          @go-profile="onGoProfile"
          @go-settings="onGoSettings"
        />
        <main class="p-6 space-y-6 overflow-auto bg-neutral-50 dark:bg-slate-950">
          <slot />
        </main>
        <footer class="px-6 py-3 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
          <div>© 2025 Demo Clinic</div>
          <div class="inline-flex items-center gap-3">
            <button class="inline-flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200" @click="goComponents" aria-label="Componentes">
              <Icon name="Shapes" class="w-4 h-4" />
            </button>
            <button class="inline-flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200" @click="openDocs" aria-label="API Docs">
              <Icon name="Book" class="w-4 h-4" />
            </button>
            <button class="inline-flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200" @click="goThemeBuilder" aria-label="Theme Builder">
              <Icon name="Palette" class="w-4 h-4" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Sidebar from './Sidebar.vue'
import HeaderBar from './HeaderBar.vue'
import Icon from '../ui/Icon.vue'
import { usePage, router } from '@inertiajs/vue3'

const page = usePage()
const user = computed(() => page.props.auth?.user || { name: 'Usuário' })

const STORAGE_KEY = 'ui:sidebarCollapsed'
const initial = localStorage.getItem(STORAGE_KEY)
const collapsed = ref(initial ? JSON.parse(initial) : false)
watch(collapsed, v => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)))

const sidebarAnimating = ref(false)
const contentBase = 'flex-1 flex flex-col min-w-0'
const contentShift = computed(() => ((!collapsed.value || sidebarAnimating.value) ? 'ml-16 md:ml-0' : 'md:ml-0'))

function onLogout() {
  router.post('/logout')
}

function onGoProfile() {
  router.visit('/profile')
}

function onGoSettings() {
  router.visit('/settings')
}

function openDocs() {
  if (typeof window !== 'undefined') window.open('/api/v1/docs/ui', '_blank')
}

function goComponents(){
  router.visit('/componentes')
}

function goThemeBuilder(){
  router.visit('/theme-builder')
}

const menuItems = [
  {
    key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', children: [
      { key: 'dash-geral', label: 'Geral', href: '/dashboard', icon: 'Home' },
      { key: 'dash-v2', label: 'Dashboard V2', href: '/dashboard-v2', icon: 'LayoutDashboard' },
      { key: 'dash-metricas', label: 'Métricas Operacionais', href: '/metricas', icon: 'LineChart' },
      { key: 'dash-financeiro', label: 'Financeiro', href: '/financeiro', icon: 'DollarSign' },
      { key: 'dash-relatorios', label: 'Relatórios', href: '/relatorios', icon: 'BarChart3' },
      { key: 'dash-experiencia', label: 'Experiência do Paciente', href: '/experiencia', icon: 'Heart' },
    ]
  },
  { key: 'agenda', label: 'Agenda', icon: 'Calendar', href: '/agenda' },
  { key: 'comandas', label: 'Comandas', icon: 'ReceiptText', href: '/comandas' },
  { key: 'pacientes', label: 'Pacientes', icon: 'Users', href: '/pacientes' },
  {
    key: 'config', label: 'Configurações', icon: 'Settings', children: [
      { key: 'config-geral', label: 'Geral', href: '/settings', icon: 'Settings' },
      { key: 'config-pacotes', label: 'Pacotes', href: '/settings/pacotes', icon: 'Package' },
      { key: 'config-proced', label: 'Procedimentos', href: '/settings/procedimentos', icon: 'Scissors' },
      { key: 'config-servicos', label: 'Serviços', href: '/services', icon: 'Stethoscope' },
      { key: 'config-usuarios', label: 'Usuários', href: '/users', icon: 'Users' },
      { key: 'config-api', label: 'API Reference', href: '/settings/api', icon: 'Book' },
    ]
  }
]

</script>
