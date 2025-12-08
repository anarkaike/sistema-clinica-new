import { lightenHex, darkenHex, saturateHex, desaturateHex } from './color'

export function getVariantStyles(variant){
  const key = (variant === 'purple') ? 'violet' : variant
  const map = {
    green:  { text:'#16a34a', hover:'#15803d', bright:'#22c55e', base:'#dcfce7', hoverEnd:'#bbf7d0' },
    blue:   { text:'#2563eb', hover:'#1d4ed8', bright:'#0a66fc', base:'#dbeafe', hoverEnd:'#bfdbfe' },
    amber:  { text:'#f59e0b', hover:'#d97706', bright:'#f59e0b', base:'#fef3c7', hoverEnd:'#fde68a' },
    orange: { text:'#ea580c', hover:'#c2410c', bright:'#f97316', base:'#ffedd5', hoverEnd:'#fed7aa' },
    red:    { text:'#dc2626', hover:'#b91c1c', bright:'#ef4444', base:'#fee2e2', hoverEnd:'#fecaca' },
    black:  { text:'#111827', hover:'#000000', bright:'#4b5563', light:'#9ca3af', base:'#f3f4f6', hoverEnd:'#e5e7eb' },
    gray:   { text:'#4b5563', hover:'#1f2937', bright:'#9ca3af', base:'#e5e7eb', hoverEnd:'#d1d5db' },
    violet: { text:'#7c3aed', hover:'#6d28d9', bright:'#8b5cf6', light:'#a78bfa', base:'#ede9fe', hoverEnd:'#ddd6fe' },
    pink:   { text:'#db2777', hover:'#be185d', bright:'#ec4899', light:'#f9a8d4', base:'#fce7f3', hoverEnd:'#fbcfe8' },
    neutral:{ text:'#525252', hover:'#1f2937', bright:'#9ca3af', base:'#f5f5f5', hoverEnd:'#e5e5e5' },
    yellow: { text:'#ca8a04', hover:'#a16207', bright:'#eab308', base:'#fef9c3', hoverEnd:'#fde68a' },
    lime:   { text:'#65a30d', hover:'#4d7c0f', bright:'#84cc16', base:'#ecfccb', hoverEnd:'#d9f99d' },
    emerald:{ text:'#059669', hover:'#047857', bright:'#10b981', base:'#d1fae5', hoverEnd:'#a7f3d0' },
    teal:   { text:'#0d9488', hover:'#0f766e', bright:'#14b8a6', base:'#ccfbf1', hoverEnd:'#99f6e4' },
    cyan:   { text:'#0891b2', hover:'#0e7490', bright:'#06b6d4', base:'#cffafe', hoverEnd:'#a5f3fc' },
    sky:    { text:'#0284c7', hover:'#0369a1', bright:'#0ea5e9', base:'#e0f2fe', hoverEnd:'#bae6fd' },
    indigo: { text:'#4f46e5', hover:'#4338ca', bright:'#6366f1', light:'#a5b4fc', base:'#e0e7ff', hoverEnd:'#c7d2fe' },
    fuchsia:{ text:'#c026d3', hover:'#a21caf', bright:'#d946ef', base:'#fae8ff', hoverEnd:'#f5d0fe' },
    rose:   { text:'#e11d48', hover:'#be123c', bright:'#f43f5e', base:'#ffe4e6', hoverEnd:'#fecdd3' },
    slate:  { text:'#475569', hover:'#1e293b', bright:'#94a3b8', base:'#e2e8f0', hoverEnd:'#cbd5e1' },
    zinc:   { text:'#52525b', hover:'#27272a', bright:'#a1a1aa', base:'#e4e4e7', hoverEnd:'#d4d4d8' },
    stone:  { text:'#57534e', hover:'#292524', bright:'#a8a29e', base:'#e7e5e4', hoverEnd:'#d6d3d1' }
  }
  return map[key]
}

export function getSeriesColors(variant, count=6, appearance='soft'){
  const s = getVariantStyles(variant)
  if (!s) return ['#22c55e','#f59e0b','#7c3aed','#0ea5e9','#e11d48','#3b82f6'].slice(0, count)
  const base1 = s.bright
  const base2 = saturateHex(s.bright, 0.15)
  const base3 = darkenHex(s.bright, 0.15)
  const base4 = s.text
  const base5 = lightenHex(s.text, 0.2)
  const base6 = desaturateHex(s.text, 0.2)
  const arr = [base1, base2, base3, base4, base5, base6]
  return arr.slice(0, count)
}

