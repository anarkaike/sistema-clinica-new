<template>
  <img 
    :src="getFlagUrl" 
    :alt="countryName" 
    :title="countryName"
    class="country-flag"
    :class="[size]"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
  locale: {
    type: String,
    required: true
  },
  size: {
    type: String,
    default: 'normal',
    validator: (value: string) => ['small', 'normal', 'large'].includes(value)
  }
});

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

// Nomes dos países em português
const countryNames: Record<string, string> = {
  'br': 'Brasil',
  'us': 'Estados Unidos',
  'es': 'Espanha',
  'fr': 'França',
  'de': 'Alemanha',
  'it': 'Itália',
  'jp': 'Japão',
  'cn': 'China'
};

const countryCode = computed(() => localeToCountry[props.locale] || 'us');
const countryName = computed(() => countryNames[countryCode.value] || '');

// URLs das bandeiras usando o serviço flagcdn.com
const getFlagUrl = computed(() => {
  return `https://flagcdn.com/24x18/${countryCode.value}.png`;
});
</script>

<style scoped>
.country-flag {
  display: inline-block;
  vertical-align: middle;
  border-radius: 2px;
  box-shadow: 0 0 1px rgba(0, 0, 0, 0.2);
  object-fit: cover;
}

/* Tamanhos */
.country-flag.small {
  width: 16px;
  height: 12px;
}

.country-flag.normal {
  width: 24px;
  height: 18px;
}

.country-flag.large {
  width: 32px;
  height: 24px;
}
</style>
