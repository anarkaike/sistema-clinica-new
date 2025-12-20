<template>
  <div>
    <SessionHeader title="Cards – Combinações" subtitle="Todas as combinações de headerAppearance x appearance" />
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 pr-5">
      <div v-for="c in combos" :key="`${c.headerAppearance}-${c.appearance}`" class="space-y-2">
        <Card :title="`Header: ${c.headerAppearance}`" :subtitle="`Card: ${c.appearance}`" :appearance="c.appearance" :headerAppearance="c.headerAppearance" variant="default">
          <div class="text-xs text-neutral-600 dark:text-neutral-300">{{$t('Components.CardAppearanceMatrix.text.conteudo_de_exemplo')}}</div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import { computed } from 'vue'

const appearances = ['soft','solid','outline','ghost']
const combos = computed(() => appearances.flatMap(h => appearances.map(a => ({ headerAppearance: h, appearance: a }))))
</script>

