<template>
  <div class="space-y-4">
    <div class="text-sm font-bold">{{$t('Commons.text.modificadores_globais')}}</div>
    <div class="text-xs">Defina operações padrão por aparência e escopo (default/header/footer).</div>
    <div class="rounded border p-3 bg-white">
      <div class="text-xs font-semibold mb-2">{{$t('ThemeBuilder.Components.GlobalModifies.text.base_por_paleta')}}</div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
        <label v-for="v in variantKeys" :key="'base-'+v" class="text-xs">
          {{ v }}
          <input type="color" v-model="baseMap[v]" class="mt-1 w-full border rounded h-8 px-1 py-1 bg-white" />
        </label>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div v-for="app in apps" :key="app" class="rounded border p-3 bg-white">
        <div class="text-xs font-semibold mb-2">{{ appLabel(app) }}</div>
        <div v-for="scope in scopes" :key="scope" class="mb-3 space-y-2">
          <div class="text-xs font-semibold mb-1">{{ scope }}</div>
          <div v-for="field in fields" :key="field" class="space-y-1">
            <div class="text-[11px] font-semibold">{{ fieldLabels[field] }}</div>
            <div class="flex items-center">
              <span class="mr-2 w-[90px] text-right">Brilho</span>
              <a-slider :min="-1" :max="1" :step="0.01" color="primary" class="mx-2 flex-1" v-model:value="axisMap[app][scope][field].bright" />
              <span class="w-[60px] text-right">{{ (axisMap[app][scope][field].bright * 100).toFixed(0) }}%</span>
            </div>
            <div class="flex items-center">
              <span class="mr-2 w-[90px] text-right">Saturação</span>
              <a-slider :min="-1" :max="1" :step="0.01" color="primary" class="mx-2 flex-1" v-model:value="axisMap[app][scope][field].sat" />
              <span class="w-[60px] text-right">{{ (axisMap[app][scope][field].sat * 100).toFixed(0) }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <a-button type="primary" @click="save">{{$t('Commons.button.salvar')}}</a-button>
      <a-button @click="reset">{{$t('Commons.button.restaurar_padroes')}}</a-button>
      <span class="text-xs" v-if="saved">{{$t('Commons.text.salvo')}}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGlobalMods, setGlobalMods, DEFAULT_GLOBAL_MODS, type AppearanceKey, type SubScopeKey, type FieldMods, type ModifyOp } from '../../../utils/themeMods'
import { subScopes as scopes } from '../../../utils/theme'
import { getPaletteBaseHexMap, setPaletteBaseHexMap, DEFAULT_BASE_HEX } from '../../../utils/paletteBase'
import { colorTabs } from '../../../utils/theme'

const apps: AppearanceKey[] = ['soft','solid','outline','ghost']
const appLabel = (a: string) => ({ soft:'Soft', solid:'Solid', outline:'Outline', ghost:'Ghost' } as any)[a] || a

const fields: Array<keyof FieldMods> = ['bg','text','border','shadow','title','subtitle','icon','emphasis']
const fieldLabels: Record<string, string> = { bg:'Fundo', text:'Texto', border:'Borda', shadow:'Sombra', title:'Título', subtitle:'Subtítulo', icon:'Ícone', emphasis:'Ênfase' }
type AxisValues = { bright: number; sat: number }
const axisMap = ref<Record<AppearanceKey, Record<SubScopeKey, Record<string, AxisValues>>>>({
  soft: { default: {}, header: {}, footer: {} },
  solid: { default: {}, header: {}, footer: {} },
  outline: { default: {}, header: {}, footer: {} },
  ghost: { default: {}, header: {}, footer: {} },
})
const baseMap = ref<Record<string, string>>({})
const variantKeys = (colorTabs || []).map(x => x.key)

function toOpValues(arr?: ModifyOp[]): { darken:number; lighten:number; saturate:number; desaturate:number } {
  const get = (op: ModifyOp['op']) => Number((arr || []).find(x => x.op === op)?.amount || 0)
  return { darken: get('darken'), lighten: get('lighten'), saturate: get('saturate'), desaturate: get('desaturate') }
}
function toAxisValues(v: { darken:number; lighten:number; saturate:number; desaturate:number }): AxisValues {
  const bright = v.lighten ? v.lighten : (v.darken ? -v.darken : 0)
  const sat = v.saturate ? v.saturate : (v.desaturate ? -v.desaturate : 0)
  return { bright, sat }
}
function axisToModifyOps(a: AxisValues): ModifyOp[] {
  const ops: ModifyOp[] = []
  if (a.bright < 0) ops.push({ op: 'darken', amount: Math.abs(a.bright) })
  else if (a.bright > 0) ops.push({ op: 'lighten', amount: a.bright })
  if (a.sat < 0) ops.push({ op: 'desaturate', amount: Math.abs(a.sat) })
  else if (a.sat > 0) ops.push({ op: 'saturate', amount: a.sat })
  return ops
}

onMounted(() => {
  const mods = getGlobalMods()
  apps.forEach(app => {
    scopes.forEach(sc => {
      const fm = mods[app][sc]
      fields.forEach(f => { axisMap.value[app][sc][f] = toAxisValues(toOpValues(fm[f])) })
    })
  })
  baseMap.value = { ...DEFAULT_BASE_HEX, ...getPaletteBaseHexMap() }
})

const saved = ref(false)
function save(){
  const mods = JSON.parse(JSON.stringify(DEFAULT_GLOBAL_MODS)) as Record<AppearanceKey, Record<SubScopeKey, FieldMods>>
  apps.forEach(app => {
    scopes.forEach(sc => {
      const fm: FieldMods = {}
      fields.forEach(f => { fm[f] = axisToModifyOps(axisMap.value[app][sc][f]) })
      mods[app][sc] = fm
    })
  })
  setGlobalMods(mods)
  setPaletteBaseHexMap(baseMap.value)
  saved.value = true
  setTimeout(() => { saved.value = false }, 1000)
}

function reset(){
  const mods = JSON.parse(JSON.stringify(DEFAULT_GLOBAL_MODS)) as Record<AppearanceKey, Record<SubScopeKey, FieldMods>>
  setGlobalMods(mods)
  apps.forEach(app => {
    scopes.forEach(sc => {
      const fm = mods[app][sc]
      fields.forEach(f => { axisMap.value[app][sc][f] = toAxisValues(toOpValues(fm[f])) })
    })
  })
  baseMap.value = { ...DEFAULT_BASE_HEX }
  setPaletteBaseHexMap(baseMap.value)
}

// Inicializa e evita undefined no primeiro render
const ZERO_AXIS: AxisValues = { bright: 0, sat: 0 }
apps.forEach(app => { scopes.forEach(sc => { fields.forEach(f => { axisMap.value[app][sc][f] = { ...ZERO_AXIS } }) }) })
</script>
