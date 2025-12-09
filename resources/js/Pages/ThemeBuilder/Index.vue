<template>
  <AppShell>
  <div class="space-y-6">
    <div class="rounded-[10px] px-4 py-3 bg-white">
      <div class="text-sm font-bold mb-2">Construtor de Temas</div>
      <div class="flex gap-3 items-end">
        <div>
          <label class="text-xs font-semibold">Tema</label>
          <select v-model="testThemeDisplay" class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white">
            <option value="Claro">Claro</option>
            <option value="Escuro">Escuro</option>
            <option value="Alto Contraste">Alto Contraste</option>
            <option value="Natal">Natal</option>
            <option value="Ano Novo">Ano Novo</option>
          </select>
        </div>
        <div>
          <label class="text-xs font-semibold mr-2">
            Paleta de Cores:
          </label>
          <br />
          <a-popover v-model:open="palettePopoverOpen" placement="bottom" trigger="click">
            <template #content>
              <div class="min-w-[280px] max-w-[400px]">
                <div class="grid grid-cols-2 gap-2">
                  <div :style="{ backgroundColor: '#e5e7eb', color: '#111827' }" class="rounded px-2 py-2 cursor-pointer flex items-center gap-2" @click="selectPalette('Todas')">
                    <Icon name="Palette" class="w-4 h-4" />
                    <span class="text-xs font-semibold">Todas</span>
                  </div>
                  <div v-for="v in variants" :key="'tile-'+v" :style="variantOptionStyle(v)" class="rounded px-2 py-2 cursor-pointer flex items-center gap-2 justify-between" @click="selectPalette(v)">
                    <div class="flex items-center gap-2">
                      <Icon name="Palette" class="w-4 h-4" />
                      <span class="text-xs font-semibold">{{ v }}</span>
                    </div>
                    <Icon name="Check" v-if="paletteSelected === v" class="w-4 h-4" />
                  </div>
                </div>
              </div>
            </template>
            <a-button class="mt-2 w-[150px]" :style="paletteButtonStyle">
              <div class="flex items-center justify-between">
                {{ paletteSelected[0].toUpperCase() + paletteSelected.substring(1) }}
                <Icon name="Check" v-if="paletteSelected !== 'Todas'" class="w-4 h-4" />
              </div>
            </a-button>
          </a-popover>
        </div>
        <div>
          <label class="text-xs font-semibold">Aparência</label>
          <select v-model="appearance" class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white">
            <option value="soft">Soft</option>
            <option value="solid">Solid</option>
            <option value="outline">Outline</option>
            <option value="ghost">Ghost</option>
          </select>
        </div>
        <div class="w-[50px]">
          <label class="text-xs font-semibold">Fundo 1</label>
          <br />
          <input type="color" v-model="backgrounds.bg1" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Fundo 2</label>
          <br />
          <input type="color" v-model="backgrounds.bg2" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div class="w-[50px]">
          <label class="text-xs font-semibold">Fundo 3</label>
          <br />
          <input type="color" v-model="backgrounds.bg3" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
      </div>
      <div class="mt-3 flex items-center gap-2">
        <GlobalButtonNew :label="'Copiar JSON'" icon="Clipboard" @click="copyJson" />
        <span class="text-xs" v-if="copied">Copiado!</span>
      </div>
    </div>

    <div v-if="paletteSelected !== 'Todas'" class="rounded-[10px] border px-4 py-3 bg-white">
      <div class="text-sm font-bold mb-2 flex items-center">
        Ajustes Finos da Paleta
      </div>
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        
        <div>
          <label class="text-xs font-semibold">Cor Base (#hex)</label>
          <input type="color" v-model="editor.base" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Texto sobre Base (#hex)</label>
          <input type="color" v-model="editor.overlayText" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Borda Preferencial (#hex)</label>
          <input type="color" v-model="editor.border" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Ângulo do Degradê (Área)</label>
          <input type="number" v-model.number="editor.angle" min="0" max="360" class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white" />
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3">
        <div>
          <label class="text-xs font-semibold">Degradê – Início (#hex)</label>
          <input type="color" v-model="editor.startHex" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Degradê – Fim (#hex)</label>
          <input type="color" v-model="editor.endHex" class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white" />
        </div>
        <div>
          <label class="text-xs font-semibold">Ângulo do Degradê (Header)</label>
          <input type="number" v-model.number="editor.headerAngle" min="0" max="360" class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white" />
        </div>
        <div class="flex items-end">
          <GlobalButtonNew :label="'Aplicar Ajustes'" icon="Wrench" :variant="variant" :appearance="appearance" @click="applyOverrides" />
        </div>
      </div>
    </div>

    <div class="rounded-[10px] border">
      <div class="flex items-center justify-between px-4 py-2">
        <div class="text-sm font-bold">Área de Teste de Componentes</div>
      </div>
      <div class="p-4" :style="`background-color: ${backgrounds.bg1}`">

        <div class="text-sm font-bold mb-2">Prévia – Botões</div>
        <div class="gap-3">
          <GlobalButtonNew v-for="v in displayedVariants" :key="'btn-' + v" :label="v" :variant="v" :appearance="appearance" icon="Check" :mode="testMode" :preset="presetTestRef" :gradientAngle="editor.angle" :overrideBase="paletteSelected !== 'Todas' ? editor.base : ''" :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''" :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''" />
        </div>

        <div class="text-sm font-bold mb-2 mt-5">Prévia – Cards</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <CardNew v-for="v in displayedVariants" :key="'card-' + v" :title="'Card ' + v" :subtitle="'Exemplo ' + appearance" :variant="v" :appearance="appearance" :mode="testMode" :preset="presetTestRef" :gradientAngle="editor.angle" :headerGradientAngle="editor.headerAngle" :overrideBase="paletteSelected !== 'Todas' ? editor.base : ''" :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''" :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''">
            <div class="text-xs">Conteúdo demonstrativo</div>
          </CardNew>
        </div>

        <div class="rounded-[10px] border px-4 py-3 mt-5" :style="`background-color: ${backgrounds.bg2}`">
          <div class="text-sm font-bold mb-2">Prévia – Botões</div>
          <div class="gap-3">
            <GlobalButtonNew v-for="v in displayedVariants" :key="'btn-' + v" :label="v" :variant="v" :appearance="appearance" icon="Check" :mode="testMode" :preset="presetTestRef" :gradientAngle="editor.angle" :overrideBase="paletteSelected !== 'Todas' ? editor.base : ''" :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''" :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''" />
          </div>
        </div>

        <div class="rounded-[10px] border px-4 py-3 mt-4" :style="`background-color: ${backgrounds.bg2}`">
          <div class="text-sm font-bold mb-2">Prévia – Cards</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <CardNew v-for="v in displayedVariants" :key="'card-' + v" :title="'Card ' + v" :subtitle="'Exemplo ' + appearance" :variant="v" :appearance="appearance" :mode="testMode" :preset="presetTestRef" :gradientAngle="editor.angle" :headerGradientAngle="editor.headerAngle" :overrideBase="paletteSelected !== 'Todas' ? editor.base : ''" :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''" :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''">
              <div class="text-xs">Conteúdo demonstrativo</div>
            </CardNew>
          </div>
        </div>
      </div>
    </div>

    <div class="rounded-[10px] border px-4 py-3 bg-white">
      <div class="text-sm font-bold mb-2">JSON do Tema</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div class="text-xs font-semibold mb-1">Tema completo</div>
          <pre class="text-xs overflow-auto max-h-[640px] p-3 bg-neutral-50 dark:bg-slate-800 rounded">{{ jsonStr }}</pre>
        </div>
        <div>
          <div class="text-xs font-semibold mb-1">Filtrado por Paleta e Aparência</div>
          <pre class="text-xs overflow-auto max-h-[640px] p-3 bg-neutral-50 dark:bg-slate-800 rounded">{{ jsonFilteredStr }}</pre>
        </div>
      </div>
    </div>
  </div>
  </AppShell>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue'
import GlobalButtonNew from '../../components/ui/buttons/GlobalButtonNew.vue'
import CardNew from '../../components/ui/CardNew.vue'
import Icon from '../../components/ui/Icon.vue'
import { loadThemePreset, resolveTokenTheme, composeLinearGradient, pickVariant, type Appearance, type Mode } from '../../utils/paletteEngine'
import AppShell from '@components/layout/AppShell.vue'

const appearance = ref<Appearance>('soft')
const variant = ref<string>('neutral')
const variants = ['neutral','green','blue','amber','orange','red','violet','pink','yellow','lime','emerald','teal','cyan','sky','indigo','fuchsia','rose','slate','zinc','stone','gray','black']
const paletteSelected = ref<string>('Todas')
const displayedVariants = computed(() => (paletteSelected.value === 'Todas' ? variants : [paletteSelected.value]))

const jsonStr = computed(() => {
  const p = presetTestRef.value
  try { return JSON.stringify(p, null, 2) } catch { return '{}' }
})
const jsonFilteredStr = computed(() => {
  const p = presetTestRef.value as any
  if (!p) return '{}'
  const ap = appearance.value
  const pal = paletteSelected.value
  const filtered: any = { backgrounds: p.backgrounds, appearance: { [ap]: (p.appearance?.[ap] || {}) } }
  if (pal !== 'Todas') {
    filtered.variants = {}
    if (p.variants?.[pal]) filtered.variants[pal] = p.variants[pal]
  }
  if (p.targets) {
    const targets: any = {}
    Object.keys(p.targets).forEach(t => {
      const ta = p.targets[t]?.[ap]
      if (ta) { if (!targets[t]) targets[t] = {}; targets[t][ap] = ta }
    })
    if (Object.keys(targets).length) filtered.targets = targets
  }
  try { return JSON.stringify(filtered, null, 2) } catch { return '{}' }
})

const copied = ref(false)
async function copyJson(){
  try { await navigator.clipboard.writeText(jsonStr.value); copied.value = true; setTimeout(() => copied.value = false, 1500) } catch {}
}

const testThemeDisplay = ref<'Claro'|'Escuro'|'Alto Contraste'|'Natal'|'Ano Novo'>('Claro')
const testThemeMap: Record<string,string> = {
  'Claro': 'light',
  'Escuro': 'dark',
  'Alto Contraste': 'high-contrast',
  'Natal': 'christmas',
  'Ano Novo': 'new-year'
}
const testMode = computed<Mode>(() => (testThemeDisplay.value === 'Escuro') ? 'dark' : 'light')
const presetTestRef = ref<any>(null)
async function refreshTestPreset(){ presetTestRef.value = await loadThemePreset(testThemeMap[testThemeDisplay.value]) }
onMounted(refreshTestPreset)
watch(testThemeDisplay, refreshTestPreset)

const backgrounds = ref<{ bg1:string, bg2:string, bg3:string }>({ bg1: '#ffffff', bg2: '#f5f5f5', bg3: '#fafafa' })

type EditorVals = { base:string, overlayText:string, border:string, startHex:string, endHex:string, angle:number, headerAngle:number }
const defaultEditor: EditorVals = { base: '', overlayText: '', border: '', startHex: '', endHex: '', angle: 35, headerAngle: 45 }
const editorByVariant = ref<Record<string, EditorVals>>({})
const editor = ref<EditorVals>({ ...defaultEditor })

function applyOverrides(){
  try {
    const basePreset = JSON.parse(JSON.stringify(presetTestRef.value || {}))
    const vKey = paletteSelected.value === 'Todas' ? variant.value : paletteSelected.value
    basePreset.variants = basePreset.variants || {}
    basePreset.variants[vKey] = basePreset.variants[vKey] || {}
    if (editor.value.base) basePreset.variants[vKey].base = editor.value.base
    if (editor.value.overlayText) basePreset.variants[vKey].overlayText = editor.value.overlayText
    if (editor.value.border) basePreset.variants[vKey].border = editor.value.border
    if (editor.value.startHex) basePreset.variants[vKey].bright = editor.value.startHex
    if (editor.value.endHex) basePreset.variants[vKey].hover = editor.value.endHex
    presetTestRef.value = basePreset
  } catch {}
}

function variantOptionStyle(v: string){
  const p = presetTestRef.value
  if (!p) return null
  const spec = pickVariant(p, v)
  const color = spec.base
  const text = spec.overlayText || '#111827'
  return { backgroundColor: color, color: text }
}

const palettePopoverOpen = ref(false)
function selectPalette(v: string){ paletteSelected.value = v; palettePopoverOpen.value = false }
const paletteButtonStyle = computed(() => {
  const p = presetTestRef.value
  if (!p) return null
  if (paletteSelected.value === 'Todas') return { backgroundColor: '#e5e7eb', color: '#111827' }
  const spec = pickVariant(p, paletteSelected.value)
  const color = spec.base
  const text = spec.overlayText || '#111827'
  return { backgroundColor: color, color: text }
})

const tailwind500: Record<string, string> = {
  neutral: '#737373', slate: '#64748B', gray: '#6B7280', zinc: '#71717A', stone: '#78716C',
  red: '#EF4444', orange: '#F97316', amber: '#F59E0B', yellow: '#EAB308', lime: '#84CC16',
  green: '#22C55E', emerald: '#10B981', teal: '#14B8A6', cyan: '#06B6D4', sky: '#0EA5E9',
  blue: '#3B82F6', indigo: '#6366F1', violet: '#8B5CF6', fuchsia: '#D946EF', pink: '#EC4899',
  rose: '#F43F5E', black: '#000000'
}

const testAreaStyle = computed(() => {
  const preset = presetTestRef.value
  if (!preset) return null
  const containerVariant = paletteSelected.value === 'Todas' ? 'neutral' : paletteSelected.value
  const opts = { variant: containerVariant, appearance: appearance.value, target: 'ui' }
  const start = resolveTokenTheme('ui.gradient.start', opts, testMode.value, preset) as string
  const end = resolveTokenTheme('ui.gradient.end', opts, testMode.value, preset) as string
  const border = resolveTokenTheme('ui.border', opts, testMode.value, preset) as string
  const bg = composeLinearGradient(start, end, editor.angle)
  const bgs = preset.backgrounds || backgrounds.value
  const style: any = { backgroundImage: bg, borderColor: border, backgroundColor: bgs.bg1 }
  return style
})
const testCardStyle = computed(() => {
  const preset = presetTestRef.value
  if (!preset) return null
  const opts = { variant: variant.value, appearance: appearance.value, target: 'card' }
  const border = resolveTokenTheme('ui.border', opts, testMode.value, preset) as string
  const text = resolveTokenTheme('ui.text', opts, testMode.value, preset) as string
  const bgs = preset.backgrounds || backgrounds.value
  return { backgroundColor: bgs.bg1, borderColor: border, color: text }
})

const STORE_KEY = 'ui:theme-builder'
onMounted(() => {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (raw) {
      const s = JSON.parse(raw)
      if (typeof s?.appearance === 'string') appearance.value = s.appearance
      if (typeof s?.paletteSelected === 'string') paletteSelected.value = s.paletteSelected
      if (typeof s?.testThemeDisplay === 'string') testThemeDisplay.value = s.testThemeDisplay
      if (s?.backgrounds) backgrounds.value = { bg1: s.backgrounds.bg1 || backgrounds.value.bg1, bg2: s.backgrounds.bg2 || backgrounds.value.bg2, bg3: s.backgrounds.bg3 || backgrounds.value.bg3 }
      // Atualizar backgrounds no preset
      if (presetTestRef.value) {
        presetTestRef.value.backgrounds = presetTestRef.value.backgrounds || {}
        presetTestRef.value.backgrounds.bg1 = backgrounds.value.bg1
        presetTestRef.value.backgrounds.bg2 = backgrounds.value.bg2
        presetTestRef.value.backgrounds.bg3 = backgrounds.value.bg3
      }
      // Migração / carga por paleta
      if (s?.editorByVariant && typeof s.editorByVariant === 'object') {
        editorByVariant.value = s.editorByVariant
      } else if (s?.editor) {
        const pal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
        editorByVariant.value[pal] = {
          base: s.editor.base || defaultEditor.base,
          overlayText: s.editor.overlayText || defaultEditor.overlayText,
          border: s.editor.border || defaultEditor.border,
          startHex: s.editor.startHex || defaultEditor.startHex,
          endHex: s.editor.endHex || defaultEditor.endHex,
          angle: typeof s.editor.angle === 'number' ? s.editor.angle : defaultEditor.angle,
          headerAngle: typeof s.editor.headerAngle === 'number' ? s.editor.headerAngle : defaultEditor.headerAngle,
        }
      }
      const currentPal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
      if (!editorByVariant.value[currentPal]) editorByVariant.value[currentPal] = { ...defaultEditor }
      editor.value = { ...editorByVariant.value[currentPal] }
    }
  } catch {}
})
// Troca de paleta: carrega ajustes finos da paleta
watch(paletteSelected, (pal) => {
  if (pal === 'Todas') return
  if (!editorByVariant.value[pal]) editorByVariant.value[pal] = { ...defaultEditor }
  if (!editorByVariant.value[pal].base && tailwind500[pal]) editorByVariant.value[pal].base = tailwind500[pal]
  editor.value = { ...editorByVariant.value[pal] }
})
// Espelha alterações do editor para o mapa da paleta atual
watch(editor, (vals) => {
  const pal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
  editorByVariant.value[pal] = { ...vals }
}, { deep: true })
watch(() => ({
  appearance: appearance.value,
  paletteSelected: paletteSelected.value,
  testThemeDisplay: testThemeDisplay.value,
  backgrounds: backgrounds.value,
  editorByVariant: editorByVariant.value,
  variant: variant.value
}), (s) => {
  try {
    // Escrever também no preset ativo
    if (presetTestRef.value) {
      presetTestRef.value.backgrounds = presetTestRef.value.backgrounds || {}
      presetTestRef.value.backgrounds.bg1 = backgrounds.value.bg1
      presetTestRef.value.backgrounds.bg2 = backgrounds.value.bg2
      presetTestRef.value.backgrounds.bg3 = backgrounds.value.bg3
    }
    localStorage.setItem(STORE_KEY, JSON.stringify(s))
  } catch {}
}, { deep: true })
</script>
