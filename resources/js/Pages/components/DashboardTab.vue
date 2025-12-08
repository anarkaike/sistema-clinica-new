<template>
  <div class="space-y-6">
  
    <SessionHeader title="Catálogo de Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3">


      <Card title="Cards por Appearance">
        <div class="space-y-6">
          <div>
            <div class="text-sm font-semibold mb-2">Appearance: soft (default)</div>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card title="Relatório" subtitle="Vendas do mês" appearance="soft" variant="blue" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Agendamentos" subtitle="Semana atual" appearance="soft" variant="green" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Conversão" subtitle="Últimos 30 dias" appearance="soft" variant="violet" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Alertas" subtitle="Pendências" appearance="soft" variant="amber" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
            </div>
          </div>

          <div>
            <div class="text-sm font-semibold mb-2">Appearance: solid</div>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card title="Relatório" subtitle="Vendas do mês" appearance="solid" variant="blue" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Agendamentos" subtitle="Semana atual" appearance="solid" variant="green" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Conversão" subtitle="Últimos 30 dias" appearance="solid" variant="violet" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Alertas" subtitle="Pendências" appearance="solid" variant="amber" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
            </div>
          </div>

          <div>
            <div class="text-sm font-semibold mb-2">Appearance: outline</div>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card title="Relatório" subtitle="Vendas do mês" appearance="outline" variant="blue" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Agendamentos" subtitle="Semana atual" appearance="outline" variant="green" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Conversão" subtitle="Últimos 30 dias" appearance="outline" variant="violet" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Alertas" subtitle="Pendências" appearance="outline" variant="amber" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
            </div>
          </div>

          <div>
            <div class="text-sm font-semibold mb-2">Appearance: ghost</div>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card title="Relatório" subtitle="Vendas do mês" appearance="ghost" variant="blue" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Agendamentos" subtitle="Semana atual" appearance="ghost" variant="green" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Conversão" subtitle="Últimos 30 dias" appearance="ghost" variant="violet" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
              <Card title="Alertas" subtitle="Pendências" appearance="ghost" variant="amber" actions headerIcon="CircleDollarSign">
                <div>Conteúdo do card</div>
              </Card>
            </div>
          </div>
        </div>
      </Card>

      <Card title="StatCards">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard title="Receita Mensal" :value="530" format="currency" headerIcon="CircleDollarSign" variant="sky" variantStyle="soft" />
          <StatCard title="Agendamentos" :value="125" format="number" headerIcon="Calendar" variant="green" variantStyle="soft" />
          <StatCard title="Ticket Médio" :value="265" format="currency" headerIcon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pontos'" headerIcon="HeartHandshake" variant="green" variantStyle="soft" />
        </div>
      </Card>

      <Card title="StatCards: Variações">
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <StatCard v-for="(v,i) in statVariants" :key="i" :title="v.title" :value="v.value" :format="v.format" :currency="v.currency" 
            :locale="v.locale" :fractionDigits="v.fractionDigits" :delta="v.delta" :deltaSuffix="v.deltaSuffix" :invert="v.invert" 
            :loading="v.loading" :showTrendIcon="v.showTrendIcon" :icon="v.icon" :iconBg="v.iconBg" :iconColor="v.iconColor" 
            :variant="v.variant" :variantStyle="v.variantStyle" :footerBadgeText="v.footerBadgeText" :footerBadgeColor="v.footerBadgeColor" 
          />
        </div>
      </Card>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Gráfico de Linha">
          <ChartCardLine title="Receita vs Agendamentos" subtitle="Evolução mensal da receita e número de procedimentos" :height="220" :options="lineOptions" :series="lineSeries" legendAlign="center" />
        </Card>
        <Card title="Gráfico de Donut (direita)">
          <ChartCardDonut title="Procedimentos" subtitle="Distribuição por tipo" legendPosition="right" :height="220" :options="donutOptions" :series="donutSeries" />
        </Card>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Gráfico de Barras">
          <ChartCardBar title="Agendamentos da Semana" subtitle="Confirmados vs No-Show por dia" :height="240" :options="barOptions" :series="barSeries" legendAlign="center" />
        </Card>
        <Card title="Gráfico Misto (linha + barras)">
          <ChartCardMixed title="Fluxo de caixa" subtitle="Entradas, saídas e saldo por mês" :height="240" :options="mixedOptions" :series="mixedSeries" legendAlign="center" />
        </Card>
      </div>

    </div>


  </div>

</template>

<script setup>
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'
import ChartCardBar from '@components/charts/ChartCardBar.vue'
import ChartCardMixed from '@components/charts/ChartCardMixed.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import { ref } from 'vue'

const lineOptions = { chart: { toolbar: { show: false } }, stroke: { curve: 'smooth' }, xaxis: { categories: ['jun','jul','ago','set','out','nov'] }, colors: ['#3b82f6', '#22c55e'] }
const lineSeries = [ { name: 'Receita', data: [0,0,0,1200,4500,4800] }, { name: 'Agendamentos', data: [0,0,0,60,120,150] } ]
const donutOptions = { labels: ['Botox','Preenchimento','Lipo','Limpeza'], colors: ['#22c55e','#f59e0b','#7c3aed','#3b82f6'] }
const donutSeries = [44, 55, 13, 33]
const barOptions = { xaxis: { categories: ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] }, colors: ['#22c55e','#f59e0b'] }
const barSeries = [ { name: 'Confirmados', data: [0,4,2,5,3,1,5] }, { name: 'No-Show', data: [0,1,0,1,0,1,0] } ]
const mixedOptions = { xaxis: { categories: ['jul','ago','set','out','nov','dez'] }, colors: ['#22c55e', '#7c3aed', '#f59e0b'] }
const mixedSeries = [
  { name: 'Entradas', type: 'column', data: [0,0,0,5000,0,600] },
  { name: 'Saldo', type: 'line', data: [0,0,0,4800,4800,6000] },
  { name: 'Saídas', type: 'column', data: [0,0,0,200,0,0] }
]

const statVariants = [
  { title:'Receita (Gradiente Azul)', value:530, format:'currency', fractionDigits:0, variant:'blue', variantStyle:'gradient', icon:'CircleDollarSign' },
  { title:'Agendamentos (+)', value:125, format:'number', delta:12.3, deltaSuffix:'vs semana', variant:'green', variantStyle:'soft', icon:'Calendar' },
  { title:'Cancelamentos (invertido)', value:10, format:'number', delta:-5.4, invert:true, deltaSuffix:'vs mês', variant:'rose', variantStyle:'soft', icon:'XOctagon' },
  { title:'Conversão %', value:2.4, format:'percent', fractionDigits:1, delta:4.9, deltaSuffix:'pontos', variant:'violet', variantStyle:'gradient', icon:'TrendingUp' },
  { title:'Saldo', value:4800, format:'currency', fractionDigits:0, variant:'emerald', variantStyle:'soft', icon:'CircleDollarSign', footerBadgeText:'R$ 530,00 previstos', footerBadgeColor:'green' },
  { title:'No-Show', value:10, format:'number', delta:0, variant:'amber', variantStyle:'solid', icon:'AlertTriangle' },
  { title:'Atendimentos (loading)', value:0, format:'number', loading:true, variant:'default', variantStyle:'solid', icon:null },
  { title:'Pendentes', value:26, format:'number', variant:'sky', variantStyle:'soft', icon:'Clock', footerBadgeText:'R$ 200,00', footerBadgeColor:'amber' },
  { title:'Reagendados (sem fundo ícone)', value:11, format:'number', variant:'violet', variantStyle:'solid', icon:'RotateCcw', iconBg:false },
  { title:'Ícone custom cor', value:53, format:'number', variant:'green', variantStyle:'gradient', icon:'CheckCircle', iconBg:false, iconColor:'text-green-600' },
  { title:'NPS (sem trend ícone)', value:4.7, format:'number', fractionDigits:1, delta:4.7, variant:'cyan', variantStyle:'soft', icon:'HeartHandshake', showTrendIcon:false },
  { title:'Crescimento', value:7.5, format:'percent', fractionDigits:1, delta:1.2, variant:'blue', variantStyle:'soft', icon:'LineChart' },
]
</script>
