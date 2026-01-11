<template>
  <AppShell
    title-icon="UserRound"
    :title="t('profile.title')"
    :subtitle="t('profile.subtitle')"
    :useGridLayout="true"
    :layoutDensity="layoutDensity.density"
  >
    <template #header-actions>
      <TooltipInfo v-bind="tooltip('refreshButton')" placement="bottomRight">
        <GlobalButton
          size="sm"
          color="neutral"
          appearance="soft"
          icon="RefreshCw"
          :loading="loadingContext"
          :label="t('profile.session.refresh')"
          @click="refreshContext"
        />
      </TooltipInfo>
    </template>

    <template #body-content>
      <div class="col-span-12 xl:col-span-4 space-y-3">
        <Card :title="t('profile.overview.title')" appearance="solid" variant="violet">
          <div class="flex flex-col gap-4 profile-overview-card">
            <div class="flex items-center gap-4">
              <div class="h-16 w-16 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-2xl font-semibold">
                {{ userInitials }}
              </div>
              <div class="min-w-0 space-y-1">
                <div class="profile-overview-card__name">
                  <span class="profile-overview-card__name-text">
                    {{ displayName }}<template v-if="showSpecialtyInName"> — {{ specialtyLabel }}</template>
                  </span>
                </div>
                <p class="text-sm text-white/80 truncate">{{ displayEmail }}</p>
                <div class="flex flex-wrap gap-1 mt-2">
                  <TooltipInfo v-bind="tooltip('overviewRole')">
                    <span class="badge badge--role">
                      {{ roleBadgeText }}
                    </span>
                  </TooltipInfo>
                  <TooltipInfo v-if="membershipStatus" v-bind="tooltip('overviewStatus')">
                    <span class="badge badge--green">
                      {{ membershipStatus }}
                    </span>
                  </TooltipInfo>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 text-sm">
              <TooltipInfo v-bind="tooltip('overviewLastAccess')" :block="true">
                <div class="info-line">
                  <span class="info-line__label">{{ t('profile.overview.lastAccess') }}</span>
                  <span class="info-line__value">{{ lastAccessLabel }}</span>
                </div>
              </TooltipInfo>
              <TooltipInfo v-bind="tooltip('overviewMemberSince')" :block="true">
                <div class="info-line">
                  <span class="info-line__label">{{ t('profile.overview.memberSince') }}</span>
                  <span class="info-line__value">{{ membershipSinceLabel }}</span>
                </div>
              </TooltipInfo>
              <TooltipInfo v-bind="tooltip('overviewCurrentPlan')" :block="true">
                <div class="info-line">
                  <span class="info-line__label">{{ t('profile.overview.currentPlan') }}</span>
                  <span class="info-line__value">{{ currentPlanLabel }}</span>
                </div>
              </TooltipInfo>
              <TooltipInfo v-bind="tooltip('overviewBusiness')" :block="true">
                <div class="info-line">
                  <span class="info-line__label">{{ t('profile.overview.currentBusiness') }}</span>
                  <span class="info-line__value truncate">{{ businessName }}</span>
                </div>
              </TooltipInfo>
            </div>
          </div>
        </Card>

        <Card :title="t('profile.session.title')" :subtitle="sessionSubtitle">
          <div class="space-y-4">
            <div class="grid grid-cols-1 gap-3">
              <TooltipInfo v-bind="tooltip('sessionBusiness')" :block="true">
                <div class="session-card">
                  <Icon name="Building2" class="w-4 h-4 text-blue-500" />
                  <div>
                    <p class="text-xs text-neutral-500">{{ t('profile.session.business') }}</p>
                    <p class="text-sm font-medium">{{ businessName }}</p>
                    <p class="text-xs text-neutral-400">{{ businessSlug }}</p>
                  </div>
                </div>
              </TooltipInfo>
              <TooltipInfo v-if="businessUnitName" v-bind="tooltip('sessionUnit')" :block="true">
                <div class="session-card">
                  <Icon name="Store" class="w-4 h-4 text-amber-500" />
                  <div>
                    <p class="text-xs text-neutral-500">{{ t('profile.session.unit') }}</p>
                    <p class="text-sm font-medium">{{ businessUnitName }}</p>
                    <p class="text-xs text-neutral-400">{{ businessUnitTimezone }}</p>
                  </div>
                </div>
              </TooltipInfo>
              <TooltipInfo v-bind="tooltip('sessionPermissions')" :block="true">
                <div class="session-card">
                  <Icon name="ShieldCheck" class="w-4 h-4 text-emerald-500" />
                  <div>
                    <p class="text-xs text-neutral-500">{{ t('profile.session.permissions') }}</p>
                    <p class="text-sm font-medium capitalize">{{ roleLabel }}</p>
                    <p class="text-xs text-neutral-400">{{ t('profile.session.statusLabel', { status: membershipStatus || 'active' }) }}</p>
                  </div>
                </div>
              </TooltipInfo>
            </div>
            <div class="flex items-center justify-between text-xs text-neutral-500">
              <span>{{ t('profile.session.lastSync', { date: lastSyncLabel }) }}</span>
              <TooltipInfo v-bind="tooltip('forceRefresh')">
                <button class="text-xs font-semibold text-violet-600 hover:underline" @click="refreshContext">
                  {{ t('profile.session.forceRefresh') }}
                </button>
              </TooltipInfo>
            </div>
          </div>
        </Card>

        <Card :title="t('profile.security.title')" header-icon="Lock" appearance="soft" variant="slate">
          <div class="space-y-4 text-sm">
            <div class="info-line info-line--stacked">
              <span class="info-line__label">{{ t('profile.security.lastPasswordChange') }}</span>
              <span class="info-line__value">{{ lastPasswordChangeLabel }}</span>
            </div>
            <div class="info-line info-line--stacked">
              <span class="info-line__label">{{ t('profile.security.activeSessions') }}</span>
              <span class="info-line__value">{{ activeSessionsLabel }}</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <TooltipInfo v-bind="tooltip('changePassword')">
                <GlobalButton
                  size="sm"
                  color="violet"
                  icon="KeyRound"
                  appearance="soft"
                  :label="t('profile.security.changePassword')"
                  @click="goToPasswordPage"
                />
              </TooltipInfo>
              <TooltipInfo v-bind="tooltip('revokeSessions')">
                <GlobalButton
                  size="sm"
                  color="neutral"
                  appearance="ghost"
                  icon="ShieldOff"
                  :label="t('profile.security.revokeSessions')"
                  @click="revokeSessions"
                />
              </TooltipInfo>
            </div>
          </div>
        </Card>
      </div>

      <div class="col-span-12 xl:col-span-8 space-y-3">
        <Card :title="t('profile.preferences.title')" :subtitle="t('profile.preferences.subtitle')">
          <div class="space-y-6">
            <div>
              <p class="text-xs text-neutral-500 mb-2">{{ t('profile.preferences.appearanceLabel') }}</p>
              <div class="appearance-segmented">
                <button
                  v-for="mode in appearanceOptions"
                  :key="mode"
                  class="appearance-segmented__button"
                  :class="{ 'appearance-segmented__button--active': appearance === mode }"
                  @click="setAppearance(mode)"
                >
                  {{ t(`profile.preferences.appearance.options.${mode}`) }}
                </button>
              </div>
            </div>

            <div>
              <p class="text-xs text-neutral-500 mb-3">{{ t('profile.preferences.densityLabel') }}</p>
              <DensitySegmentedButtons />
            </div>

            <!-- Exemplos de teste do novo FieldChoice segmented -->
            <div>
              <p class="text-xs text-neutral-500 mb-2">Teste: Segmented Single Selection (com ícones)</p>
              <FormField
                id="test-segmented-single"
                label="Opções Únicas"
                type="segmented"
                :multiple="false"
                :options="[
                  { value: 'option1', label: 'Compacto', icon: 'Minimize' },
                  { value: 'option2', label: 'Normal', icon: 'Maximize' },
                  { value: 'option3', label: 'Expandido', icon: 'Expand' }
                ]"
                v-model:value="testSegmentedSingle"
              />
            </div>

            <div>
              <p class="text-xs text-neutral-500 mb-2">Teste: Segmented Multiple Selection (com ícones)</p>
              <FormField
                id="test-segmented-multiple"
                label="Opções Múltiplas"
                type="segmented"
                :multiple="true"
                :options="[
                  { value: 'multi1', label: 'Notificações', icon: 'Bell' },
                  { value: 'multi2', label: 'Email', icon: 'Mail' },
                  { value: 'multi3', label: 'SMS', icon: 'MessageSquare' },
                  { value: 'multi4', label: 'Push', icon: 'Smartphone' }
                ]"
                v-model:value="testSegmentedMultiple"
              />
            </div>

            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div class="flex-1">
                <p class="text-xs text-neutral-500 mb-1">{{ t('profile.preferences.localeLabel') }}</p>
                <TooltipInfo v-bind="tooltip('localeSelect')" :block="true" placement="bottom">
                  <a-select
                    v-model:value="localeValue"
                    :options="localeOptions"
                    style="min-width: 220px"
                    :dropdown-match-select-width="false"
                  />
                </TooltipInfo>
              </div>
              <div class="text-xs text-neutral-400 md:text-right">
                {{ t('profile.preferences.localeHint') }}
              </div>
            </div>
          </div>
        </Card>

        <Card :title="t('profile.notifications.title')" :subtitle="t('profile.notifications.subtitle')">
          <div class="space-y-4">
            <div
              class="flex items-start justify-between gap-3"
              v-for="pref in notificationList"
              :key="pref.key"
            >
              <div>
                <p class="text-sm font-medium">{{ pref.label }}</p>
                <p class="text-xs text-neutral-500">{{ pref.description }}</p>
              </div>
              <TooltipInfo v-bind="tooltip(`notifications.${pref.key}`)">
                <ToggleSwitch
                  :model-value="notificationPrefs[pref.key]"
                  @update:model-value="value => updateNotification(pref.key, value)"
                />
              </TooltipInfo>
            </div>
          </div>
        </Card>

        <Card :title="t('profile.integrations.title')" :subtitle="t('profile.integrations.subtitle')" header-icon="PlugZap">
          <div class="space-y-4">
            <div class="integration-item" v-for="integration in integrationList" :key="integration.name">
              <div>
                <p class="text-sm font-semibold">{{ integration.name }}</p>
                <p class="text-xs text-neutral-500">{{ integration.description }}</p>
                <p class="text-[11px] mt-1 font-mono text-neutral-500 break-all" v-if="integration.token">
                  {{ integration.token }}
                </p>
              </div>
              <GlobalButton
                size="xs"
                color="neutral"
                appearance="ghost"
                icon="Copy"
                @click="copyToken(integration.token)"
                :label="t('profile.integrations.copyToken')"
              />
            </div>
            <div class="rounded-md border border-dashed border-neutral-200 p-3 text-center text-xs text-neutral-500">
              {{ t('profile.integrations.emptyState') }}
            </div>
          </div>
        </Card>
      </div>
    </template>
  </AppShell>
</template>

<script setup>
import { computed, ref, reactive, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePage } from '@inertiajs/vue3'
import { getActivePinia } from 'pinia'
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import Icon from '@components/ui/Icon.vue'
import TooltipInfo from '@components/ui/TooltipInfo.vue'
import { useDensityProvider } from '@composables/layoutDensity'
import { useAuthStore } from '@stores/auth'
import { useThemeStore } from '@stores/theme'
import { useLocaleStore } from '@stores/locale'
import { getSessionContext } from '@/modules/auth/data/api'
import DensitySegmentedButtons from '@components/ui/density/DensitySegmentedButtons.vue'
import FormField from '@components/forms/FormField.vue'

const { t } = useI18n()
const page = usePage()
const layoutDensity = useDensityProvider('ui:profileLayoutDensity', 'auto')

const pinia = getActivePinia()
const authStore = pinia ? useAuthStore() : null
const themeStore = pinia ? useThemeStore() : null
const localeStore = pinia ? useLocaleStore() : null

const loadingContext = ref(false)
const context = ref({})
const lastSyncedAt = ref(null)

// Variáveis de teste para os novos campos segmented
const testSegmentedSingle = ref('option2')
const testSegmentedMultiple = ref(['multi1', 'multi3'])

const PREFS_KEY = 'profile:notificationPrefs'
const notificationPrefs = reactive(loadNotificationPrefs())

function loadNotificationPrefs() {
  try {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(PREFS_KEY) : null
    if (saved) return JSON.parse(saved)
  } catch {}
  return {
    security: true,
    product: true,
    reminders: false,
    marketing: false
  }
}

watch(
  () => ({ ...notificationPrefs }),
  (val) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem(PREFS_KEY, JSON.stringify(val))
      }
    } catch {}
  },
  { deep: true }
)

const sessionUser = computed(() => context.value?.user || authStore?.user || page?.props?.auth?.user || {})
const membership = computed(() => context.value?.membership || authStore?.membership || null)
const business = computed(() => context.value?.business || authStore?.business || null)
const businessUnit = computed(() => context.value?.business_unit || authStore?.businessUnit || null)

const displayName = computed(() => sessionUser.value?.name || t('common.user'))
const displayEmail = computed(() => sessionUser.value?.email || '—')
const userInitials = computed(() => {
  const parts = displayName.value.split(' ')
  return (parts[0]?.[0] || 'U').concat(parts[1]?.[0] || '').toUpperCase()
})

const roleLabel = computed(() => membership.value?.role || t('profile.overview.roleFallback'))
const specialtyLabel = computed(() => {
  const stars = membership.value?.specialization || membership.value?.specialty || membership.value?.meta?.specialty
  return stars || ''
})
const showSpecialtyInName = computed(() => membership.value?.role === 'professional' && !!specialtyLabel.value)
const roleBadgeText = computed(() => {
  if (membership.value?.role === 'professional' && specialtyLabel.value) {
    return `${roleLabel.value} — ${specialtyLabel.value}`
  }
  return roleLabel.value
})
const membershipStatus = computed(() => membership.value?.status || 'active')
const businessName = computed(() => business.value?.name || t('profile.session.unknownBusiness'))
const businessSlug = computed(() => business.value?.slug || business.value?.domain || '—')
const businessUnitName = computed(() => businessUnit.value?.name || '')
const businessUnitTimezone = computed(() => businessUnit.value?.timezone || '')
const currentPlanLabel = computed(() => business.value?.plan?.name || t('profile.overview.trialPlan'))

const lastAccessLabel = computed(() => formatDateTime(authStore?.expiresAt))
const membershipSinceLabel = computed(() => formatDateTime(membership.value?.created_at))
const lastSyncLabel = computed(() => (lastSyncedAt.value ? formatDateTime(lastSyncedAt.value) : t('profile.session.neverSynced')))
const lastPasswordChangeLabel = computed(() => formatDateTime(sessionUser.value?.password_changed_at))
const activeSessionsLabel = computed(() => t('profile.security.activeSessionsDescription'))

const appearanceOptions = ['system', 'light', 'dark']
const appearance = computed(() => themeStore?.appearance || 'system')
function setAppearance(mode) {
  if (themeStore) themeStore.setAppearance(mode)
}

const localeValue = computed({
  get: () => (localeStore ? localeStore.current : 'pt-BR'),
  set: (value) => {
    if (localeStore) localeStore.setLocale(value)
  }
})
const localeOptions = computed(() =>
  (localeStore?.availableLocales || []).map(loc => ({ value: loc.code, label: loc.name }))
)

const notificationList = computed(() => [
  {
    key: 'security',
    label: t('profile.notifications.items.security'),
    description: t('profile.notifications.items.securityDesc')
  },
  {
    key: 'product',
    label: t('profile.notifications.items.product'),
    description: t('profile.notifications.items.productDesc')
  },
  {
    key: 'reminders',
    label: t('profile.notifications.items.reminders'),
    description: t('profile.notifications.items.remindersDesc')
  },
  {
    key: 'marketing',
    label: t('profile.notifications.items.marketing'),
    description: t('profile.notifications.items.marketingDesc')
  }
])

function tooltip(key) {
  return {
    title: t(`profile.tooltips.${key}.title`),
    description: t(`profile.tooltips.${key}.description`)
  }
}
const integrationList = computed(() => [
  {
    name: 'GraphQL Personal Token',
    description: t('profile.integrations.graphqlDesc'),
    token: 'pk_live_98XX-****-****-SYS'
  },
  {
    name: 'Webhook Signing Key',
    description: t('profile.integrations.webhookDesc'),
    token: 'whsec_9f1c****'
  }
])

const sessionSubtitle = computed(() => {
  if (!business.value) return t('profile.session.subtitleEmpty')
  return businessSlug.value
})

function updateNotification(key, value) {
  notificationPrefs[key] = value
}

function formatDateTime(value) {
  if (!value) return t('profile.labels.notAvailable')
  try {
    const date = typeof value === 'number' ? new Date(value) : new Date(String(value))
    return date.toLocaleString()
  } catch {
    return t('profile.labels.notAvailable')
  }
}

async function refreshContext() {
  if (!authStore?.isAuthenticated) return
  loadingContext.value = true
  try {
    const businessId = Number(authStore?.business?.business_id ?? sessionUser.value?.business_id ?? 0) || undefined
    const result = await getSessionContext(businessId)
    if (result) {
      context.value = result
      lastSyncedAt.value = new Date().toISOString()
    }
  } catch (error) {
    console.error('[Profile] Failed to fetch context', error)
  } finally {
    loadingContext.value = false
  }
}

function goToPasswordPage() {
  if (typeof window !== 'undefined') {
    window.location.href = '/configuracoes?tab=geral#security'
  }
}

function revokeSessions() {
  console.info('[Profile] revokeSessions requested')
}

function copyToken(token) {
  if (!token || typeof window === 'undefined') return
  navigator.clipboard?.writeText?.(token)
}

const pageAuthWatcher = computed(() => page?.props?.auth?.user)
watch(pageAuthWatcher, () => {
  refreshContext()
})

onMounted(() => {
  refreshContext()
})
</script>

<style scoped>
@reference '../../../css/tailwind.css';

.badge {
  @apply px-2 py-0.5 rounded-full text-[11px] font-medium border border-transparent;
}
.badge--outline {
  @apply border-violet-200 text-violet-600 bg-violet-50;
}
.badge--role {
  border: 1px solid rgba(226, 232, 240, 1);
  background-color: #ffffff;
  color: #5b21b6;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(91, 33, 182, 0.15);
}
.badge--green {
  @apply border-emerald-200 text-emerald-700 bg-emerald-50;
}
.profile-overview-card {
  @apply text-white;
}
.profile-overview-card .info-line__label {
  @apply text-[11px] tracking-wide uppercase text-white/60;
}
.profile-overview-card .info-line__value {
  @apply text-sm font-semibold text-white;
}
.profile-overview-card .badge--outline {
  @apply border-white/30 text-white bg-white/10;
}
.profile-overview-card .badge--green {
  @apply border-emerald-200/50 text-emerald-50 bg-emerald-600/70;
}
.profile-overview-card__name {
  display: inline-flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 999px;
  padding: 0.25rem 0.85rem;
  max-width: 100%;
}
.profile-overview-card__name-text {
  font-weight: 600;
  color: #5b21b6;
  font-size: 1.05rem;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.info-line {
  @apply flex flex-col;
}
.info-line__label {
  @apply text-xs text-neutral-500 uppercase tracking-wide;
}
.info-line__value {
  @apply text-sm font-medium text-neutral-800;
}
.info-line--stacked .info-line__value {
  @apply mt-1;
}
.session-card {
  @apply flex gap-3 rounded-md border border-neutral-100 bg-white/60 dark:bg-slate-900/40 px-3 py-2 items-start;
}
.preference-pill {
  @apply px-3 py-1.5 text-sm rounded-full border border-neutral-200 text-neutral-600 bg-neutral-50 hover:border-violet-200 hover:text-violet-600 transition;
}
.preference-pill--active {
  @apply bg-violet-600 text-white border-violet-600 shadow-sm;
}

.appearance-segmented {
  display: inline-flex;
  border: none;
  border-radius: 999px;
  background: transparent;
  box-shadow: none;
  overflow: hidden;
}

.appearance-segmented__button {
  flex: 1 1 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 110px;
  padding: 0.5rem 1rem;
  border: none;
  background-color: transparent;
  font-size: 0.85rem;
  font-weight: 600;
  color: #475467;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
  border-radius: 0;
}

.appearance-segmented__button:first-child {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

.appearance-segmented__button:last-child {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.appearance-segmented__button:not(.appearance-segmented__button--active) {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  color: #6b7280;
}

.appearance-segmented__button + .appearance-segmented__button {
  border-left: 1px solid #e5e7eb;
}

.appearance-segmented__button:focus-visible {
  outline: 2px solid rgba(124, 58, 237, 0.35);
  outline-offset: 2px;
}

.appearance-segmented__button--active {
  background-color: #7c3aed;
  color: #ffffff;
  border: 1px solid #7c3aed;
}

@media (prefers-color-scheme: dark) {
  .appearance-segmented {
    border: none;
    background: transparent;
    box-shadow: none;
  }

  .appearance-segmented__button {
    color: #cbd5f5;
  }

  .appearance-segmented__button + .appearance-segmented__button {
    border-left: 1px solid #e5e7eb;
  }

  .appearance-segmented__button:not(.appearance-segmented__button--active) {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    color: #6b7280;
  }

  .appearance-segmented__button--active {
    background-color: #7c3aed;
    color: #ffffff;
    border: 1px solid #7c3aed;
  }
}
.integration-item {
  @apply flex items-start justify-between gap-3 border border-neutral-100 rounded-md px-3 py-2;
}
</style>
