<template>
  <Card :title="`Header vs Card (${variant})`" :subtitle="t('components.cards.headerGridSubtitle')">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4" data-testid="grid-combos">
      <div v-for="body in bodies" :key="`b-${body}`" class="space-y-4">
        <div class="text-xs font-semibold">Corpo: {{ body }}</div>
        <Card
          v-for="head in headers"
          :key="`${body}-${head}`"
          :title="`body:${body} header:${head}`"
          :subtitle="t('components.cards.example')"
          :appearance="body"
          :headerAppearance="head"
          :variant="variant"
          headerIcon="Info"
        >
            <div class="text-xs">{{ t('components.cards.content') }}</div>
        </Card>
      </div>
    </div>
  </Card>
  <Card :title="`Header vs Card (palette)`" :subtitle="t('components.cards.paletteCombos')">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="palette-combos">
      <div v-for="combo in combos" :key="`c-${combo.body}-${combo.header}`" class="space-y-3">
        <div class="text-xs font-semibold">{{ combo.body }} + {{ combo.header }}</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card
            v-for="color in colors"
            :key="`c-${combo.body}-${combo.header}-${color}`"
            :title="`${color}`"
            subtitle=""
            :appearance="combo.body"
            :headerAppearance="combo.header"
            :variant="color"
            headerIcon="Palette"
          >
            <div class="text-xs">{{ color }}</div>
          </Card>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({ variant: { type: String, default: 'blue' } })
const bodies = ['soft','solid','outline','ghost']
const headers = ['soft','solid','outline','ghost']
const combos = [
  { body: 'soft',   header: 'solid' },
  { body: 'solid',  header: 'soft' },
  { body: 'outline',header: 'solid' },
  { body: 'ghost',  header: 'solid' },
]
const colors = [
  'blue','green','amber','orange','red','black','gray','violet','pink','neutral','yellow','lime','emerald','teal','cyan','sky','indigo','fuchsia','rose','slate','zinc','stone',
]
</script>
