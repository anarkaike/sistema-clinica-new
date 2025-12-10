<template>
  <div>
    <a-tabs v-model:activeKey="screenForm.activeAppearance" tab-position="left">
      <a-tab-pane v-for="(appearance, key) in appearancies" :key="key" :tab="appearance">
        <ColorPalettePoints :colorPoints="colors.default" />
        <div class="h-[calc(100vh-700px)] overflow-y-auto mt-5">
          <ButtonColorPaletteCard :appearance="appearance" />
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup>
import ButtonColorPaletteCard from './ButtonColorPaletteCard.vue'
import Cards from '@components/ThemeBuilder/components/CardsTab/Cards.vue'
import ColorPalettePoints from '../ColorPalettePoints.vue'
import {ref, watch} from 'vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
  default: () =>({
    activeJson: 'partial',
    activeTheme: 'light',
    activeAppearance: 'solid'
  })
});

const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});

const appearancies = ['solid', 'outline', 'soft', 'ghost']

const colors = ref({
  default: {
    bg: '',
    text: '',
  }
})


// watch(
//   configs,
//   (newVal) => {
//     if (newVal !== colors.value) {
//       colors.value.aaa = newVal
//     }
//   },
//   { deep: true }
// )

// watch(
//   colors,
//   (newVal) => {
//     if (newVal !== configs.value) {
//       configs.value.aaa = newVal
//     }
//   },
//   { deep: true }
// )
</script>
