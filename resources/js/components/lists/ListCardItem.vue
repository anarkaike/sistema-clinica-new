<template>
  <Card
    :appearance="cardAppearance"
    :headerAppearance="cardHeaderAppearance"
    :variant="cardVariant"
    :class="[
      !disableAnimation ? 'transition-all duration-300 ease-in-out' : '',
      deleting ? 'deleting-item' : ''
    ]"
    :style="[
      expandedState ? expandedStyle : null,
      expandedState ? { transform: `scale(${expandedScale})`, boxShadow: `0 0 ${expandedShadowBlur}px rgba(0,0,0,${expandedShadowAlpha})` } : null
    ]"
  >
    <div class="space-y-2">
      <div
        class="flex items-center justify-between gap-3 cursor-pointer flex-col md:flex-row"
        role="button" tabindex="0" :aria-expanded="expandedState" :aria-controls="expandedId"
        @click="toggle" @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle"
      >
        <div class="flex-1 flex items-center">
          <slot />
        </div>
        <div :class="['flex items-center justify-center md:justify-end w-full flex-1 flex-wrap gap-x-1 gap-y-0 basis-1/4 md:max-w-[25%]', actionsClass]" @click="stop">
          <slot name="actions" />
          <a-tooltip :title="expandedState ? t('common.collapse') : t('common.expand')" placement="top" :mouseEnterDelay="0.2">
            <ViewButton onlyicon appearance="ghost" color="blue" @click="toggle" :icon="expandedState ? 'Eye' : 'EyeClosed'" :label="expandedState ? t('common.collapse') : t('common.expand')" />
          </a-tooltip>
        </div>
      </div>
      <Transition name="lc-expand">
        <div v-if="expandedState" :id="expandedId" :class="['pt-2', expandedClass]" @click="stop">
          <div v-if="loading" class="animate-pulse h-6 rounded bg-neutral-200 dark:bg-neutral-700" />
          <template v-else>
            <slot name="expanded">
              <slot name="empty">
                <div class="text-xs text-neutral-500 dark:text-neutral-400">{{$t('Commons.text.sem_detalhes')}}</div>
              </slot>
            </slot>
          </template>
        </div>
      </Transition>
    </div>
  </Card>

</template>

<script setup>
import Card from '@components/ui/Card.vue'
import ViewButton from '@components/ui/buttons/ViewButton.vue'
import { ref, watch, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
  expanded: { type: Boolean, default: false },
  actionsClass: { type: String, default: '' },
  expandedClass: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  deleting: { type: Boolean, default: false },
  cardAppearance: { type: String, default: '' },
  cardHeaderAppearance: { type: String, default: '' },
  cardVariant: { type: String, default: 'default' },
  expandedScale: { type: Number, default: 1.003 },
  expandedShadowBlur: { type: Number, default: 8 },
  expandedShadowAlpha: { type: Number, default: 0.12 },
  disableAnimation: { type: Boolean, default: false }
})
const emit = defineEmits(['update:expanded'])
const expandedState = ref(props.expanded)
watch(() => props.expanded, v => expandedState.value = v)
function toggle(){ if (props.disabled || props.loading) return; expandedState.value = !expandedState.value; emit('update:expanded', expandedState.value) }
function stop(e){ try { e?.stopPropagation?.() } catch {} }

const isDark = ref(false)
onMounted(() => { isDark.value = typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false })
const expandedId = `lc-exp-${Math.random().toString(36).slice(2,8)}`
const expandedStyle = computed(() => {
  const borderColor = isDark.value ? '#3f3f46' : '#cbd5e1'
  return { borderColor }
})
</script>

<style scoped>
.lc-expand-enter-active, .lc-expand-leave-active { transition: all 200ms ease-out; }
.lc-expand-enter-from, .lc-expand-leave-to { opacity: 0; transform: translateY(-2px); }
.lc-expand-enter-to, .lc-expand-leave-from { opacity: 1; transform: translateY(0); }

.deleting-item {
  background-color: rgb(254 242 242) !important;
  border-color: rgb(239 68 68) !important;
}

.dark .deleting-item {
  background-color: rgb(127 29 29 / 0.3) !important;
  border-color: rgb(220 38 38) !important;
}
</style>
