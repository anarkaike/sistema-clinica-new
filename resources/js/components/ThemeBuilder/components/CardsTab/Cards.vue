<template>
  <div class="space-y-6">

    <Card title="Exemplo Variados" subtitle="Aparência soft com diferentes tipos de informações">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCardNew title="Receita Mensal" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
        <StatCardNew title="Agendamentos" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
        <StatCardNew title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCardNew title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
        <StatCardNew title="Confirmados" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
        <StatCardNew title="No-Show" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
        <StatCardNew title="Taxa de Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="pontos" icon="TrendingUp" variant="violet" variantStyle="soft" />
        <StatCardNew title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
      </div>
    </Card>

    <CardColorPalette appearance="solid" />
    <CardColorPalette appearance="soft" />
    <CardColorPalette appearance="outline" />
    <CardColorPalette appearance="ghost" />

    <Card title="Header vs Card Aparências" subtitle="Demonstra diferenças entre aparência do corpo e do header">
      <CardHeaderAppearanceGrid :variant="'blue'" />
    </Card>

  </div>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import StatCardNew from '@components/ui/StatCardNew.vue'
import CardColorPalette from './CardColorPalette.vue'
import CardHeaderAppearanceGrid from './CardHeaderAppearanceGrid.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
</script>
