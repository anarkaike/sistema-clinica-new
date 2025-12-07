<template>
  <AppShell>
    <div class="space-y-6">
      <PageHeader title="Componentes Globais" subtitle="Catálogo visual de elementos reutilizáveis">
        <template #actions>
          <PeriodPickerButton v-model="period" />
        </template>
      </PageHeader>

      <a-tabs tabPosition="left" v-model:activeKey="activeTab">
        <a-tab-pane key="buttons" tab="Botões">
          <div class="space-y-6">
            <Card title="Aparência Default">
              <div class="flex flex-wrap items-center gap-3">
                <CreateUpdateButton label="Cadastrar" />
                <CreateUpdateButton label="Atualizar" />
                <DeleteConfirmButton />
                <ViewButton />
                <ReportButton />
                <OpenCloseButton v-model:state="openState" />
                <PrimaryButton label="Primário" icon="Bolt" />
                <SecondaryButton label="Secundário" icon="X" />
                <GlobalButton label="Confirmar" icon="Check" />
                <GlobalButton label="Informação" icon="Info" />
                <GlobalButton label="Aviso" icon="AlertTriangle" />
              </div>
            </Card>
            <Card title="Aparência Solid">
              <div class="flex flex-wrap items-center gap-3">
                <CreateUpdateButton appearance="solid" label="Cadastrar" />
                <CreateUpdateButton appearance="solid" label="Atualizar" />
                <DeleteConfirmButton appearance="solid" />
                <ViewButton appearance="solid" />
                <ReportButton appearance="solid" />
                <OpenCloseButton appearance="solid" v-model:state="openState" />
                <PrimaryButton appearance="solid" label="Primário" icon="Bolt" />
                <SecondaryButton appearance="solid" label="Secundário" icon="X" />
                <GlobalButton appearance="solid" label="Confirmar" icon="Check" color="green" />
                <GlobalButton appearance="solid" label="Informação" icon="Info" color="sky" />
                <GlobalButton appearance="solid" label="Aviso" icon="AlertTriangle" color="amber" />
              </div>
            </Card>
            <Card title="Aparência Outline">
              <div class="flex flex-wrap items-center gap-3">
                <CreateUpdateButton appearance="outline" label="Cadastrar" />
                <CreateUpdateButton appearance="outline" label="Atualizar" />
                <DeleteConfirmButton appearance="outline" />
                <ViewButton appearance="outline" />
                <ReportButton appearance="outline" />
                <OpenCloseButton appearance="outline" v-model:state="openState" />
                <PrimaryButton appearance="outline" label="Primário" icon="Bolt" />
                <SecondaryButton appearance="outline" label="Secundário" icon="X" />
                <GlobalButton appearance="outline" label="Confirmar" icon="Check" color="green" />
                <GlobalButton appearance="outline" label="Informação" icon="Info" color="sky" />
                <GlobalButton appearance="outline" label="Aviso" icon="AlertTriangle" color="amber" />
              </div>
            </Card>
            <Card title="Aparência Soft">
              <div class="flex flex-wrap items-center gap-3">
                <CreateUpdateButton appearance="soft" label="Cadastrar" />
                <CreateUpdateButton appearance="soft" label="Atualizar" />
                <DeleteConfirmButton appearance="soft" />
                <ViewButton appearance="soft" />
                <ReportButton appearance="soft" />
                <OpenCloseButton appearance="soft" v-model:state="openState" />
                <PrimaryButton appearance="soft" label="Primário" icon="Bolt" />
                <SecondaryButton appearance="soft" label="Secundário" icon="X" />
                <GlobalButton appearance="soft" label="Confirmar" icon="Check" color="green" />
                <GlobalButton appearance="soft" label="Informação" icon="Info" color="sky" />
                <GlobalButton appearance="soft" label="Aviso" icon="AlertTriangle" color="amber" />
              </div>
            </Card>
            <Card title="Aparência Ghost">
              <div class="flex flex-wrap items-center gap-3">
                <CreateUpdateButton appearance="ghost" label="Cadastrar" />
                <CreateUpdateButton appearance="ghost" label="Atualizar" />
                <DeleteConfirmButton appearance="ghost" />
                <ViewButton appearance="ghost" />
                <ReportButton appearance="ghost" />
                <OpenCloseButton appearance="ghost" v-model:state="openState" />
                <PrimaryButton appearance="ghost" label="Primário" icon="Bolt" />
                <SecondaryButton appearance="ghost" label="Secundário" icon="X" />
                <GlobalButton appearance="ghost" label="Confirmar" icon="Check" color="green" />
                <GlobalButton appearance="ghost" label="Informação" icon="Info" color="sky" />
                <GlobalButton appearance="ghost" label="Aviso" icon="AlertTriangle" color="amber" />
              </div>
            </Card>
            <Card title="Paleta de Cores (Solid)">
              <div class="flex flex-wrap items-center gap-3">
                <GlobalButton appearance="solid" label="green" icon="Bolt" color="green" />
                <GlobalButton appearance="solid" label="amber" icon="Bolt" color="amber" />
                <GlobalButton appearance="solid" label="orange" icon="Bolt" color="orange" />
                <GlobalButton appearance="solid" label="red" icon="Bolt" color="red" />
                <GlobalButton appearance="solid" label="black" icon="Bolt" color="black" />
                <GlobalButton appearance="solid" label="gray" icon="Bolt" color="gray" />
                <GlobalButton appearance="solid" label="violet" icon="Bolt" color="violet" />
                <GlobalButton appearance="solid" label="pink" icon="Bolt" color="pink" />
                <GlobalButton appearance="solid" label="neutral" icon="Bolt" color="neutral" />
                <GlobalButton appearance="solid" label="yellow" icon="Bolt" color="yellow" />
                <GlobalButton appearance="solid" label="lime" icon="Bolt" color="lime" />
                <GlobalButton appearance="solid" label="emerald" icon="Bolt" color="emerald" />
                <GlobalButton appearance="solid" label="teal" icon="Bolt" color="teal" />
                <GlobalButton appearance="solid" label="cyan" icon="Bolt" color="cyan" />
                <GlobalButton appearance="solid" label="sky" icon="Bolt" color="sky" />
                <GlobalButton appearance="solid" label="indigo" icon="Bolt" color="indigo" />
                <GlobalButton appearance="solid" label="fuchsia" icon="Bolt" color="fuchsia" />
                <GlobalButton appearance="solid" label="rose" icon="Bolt" color="rose" />
                <GlobalButton appearance="solid" label="slate" icon="Bolt" color="slate" />
                <GlobalButton appearance="solid" label="zinc" icon="Bolt" color="zinc" />
                <GlobalButton appearance="solid" label="stone" icon="Bolt" color="stone" />
              </div>
            </Card>
            <Card title="Botões com Dropdown / Popover">
              <div class="flex flex-wrap items-center gap-3">
                <PeriodPickerButton v-model="period2" />
                <TimePickerButton v-model:value="time" />
                <TimeRangePickerButton v-model:start="timeStart" v-model:end="timeEnd" @apply="applyTimeRange" />
                <SelectorButton :types="types" :value="selectedType" @select="val => selectedType = val" />
                <SelectorButton label="Categorias" :types="categories" :value="selectedCategories" multiple @select="val => selectedCategories = val" />
                <DeleteConfirmButton @confirm="onDelete" />
              </div>
            </Card>
          </div>
        </a-tab-pane>
        <a-tab-pane key="dashboard" tab="Dashboard">
          <div class="space-y-6">
            <Card title="StatCards">
              <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard title="Receita Mensal" :value="530" format="currency" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
                <StatCard title="Agendamentos" :value="125" format="number" icon="Calendar" variant="green" variantStyle="soft" />
                <StatCard title="Ticket Médio" :value="265" format="currency" icon="TrendingUp" variant="violet" variantStyle="soft" />
                <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pontos'" icon="HeartHandshake" variant="green" variantStyle="soft" />
              </div>
            </Card>
            <Card title="StatCards: Variações">
              <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <StatCard v-for="(v,i) in statVariants" :key="i" :title="v.title" :value="v.value" :format="v.format" :currency="v.currency" :locale="v.locale" :fractionDigits="v.fractionDigits" :delta="v.delta" :deltaSuffix="v.deltaSuffix" :invert="v.invert" :loading="v.loading" :showTrendIcon="v.showTrendIcon" :icon="v.icon" :iconBg="v.iconBg" :iconColor="v.iconColor" :variant="v.variant" :variantStyle="v.variantStyle" :footerBadgeText="v.footerBadgeText" :footerBadgeColor="v.footerBadgeColor" />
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
        </a-tab-pane>
        <a-tab-pane key="icons" tab="Ícones">
          <Card title="Ícones Disponíveis">
            <div class="space-y-3">
              <a-input v-model:value="iconQuery" placeholder="Buscar ícone..." allowClear />
              <div class="max-h-[600px] overflow-y-auto">
                <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  <button v-for="name in filteredIcons" :key="name" class="flex items-center gap-2 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50" @click="copyIcon(name)">
                    <Icon :name="name" class="w-5 h-5" />
                    <span class="text-sm">{{ name }}</span>
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </a-tab-pane>
      </a-tabs>


    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '../components/layout/AppShell.vue'
import PageHeader from '../components/layout/PageHeader.vue'
import Card from '../components/ui/Card.vue'
import StatCard from '../components/ui/StatCard.vue'
import PeriodPickerButton from '../components/ui/PeriodPickerButton.vue'
import ChartCardLine from '../components/charts/ChartCardLine.vue'
import ChartCardDonut from '../components/charts/ChartCardDonut.vue'
import ChartCardBar from '../components/charts/ChartCardBar.vue'
import ChartCardMixed from '../components/charts/ChartCardMixed.vue'
import CreateUpdateButton from '../components/ui/buttons/CreateUpdateButton.vue'
import ViewButton from '../components/ui/buttons/ViewButton.vue'
import OpenCloseButton from '../components/ui/buttons/OpenCloseButton.vue'
import DeleteConfirmButton from '../components/ui/buttons/DeleteConfirmButton.vue'
import DatePickerButton from '../components/ui/buttons/DatePickerButton.vue'
import ReportButton from '../components/ui/buttons/ReportButton.vue'
import TimePickerButton from '../components/ui/buttons/TimePickerButton.vue'
import TimeRangePickerButton from '../components/ui/buttons/TimeRangePickerButton.vue'
import SelectorButton from '../components/ui/buttons/SelectorButton.vue'
import GlobalButton from '../components/ui/buttons/GlobalButton.vue'
import PrimaryButton from '../components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '../components/ui/buttons/SecondaryButton.vue'
import Icon from '../components/ui/Icon.vue'
import * as LucideIcons from 'lucide-vue-next'
import { message } from 'ant-design-vue'
import { ref, computed } from 'vue'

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
const period = ref({ start: null, end: null, key: 'custom' })
const period2 = ref({ start: null, end: null, key: 'custom' })
const time = ref('')
const timeStart = ref('')
const timeEnd = ref('')
const selectedType = ref(null)
const types = [ { label: 'Consulta', value: 'consulta' }, { label: 'Procedimento', value: 'procedimento' } ]
const categories = [
  { label: 'Promoções', value: 'promo' },
  { label: 'Novidades', value: 'news' },
  { label: 'Estéticos', value: 'esthetic' },
  { label: 'Cirúrgicos', value: 'surgery' },
  { label: 'Dermatológicos', value: 'derm' },
]
const selectedCategories = ref([])
const openState = ref('closed')
const activeTab = ref('buttons')

function onSave(){}
function onView(){}
function onDelete(){}
function applyTimeRange(){}
function onRegister(){}
function onUpdate(){}
function onCancel(){}
function onPrimary(){}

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

const iconQuery = ref('')
const exclude = ['AlignHorizontalDistributeCenter', 'AlignHorizontalDistributeCenterLeft', 'AlignHorizontalDistributeCenterRight',
  'AlignHorizontalDistributeEnd', 'AlignHorizontalDistributeStart', 'AlignHorizontalDistributeCenter', 'AlignHorizontalDistributeEnd',
  'AlignHorizontalJustifyCenter', 'AlignHorizontalJustifyEnd', 'AlignHorizontalJustifyStart', 'AlignHorizontalSpaceAround', 
  'AlignHorizontalSpaceBetween', 'AlignVerticalDistributeCenter', 'AlignVerticalDistributeEnd', 'AlignVerticalDistributeEnd', 'AlignVerticalDistributeStart',
  'AlignVerticalSpaceAround', 'AlignVerticalSpaceBetween', 'ArrowDownLeftFromCircle', 'ArrowDownLeftFromSquare', 'ArrowDownRightFromCircle', 
  'ArrowDownRightFromSquare', 'ArrowDownRightSquare', 'AlignVerticalJustifyCenter',
  'CircleArrowOutDownRight', 'CircleArrowOutDownLeft', 'LucideAlignCenterHorizontal', 'LucideAlignCenterVertical', 'LucideAlignHorizontalJustifyEnd', 'LucideAlignHorizontalJustifyStart',
  'ChartNoAxesColumnDecreasing', 'ChartNoAxesColumnIncreasing', 'LucideAlignEndHorizontal', 'LucideAlignHorizontalDistributeCenter', 'LucideAlignHorizontalDistributeEnd', 'LucideAlignHorizontalDistributeStart',
  'LucideAlignHorizontalJustifyCenter', 'LucideAlignStartHorizontal', 'LucideAlignVerticalDistributeCenter', 'LucideAlignVerticalDistributeEnd', 'LucideAlignVerticalDistributeStart',
  'LucideAlignHorizontalSpaceAround', 'LucideAlignHorizontalSpaceBetween', 'LucideAlignVerticalJustifyCenter', 'LucideAlignVerticalJustifyEnd', 'LucideAlignVerticalJustifyStart', 'LucideAlignVerticalSpaceAround', 'LucideAlignVerticalSpaceBetween',
  'ArrowUpRightFromCircle', 'ArrowUpRightFromSquare', 'LucideArrowDownFromLine', 'LucideArrowDownLeftFromCircle', 'LucideArrowDownLeftFromSquare', 'LucideArrowDownLeftSquare', 'LucideArrowDownSquare',
  'LucideBadgeIndianRupee', 'LucideBadgeJapaneseYen', 'LucideBarChartHorizontal', 'LucideBarChartHorizontalBig', 'LucideBetweenHorizonalEnd', 'LucideBetweenHorizonalStart', 'LucideBetweenHorizontalEnd', 'LucideBetweenHorizontalStart', 'LucideBetweenVerticalEnd', 'LucideBetweenVerticalStart',
  'LucideChartBarDecreasing', 'LucideChartColumnIncreasing', 'LucideChartColumnStacked', 'LucideChartNoAxesColumn', 'LucideChartNoAxesColumnDecreasing', 'LucideChartNoAxesColumnDecreasing', 'LucideChartNoAxesColumnIncreasing', 'LucideChartNoAxesCombined', 'LucideChartNoAxesGantt',
  'LucideCircleArrowOutDownLeft', 'LucideCircleArrowOutDownRight', 'LucideCircleArrowOutUpLeft', 'LucideCircleArrowOutUpRight', 'LucideCirclePoundSterling', 'LucideGalleryHorizontalEnd', 'LucideGamepadDirectional', 'LucideGitCompareArrows', 'LucideGitPullRequestClosed', 'LucideGitPullRequestCreate', 'LucideGitPullRequestCreateArrow', 'LucideGitPullRequestDraft',
  'icons', 'SquareBottomDashedScissors', 'ScissorsSquareDashedBottom', 'MousePointerSquareDashed', 'MessageCircleQuestionMark'
]
const iconNames = Object.entries(LucideIcons)
  .filter(([n, comp]) => comp && (typeof comp === 'object' || typeof comp === 'function'))
  .filter(([n]) => n !== 'Icon' && n !== 'createLucideIcon' && n !== 'default')
  .filter(([n]) => !n.endsWith('Icon'))
  .filter(([n]) => !exclude.includes(n))
  .map(([n]) => n)
const filteredIcons = computed(() => {
  const q = iconQuery.value.trim().toLowerCase()
  return q ? iconNames.filter(n => n.toLowerCase().includes(q) && !exclude.includes(n)) : iconNames
})
function copyIcon(name){
  navigator.clipboard?.writeText(name)
  message.success(`Copiado: ${name}`)
}
</script>
