<template>
    <AppShell>
        <a-tabs v-model:activeKey="jsonTabKey" class="h-[calc(100vh-150px)]">
            <a-tab-pane key="full" :tab="t('themeBuilder.tabs.full')" class="h-full">
                <ThemeBuilder />
            </a-tab-pane>
            <a-tab-pane key="filtered" :tab="t('themeBuilder.tabs.filtered')" class="h-[calc(100vh-600px)]">

                <div class="space-y-6">
                    <div class="rounded-[10px] px-4 py-3 bg-white">
                        <div class="text-sm font-bold mb-2">{{ t('themeBuilder.title') }}</div>
                        <div class="flex gap-3 items-end">
                            <div>
                                <label class="text-xs font-semibold">{{ t('themeBuilder.themeLabel') }}</label>
                                <select v-model="testThemeDisplay"
                                        class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white">
                                    <option value="Claro">{{ t('themeBuilder.appearances.light') }}</option>
                                    <option value="Escuro">{{ t('themeBuilder.appearances.dark') }}</option>
                                    <option value="Alto Contraste">{{ t('themeBuilder.appearances.highContrast') }}</option>
                                    <option value="Natal">{{ t('themeBuilder.appearances.christmas') }}</option>
                                    <option value="Ano Novo">{{ t('themeBuilder.appearances.newYear') }}</option>
                                </select>
                            </div>
                            <div>
                                <label class="text-xs font-semibold mr-2">
                                    {{ t('themeBuilder.paletteLabel') }}
                                </label>
                                <br/>
                                <a-popover v-model:open="palettePopoverOpen" placement="bottom" trigger="click">
                                    <template #content>
                                        <div class="min-w-[280px] max-w-[400px]">
                                            <div class="grid grid-cols-2 gap-2">
                                                <div :style="{ backgroundColor: '#e5e7eb', color: '#111827' }"
                                                     class="rounded px-2 py-2 cursor-pointer flex items-center gap-2"
                                                     @click="selectPalette('Todas')">
                                                    <Icon name="Palette" class="w-4 h-4"/>
                                                    <span class="text-xs font-semibold">{{ t('themeBuilder.allPalettes') }}</span>
                                                </div>
                                                <div v-for="v in variants" :key="'tile-'+v"
                                                     :style="variantOptionStyle(v)"
                                                     class="rounded px-2 py-2 cursor-pointer flex items-center gap-2 justify-between"
                                                     @click="selectPalette(v)">
                                                    <div class="flex items-center gap-2">
                                                        <Icon name="Palette" class="w-4 h-4"/>
                                                        <span class="text-xs font-semibold">{{ v }}</span>
                                                    </div>
                                                    <Icon name="Check" v-if="paletteSelected === v" class="w-4 h-4"/>
                                                </div>
                                            </div>
                                        </div>
                                    </template>
                                    <a-button class="mt-2 w-[150px]" :style="paletteButtonStyle">
                                        <div class="flex items-center justify-between">
                                            {{ paletteSelected[ 0 ].toUpperCase() + paletteSelected.substring(1) }}
                                            <Icon name="Check" v-if="paletteSelected !== 'Todas'" class="w-4 h-4"/>
                                        </div>
                                    </a-button>
                                </a-popover>
                            </div>
                            <div>
                                <label class="text-xs font-semibold">Aparência</label>
                                <select v-model="appearance"
                                        class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white">
                                    <option value="soft">{{$t('Commons.text.soft')}}</option>
                                    <option value="solid">Solid</option>
                                    <option value="outline">Outline</option>
                                    <option value="ghost">Ghost</option>
                                </select>
                            </div>
                            <div class="w-[50px]">
                                <label class="text-xs font-semibold">{{$t('Commons.label.fundo_1')}}</label>
                                <br/>
                                <input type="color" v-model="backgrounds.bg1" id="bg1" name="bg1"
                                       class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                            </div>
                            <div>
                                <label class="text-xs font-semibold">{{$t('Commons.label.fundo_2')}}</label>
                                <br/>
                                <input type="color" v-model="backgrounds.bg2" id="bg2" name="bg2"
                                       class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                            </div>
                            <div class="w-[50px]">
                                <label class="text-xs font-semibold">{{$t('Commons.label.fundo_3')}}</label>
                                <br/>
                                <input type="color" v-model="backgrounds.bg3" id="bg3" name="bg3"
                                       class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                            </div>
                        </div>
                        <div class="mt-3 flex items-center gap-2">
                            <GlobalButtonNew :label="t('themeBuilder.copyJson')" icon="Clipboard" @click="copyJson"/>
                            <span class="text-xs" v-if="copied">{{ t('themeBuilder.copied') }}</span>
                        </div>
                        <div class="mt-3 rounded-[10px] border px-4 py-3">
                            <div class="text-sm font-bold mb-2">{{ t('themeBuilder.globalAppearance') }}</div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <div class="text-xs font-semibold mb-1">{{$t('Commons.text.soft')}}</div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <label class="text-xs">{{$t('Commons.label.darken')}}<input type="number" step="0.01"
                                                                            v-model.number="appearanceGeneral.soft.darken"
                                                                            class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.desaturate')}}<input type="number" step="0.01"
                                                                                v-model.number="appearanceGeneral.soft.desaturate"
                                                                                class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.saturate')}}<input type="number" step="0.01"
                                                                              v-model.number="appearanceGeneral.soft.saturate"
                                                                              class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.lighten')}}<input type="number" step="0.01"
                                                                             v-model.number="appearanceGeneral.soft.lighten"
                                                                             class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                    </div>
                                </div>
                                <div>
                                    <div class="text-xs font-semibold mb-1">Solid</div>
                                    <div class="grid grid-cols-2 gap-2">
                                        <label class="text-xs">{{$t('Commons.label.darken')}}<input type="number" step="0.01"
                                                                            v-model.number="appearanceGeneral.solid.darken"
                                                                            class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.desaturate')}}<input type="number" step="0.01"
                                                                                v-model.number="appearanceGeneral.solid.desaturate"
                                                                                class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.saturate')}}<input type="number" step="0.01"
                                                                              v-model.number="appearanceGeneral.solid.saturate"
                                                                              class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                        <label class="text-xs">{{$t('Commons.label.lighten')}}<input type="number" step="0.01"
                                                                             v-model.number="appearanceGeneral.solid.lighten"
                                                                             class="mt-1 w-full border rounded px-2 py-1 text-xs"/></label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="md:col-span-2 space-y-6">
                            <div v-if="paletteSelected !== 'Todas'" class="rounded-[10px] border px-4 py-3 bg-white">
                                <div class="text-sm font-bold mb-2 flex items-center">
                                    {{$t('ThemeBuilder.Index.text.ajustes_finos_da_paleta')}}
                                </div>
                                <div class="grid grid-cols-1 md:grid-cols-5 gap-3">

                                    <div>
                                        <label class="text-xs font-semibold">Cor Base (#hex)</label>
                                        <input type="color" v-model="editor.base" id="base" name="base"
                                               class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                                    </div>
                                    <div>
                                        <label class="text-xs font-semibold">Texto sobre Base (#hex)</label>
                                        <input type="color" v-model="editor.overlayText" id="overlayText" name="overlayText"
                                               class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                                    </div>
                                    <div>
                                        <label class="text-xs font-semibold">Borda Preferencial (#hex)</label>
                                        <input type="color" v-model="editor.border" id="border" name="border"
                                               class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                                    </div>
                                    <div>
                                        <label class="text-xs font-semibold">Ângulo do Degradê (Área)</label>
                                        <input type="number" v-model.number="editor.angle" min="0" max="360"
                                               class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white"/>
                                    </div>
                                </div>
                                <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3">
                                    <div>
                                        <label class="text-xs font-semibold">Degradê – Início (#hex)</label>
                                        <input type="color" v-model="editor.startHex" id="startHex" name="startHex"
                                               class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                                    </div>
                                    <div>
                                        <label class="text-xs font-semibold">Degradê – Fim (#hex)</label>
                                        <input type="color" v-model="editor.endHex" id="endHex" name="endHex"
                                               class="mt-1 w-full border rounded h-9 px-1 py-1 bg-white"/>
                                    </div>
                                    <div>
                                        <label class="text-xs font-semibold">Ângulo do Degradê (Header)</label>
                                        <input type="number" v-model.number="editor.headerAngle" min="0" max="360"
                                               class="mt-1 w-full border rounded px-2 py-1 text-sm bg-white"/>
                                    </div>
                                    <div class="flex items-end">
                                        <GlobalButtonNew :label="t('themeBuilder.applyAdjustments')" icon="Wrench" :variant="variant"
                                                         :appearance="appearance" @click="applyOverrides"/>
                                    </div>
                                </div>
                            </div>

                            <div class="rounded-[10px] border">
                                <div class="flex items-center justify-between px-4 py-2">
                                    <div class="text-sm font-bold">{{$t('ThemeBuilder.Index.text.area_de_teste_de')}}</div>
                                </div>
                                <div class="p-4" :style="`background-color: ${backgrounds.bg1}`">

                                    <div class="text-sm font-bold mb-2">{{$t('ThemeBuilder.Index.text.previa_botoes')}}</div>
                                    <div class="gap-3">
                                        <GlobalButtonNew v-for="v in displayedVariants" :key="'btn-' + v" :label="v"
                                                         :variant="v" :appearance="appearance" icon="Check"
                                                         :mode="testMode" :preset="presetTestRef"
                                                         :gradientAngle="editor.angle"
                                                         :overrideBase="paletteSelected !== 'Todas' ? '' : ''"
                                                         :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''"
                                                         :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''"
                                                         :overrideStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                         :overrideEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                         :overrideAngle="paletteSelected !== 'Todas' ? editor.angle : undefined"/>
                                    </div>

                                    <div class="text-sm font-bold mb-2 mt-5">{{$t('ThemeBuilder.Index.text.previa_cards')}}</div>
                                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <CardNew v-for="v in displayedVariants" :key="'card-' + v" :title="'Card ' + v"
                                                 :subtitle="'Exemplo ' + appearance" :variant="v"
                                                 :appearance="appearance" :mode="testMode" :preset="presetTestRef"
                                                 :gradientAngle="editor.angle" :headerGradientAngle="editor.headerAngle"
                                                 :overrideBase="paletteSelected !== 'Todas' ? '' : ''"
                                                 :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''"
                                                 :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''"
                                                 :overrideStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                 :overrideEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                 :overrideAngle="paletteSelected !== 'Todas' ? editor.angle : undefined"
                                                 :overrideHeaderStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                 :overrideHeaderEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                 :overrideHeaderAngle="paletteSelected !== 'Todas' ? editor.headerAngle : undefined">
                                            <div class="text-xs">{{$t('Commons.text.conteudo_demonstrativo')}}</div>
                                        </CardNew>
                                    </div>

                                    <div class="rounded-[10px] border px-4 py-3 mt-5"
                                         :style="`background-color: ${backgrounds.bg2}`">
                                        <div class="text-sm font-bold mb-2">{{$t('ThemeBuilder.Index.text.previa_botoes')}}</div>
                                        <div class="gap-3">
                                            <GlobalButtonNew v-for="v in displayedVariants" :key="'btn-' + v" :label="v"
                                                             :variant="v" :appearance="appearance" icon="Check"
                                                             :mode="testMode" :preset="presetTestRef"
                                                             :gradientAngle="editor.angle"
                                                             :overrideBase="paletteSelected !== 'Todas' ? '' : ''"
                                                             :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''"
                                                             :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''"
                                                             :overrideStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                             :overrideEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                             :overrideAngle="paletteSelected !== 'Todas' ? editor.angle : undefined"/>
                                        </div>
                                    </div>

                                    <div class="rounded-[10px] border px-4 py-3 mt-4"
                                         :style="`background-color: ${backgrounds.bg2}`">
                                        <div class="text-sm font-bold mb-2">{{$t('ThemeBuilder.Index.text.previa_cards')}}</div>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                                            <CardNew v-for="v in displayedVariants" :key="'card-' + v"
                                                     :title="'Card ' + v" :subtitle="'Exemplo ' + appearance"
                                                     :variant="v" :appearance="appearance" :mode="testMode"
                                                     :preset="presetTestRef" :gradientAngle="editor.angle"
                                                     :headerGradientAngle="editor.headerAngle"
                                                     :overrideBase="paletteSelected !== 'Todas' ? '' : ''"
                                                     :overrideText="paletteSelected !== 'Todas' ? editor.overlayText : ''"
                                                     :overrideBorder="paletteSelected !== 'Todas' ? editor.border : ''"
                                                     :overrideStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                     :overrideEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                     :overrideAngle="paletteSelected !== 'Todas' ? editor.angle : undefined"
                                                     :overrideHeaderStart="paletteSelected !== 'Todas' ? editor.startHex : ''"
                                                     :overrideHeaderEnd="paletteSelected !== 'Todas' ? editor.endHex : ''"
                                                     :overrideHeaderAngle="paletteSelected !== 'Todas' ? editor.headerAngle : undefined">
                                                <div class="text-xs">{{$t('Commons.text.conteudo_demonstrativo')}}</div>
                                            </CardNew>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="md:col-span-1 h-[calc(100vh-500px)]">
                            <div class="rounded-[10px] h-[calc(100vh-500px)] border px-4 py-3 bg-white">
                                <div class="text-sm font-bold mb-2">{{$t('ThemeBuilder.Index.text.json_do_tema')}}</div>
                                <a-tabs v-model:activeKey="jsonTabKey" class="h-[calc(100vh-600px)]">
                                    <a-tab-pane key="full" :tab="t('themeBuilder.tabs.full')">
                                        <pre
                                            class="!text-[10px] overflow-auto h-[calc(100vh-640px)] p-3 bg-neutral-50 dark:bg-slate-800 rounded">{{
                                                jsonStr
                                            }}</pre>
                                    </a-tab-pane>
                                    <a-tab-pane key="filtered" :tab="t('themeBuilder.tabs.filtered')"
                                                class="h-[calc(100vh-600px)]">
                                        <textarea v-model="jsonEditable"
                                                  class="text-[10px] font-mono w-full h-[calc(100vh-640px)] p-3 border rounded bg-neutral-50 dark:bg-slate-800"></textarea>
                                        <div class="text-xs text-red-600 mt-1" v-if="jsonError">{{ jsonError }}</div>
                                    </a-tab-pane>
                                </a-tabs>
                            </div>
                        </div>
                    </div>
                </div>
            </a-tab-pane>
        </a-tabs>
    </AppShell>
</template>

<script setup lang="ts">
import ThemeBuilder                                                                                           from '@components/ThemeBuilder/ThemeBuilder.vue'
import { ref, watch, computed, onMounted }                                                                    from 'vue'
import GlobalButtonNew                                                                                        from '../../components/ui/buttons/GlobalButtonNew.vue'
import CardNew                                                                                                from '../../components/ui/CardNew.vue'
import Icon                                                                                                   from '../../components/ui/Icon.vue'
import { loadThemePreset, resolveTokenTheme, composeLinearGradient, pickVariant, type Appearance, type Mode, type ResolveOptions } from '../../utils/paletteEngine'
import AppShell                                                                                               from '@components/layout/AppShell.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const appearance = ref<Appearance>('soft')
const variant = ref<string>('neutral')
const variants = [
    'neutral',
    'green',
    'blue',
    'amber',
    'orange',
    'red',
    'violet',
    'pink',
    'yellow',
    'lime',
    'emerald',
    'teal',
    'cyan',
    'sky',
    'indigo',
    'fuchsia',
    'rose',
    'slate',
    'zinc',
    'stone',
    'gray',
    'black',
]
const paletteSelected = ref<string>('Todas')
const displayedVariants = computed(() => (paletteSelected.value === 'Todas' ? variants : [paletteSelected.value]))
const jsonTabKey = ref('full')
onMounted(() => {
    try {
        const sp = new URLSearchParams(window.location.search)
        const t = sp.get('tab')
        if ( t === 'full' || t === 'filtered' ) {
            jsonTabKey.value = t
        }
    } catch {}
})
watch(jsonTabKey, ( v ) => {
    try {
        const sp = new URLSearchParams(window.location.search)
        sp.set('tab', v)
        const url = window.location.pathname + '?' + sp.toString() + window.location.hash
        window.history.replaceState({}, '', url)
    } catch {}
})

// Move backgrounds, appearanceGeneral and tailwind500 above computed usages to avoid TDZ errors
const backgrounds = ref<{ bg1: string, bg2: string, bg3: string }>({
    bg1: '#ffffff',
    bg2: '#f5f5f5',
    bg3: '#fafafa',
})
const appearanceGeneral = ref<{
    soft: { darken: number, desaturate: number, saturate: number, lighten: number },
    solid: { darken: number, desaturate: number, saturate: number, lighten: number }
}>({
    soft:  {
        darken:     0,
        desaturate: 0,
        saturate:   0,
        lighten:    0,
    },
    solid: {
        darken:     0,
        desaturate: 0,
        saturate:   0,
        lighten:    0,
    },
})
// tailwind500 declared earlier; duplicate removed

const jsonStr = computed(() => {
    const p = presetTestRef.value
    try { return JSON.stringify(p, null, 2) } catch { return '{}' }
})
// jsonFilteredStr moved below editor declarations to avoid TDZ

const tailwind500: Record<string, string> = {
    neutral: '#737373',
    slate:   '#64748B',
    gray:    '#6B7280',
    zinc:    '#71717A',
    stone:   '#78716C',
    red:     '#EF4444',
    orange:  '#F97316',
    amber:   '#F59E0B',
    yellow:  '#EAB308',
    lime:    '#84CC16',
    green:   '#22C55E',
    emerald: '#10B981',
    teal:    '#14B8A6',
    cyan:    '#06B6D4',
    sky:     '#0EA5E9',
    blue:    '#3B82F6',
    indigo:  '#6366F1',
    violet:  '#8B5CF6',
    fuchsia: '#D946EF',
    pink:    '#EC4899',
    rose:    '#F43F5E',
    black:   '#000000',
}

const jsonEditable = ref('')
const jsonError = ref('')
onMounted(() => { try { jsonEditable.value = jsonFilteredStr.value } catch {} })
let updatingFromFields = false
watch(jsonEditable, ( txt ) => {
    if ( updatingFromFields ) {
        return
    }
    try {
        const obj = JSON.parse(String(txt || '{}'))
        jsonError.value = ''
        if ( obj.backgrounds ) {
            backgrounds.value = {
                bg1: obj.backgrounds.bg1 || backgrounds.value.bg1,
                bg2: obj.backgrounds.bg2 || backgrounds.value.bg2,
                bg3: obj.backgrounds.bg3 || backgrounds.value.bg3,
            }
        }
        if ( obj.appearance?.soft?.general ) {
            appearanceGeneral.value.soft = { ...appearanceGeneral.value.soft, ...obj.appearance.soft.general }
        }
        if ( obj.appearance?.solid?.general ) {
            appearanceGeneral.value.solid = { ...appearanceGeneral.value.solid, ...obj.appearance.solid.general }
        }
        if ( obj.colors && typeof obj.colors === 'object' ) {
            Object.keys(obj.colors)
                  .forEach(( v ) => {
                      const c = obj.colors[ v ] || {}
                      const normal = c.appearance?.default?.normal || c.appearance?.soft?.normal || c.appearance?.solid?.normal || {}
                      editorByVariant.value[ v ] = {
                          base:        (normal.bg || c.colors?.base || editorByVariant.value[ v ]?.base || ''),
                          overlayText: (normal.text || editorByVariant.value[ v ]?.overlayText || ''),
                          border:      (normal.border || editorByVariant.value[ v ]?.border || ''),
                          startHex:    (normal.bgStart || editorByVariant.value[ v ]?.startHex || ''),
                          endHex:      (normal.bgEnd || editorByVariant.value[ v ]?.endHex || ''),
                          angle:       (typeof normal.gradientAngle === 'number'
                                        ? normal.gradientAngle
                                        : (editorByVariant.value[ v ]?.angle || 35)),
                          headerAngle: (typeof normal.gradientAngle === 'number'
                                        ? normal.gradientAngle
                                        : (editorByVariant.value[ v ]?.headerAngle || 45)),
                      }
                  })
            const keys = Object.keys(obj.colors)
            if ( keys.length === 1 ) {
                paletteSelected.value = keys[ 0 ]
                editor.value = { ...editorByVariant.value[ keys[ 0 ] ] }
            }
        }
    } catch ( e ) {
        jsonError.value = 'JSON inválido'
    }
})

const copied = ref(false)

async function copyJson() {
    try {
        await navigator.clipboard.writeText(jsonStr.value)
        copied.value = true
        setTimeout(() => copied.value = false, 1500)
    } catch {}
}

const testThemeDisplay = ref<'Claro' | 'Escuro' | 'Alto Contraste' | 'Natal' | 'Ano Novo'>('Claro')
const testThemeMap: Record<string, string> = {
    'Claro':          'light',
    'Escuro':         'dark',
    'Alto Contraste': 'high-contrast',
    'Natal':          'christmas',
    'Ano Novo':       'new-year',
}
const testMode = computed<Mode>(() => (testThemeDisplay.value === 'Escuro') ? 'dark' : 'light')
const presetTestRef = ref<any>(null)

async function refreshTestPreset() { presetTestRef.value = await loadThemePreset(testThemeMap[ testThemeDisplay.value ]) }

onMounted(refreshTestPreset)
watch(testThemeDisplay, refreshTestPreset)


type EditorVals = {
    base: string,
    overlayText: string,
    border: string,
    startHex: string,
    endHex: string,
    angle: number,
    headerAngle: number
}
const defaultEditor: EditorVals = {
    base:        '#000000',
    overlayText: '#000000',
    border:      '#000000',
    startHex:    '#000000',
    endHex:      '#000000',
    angle:       35,
    headerAngle: 45,
}
const editorByVariant = ref<Record<string, EditorVals>>({})
const editor = ref<EditorVals>({ ...defaultEditor })
const jsonFilteredStr = computed(() => {
    try {
        const selected = paletteSelected.value === 'Todas' ? displayedVariants.value : [paletteSelected.value]
        const colors: any = {}
        selected.forEach(v => {
            const ed = editorByVariant.value[ v ] || defaultEditor
            const base = ed.base || (tailwind500[ v ] || '#000000')
            const makeState = ( angle?: number ) => ({
                bg:            base,
                bgStart:       ed.startHex || base,
                bgEnd:         ed.endHex || base,
                gradientAngle: typeof angle === 'number' ? angle : (ed.angle || 0),
                text:          ed.overlayText || '#ffffff',
                border:        ed.border || '#ffffff',
            })
            const states = {
                normal: makeState(ed.angle),
                hover:  makeState(ed.angle),
                active: makeState(ed.angle),
            }
            colors[ v ] = {
                colors:     {
                    base,
                    darken:  base,
                    lighten: base,
                    bright:  base,
                },
                appearance: {
                    default: states,
                    soft:    states,
                    solid:   states,
                    outline: states,
                    ghost:   states,
                },
            }
        })
        const out = {
            backgrounds: { ...backgrounds.value },
            appearance:  {
                soft:  { general: { ...appearanceGeneral.value.soft } },
                solid: { general: { ...appearanceGeneral.value.solid } },
            },
            colors,
        }
        return JSON.stringify(out, null, 2)
    } catch { return '{}' }
})

watch([
    appearanceGeneral,
    backgrounds,
    editorByVariant,
    paletteSelected,
], () => {
    try {
        updatingFromFields = true
        jsonEditable.value = jsonFilteredStr.value
    } finally { updatingFromFields = false }
}, { deep: true })

function applyOverrides() {
    try {
        const basePreset = JSON.parse(JSON.stringify(presetTestRef.value || {}))
        const vKey = paletteSelected.value === 'Todas' ? variant.value : paletteSelected.value
        basePreset.variants = basePreset.variants || {}
        basePreset.variants[ vKey ] = basePreset.variants[ vKey ] || {}
        if ( editor.value.base ) {
            basePreset.variants[ vKey ].base = editor.value.base
        }
        if ( editor.value.overlayText ) {
            basePreset.variants[ vKey ].overlayText = editor.value.overlayText
        }
        if ( editor.value.border ) {
            basePreset.variants[ vKey ].border = editor.value.border
        }
        if ( editor.value.startHex ) {
            basePreset.variants[ vKey ].bright = editor.value.startHex
        }
        if ( editor.value.endHex ) {
            basePreset.variants[ vKey ].hover = editor.value.endHex
        }
        presetTestRef.value = basePreset
    } catch {}
}

function variantOptionStyle( v: string ) {
    const p = presetTestRef.value
    if ( !p ) {
        return null
    }
    const spec = pickVariant(p, v)
    const color = spec.base
    const text = spec.overlayText || '#111827'
    return {
        backgroundColor: color,
        color:           text,
    }
}

const palettePopoverOpen = ref(false)

function selectPalette( v: string ) {
    paletteSelected.value = v
    palettePopoverOpen.value = false
}

const paletteButtonStyle = computed(() => {
    const p = presetTestRef.value
    if ( !p ) {
        return null
    }
    if ( paletteSelected.value === 'Todas' ) {
        return {
            backgroundColor: '#e5e7eb',
            color:           '#111827',
        }
    }
    const spec = pickVariant(p, paletteSelected.value)
    const color = spec.base
    const text = spec.overlayText || '#111827'
    return {
        backgroundColor: color,
        color:           text,
    }
})


const testAreaStyle = computed(() => {
    const preset = presetTestRef.value
    if ( !preset ) {
        return null
    }
    const containerVariant = paletteSelected.value === 'Todas' ? 'neutral' : paletteSelected.value
    const opts: ResolveOptions = {
        variant:    containerVariant,
        appearance: appearance.value,
        target:     'ui',
    }
    const start = resolveTokenTheme('ui.gradient.start', opts, testMode.value, preset) as string
    const end = resolveTokenTheme('ui.gradient.end', opts, testMode.value, preset) as string
    const border = resolveTokenTheme('ui.border', opts, testMode.value, preset) as string
    const bg = composeLinearGradient(start, end, editor.value.angle)
    const bgs = preset.backgrounds || backgrounds.value
    const style: any = {
        backgroundImage: bg,
        borderColor:     border,
        backgroundColor: bgs.bg1,
    }
    return style
})
const testCardStyle = computed(() => {
    const preset = presetTestRef.value
    if ( !preset ) {
        return null
    }
    const opts: ResolveOptions = {
        variant:    variant.value,
        appearance: appearance.value,
        target:     'card',
    }
    const border = resolveTokenTheme('ui.border', opts, testMode.value, preset) as string
    const text = resolveTokenTheme('ui.text', opts, testMode.value, preset) as string
    const bgs = preset.backgrounds || backgrounds.value
    return {
        backgroundColor: bgs.bg1,
        borderColor:     border,
        color:           text,
    }
})

const STORE_KEY = 'ui:theme-builder'
onMounted(() => {
    try {
        const raw = localStorage.getItem(STORE_KEY)
        if ( raw ) {
            const s = JSON.parse(raw)
            if ( typeof s?.appearance === 'string' ) {
                appearance.value = s.appearance
            }
            if ( typeof s?.paletteSelected === 'string' ) {
                paletteSelected.value = s.paletteSelected
            }
            if ( typeof s?.testThemeDisplay === 'string' ) {
                testThemeDisplay.value = s.testThemeDisplay
            }
            if ( s?.backgrounds ) {
                backgrounds.value = {
                    bg1: s.backgrounds.bg1 || backgrounds.value.bg1,
                    bg2: s.backgrounds.bg2 || backgrounds.value.bg2,
                    bg3: s.backgrounds.bg3 || backgrounds.value.bg3,
                }
            }
            if ( s?.appearanceGeneral ) {
                appearanceGeneral.value = s.appearanceGeneral
            }
            // Atualizar backgrounds no preset
            if ( presetTestRef.value ) {
                presetTestRef.value.backgrounds = presetTestRef.value.backgrounds || {}
                presetTestRef.value.backgrounds.bg1 = backgrounds.value.bg1
                presetTestRef.value.backgrounds.bg2 = backgrounds.value.bg2
                presetTestRef.value.backgrounds.bg3 = backgrounds.value.bg3
            }
            // Migração / carga por paleta
            if ( s?.editorByVariant && typeof s.editorByVariant === 'object' ) {
                editorByVariant.value = s.editorByVariant
            } else if ( s?.editor ) {
                const pal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
                editorByVariant.value[ pal ] = {
                    base:        s.editor.base || defaultEditor.base,
                    overlayText: s.editor.overlayText || defaultEditor.overlayText,
                    border:      s.editor.border || defaultEditor.border,
                    startHex:    s.editor.startHex || defaultEditor.startHex,
                    endHex:      s.editor.endHex || defaultEditor.endHex,
                    angle:       typeof s.editor.angle === 'number' ? s.editor.angle : defaultEditor.angle,
                    headerAngle: typeof s.editor.headerAngle === 'number'
                                 ? s.editor.headerAngle
                                 : defaultEditor.headerAngle,
                }
            }
            const currentPal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
            if ( !editorByVariant.value[ currentPal ] ) {
                editorByVariant.value[ currentPal ] = { ...defaultEditor }
            }
            editor.value = { ...editorByVariant.value[ currentPal ] }
        }
    } catch {}
})
// Troca de paleta: carrega ajustes finos da paleta
watch(paletteSelected, ( pal ) => {
    if ( pal === 'Todas' ) {
        return
    }
    if ( !editorByVariant.value[ pal ] ) {
        editorByVariant.value[ pal ] = { ...defaultEditor }
    }
    if ( !editorByVariant.value[ pal ].base && tailwind500[ pal ] ) {
        editorByVariant.value[ pal ].base = tailwind500[ pal ]
    }
    editor.value = { ...editorByVariant.value[ pal ] }
})
// Espelha alterações do editor para o mapa da paleta atual
watch(editor, ( vals ) => {
    const pal = paletteSelected.value !== 'Todas' ? paletteSelected.value : variant.value
    editorByVariant.value[ pal ] = { ...vals }
}, { deep: true })
watch(() => ({
    appearance:        appearance.value,
    paletteSelected:   paletteSelected.value,
    testThemeDisplay:  testThemeDisplay.value,
    backgrounds:       backgrounds.value,
    appearanceGeneral: appearanceGeneral.value,
    editorByVariant:   editorByVariant.value,
    variant:           variant.value,
}), ( s ) => {
    try {
        // Escrever também no preset ativo
        if ( presetTestRef.value ) {
            presetTestRef.value.backgrounds = presetTestRef.value.backgrounds || {}
            presetTestRef.value.backgrounds.bg1 = backgrounds.value.bg1
            presetTestRef.value.backgrounds.bg2 = backgrounds.value.bg2
            presetTestRef.value.backgrounds.bg3 = backgrounds.value.bg3
        }
        localStorage.setItem(STORE_KEY, JSON.stringify(s))
    } catch {}
}, { deep: true })
</script>
