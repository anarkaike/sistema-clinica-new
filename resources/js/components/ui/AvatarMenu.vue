<template>
  <Menu as="div" class="relative" data-cy="user-menu">
    <MenuButton data-cy="user-menu-button" class="h-9 w-9 rounded-full bg-neutral-200 text-neutral-700 dark:bg-slate-800 dark:text-slate-950 flex items-center justify-center">
      <span class="text-sm font-medium">{{ initials }}</span>
    </MenuButton>
    <MenuItems data-cy="user-dropdown" class="!absolute right-0 mt-2 w-64 rounded-md bg-white shadow border border-neutral-200 overflow-hidden !z-999999-red-500">
      <div class="px-3 py-3">
        <div class="text-sm font-medium">{{ user?.name || t('common.user') }}</div>
        <div class="text-xs text-neutral-500">{{ user?.email || '—' }}</div>
        <div class="text-xs text-neutral-500 mt-1">{{ t('app.title') }}</div>
      </div>
      <div class="px-3 py-2 border-t border-neutral-100 md:hidden">
        <a-popover v-model:open="openLocale" placement="bottomRight" trigger="click" :get-popup-container="toBody">
          <template #content>
            <div class="min-w-[220px] max-w-[260px] p-1">
              <button
                v-for="loc in availableLocales"
                :key="loc.code"
                class="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
                @click="changeLocale(loc.code)"
              >
                <img :src="'https://flagcdn.com/24x18/' + (localeToCountry[loc.code] || 'us') + '.png'" :alt="displayName(loc.code)" class="w-5 h-[15px] rounded" />
                <span class="text-sm">{{ displayName(loc.code) }}</span>
                <Icon v-if="currentLocale === loc.code" name="Check" class="w-4 h-4 ml-auto" />
              </button>
            </div>
          </template>
          <button class="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800">
            <img :src="'https://flagcdn.com/24x18/' + (localeToCountry[currentLocale] || 'us') + '.png'" :alt="displayName(currentLocale)" class="w-5 h-[15px] rounded" />
            <span class="text-sm">{{ displayName(currentLocale) }}</span>
            <Icon name="ChevronDown" class="w-4 h-4 ml-auto" />
          </button>
        </a-popover>
      </div>
      <div class="border-t border-neutral-100">
        <MenuItem v-slot="{ active }">
          <button @click="$emit('go-profile')" :class="['w-full text-left px-3 py-2 text-sm', active ? 'bg-neutral-100' : '']">{{ t('avatar.profile') }}</button>
        </MenuItem>
        <MenuItem v-slot="{ active }">
          <button @click="$emit('go-settings')" :class="['w-full text-left px-3 py-2 text-sm', active ? 'bg-neutral-100' : '']">{{ t('avatar.settings') }}</button>
        </MenuItem>
        <MenuItem v-slot="{ active }">
          <button data-cy="user-menu-logout" @click="$emit('logout')" :class="['w-full text-left px-3 py-2 text-sm text-red-600', active ? 'bg-neutral-100' : '']">{{ t('avatar.logout') }}</button>
        </MenuItem>
      </div>
    </MenuItems>
  </Menu>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { useI18n } from 'vue-i18n'
import Icon from './Icon.vue'
import { useLocaleStore } from '@stores/locale'
import { getFormattedLanguageName, nativeLanguageNames } from '@i18n/language-names'
const props = defineProps({ user: Object })
const { t } = useI18n()
const initials = computed(() => {
  const n = (typeof props.user?.name === 'string' ? props.user.name : t('common.user')).trim()
  const parts = n.split(' ')
  const a = (parts[0]?.[0] || 'U') + (parts[1]?.[0] || '')
  return a.toUpperCase()
})

const localeToCountry = {
  'pt-BR': 'br',
  'en-US': 'us',
  'es-ES': 'es',
  'fr-FR': 'fr',
  'de-DE': 'de',
  'it-IT': 'it',
  'ja-JP': 'jp',
  'zh-CN': 'cn'
}
const store = useLocaleStore()
const openLocale = ref(false)
const currentLocale = computed(() => store.current.value)
const availableLocales = computed(() => store.availableLocales)
function displayName(code){ return getFormattedLanguageName(code, store.current.value) || nativeLanguageNames[code] || code }
async function changeLocale(code){
  try {
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
    await fetch('/locale', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token, 'X-Requested-With': 'XMLHttpRequest' }, body: JSON.stringify({ locale: code }) })
  } catch {}
  await store.setLocale(code)
  openLocale.value = false
}
function getContainer(node){ return node?.parentNode }
function toBody(){ try { return document.body } catch { return undefined } }
</script>
