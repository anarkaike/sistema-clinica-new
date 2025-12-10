<template>
  <div>
    <SessionHeader 
      :title="`Cor <b>'${screenForm.activeColorData?.label||''}'</b> com aparência <b>'${screenForm.activeAppearance||''}'</b>`" 
      :subtitle="`Testes de visualização de componentes do tema`"
    />

    
    <div class="mt-4">
      <ColorPalettePoints v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subconfigs" />
    </div>

    <div class="flex gap-2 mt-10">
      <GlobalButtonNew :color="screenForm.activeColorData?.valor||''"   :appearance="screenForm.activeAppearance" label="Botão Solid"     icon="Bolt" :label="screenForm.activeColorData?.label||''"  />
      <GlobalButtonNew :color="screenForm.activeColorData?.valor||''"   :appearance="screenForm.activeAppearance" label="Botão Outline"   icon="Bolt" onlyicon />
      <CardColorNew    :variant="screenForm.activeColorData?.valor||''" :appearance="screenForm.activeAppearance" title="Titulo do Card"  subtitle="Subtitulo do Card">
        Conteudo do Card<br />
        Outro Conteudo do Card<br />
        Conteudo do Card<br />
        Outro Conteudo do Card
      </CardColorNew>
    </div>


    <div v-if="1!==1" class="rounded-md border !mt-10" :style="{ backgroundColor: screenForm.activeColorData?.valor || '#ffffff' }">
      <div class="flex items-center justify-between">
        <div class="font-semibold">{{ screenForm.activeColorData?.label || '' }}</div>
        <div class="text-xs">{{ screenForm.activeColorData?.tonalidade || '' }} • {{ screenForm.activeColorData?.valor || '' }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import GlobalButtonNew from '../NewComponents/GlobalButtonNew.vue'
import CardColorNew from '../NewComponents/CardNew.vue'
import ColorPalettePoints from '../ColorPalettePoints.vue'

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
</script>
