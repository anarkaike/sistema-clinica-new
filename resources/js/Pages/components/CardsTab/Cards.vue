<template>
  <div class="space-y-6">

    <Card :title="t('components.cards.examples')" :subtitle="t('components.cards.softSubtitle')">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard :title="t('dashboard.cards.monthlyRevenue')" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.appointments')" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.averageTicket')" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.nps')" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pt'" icon="HeartHandshake" variant="green" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.confirmed')" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.noShow')" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.conversionRate')" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="'pt'" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCard :title="t('dashboard.cards.newPatients')" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
      </div>
    </Card>

    <CardColorPalette appearance="solid" />
    <CardColorPalette appearance="soft" />
    <CardColorPalette appearance="outline" />
    <CardColorPalette appearance="ghost" />

    <Card :title="t('components.cards.headerVsBody')" :subtitle="t('components.cards.headerVsBodySubtitle')">
      <CardHeaderAppearanceGrid :variant="'blue'" />
    </Card>

  </div>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import CardColorPalette from './CardColorPalette.vue'
import CardHeaderAppearanceGrid from './CardHeaderAppearanceGrid.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
