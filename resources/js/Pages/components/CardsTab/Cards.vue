<template>
  <div class="space-y-6">
  
    <SessionHeader title="Cards & Estatisticas" subtitle="Variações e tipos de cards de estatisticas reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">


      <Card title="Exemplo Variados" subtitle="Aparência soft com diferentes tipos de informações">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard title="Receita Mensal" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
          <StatCard title="Agendamentos" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
          <StatCard title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
          <StatCard title="Confirmados" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
          <StatCard title="No-Show" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
          <StatCard title="Taxa de Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="pontos" icon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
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


  </div>

</template>

<script setup>
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import CardColorPalette from './CardColorPalette.vue'
import CardHeaderAppearanceGrid from './CardHeaderAppearanceGrid.vue'
</script>
