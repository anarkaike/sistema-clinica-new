<template>
  <div class="locale-switcher-container" :class="[ props.iconOnlyClosed ? 'icon-only' : '', { 'w-full': fullWidth && !props.iconOnlyClosed, 'w-auto': !fullWidth && !props.iconOnlyClosed }]">
    <a-select
      v-model:value="selectedLocale"
      class="locale-select"
      :bordered="false"
      :size="size"
      :dropdown-match-select-width="false"
      :dropdown-style="{ minWidth: '180px' }"
      @change="onChange"
      :suffix-icon="null"
      :show-arrow="false"
    >
      <template #suffixIcon>
        <span class="text-current">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </template>

      <a-select-option
        v-for="loc in availableLocales"
        :key="loc.code"
        :value="loc.code"
      >
        <div class="flex items-center gap-2">
          <img
            :src="'https://flagcdn.com/24x18/' + (localeToCountry[loc.code] || 'us') + '.png'"
            :alt="getLocalizedLanguageName(loc.code)"
            class="country-flag"
          />
          <span class="hidden md:block">{{ getLocalizedLanguageName(loc.code) }}</span>
        </div>
      </a-select-option>

      <template #notFoundContent>
        <div class="p-2 text-center text-gray-500">
          {{ $t('common.noResults') }}
        </div>
      </template>
    </a-select>

    <!-- Exibição personalizada do item selecionado -->
    <div class="selected-locale min-w-[50px]" :class="{ 'icon-only': props.iconOnlyClosed }" :style="selectedStyle">
      <img
        :src="'https://flagcdn.com/24x18/' + (localeToCountry[selectedLocale] || 'us') + '.png'"
        :alt="getLocalizedLanguageName(selectedLocale)"
        class="country-flag small mx-1"
      />
      <span v-if="!props.iconOnlyClosed" class="ml-2 hidden md:block">{{ getLocalizedLanguageName(selectedLocale) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleStore } from '@stores/locale'
import { getFormattedLanguageName, nativeLanguageNames } from '@i18n/language-names'

// Mapeamento de códigos de idioma para códigos de país
const localeToCountry: Record<string, string> = {
  'pt-BR': 'br',
  'en-US': 'us',
  'es-ES': 'es',
  'fr-FR': 'fr',
  'de-DE': 'de',
  'it-IT': 'it',
  'ja-JP': 'jp',
  'zh-CN': 'cn'
};

type LocaleCode = 'pt-BR' | 'en-US' | 'es-ES' | 'ja-JP' | 'zh-CN' | 'fr-FR' | 'it-IT' | 'de-DE'

interface Props {
  fullWidth?: boolean
  size?: 'large' | 'middle' | 'small'
  backgroundColor?: string
  textColor?: string
  iconOnlyClosed?: boolean
}

const { t } = useI18n()

const props = withDefaults(defineProps<Props>(), {
  fullWidth: false,
  size: 'middle',
  backgroundColor: undefined,
  textColor: undefined,
  iconOnlyClosed: false
})

const store = useLocaleStore()
const selectedLocale = ref(store.current)
const availableLocales = computed(() => store.availableLocales)

// Função para converter hex para rgb
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` : hex;
}

// Estilo aplicado ao item selecionado permitindo customização de cores
const selectedStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {}
  if (props.backgroundColor) style.backgroundColor = hexToRgb(props.backgroundColor)
  if (props.textColor) style.color = hexToRgb(props.textColor)
  return style
})

// Sincroniza o valor selecionado com a store
watch(() => store.current, (newVal) => {
  selectedLocale.value = newVal
})

// Obtém o nome formatado para exibição no dropdown
function getLocalizedLanguageName(localeCode: string): string {
  return getFormattedLanguageName(localeCode, store.current)
}

// Obtém o nome simplificado para exibição no seletor fechado
function getDisplayName(localeCode: string): string {
  return nativeLanguageNames[localeCode] || localeCode
}

async function onChange(val: LocaleCode) {
  logger.log('[LocaleSwitcher] 🌍 Iniciando troca de idioma para:', val)
  logger.log('[LocaleSwitcher] 📍 Locale atual:', store.current)
  
  try {
    // Obtém o token CSRF do meta tag
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
    logger.log('[LocaleSwitcher] 🔑 CSRF Token:', token ? 'Encontrado' : 'NÃO ENCONTRADO')

    logger.log('[LocaleSwitcher] 📡 Enviando requisição POST para /locale...')
    const response = await fetch('/locale', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': token,
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: JSON.stringify({ locale: val }),
    })

    logger.log('[LocaleSwitcher] 📥 Resposta recebida:', response.status, response.statusText)
    
    if (!response.ok) {
      const errorText = await response.text()
      logger.error('[LocaleSwitcher] ❌ Erro na resposta:', errorText)
    } else {
      const data = await response.json()
      logger.log('[LocaleSwitcher] ✅ Resposta do servidor:', data)
    }

    // Atualiza o idioma localmente mesmo se a requisição falhar
    logger.log('[LocaleSwitcher] 🔄 Atualizando locale na store...')
    const success = await store.setLocale(val)
    logger.log('[LocaleSwitcher] 🎯 Locale atualizado na store:', success ? 'Sucesso' : 'Falhou')
    logger.log('[LocaleSwitcher] 📍 Novo locale na store:', store.current)
    logger.log('[LocaleSwitcher] 💾 LocalStorage:', localStorage.getItem('userLocale'))
  } catch (error) {
    logger.error('[LocaleSwitcher] ❌ Error changing locale:', error)
    // Tenta atualizar localmente mesmo se a requisição falhar
    try {
      logger.log('[LocaleSwitcher] 🔄 Tentando atualizar localmente após erro...')
      await store.setLocale(val)
    } catch (e) {
      logger.error('[LocaleSwitcher] ❌ Failed to set locale locally:', e)
      // Reverte para o valor anterior em caso de erro
      selectedLocale.value = store.current
    }
  }
}
</script>

<style scoped>
.locale-switcher-container {
  position: relative;
  width: 100%;
}

.locale-switcher-container.icon-only {
  display: inline-block;
  width: 24px;
  height: 20px;
}

.locale-select {
  width: 100%;
  position: relative;
  z-index: 2;
  opacity: 0;
}

.locale-switcher-container.icon-only .locale-select {
  width: 24px;
}

.selected-locale {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  padding: 0 8px;
  pointer-events: none;
  z-index: 1;
  color: #000000;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  gap: 8px;
  background-color: rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  transition: background-color 0.2s;
  height: 32px;
}

.selected-locale.icon-only {
  right: auto;
  bottom: auto;
  width: 24px;
  height: 20px;
  padding: 0;
  gap: 0;
}

.selected-locale .country-flag {
  width: 20px;
  height: 15px;
  border-radius: 2px;
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.2);
  object-fit: cover;
}

/* Efeito hover no container */
.locale-switcher-container:hover .selected-locale {
  background-color: rgba(0, 0, 0, 0.04);
}

.dark .locale-switcher-container:hover .selected-locale {
  background-color: rgba(255, 255, 255, 0.08);
}

/* Ajuste para o modo escuro */
.dark .selected-locale {
  color: rgba(255, 255, 255, 0.5) !important;
}

/* Estilo para o seletor */
.locale-select :deep(.ant-select) {
  width: 100%;
}

.locale-select :deep(.ant-select-selector) {
  background-color: transparent !important;
  border: none !important;
  padding: 0 !important;
  height: 32px !important;
  cursor: pointer;
}

.locale-switcher-container.icon-only :deep(.ant-select-selector) {
  height: 20px !important;
}

/* Estilo para o item selecionado */
.locale-select :deep(.ant-select-selection-item) {
  display: none !important;
}

/* Estilo para as opções no dropdown */
.locale-select :deep(.ant-select-item) {
  padding: 8px 12px !important;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
}

/* Estilo para as imagens das bandeiras nos itens do dropdown */
.locale-select :deep(.ant-select-item-option-content) {
  display: flex;
  align-items: center;
  gap: 8px;
}

.locale-select :deep(.ant-select-item-option-content) .country-flag {
  width: 20px;
  height: 15px;
  border-radius: 2px;
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.2);
  object-fit: cover;
}

/* Hover nas opções */
.locale-select :deep(.ant-select-item-option:hover) {
  background-color: #f5f5f5;
}

.dark .locale-select :deep(.ant-select-item-option:hover) {
  background-color: #2d2d2d;
}

/* Opção selecionada */
.locale-select :deep(.ant-select-item-option-selected) {
  background-color: #e6f7ff;
}

.dark .locale-select :deep(.ant-select-item-option-selected) {
  background-color: #1a3c5a;
}

/* Estilo para o seletor no modo claro */
.light .locale-switcher :deep(.ant-select-selection-item) {
  color: rgba(0, 0, 0, 0.85) !important;
}

/* Estilo para a seta do dropdown */
.locale-switcher :deep(.ant-select-arrow) {
  color: rgba(255, 255, 255, 0.5) !important;
  right: 0 !important;
  transition: color 0.3s;
}

/* Estilo para a seta no modo claro */
.light .locale-switcher :deep(.ant-select-arrow) {
  color: rgba(0, 0, 0, 0.45) !important;
}

/* Efeito hover */
.locale-switcher:hover :deep(.ant-select-selection-item),
.locale-switcher:hover :deep(.ant-select-arrow) {
  color: white !important;
}

/* Garante que o texto do item selecionado fique visível */
.locale-switcher :deep(.ant-select-selection-search) {
  display: none !important;
}

/* Estilo para o dropdown */
.locale-switcher :deep(.ant-select-dropdown) {
  z-index: 1050; /* Garante que fique acima de outros elementos */
  min-width: 200px !important;
}

/* Estilo para o dropdown no modo escuro */
.dark .locale-switcher :deep(.ant-select-dropdown) {
  background-color: #1e293b !important; /* slate-800 */
  border: 1px solid #334155; /* slate-700 */
}

/* Estilo para as opções no modo escuro */
.dark .locale-switcher :deep(.ant-select-item) {
  color: rgba(255, 255, 255, 0.85) !important;
}

.dark .locale-switcher :deep(.ant-select-item:hover) {
  background-color: #334155 !important; /* slate-700 */
}

/* Estilo para a opção selecionada no modo escuro */
.dark .locale-switcher :deep(.ant-select-item-option-selected) {
  background-color: rgba(30, 64, 175, 0.3) !important; /* blue-900 com transparência */
  color: #3b82f6 !important; /* blue-500 */
}

/* Estilo para o item ativo (hover) no modo escuro */
.dark .locale-switcher :deep(.ant-select-item-option-active:not(.ant-select-item-option-disabled)) {
  background-color: #334155 !important; /* slate-700 */
}

/* Estilo para as opções do dropdown */
.locale-switcher :deep(.ant-select-item) {
  padding: 8px 12px !important;
}

/* Estilo para a opção selecionada no dropdown */
.locale-switcher :deep(.ant-select-item-option-selected) {
  background-color: rgba(24, 144, 255, 0.1) !important;
}
</style>
