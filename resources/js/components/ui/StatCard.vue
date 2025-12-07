<template>
  <Card :actions="!!icon" :class="variantClasses" headerClass="pb-2">
    <template #title>
      <span class="flex items-center gap-2">{{ title }}</span>
    </template>
    <template #actions>
      <div v-if="icon" :class="iconWrapClass">
        <Icon :name="icon" :class="iconClass" />
      </div>
    </template>
    <div v-if="loading" class="animate-pulse space-y-2">
      <div class="h-6 w-24 bg-neutral-200 rounded"></div>
      <div class="h-3 w-32 bg-neutral-200 rounded"></div>
    </div> 
    <template v-else>
      <div class="text-2xl font-semibold -mt-1">{{ formattedValue }}</div>
      <div v-if="deltaDisplay" class="text-xs flex items-center gap-1" :class="deltaClass" :title="deltaTooltip">
        <Icon v-if="showTrendIcon && trendIconName" :name="trendIconName" class="w-3.5 h-3.5" />
        <span>{{ deltaDisplay }}</span>
      </div>
      <div v-if="footerBadgeText" class="-ml-1">
        <span :class="badgeClass">{{ footerBadgeText }}</span>
      </div>
    </template>
  </Card>
</template>

<script setup>
import Card from './Card.vue'
import Icon from './Icon.vue'
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [Number, String], required: true },
  format: { type: String, default: 'number' },
  currency: { type: String, default: 'BRL' },
  locale: { type: String, default: 'pt-BR' },
  fractionDigits: { type: Number, default: 0 },
  delta: { type: Number, default: null },
  deltaSuffix: { type: String, default: 'vs mês anterior' },
  invert: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  showTrendIcon: { type: Boolean, default: true },
  icon: { type: String, default: null },
  iconBg: { type: Boolean, default: true },
  iconColor: { type: String, default: '' },
  variant: { type: String, default: 'default' },
  variantStyle: { type: String, default: 'gradient' },
  footerBadgeText: { type: String, default: '' },
  footerBadgeColor: { type: String, default: 'neutral' }
})

const formattedValue = computed(() => {
  if (props.format === 'currency') {
    const num = typeof props.value === 'number' ? props.value : Number(props.value)
    return new Intl.NumberFormat(props.locale, { style: 'currency', currency: props.currency, minimumFractionDigits: props.fractionDigits, maximumFractionDigits: props.fractionDigits }).format(num)
  }
  if (props.format === 'percent') {
    const num = typeof props.value === 'number' ? props.value : Number(props.value)
    return `${num.toLocaleString(props.locale, { minimumFractionDigits: props.fractionDigits, maximumFractionDigits: props.fractionDigits })}%`
  }
  const txt = typeof props.value === 'number'
    ? props.value.toLocaleString(props.locale, { minimumFractionDigits: props.fractionDigits, maximumFractionDigits: props.fractionDigits })
    : String(props.value)
  return txt
})

const deltaClass = computed(() => {
  if (props.delta === null || props.delta === 0) return 'text-neutral-500'
  const positive = props.delta > 0
  if (props.invert) return positive ? 'text-red-500' : 'text-green-600'
  return positive ? 'text-green-600' : 'text-red-500'
})

const deltaDisplay = computed(() => {
  if (props.delta === null) return null
  const sign = props.delta > 0 ? '+' : props.delta < 0 ? '' : ''
  const abs = Math.abs(props.delta)
  const num = abs.toLocaleString(props.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const suffix = props.deltaSuffix ? ` ${props.deltaSuffix}` : ''
  return `${sign}${num}%${suffix}`
})

const improved = computed(() => {
  if (props.delta === null || props.delta === 0) return null
  const positive = props.delta > 0
  return props.invert ? !positive : positive
})

const trendIconName = computed(() => {
  if (props.delta === null || props.delta === 0) return 'Minus'
  return improved.value ? 'ArrowUpRight' : 'ArrowDownRight'
})

const deltaTooltip = computed(() => {
  if (props.delta === null) return ''
  if (props.delta === 0) return 'Sem variação'
  return improved.value ? 'Melhora em relação ao período anterior' : 'Piora em relação ao período anterior'
})

const variantClasses = computed(() => {
  const solid = {
    default: 'bg-white border-neutral-200',
    green: 'bg-green-50 border-green-200',
    sky: 'bg-sky-50 border-sky-200',
    violet: 'bg-violet-50 border-violet-200',
    amber: 'bg-amber-50 border-amber-200',
    blue: 'bg-blue-50 border-blue-200',
    cyan: 'bg-cyan-50 border-cyan-200',
    rose: 'bg-rose-50 border-rose-200'
  }
  const gradient = {
    default: solid.default,
    green: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200',
    sky: 'bg-gradient-to-br from-sky-50 to-sky-100 border-sky-200',
    violet: 'bg-gradient-to-br from-violet-50 to-violet-100 border-violet-200',
    amber: 'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200',
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200',
    cyan: 'bg-gradient-to-br from-cyan-50 to-cyan-100 border-cyan-200',
    rose: 'bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200'
  }
  const soft = {
    default: solid.default,
    green: 'bg-gradient-to-br from-white to-green-100 border-green-200',
    sky: 'bg-gradient-to-br from-white to-sky-100 border-sky-200',
    violet: 'bg-gradient-to-br from-white to-violet-100 border-violet-200',
    amber: 'bg-gradient-to-br from-white to-amber-100 border-amber-200',
    blue: 'bg-gradient-to-br from-white to-blue-100 border-blue-200',
    cyan: 'bg-gradient-to-br from-white to-cyan-100 border-cyan-200',
    rose: 'bg-gradient-to-br from-white to-rose-100 border-rose-200'
  }
  const map = props.variantStyle === 'solid' ? solid : (props.variantStyle === 'soft' ? soft : gradient)
  return map[props.variant] || map.default
})

const iconTint = computed(() => {
  const tint = {
    default: { bg: 'bg-neutral-100', fg: 'text-neutral-600' },
    green: { bg: 'bg-green-100', fg: 'text-green-600' },
    sky: { bg: 'bg-sky-100', fg: 'text-sky-600' },
    violet: { bg: 'bg-violet-100', fg: 'text-violet-600' },
    amber: { bg: 'bg-amber-100', fg: 'text-amber-600' },
    blue: { bg: 'bg-blue-100', fg: 'text-blue-600' },
    cyan: { bg: 'bg-cyan-100', fg: 'text-cyan-600' },
    rose: { bg: 'bg-rose-100', fg: 'text-rose-600' }
  }
  return tint[props.variant] || tint.default
})

const iconWrapClass = computed(() => {
  const base = 'w-8 h-8 rounded-[4px] rounded-tr-[10px] flex items-center justify-center -mt-[11px] -mb-[12px] -mr-[11px]'
  return props.iconBg ? `${base} ${iconTint.value.bg}` : base
})

const iconClass = computed(() => {
  const size = 'w-4 h-4'
  const color = props.iconColor ? props.iconColor : iconTint.value.fg
  return `${size} ${color}`
})

const badgeTint = computed(() => {
  const map = {
    neutral: { bg: 'bg-neutral-100', fg: 'text-neutral-700' },
    green: { bg: 'bg-green-100', fg: 'text-green-700' },
    amber: { bg: 'bg-amber-100', fg: 'text-amber-700' },
    rose: { bg: 'bg-rose-100', fg: 'text-rose-700' },
    violet: { bg: 'bg-violet-100', fg: 'text-violet-700' },
    sky: { bg: 'bg-sky-100', fg: 'text-sky-700' },
    blue: { bg: 'bg-blue-100', fg: 'text-blue-700' },
    cyan: { bg: 'bg-cyan-100', fg: 'text-cyan-700' }
  }
  return map[props.footerBadgeColor] || map.neutral
})

const badgeClass = computed(() => `inline-flex items-center px-2 py-[2px] rounded-full text-xs font-medium ${badgeTint.value.bg} ${badgeTint.value.fg}`)
</script>
