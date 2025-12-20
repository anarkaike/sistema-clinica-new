<template>
  <div>
    <SessionHeader 
      :title="`Cor <b style='color: ${currentColorData.valor||''}'>'${currentColorData.label||''}'</b> com aparência <b>'${currentAppearance}'</b>`" 
      :subtitle="t('themeBuilder.componentExamples.subtitle')"
    />

    <a-tabs v-model:activeKey="activeSubKey">
      <a-tab-pane key="default" tab="Padrão">
        <div class="-mt-2 mb-2">{{$t('ThemeBuilder.Components.Components2.ComponentExamples.text.configuracao_padrao_do_componente')}}</div>
        <ColorPalettePoints v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subDefault" />
      </a-tab-pane>
      <a-tab-pane key="header" tab="Cabeçalho">
        <div class="-mt-2 mb-2">Configuração para header do componente (Exemplo: como nos cards e modais)</div>
        <ColorPalettePoints v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subHeader" />
      </a-tab-pane>
      <a-tab-pane key="footer" tab="Rodape">
        <div class="-mt-2 mb-2">Configuração para footer do componente (Exemplo: como nos cards e modais)</div>
        <ColorPalettePoints v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subFooter" />
      </a-tab-pane>
    </a-tabs>

    <SessionHeader type="h3" title="Exemplos dos componentes para visualização do tema:" class="mt-10" />

    <div class="flex gap-2 mt-10">
      <GlobalButtonNew :color="currentColorData.valor||''" :appearance="currentAppearance" :label="currentColorData.label||''" icon="Bolt" />
      <GlobalButtonNew :color="currentColorData.valor||''" :appearance="currentAppearance" icon="Bolt" onlyicon />
      <CardColorNew :variant="currentColorData.valor||''" :appearance="currentAppearance" :title="t('themeBuilder.componentExamples.cardTitle')" :subtitle="t('themeBuilder.componentExamples.cardSubtitle')">
        {{ t('themeBuilder.componentExamples.cardContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardOtherContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardContent') }}<br />
        {{ t('themeBuilder.componentExamples.cardOtherContent') }}
      </CardColorNew>
    </div>

    <div v-if="1!==1" class="rounded-md border !mt-10" :style="{ backgroundColor: screenForm.activeColorData?.valor || '#ffffff' }">
      <div class="flex items-center justify-between">
        <div class="font-semibold">{{ currentColorData.label || '' }}</div>
        <div class="text-xs">{{ currentColorData.tonalidade || '' }} • {{ currentColorData.valor || '' }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import GlobalButtonNew from '../NewComponents/GlobalButtonNew.vue'
import CardColorNew from '../NewComponents/CardNew.vue'
import ColorPalettePoints from '../ColorPalettePoints.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
const subconfigs = defineModel('subconfigs', {
  type: Object,
  default: () => ({})
})

const sf = () => (typeof screenForm?.value !== 'undefined' ? screenForm.value : screenForm)
const currentColorData = computed(() => (sf()?.activeColorData) || {})
const currentAppearance = computed(() => (sf()?.activeAppearance) || 'solid')

const defaultPreset = () => ({
  bg: '#CCCCCC', title: '#000000', subtitle: '#000000', icon: '#000000',
  gradient: [ { color: '#CCCCCC', position: 0 }, { color: '#FFFFFF', position: 100 } ],
  gradientAngle: 0, border: '#000000', text: '#000000'
})
const ensureKey = (key) => { const sc = subconfigs.value || (subconfigs.value = {}); if (!sc[key]) sc[key] = defaultPreset() }
const subDefault = computed({ get(){ ensureKey('default'); return subconfigs.value.default }, set(v){ ensureKey('default'); subconfigs.value.default = v || defaultPreset() } })
const subHeader  = computed({ get(){ ensureKey('header');  return subconfigs.value.header },  set(v){ ensureKey('header');  subconfigs.value.header  = v || defaultPreset() } })
const subFooter  = computed({ get(){ ensureKey('footer');  return subconfigs.value.footer },  set(v){ ensureKey('footer');  subconfigs.value.footer  = v || defaultPreset() } })

const activeSubKey = computed({
  get() { return (sf()?.activeSubKey) || 'default' },
  set(v) { const s = sf(); s.activeSubKey = v }
})
</script>
