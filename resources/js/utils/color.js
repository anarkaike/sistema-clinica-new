export function hexToRgba(hex, alpha){
  const h = hex.replace('#','')
  const r = parseInt(h.substring(0,2),16)
  const g = parseInt(h.substring(2,4),16)
  const b = parseInt(h.substring(4,6),16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function lightenHex(hex, amount){
  const h = hex.replace('#','')
  const r = parseInt(h.substring(0,2),16)
  const g = parseInt(h.substring(2,4),16)
  const b = parseInt(h.substring(4,6),16)
  const lr = Math.round(r + (255 - r) * amount)
  const lg = Math.round(g + (255 - g) * amount)
  const lb = Math.round(b + (255 - b) * amount)
  const toHex = (n) => n.toString(16).padStart(2, '0')
  return `#${toHex(lr)}${toHex(lg)}${toHex(lb)}`
}

export function darkenHex(hex, amount){
  const h = hex.replace('#','')
  const r = parseInt(h.substring(0,2),16)
  const g = parseInt(h.substring(2,4),16)
  const b = parseInt(h.substring(4,6),16)
  const dr = Math.round(r * (1 - amount))
  const dg = Math.round(g * (1 - amount))
  const db = Math.round(b * (1 - amount))
  const toHex = (n) => n.toString(16).padStart(2, '0')
  return `#${toHex(dr)}${toHex(dg)}${toHex(db)}`
}

function clamp(n, min, max){
  return Math.min(max, Math.max(min, n))
}

function hexToRgb(hex){
  const h = hex.replace('#','')
  return {
    r: parseInt(h.substring(0,2),16),
    g: parseInt(h.substring(2,4),16),
    b: parseInt(h.substring(4,6),16)
  }
}

function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255
  const max = Math.max(r,g,b), min = Math.min(r,g,b)
  let h=0, s=0
  const l = (max + min) / 2
  if (max !== min){
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch(max){
      case r: h = (g - b) / d + (g < b ? 6 : 0); break
      case g: h = (b - r) / d + 2; break
      case b: h = (r - g) / d + 4; break
    }
    h /= 6
  }
  return { h, s, l }
}

function hslToHex(h,s,l){
  function hue2rgb(p, q, t){
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1/6) return p + (q - p) * 6 * t
    if (t < 1/2) return q
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
    return p
  }
  let r, g, b
  if (s === 0){
    r = g = b = l
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }
  const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export function saturateHex(hex, amount){
  const { r,g,b } = hexToRgb(hex)
  const { h,s,l } = rgbToHsl(r,g,b)
  const ns = clamp(s + amount, 0, 1)
  return hslToHex(h, ns, l)
}

export function desaturateHex(hex, amount){
  const { r,g,b } = hexToRgb(hex)
  const { h,s,l } = rgbToHsl(r,g,b)
  const ns = clamp(s - amount, 0, 1)
  return hslToHex(h, ns, l)
}
