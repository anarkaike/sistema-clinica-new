export type ColorBlock = { bg?: string; text?: string; border?: string; gradient?: Array<{ color: string; position: number }>; gradientAngle?: number }
export type ThemeConfigs = any

export const pickActive = (configs: ThemeConfigs, themeKey: string, colorKey: string, subKey: 'default' | 'header' | 'footer') => {
  const theme = configs?.[themeKey] || {}
  const colorMain = theme?.colors?.[colorKey]?.colorMain || {}
  const block: ColorBlock = colorMain?.[subKey] || {}
  return { theme, colorMain, block }
}

export const toCssVars = (block: ColorBlock) => {
  const start = block?.gradient?.[0]?.color || block?.bg || '#CCCCCC'
  const end = block?.gradient?.[1]?.color || '#FFFFFF'
  const angle = block?.gradientAngle ?? 0
  const vars: Record<string, string> = {}
  vars['--ui-bg'] = block?.bg || '#FFFFFF'
  vars['--ui-text'] = block?.text || '#000000'
  vars['--ui-border'] = block?.border || '#000000'
  vars['--ui-title'] = (block as any)?.title || vars['--ui-text']
  vars['--ui-subtitle'] = (block as any)?.subtitle || vars['--ui-text']
  vars['--ui-icon'] = (block as any)?.icon || vars['--ui-text']
  vars['--ui-highlight'] = (block as any)?.highlight || vars['--ui-title']
  vars['--ui-shadow'] = (block as any)?.shadow || vars['--ui-border']
  vars['--ui-grad-start'] = start
  vars['--ui-grad-end'] = end
  vars['--ui-grad-angle'] = `${angle}deg`
  if (block?.bg) vars['--btn-base'] = block.bg
  if (block?.text) vars['--btn-text'] = block.text
  if (block?.border) vars['--btn-border'] = block.border
  vars['--btn-grad-start'] = start
  vars['--btn-grad-end'] = end
  vars['--btn-grad-angle'] = `${angle}deg`
  if (block?.bg) vars['--card-base'] = block.bg
  if (block?.text) vars['--card-text'] = block.text
  if (block?.border) vars['--card-border'] = block.border
  vars['--card-grad-start'] = start
  vars['--card-grad-end'] = end
  vars['--card-grad-angle'] = `${angle}deg`
  vars['--card-header-base'] = block?.bg || ''
  vars['--card-header-text'] = block?.text || ''
  vars['--card-header-border'] = block?.border || ''
  vars['--card-header-grad-start'] = start
  vars['--card-header-grad-end'] = end
  vars['--card-header-grad-angle'] = `${angle}deg`
  // Badge/footer tokens
  if (block?.bg) vars['--badge-bg'] = block.bg
  if (block?.text) vars['--badge-fg'] = block.text
  return vars
}

export const toCssVarsDefault = (block: ColorBlock) => {
  const start = block?.gradient?.[0]?.color || block?.bg || '#CCCCCC'
  const end = block?.gradient?.[1]?.color || '#FFFFFF'
  const angle = block?.gradientAngle ?? 0
  const vars: Record<string, string> = {}
  vars['--ui-bg'] = block?.bg || '#FFFFFF'
  vars['--ui-text'] = block?.text || '#000000'
  vars['--ui-border'] = block?.border || '#000000'
  vars['--ui-title'] = (block as any)?.title || vars['--ui-text']
  vars['--ui-subtitle'] = (block as any)?.subtitle || vars['--ui-text']
  vars['--ui-icon'] = (block as any)?.icon || vars['--ui-text']
  vars['--ui-highlight'] = (block as any)?.highlight || vars['--ui-title']
  vars['--ui-shadow'] = (block as any)?.shadow || vars['--ui-border']
  vars['--ui-grad-start'] = start
  vars['--ui-grad-end'] = end
  vars['--ui-grad-angle'] = `${angle}deg`
  if (block?.bg) vars['--btn-base'] = block.bg
  if (block?.text) vars['--btn-text'] = block.text
  if (block?.border) vars['--btn-border'] = block.border
  vars['--btn-grad-start'] = start
  vars['--btn-grad-end'] = end
  vars['--btn-grad-angle'] = `${angle}deg`
  if (block?.bg) vars['--card-base'] = block.bg
  if (block?.text) vars['--card-text'] = block.text
  if (block?.border) vars['--card-border'] = block.border
  vars['--card-grad-start'] = start
  vars['--card-grad-end'] = end
  vars['--card-grad-angle'] = `${angle}deg`
  return vars
}

export const toCssVarsHeader = (block: ColorBlock) => {
  const start = block?.gradient?.[0]?.color || block?.bg || '#CCCCCC'
  const end = block?.gradient?.[1]?.color || '#FFFFFF'
  const angle = block?.gradientAngle ?? 0
  const vars: Record<string, string> = {}
  vars['--card-header-base'] = block?.bg || ''
  vars['--card-header-text'] = block?.text || ''
  vars['--card-header-border'] = block?.border || ''
  vars['--card-header-grad-start'] = start
  vars['--card-header-grad-end'] = end
  vars['--card-header-grad-angle'] = `${angle}deg`
  return vars
}

export const toCssVarsFooter = (block: ColorBlock) => {
  const vars: Record<string, string> = {}
  vars['--badge-bg'] = block?.bg || ''
  vars['--badge-fg'] = block?.text || ''
  return vars
}

export const toCssVarsAll = (colorMain: any) => {
  const d = toCssVarsDefault(colorMain?.default || {})
  const h = toCssVarsHeader(colorMain?.header || {})
  const f = toCssVarsFooter(colorMain?.footer || {})
  return { ...d, ...h, ...f }
}

export const applyCssVars = (el: any, vars: Record<string, string>) => {
  const node: HTMLElement | null = el && (el.$el || el)
  if (!node || !vars || typeof (node as any).setAttribute !== 'function') return
  node.setAttribute('data-theme-scope', 'true')
  Object.entries(vars).forEach(([k, v]) => { if (v !== undefined && v !== null) (node as HTMLElement).style.setProperty(k, v) })
}

export const getScopeVars = (el: any, names: string[]) => {
  const node: HTMLElement | null = el && (el.$el || el)
  const scope = (node && (node.closest && node.closest('[data-theme-scope]'))) || document.documentElement
  const css = getComputedStyle(scope as HTMLElement)
  const out: Record<string, string> = {}
  names.forEach(n => { out[n] = css.getPropertyValue(n).trim() })
  return out
}
export const buildCssFromTheme = (configs: ThemeConfigs) => {
  const lines: string[] = []
  const themes = Object.keys(configs || {})
  themes.forEach(themeKey => {
    const theme = configs[themeKey] || {}
    const colors = (theme.colors || {}) as Record<string, any>
    Object.keys(colors).forEach(colorKey => {
      const cm = colors[colorKey]?.colorMain || {}
      ;(['default','header','footer'] as const).forEach(subKey => {
        const block = cm[subKey] || {}
        const vars = toCssVars(block)
        const selector = `.theme-${themeKey}.variant-${colorKey}.${subKey}`
        lines.push(`${selector} {`)
        Object.entries(vars).forEach(([k, v]) => { lines.push(`  ${k}: ${v};`) })
        lines.push(`}`)
      })
    })
  })
  return lines.join('\n')
}
