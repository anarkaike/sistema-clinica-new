<template>
  <header class="h-14.5 min-h-[57px] md:min-h-[56.5px] md:h-[56.5px] md:min-h-14.5 bg-white border-b border-neutral-200 dark:bg-slate-900 dark:border-slate-800 flex items-center justify-between px-4 gap-5 sticky top-0 z-10
     border-t border-slate-200 shadow-[0_0_25px_0_rgba(0,0,0,0.1)]
  ">
    <a-popover v-model:open="openSearch" placement="bottom" trigger="click" :get-popup-container="getContainer">
      <template #content>
        <div class="min-w-[280px] !w-[calc(100vw-40px)] max-w-[420px] p-2 space-y-2">
          <SearchBar v-model:search="search" class="w-full" />
          <GlobalButton :label="t('common.filter')" icon="Filter" color="neutral" appearance="soft" class="!w-full !justify-between" />
        </div>
      </template>
      <div class="flex-1 flex items-center cursor-pointer hidden md:flex">
        <slot name="header-left">
          <Icon v-if="titleIcon" :name="titleIcon" class="w-10 h-10 mr-3 text-slate-300" />
          <div class="!space-y-0 w-full text-slate-500">
            {{ title }}
            <div class="!text-[12px] text-neutral-500 dark:text-neutral-500">{{ subtitle }}</div>
          </div>
        </slot>
      </div>
    </a-popover>
    <div class="flex-1 text-sm text-neutral-600 dark:text-white hidden md:block">
      {{ authStore.business?.name || t('app.title') }}
    </div>
    <div class="flex-1 flex justify-center hidden md:block">
      <SearchBar v-model:search="search" class="w-full max-w-xl" />
    </div>
    <NotificationBell class="mr-1" />
    <div class="w-[120px] h-full flex items-center justify-end hidden md:block mt-[23px]">
      <LocaleSwitcher class="text-black" />
    </div>
    <a-tooltip :title="tooltipTitle" class="right hidden md:block">
      <a-popover v-model:open="openTheme" placement="bottomRight" trigger="click" :get-popup-container="getContainer">
        <template #content>
          <div class="min-w-[180px]">
            <button class="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800" @click="setLight">
              <Icon name="Sun" class="w-4 h-4" />
              <span class="text-sm">{{ t('appearance.light') }}</span>
              <Icon v-if="!isDark" name="Check" class="w-4 h-4 ml-auto" />
            </button>
            <button class="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800" @click="setDark">
              <Icon name="Moon" class="w-4 h-4" />
              <span class="text-sm">{{ t('appearance.dark') }}</span>
              <Icon v-if="isDark" name="Check" class="w-4 h-4 ml-auto" />
            </button>
          </div>
        </template>
        <button class="inline-flex items-center text-neutral-500 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100" :aria-label="t('themeBuilder.themeLabel')">
          <Icon :name="isDark ? 'Sun' : 'Moon'" class="w-5 h-5" />
        </button>
      </a-popover>
    </a-tooltip>
    <AvatarMenu :user="user" @logout="$emit('logout')" @go-profile="$emit('go-profile')" @go-settings="$emit('go-settings')" />
  </header>
</template>

<script setup>
import SearchBar from '../ui/SearchBar.vue'
import NotificationBell from '../ui/NotificationBell.vue'
import AvatarMenu from '../ui/AvatarMenu.vue'
import Icon from '../ui/Icon.vue'
import GlobalButton from '../ui/buttons/GlobalButton.vue'
import { computed, ref, onMounted } from 'vue'
import { useThemeStore } from '@stores/theme'
import { useAuthStore } from '@stores/auth'
import { getActivePinia } from 'pinia'
import LocaleSwitcher from '../ui/LocaleSwitcher.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const authStore = useAuthStore()
defineProps({ user: Object, collapsed: Boolean, title: String, subtitle: String, titleIcon: String })
const search = defineModel('search', {
  type: String,
  default: ''
})
let theme = null
const localIsDark = ref(false)
const openTheme = ref(false)
const openSearch = ref(false)
onMounted(() => { localIsDark.value = typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false })
if (getActivePinia()) { theme = useThemeStore() }
const isDark = computed(() => theme ? theme.isDark : localIsDark.value)
const tooltipTitle = computed(() => (isDark.value ? t('appearance.dark') : t('appearance.light')))
function setLight(){
  if (theme) theme.setAppearance('light')
  else applyDomTheme(false)
  openTheme.value = false
}
function setDark(){
  if (theme) theme.setAppearance('dark')
  else applyDomTheme(true)
  openTheme.value = false
}
function applyDomTheme(d){
  localIsDark.value = d
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', d)
    document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light')
  }
}
function getContainer(node){ return node?.parentNode }
</script>
