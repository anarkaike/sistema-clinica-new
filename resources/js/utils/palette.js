import { lightenHex, darkenHex, saturateHex, desaturateHex, hexToRgba } from './color'
import { getVariantStyles } from './theme'

function normalizeVariant(v){
  const key = String(v || 'neutral').toLowerCase()
  return key === 'purple' ? 'violet' : key
}

function pickStyles(variant){
  return getVariantStyles(normalizeVariant(variant)) || getVariantStyles('neutral')
}

function resolveBtn(token, s, appearance, mode){
  const ap = appearance || 'soft'
  const isDark = mode === 'dark'
  if (ap === 'solid'){
    if (token === 'btn.bg') return isDark ? lightenHex(s.hover || s.text, 0.06) : (s.text)
    if (token === 'btn.text') return '#ffffff'
    if (token === 'btn.border') return darkenHex(s.text, 0.08)
    if (token === 'btn.hover') return s.hover || darkenHex(s.text, 0.12)
  }
  if (ap === 'outline'){
    if (token === 'btn.bg') return 'transparent'
    if (token === 'btn.text') return s.text
    if (token === 'btn.border') return s.text
    if (token === 'btn.hover') return hexToRgba(s.text, 0.08)
  }
  if (ap === 'ghost'){
    if (token === 'btn.bg') return 'transparent'
    if (token === 'btn.text') return s.text
    if (token === 'btn.border') return 'transparent'
    if (token === 'btn.hover') return hexToRgba(s.text, 0.08)
  }
  // soft (default)
  const base = isDark ? darkenHex(s.base, 0.4) : s.base
  if (token === 'btn.bg') return base
  if (token === 'btn.text') return s.text
  if (token === 'btn.border') return darkenHex(base, isDark ? 0.15 : 0.1)
  if (token === 'btn.hover') return isDark ? darkenHex(base, 0.08) : lightenHex(base, 0.08)
  return s.text
}

function resolveCard(token, s, appearance, mode){
  const ap = appearance || 'soft'
  const isDark = mode === 'dark'
  const base = isDark ? darkenHex(s.base, 0.35) : s.base
  if (token === 'card.body.bg'){
    if (ap === 'solid') return s.text
    if (ap === 'outline' || ap === 'ghost') return 'transparent'
    return isDark ? darkenHex('#ffffff', 0.06) : '#ffffff'
  }
  if (token === 'card.body.border'){
    if (ap === 'solid') return darkenHex(s.text, 0.12)
    if (ap === 'outline') return desaturateHex(s.text, 0.2)
    if (ap === 'ghost') return desaturateHex(s.text, 0.5)
    return darkenHex(base, isDark ? 0.2 : 0.1)
  }
  if (token === 'card.header.bg'){
    if (ap === 'solid') return darkenHex(s.text, 0.05)
    if (ap === 'outline') return hexToRgba(base, isDark ? 0.18 : 0.18)
    if (ap === 'ghost') return hexToRgba(base, isDark ? 0.12 : 0.12)
    return lightenHex(base, isDark ? 0.08 : 0.3)
  }
  if (token === 'card.header.text'){
    if (ap === 'solid') return '#ffffff'
    return s.text
  }
  return s.text
}

export function resolveToken(token, opts={}, mode='light'){
  const { variant='neutral', appearance='soft' } = opts || {}
  const s = pickStyles(variant)
  if (!s) return '#525252'
  if (String(token).startsWith('btn.')) return resolveBtn(token, s, appearance, mode)
  if (String(token).startsWith('card.')) return resolveCard(token, s, appearance, mode)
  return s.text
}

