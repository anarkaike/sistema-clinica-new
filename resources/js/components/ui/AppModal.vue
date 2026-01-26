<template>
  <component :is="isDrawer ? 'a-drawer' : 'a-modal'"
    v-model:open="localOpen"
    :placement="isDrawer ? placement : undefined"
    :width="modalWidth"
    :height="drawerHeight"
    :closable="closable"
    :maskClosable="maskClosable"
    :footer-style="isDrawer ? { textAlign: 'right' } : undefined"
    :root-class-name="isDrawer ? rootClassName : undefined"
    :wrap-class-name="!isDrawer ? rootClassName : undefined"
    :z-index="zIndex"
    @close="onCancel"
    @cancel="onCancel"
    @ok="onOk"
  >
    <template #title>
      <div :class="headerClass" class="flex items-center justify-between w-full gap-3 -mb-[10px] bg-[#f9fafb]">
        <div class="flex items-start gap-2">
          <Icon v-if="icon" :name="icon" class="w-5 h-5 mt-[2px] ml-2" />
          <div class="leading-tight -mt-2 mb-1 ml-1">
            <div class="font-semibold text-base">{{ title }}</div>
            <div v-if="subtitle" class="text-xs text-neutral-500">{{ subtitle }}</div>
          </div>
        </div>
        <div class="flex items-center pr-10">
          <slot name="actions" />
        </div>
      </div>
    </template>

    <template v-if="isDrawer" #extra>
      <div class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </template>

    <div :class="bodyClass" :style="bodyStyle" class="pr-2">
      <slot />
    </div>

    <template #footer>
      <div :class="footerClass" class="flex items-center justify-between w-full">
        <slot name="footer">
          <div class="flex justify-end gap-2 w-full">
            <SecondaryButton :label="$t('common.cancel')" @click="onCancel" />
            <PrimaryButton :label="$t('common.save')" type="primary" @click="onOk" />
          </div>
        </slot>
      </div>
    </template>
  </component>
</template>

<script setup>
import { computed, watch, ref } from 'vue'
import Icon from '../ui/Icon.vue'
import PrimaryButton from '../ui/buttons/PrimaryButton.vue'
import SecondaryButton from '../ui/buttons/SecondaryButton.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  variant: { type: String, default: 'modal' }, // 'modal' | 'drawer'
  placement: { type: String, default: 'right' }, // for drawer: 'left' | 'right' | 'top' | 'bottom'
  size: { type: String, default: 'lg' }, // 'full'|'xl'|'lg'|'md'|'sm'|'xs'
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  icon: { type: String, default: '' },
  closable: { type: Boolean, default: true },
  maskClosable: { type: Boolean, default: true },
  zIndex: { type: Number, default: 1000 },
})
const emit = defineEmits(['update:open','ok','cancel'])

const localOpen = ref(props.open)
watch(() => props.open, v => { localOpen.value = v })
watch(localOpen, v => emit('update:open', v))
const isDrawer = computed(() => props.variant === 'drawer')

const rootClassName = computed(() => (props.size === 'full' ? 'app-overlay-full' : ''))

const widthMap = { xs: 360, sm: 480, md: 720, lg: 900, xl: 1200 }
const modalWidth = computed(() => {
  if (isDrawer.value) {
    if (props.size === 'full') return '100vw'
    return undefined // Let drawer adjust to content width
  }
  // For modals, use auto width with max-width from widthMap
  const maxWidth = widthMap[props.size] || widthMap.md
  return `min(100% - 32px, ${maxWidth}px)` // 32px for padding/margins
})

const drawerHeight = computed(() => {
  if (!isDrawer.value) return undefined
  if (props.placement === 'top' || props.placement === 'bottom') {
    if (props.size === 'full') return '100vh'
    const map = { xs: 240, sm: 320, md: 420, lg: 520, xl: 620 }
    return map[props.size] || map.md
  }
  return undefined
})

const headerClass = computed(() => isDrawer.value ? '' : 'border-b border-neutral-200 pt-3 px-3 !w-[calc(100%+48px)] -mt-[20px] -mx-[24px] rounded-t-[12px]')

const bodyClass = computed(() => isDrawer.value ? '' : 'px-0 py-2 pt-3 -mx-[10px] mt-2.5 -mr-4')
const bodyStyle = computed(() => {
  if (isDrawer.value) return { maxHeight: 'calc(100vh - 180px)', overflowY: 'auto' }
  if (props.size === 'full') return { height: 'calc(100vh - 180px)', overflowY: 'auto' }
  return { maxHeight: 'calc(100vh - 260px)', overflowY: 'auto' }
})

const footerClass = computed(() => isDrawer.value ? '' : ' border-t border-neutral-200 pt-3 -mt-3 -mb-[5px] !w-[calc(100%+20px)] -mx-[10px]')

function onCancel(){ emit('cancel'); localOpen.value = false }
function onOk(){ emit('ok') }
</script>

<style>
:deep(.ant-modal-header) { border-bottom: 1px solid var(--overlay-header-border, #e5e7eb); }
:deep(.ant-modal-footer) { border-top: 1px solid var(--overlay-footer-border, #e5e7eb); }
:deep(.ant-drawer-header) { border-bottom: 1px solid var(--overlay-header-border, #e5e7eb); }
:deep(.ant-drawer-footer) { border-top: 1px solid var(--overlay-footer-border, #e5e7eb); }

.app-overlay-full :deep(.ant-modal) {
  width: 100vw !important;
  max-width: 100vw;
  top: 0;
  padding-bottom: 0;
}
.app-overlay-full :deep(.ant-modal-body) {
  height: calc(100vh - 160px);
  overflow-y: auto;
}

/* Garantir que campos no modal tenham cores corretas no modo claro */
html[data-theme="light"] :deep(.ant-modal .ant-input),
html[data-theme="light"] :deep(.ant-modal .ant-input-affix-wrapper),
html[data-theme="light"] :deep(.ant-modal .ant-input-number),
html[data-theme="light"] :deep(.ant-modal .ant-picker),
html[data-theme="light"] :deep(.ant-modal .ant-select .ant-select-selector),
html[data-theme="light"] :deep(.ant-modal .ant-textarea) {
  color: #1f2937 !important;
  background-color: #ffffff !important;
}

html[data-theme="light"] :deep(.ant-modal .ant-input-affix-wrapper .ant-input),
html[data-theme="light"] :deep(.ant-modal .ant-input-affix-wrapper input) {
  color: #1f2937 !important;
  background-color: transparent !important;
}

html[data-theme="light"] :deep(.ant-modal .ant-input::placeholder),
html[data-theme="light"] :deep(.ant-modal .ant-select-selection-placeholder),
html[data-theme="light"] :deep(.ant-modal .ant-picker-input input::placeholder) {
  color: #9ca3af !important;
}

html[data-theme="light"] :deep(.ant-modal .ant-select-arrow),
html[data-theme="light"] :deep(.ant-modal .ant-picker-suffix),
html[data-theme="light"] :deep(.ant-modal .anticon) {
  color: #6b7280 !important;
}

html[data-theme="light"] :deep(.ant-modal .ant-select-selection-item),
html[data-theme="light"] :deep(.ant-modal .ant-select-selection-search-input) {
  color: #1f2937 !important;
}
</style>
