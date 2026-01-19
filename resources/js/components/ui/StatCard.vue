<template>
  <Card v-bind="$attrs" :actions="!!(headerIcon || icon)" :variant="variant" :variantStyle="variantStyle" headerClass="pb-2" :headerIcon="headerIcon || icon" :headerIconBg="iconBg">
    <template #title>
      {{ title }}
    </template>
    <div v-if="loading" class="animate-pulse space-y-2">
      <div class="h-6 w-24 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
      <div class="h-3 w-32 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
    </div>
    <template v-else>
      <div class="text-2xl font-semibold -mt-1">{{ formattedValue }}</div>
      <div v-if="deltaDisplay" class="text-xs flex items-center gap-1" :class="deltaClass" :title="deltaTooltip">
        <!-- FORCE RENDER SVG for Neutral Trend -->
        <svg v-if="trendIconName === 'ChevronRight'" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="m9 18 6-6-6-6"/></svg>
        <Icon v-else-if="showTrendIcon && trendIconName" :name="trendIconName" class="w-3.5 h-3.5" />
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
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [Number, String], required: true },
  format: { type: String, default: 'number' },
  currency: { type: String, default: 'BRL' },
  locale: { type: String, default: 'pt-BR' },
  fractionDigits: { type: Number, default: 0 },
  delta: { type: Number, default: null },
  deltaValuePrefix: { type: String, default: '' },
  deltaValueSuffix: { type: String, default: '%' },
  deltaFractionDigits: { type: Number, default: 0 },
  deltaSuffix: { type: String, default: '' },
  invert: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  showTrendIcon: { type: Boolean, default: true },
  icon: { type: String, default: null },
  headerIcon: { type: String, default: null },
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
  const num = abs.toLocaleString(props.locale, { minimumFractionDigits: props.deltaFractionDigits, maximumFractionDigits: props.deltaFractionDigits })
  const suffixText = props.deltaSuffix || t('stat.vsPrevMonth')
  const suffix = suffixText ? ` ${suffixText}` : ''
  return `${props.deltaValuePrefix}${sign}${num}${props.deltaValueSuffix}${suffix}`
})

const improved = computed(() => {
  if (props.delta === null || props.delta === 0) return null
  const positive = props.delta > 0
  return props.invert ? !positive : positive
})

const trendIconName = computed(() => {
  if (props.delta === null || props.delta === 0) return 'ChevronRight'
  return improved.value ? 'ArrowUpRight' : 'ArrowDownRight'
})

const deltaTooltip = computed(() => {
  if (props.delta === null) return ''
  if (props.delta === 0) return t('stat.noChange')
  return improved.value ? t('stat.improved') : t('stat.worsened')
})

// Card agora trata as classes de cor via props variant/variantStyle

// Ícone do header agora é gerenciado pelo Card via props headerIcon/headerIconBg

const badgeTint = computed(() => {
  const map = {
    neutral: { bg: 'bg-neutral-100 dark:bg-neutral-800', fg: 'text-neutral-700 dark:text-neutral-200' },
    green: { bg: 'bg-green-100 dark:bg-green-900/40', fg: 'text-green-700 dark:text-green-300' },
    amber: { bg: 'bg-amber-100 dark:bg-amber-900/40', fg: 'text-amber-700 dark:text-amber-300' },
    rose: { bg: 'bg-rose-100 dark:bg-rose-900/40', fg: 'text-rose-700 dark:text-rose-300' },
    violet: { bg: 'bg-violet-100 dark:bg-violet-900/40', fg: 'text-violet-700 dark:text-violet-300' },
    sky: { bg: 'bg-sky-100 dark:bg-sky-900/40', fg: 'text-sky-700 dark:text-sky-300' },
    blue: { bg: 'bg-blue-100 dark:bg-blue-900/40', fg: 'text-blue-700 dark:text-blue-300' },
    cyan: { bg: 'bg-cyan-100 dark:bg-cyan-900/40', fg: 'text-cyan-700 dark:text-cyan-300' }
  }
  return map[props.footerBadgeColor] || map.neutral
})

const badgeClass = computed(() => `inline-flex items-center px-2 py-[2px] rounded-full text-xs font-medium ${badgeTint.value.bg} ${badgeTint.value.fg}`)
</script>
