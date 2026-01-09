import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export type DensityFeeling = 'compact' | 'normal' | 'spacious'
export type DensitySetting = DensityFeeling | 'auto'

const PROFILE_STORAGE_KEY = 'ui:profile:density'
const SYSTEM_DEFAULT: DensityFeeling = 'compact'

export const densityOrder: DensityFeeling[] = ['compact', 'normal', 'spacious']
export const densityOptions = [
    { value: 'compact', labelKey: 'common.density.compact.title', descriptionKey: 'common.density.compact.description', icon: 'Rows' },
    { value: 'normal', labelKey: 'common.density.normal.title', descriptionKey: 'common.density.normal.description', icon: 'Grid2X2' },
    { value: 'spacious', labelKey: 'common.density.spacious.title', descriptionKey: 'common.density.spacious.description', icon: 'Square' },
    { value: 'auto', labelKey: 'common.density.auto.title', descriptionKey: 'common.density.auto.description', icon: 'Sparkles' }
] as const

export function isDensitySetting(value: unknown): value is DensitySetting {
    return densityOptions.some(option => option.value === value)
}

export const useDensityStore = defineStore('density', () => {
    const profileChoice = ref<DensitySetting>('auto')
    const systemDefault = ref<DensityFeeling>(SYSTEM_DEFAULT)
    const isBootstrapped = ref(false)

    function bootstrap() {
        if (isBootstrapped.value) return
        isBootstrapped.value = true
        if (typeof window === 'undefined') return
        try {
            const saved = localStorage.getItem(PROFILE_STORAGE_KEY)
            if (isDensitySetting(saved)) {
                profileChoice.value = saved
            }
        } catch {
            // noop → fallback to defaults
        }
    }

    function setProfileChoice(choice: DensitySetting) {
        profileChoice.value = choice
        if (typeof window !== 'undefined') {
            try {
                localStorage.setItem(PROFILE_STORAGE_KEY, choice)
            } catch {
                // ignore storage failures
            }
        }
    }

    function setSystemDefault(choice: DensityFeeling) {
        systemDefault.value = choice
    }

    const effectiveProfileDensity = computed<DensityFeeling>(() => {
        return profileChoice.value === 'auto' ? systemDefault.value : profileChoice.value
    })

    bootstrap()

    return {
        profileChoice,
        systemDefault,
        effectiveProfileDensity,
        setProfileChoice,
        setSystemDefault,
        bootstrap
    }
})
