<template>
<div class="min-h-svh w-full bg-neutral-50 text-neutral-900 dark:bg-slate-950 dark:text-neutral-100">
  <div class="flex !w-full min-h-svh">
    <Sidebar :items="menuItems" v-model:collapsed="collapsed" @logout="onLogout" />
    <div v-if="!collapsed" class="fixed inset-0 bg-black/40 md:hidden z-40" @click="collapsed = true"></div>
    <div :class="[contentBase, contentShift]">
      <HeaderBar
        class="fixed top-0 right-0 z-40"
        :style="headerBarStyle"
        :collapsed="collapsed"
        @toggle-sidebar="collapsed = !collapsed"
        :user="user"
        @logout="onLogout"
        @go-profile="onGoProfile"
        @go-settings="onGoSettings"
        :title-icon="titleIcon"
        :title="title"
        :subtitle="subtitle"
      />

      <main
        class="flex flex-col pr-1.5 flex-1 !w-[100%] min-h-0 py-1 md:py-2 pl-0 md:pl-0 space-y-2 overflow-y-auto overflow-x-hidden bg-neutral-50 dark:bg-slate-950"
        :style="mainStyle" style="touch-action: pan-y; -webkit-overflow-scrolling: touch;"
      >
        <PageHeader
          class="!fixed !z-10 backdrop-blur-[8px] !px-5 !px-2 !mb-1 !py-2 bg-neutral-50/60 dark:bg-slate-950/60 border-b border-neutral-200 dark:border-slate-800"
          :style="pageHeaderStyle" :mobileMenuInfo="props.layoutDensity" :title="titlePage || title" :subtitle="subtitlePage || subtitle"
        >
          <template #actions>
            <slot name="header-actions" />
          </template>
        </PageHeader>
        <div :class="bodyContentClass" class="grid !pb-[60px] grid-cols-12 relative w-full mt-[98px] md:mt-[74px] pt-1 md:pt-2 px-0 md:px-2 mt-2 !mb-5 !space-y-2 !md:space-y-2 gap-2 md:gap-2 text-left">
          <slot />
          <slot name="body-content" />
          <BusinessInfoBar class="col-span-12" />
        </div>
      </main>

      <FooterBar
        :style="footerStyle"
        :actions="_footerActions"
        :infos="resolvedFooterInfos"
        :text-short="resolvedFooterText"
      >
        <template v-if="hasFooterContentSlot" #footer-content>
          <slot name="footer-content" />
        </template>
        <template #footer-actions><slot name="footer-actions" /></template>
      </FooterBar>

      <AppGlobalModal />
      <StackedModalManager />
    </div>
  </div>
</div>
</template>

<script setup>
import { logger } from '@/utils/logger'
import { ref, computed, watch, onMounted, onUnmounted, useSlots } from 'vue'
import Sidebar from './Sidebar.vue'
import HeaderBar from './HeaderBar.vue'
import Icon from '../ui/Icon.vue'
import { usePage, router } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'
import PageHeader from '../layout/PageHeader.vue'
import FooterBar from '@components/layout/FooterBar.vue'
import AppGlobalModal from '@/components/ui/AppGlobalModal.vue'
import StackedModalManager from '@/components/ui/StackedModalManager.vue'
import { useChangelog } from '@composables/useChangelog'
import BusinessInfoBar from '@/modules/auth/components/BusinessInfoBar.vue'
import { getActivePinia } from 'pinia'
import { useAuthStore } from '@stores/auth'

const page = usePage()
const { t } = useI18n()
const user = computed(() => page?.props?.auth?.user || { name: t('common.user') })
const { checkAndOpenIfNeeded } = useChangelog()
const pinia = getActivePinia()
const authStore = pinia ? useAuthStore() : null

function goAction(action) {
  if (action.href) router.visit(action.href)
}

const props = defineProps({
  titleIcon:    { type: String, default: '' },
  title:        { type: String, default: '' },
  subtitle:     { type: String, default: '' },
  titlePage:        { type: String, default: '' },
  subtitlePage:     { type: String, default: '' },
  footerInfos:  { type: Array, default: () => []},
  footerActions: {
    type: Array,
    default: () => []
  },
  useGridLayout: { type: Boolean, default: false },
  layoutDensity: { type: String, default: 'normal' }, // 'compact' | 'normal' | 'spacious'
  contentClass: { type: Object, default: null }
})
const defaultActions = ref([
  { label: t('menu.components'), value: 'components', icon: 'Shapes', href: '/componentes'},
  { label: t('menu.apiDocs'), value: 'api-docs', icon: 'Book', href: '/api/v1/docs/ui'},
  { label: t('menu.themeBuilder'), value: 'theme-builder', icon: 'Palette', href: '/theme-builder'},
  // Changelog agora é renderizado diretamente no FooterBar, não precisa estar aqui
])

const _footerActions = computed(() => props.footerActions.length ? [...defaultActions.value, ...props.footerActions] : defaultActions.value)

const defaultFooterInfos = computed(() => {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : ''
  if (/^\/dashboard/.test(currentPath) || /^\/relatorios/.test(currentPath) || /^\/metricas/.test(currentPath)) {
    return [
      { label: '200 agendamentos', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-50' } },
      { label: '150 confirmados', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: '45 no-show', value: 'appointment_no_show', props: { class: '!text-amber-500 !bg-amber-50' } },
    ]
  }
  if (/^\/agenda/.test(currentPath) || /^\/comandas/.test(currentPath) || /^\/pacientes/.test(currentPath)) {
    return [
      { label: '32 em andamento', value: 'flow_active', props: { class: '!text-indigo-500 !bg-indigo-50' } },
      { label: '18 completados', value: 'flow_done', props: { class: '!text-emerald-500 !bg-emerald-50' } },
      { label: '4 pendentes', value: 'flow_pending', props: { class: '!text-orange-500 !bg-orange-50' } },
    ]
  }
  if (/^\/documentos/.test(currentPath) || /^\/configuracoes/.test(currentPath) || /^\/procedimentos/.test(currentPath)) {
    return [
      { label: '12 rascunhos', value: 'docs_draft', props: { class: '!text-slate-500 !bg-slate-50' } },
      { label: '5 publicados', value: 'docs_live', props: { class: '!text-teal-500 !bg-teal-50' } },
      { label: '2 revisões', value: 'docs_review', props: { class: '!text-purple-500 !bg-purple-50' } },
    ]
  }
  if (/^\/profile/.test(currentPath)) {
    return [
      { label: 'Usuário: Demo Admin', value: 'profile_user', props: { class: '!text-violet-500 !bg-violet-50' } },
      { label: 'Plano: Trial', value: 'profile_plan', props: { class: '!text-pink-500 !bg-pink-50' } },
      { label: 'Sessão: ativa', value: 'profile_session', props: { class: '!text-emerald-500 !bg-emerald-50' } },
    ]
  }
  return [
    { label: 'Ambiente Demo', value: 'env_demo', props: { class: '!text-neutral-600 !bg-neutral-100' } },
    { label: 'Status: Estável', value: 'env_status', props: { class: '!text-green-600 !bg-green-50' } },
  ]
})

const defaultFooterText = computed(() => {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : ''
  if (/^\/dashboard/.test(currentPath) || /^\/relatorios/.test(currentPath) || /^\/metricas/.test(currentPath)) {
    return 'Base demonstrativa · Última atualização às 09:00'
  }
  if (/^\/agenda/.test(currentPath) || /^\/comandas/.test(currentPath) || /^\/pacientes/.test(currentPath)) {
    return 'Fluxo operacional em modo sandbox'
  }
  if (/^\/documentos/.test(currentPath) || /^\/configuracoes/.test(currentPath) || /^\/procedimentos/.test(currentPath)) {
    return 'Ambiente de configuração seguro · Dados fictícios'
  }
  if (/^\/profile/.test(currentPath)) {
    return 'Informações fictícias para navegação UI'
  }
  return 'Conteúdo ilustrativo · Nenhum dado real carregado'
})

const resolvedFooterInfos = computed(() => {
  if (props.footerInfos && props.footerInfos.length) return props.footerInfos
  return defaultFooterInfos.value
})

const slots = useSlots()
const hasFooterContentSlot = computed(() => typeof slots['footer-content'] === 'function')
const resolvedFooterText = computed(() => hasFooterContentSlot.value ? '' : defaultFooterText.value)


const STORAGE_KEY = 'ui:sidebarCollapsed'
const initialRaw = localStorage.getItem(STORAGE_KEY)
const isMobileViewport = typeof window !== 'undefined' ? (window.innerWidth < 768) : false
const collapsed = ref(initialRaw ? JSON.parse(initialRaw) : (isMobileViewport ? true : false))
watch(collapsed, v => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)))

let _handleResize = null
const isDesktop = ref(false)
onMounted(() => {
  _handleResize = () => {
    try {
      const w = window.innerWidth
      const mobile = w < 768
      isDesktop.value = w >= 768
      if (mobile) collapsed.value = true
    } catch {}
  }
  window.addEventListener('resize', _handleResize)
  _handleResize()

  // Verifica changelog automaticamente ao carregar a página
  // Só verifica uma vez por sessão para evitar múltiplas verificações
  if (user.value && user.value.id) {
    const hasCheckedChangelog = sessionStorage.getItem('changelog_checked')
    const checkTimestamp = sessionStorage.getItem('changelog_check_timestamp')
    const now = Date.now()

    // Só verifica se nunca verificou ou se passou mais de 5 minutos desde a última verificação
    const shouldCheck = !hasCheckedChangelog ||
                       !checkTimestamp ||
                       (now - parseInt(checkTimestamp, 10)) > 300000 // 5 minutos

    if (shouldCheck) {
      checkAndOpenIfNeeded().then(() => {
        // Marca que já verificou nesta sessão
        sessionStorage.setItem('changelog_checked', 'true')
        sessionStorage.setItem('changelog_check_timestamp', now.toString())
      })
    } else {
      logger.log('[Changelog] Verificação recente detectada, pulando verificação automática')
    }
  }
})

onUnmounted(() => {
  try { if (_handleResize) window.removeEventListener('resize', _handleResize) } catch {}
})

const contentBase = 'flex-1 flex flex-col p-1 pr-1 w-[calc(100%-4rem)] min-w-0 min-h-0 relative'
const contentShift = computed(() => {
  if (!isDesktop.value) return 'ml-18'
  return collapsed.value ? 'md:ml-1' : 'md:ml-1'
})

const contentClass = ref({
  compact: { class: 'grid grid-cols-12 gap-3' },
  normal: { class: 'grid grid-cols-12 gap-4' },
  spacious: { class: 'grid grid-cols-12 gap-6' }
})

const bodyContentClass = computed(() => {
  if (!props.useGridLayout) return 'space-y-0 text-left'
  const density = props.layoutDensity || 'normal'
  const presets = props.contentClass || contentClass.value
  const preset = presets[density]
  return preset?.class || 'grid grid-cols-12 gap-4'
})

const footerStyle = computed(() => {
  if (!isDesktop.value) return { left: '4rem' }
  const leftRem = collapsed.value ? 4 : 16
  return { left: `${leftRem}rem` }
})

const pageHeaderStyle = computed(() => {
  const topPx = 57
  if (!isDesktop.value) return { position: 'fixed', top: `${topPx}px`, left: '4rem', right: '0' }
  const leftRem = collapsed.value ? 4 : 16
  return { position: 'fixed', top: `${topPx}px`, left: `${leftRem}rem`, right: '0' }
})

const pageHeaderSpacerStyle = computed(() => ({ height: '70px' }))
const headerBarStyle = computed(() => {
  if (!isDesktop.value) return { position: 'fixed', top: '0px', left: '4rem', right: '0' }
  const leftRem = collapsed.value ? 4 : 16
  return { position: 'fixed', top: '0px', left: `${leftRem}rem`, right: '0' }
})
const bodyPositionStyle = computed(() => {
  if (!isDesktop.value) return { left: '0', right: '0' }
  return { left: '0', right: '0' }
})
const mainStyle = computed(() => ({ paddingTop: isDesktop.value ? '57px' : '62px' }))

async function onLogout() {
  if (authStore?.logout) {
    try {
      await authStore.logout()
      return
    } catch (error) {
      logger.error('[AppShell] logout via store failed, falling back to Inertia logout', error)
    }
  }
  router.post('/logout')
}

function onGoProfile() {
  router.visit('/profile')
}

function onGoSettings() {
  router.visit('/configuracoes')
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

const menuItems = computed(() => [
  {
    key: 'dashboard', label: t('menu.dashboard'), icon: 'LayoutDashboard', children: [
      { key: 'dash-geral', label: t('menu.general'), href: '/dashboard', icon: 'Home' },
      { key: 'dash-v2', label: t('menu.dashboardV2'), href: '/dashboard-v2', icon: 'LayoutDashboard' },
      { key: 'dash-metricas', label: t('menu.metrics'), href: '/metricas', icon: 'LineChart' },
      { key: 'dash-financeiro', label: t('menu.finance'), href: '/financeiro', icon: 'DollarSign' },
      { key: 'dash-relatorios', label: t('menu.reports'), href: '/relatorios', icon: 'BarChart3' },
      { key: 'dash-experiencia', label: t('menu.patientExperience'), href: '/experiencia', icon: 'Heart' },
    ]
  },
  { key: 'agenda', label: t('menu.agenda'), icon: 'Calendar', href: '/agenda' },
  { key: 'agendamentos', label: t('menu.appointments'), icon: 'CalendarCheck', href: '/agendamentos' },
  { key: 'comandas', label: t('menu.orders'), icon: 'ReceiptText', href: '/comandas' },
  { key: 'pacientes', label: t('menu.patients'), icon: 'Users', href: '/pacientes' },
  { key: 'documentos', label: t('menu.docs'), icon: 'FileText', href: '/documentos' },
  {
    key: 'config', label: t('menu.settings'), icon: 'Settings', children: [
      { key: 'config-geral', label: t('menu.settingsGeneral'), href: '/configuracoes', icon: 'Settings' },
      { key: 'services', label: t('menu.settingsProcedures'), href: '/procedimentos', icon: 'Scissors' },
      { key: 'service-packages', label: t('menu.servicePackages'), href: '/pacotes-de-procedimentos', icon: 'CreditCard' },
      { key: 'users', label: t('menu.settingsUsers'), href: '/users', icon: 'Users' },
    ]
  }
])
</script>
