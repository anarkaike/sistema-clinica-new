<template>
  <footer
    class="fixed bottom-0 right-0 z-2 !h-[44px] md:!h-[48px] pr-6 pl-4 py-3 gap-5 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between border-t border-slate-200 shadow-[0_0_25px_0_rgba(0,0,0,0.1)] backdrop-blur-[8px] bg-neutral-50/60 dark:bg-slate-950/60"
    v-bind="$attrs"
  >
    <div v-if="infosList.length" class="hidden md:block">
      <a-tag
        v-for="(info, index) in infosList"  :key="index"  v-bind="info.props||{}"
        class="!py-0 !px-1 !inline-flex !gap-[4px] !border !border-solid !border-slate-200 !border-[2px]"
      >
        {{info.label}}
      </a-tag>
    </div>
    <div v-if="infosList.length" class="md:hidden">
      <a-popover
        v-model:open="mobileBadgePopoverOpen"
        trigger="click"
        placement="top"
        overlayClassName="footer-infos-popover"
      >
        <template #content>
          <div class="flex flex-wrap gap-1.5 max-w-[240px]">
            <a-tag
              v-for="(info, index) in infosList"
              :key="`mobile-${index}`"
              v-bind="info.props || {}"
              class="!py-0 !px-1 !inline-flex !gap-[4px] !border !border-solid !border-slate-200 !border-[2px]"
            >
              {{ info.label }}
            </a-tag>
          </div>
        </template>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wide font-semibold text-neutral-500 dark:text-neutral-300"
        >
          <span>{{ mobileBadgePopoverOpen ? 'Fechar tags' : 'Ver tags' }}</span>
          <Icon
            name="ChevronUp"
            :class="[
              'w-3.5 h-3.5 transition-transform duration-200',
              mobileBadgePopoverOpen ? 'rotate-180' : 'rotate-0'
            ]"
          />
        </button>
      </a-popover>
    </div>
    <div class="flex-1 flex justify-center md:justify-start">
      <div v-if="hasTextContent" class="hidden md:block max-w-full pr-4">
        <slot name="footer-content">
          <p v-if="textLongContent || textShortContent" class="text-xs font-medium text-neutral-500 dark:text-neutral-300">
            {{ textLongContent || textShortContent }}
          </p>
        </slot>
      </div>
      <div v-if="hasTextContent" class="md:hidden">
        <a-popover
          v-model:open="mobileTextPopoverOpen"
          trigger="click"
          placement="top"
          overlayClassName="footer-text-popover"
        >
          <template #content>
            <div class="text-xs leading-relaxed text-left text-neutral-600 dark:text-neutral-100 max-w-[260px]">
              <slot name="footer-content">
                <p>{{ textLongContent || textShortContent }}</p>
              </slot>
            </div>
          </template>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wide font-semibold text-neutral-500 dark:text-neutral-300"
          >
            <span>{{ textShortContent || textToggleFallback }}</span>
            <Icon
              name="ChevronUp"
              :class="[
                'w-3.5 h-3.5 transition-transform duration-200',
                mobileTextPopoverOpen ? 'rotate-180' : 'rotate-0'
              ]"
            />
          </button>
        </a-popover>
      </div>
    </div>
    <div class="inline-flex items-center gap-3 ml-auto pr-4">
      <div v-if="hasActionsContent" class="hidden md:inline-flex items-center gap-3">
        <slot name="footer-actions" :is-mobile="false" />
        <button
          v-for="(action, index) in actions"
          :key="`desktop-action-${index}`"
          type="button"
          class="inline-flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 relative cursor-pointer"
          @click="goAction(action)"
          :aria-label="action.label"
        >
          <Icon v-if="action.icon" :name="action.icon" class="w-4 h-4" />
        </button>
      </div>
      <div v-if="hasActionsContent" class="md:hidden">
        <a-popover
          v-model:open="mobileActionsPopoverOpen"
          trigger="click"
          placement="top"
          overlayClassName="footer-actions-popover"
        >
          <template #content>
            <div class="flex flex-col gap-2 min-w-[200px]">
              <slot name="footer-actions" :is-mobile="true" />
              <button
                v-for="(action, index) in actions"
                :key="`mobile-action-${index}`"
                type="button"
                class="inline-flex items-center justify-between gap-3 px-3 py-2 rounded-md border border-neutral-200 dark:border-slate-700 text-xs font-semibold text-neutral-600 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-slate-800 transition"
                @click="handleMobileAction(action)"
              >
                <div class="inline-flex items-center gap-2">
                  <Icon :name="action.icon" class="w-4 h-4" />
                  <span>{{ action.label }}</span>
                </div>
                <Icon name="ChevronRight" class="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>
          </template>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wide font-semibold text-neutral-500 dark:text-neutral-300"
          >
            <span>{{ actionsToggleLabel }}</span>
            <Icon
              name="ChevronUp"
              :class="[
                'w-3.5 h-3.5 transition-transform duration-200',
                mobileActionsPopoverOpen ? 'rotate-180' : 'rotate-0'
              ]"
            />
          </button>
        </a-popover>
      </div>
      <!-- Ícone do Changelog sempre visível -->
      <button
        type="button"
        class="inline-flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 relative cursor-pointer w-4 h-4"
        @click="handleChangelogClick"
        aria-label="Changelog"
        title="Changelog"
      >
        <Icon name="Sparkles" class="w-4 h-4" />
        <span
          v-if="changelogUnviewedCount > 0"
          class="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 px-0.5 text-xs font-bold text-white bg-red-500 rounded-full"
        >
          {{ changelogUnviewedCount > 9 ? '9+' : changelogUnviewedCount }}
        </span>
      </button>
      <!-- Outras ações -->
    </div>
  </footer>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import Icon from '@components/ui/Icon.vue'
import { router } from '@inertiajs/vue3'
import { PropType, ref, computed, useSlots } from 'vue'
import { useChangelog } from '@composables/useChangelog'

export interface InfoFooter {
  label: string
  icon?: string
  props?: object
}

export interface ActionFooter {
  label: string
  icon: string
  href?: string
  action?: string
}

const props = defineProps({
  infos:    { type: Array as PropType<InfoFooter[]>, default: () => [] },
  actions:  { type: Array as PropType<ActionFooter[]>, default: () => [] },
  textShort: { type: String, default: '' },
  textLong: { type: String, default: '' },
  textButtonLabel: { type: String, default: 'Ver texto' },
  actionsButtonLabel: { type: String, default: 'Ver ações' }
})

const { changelogUnviewedCount, openChangelogModal } = useChangelog()

// Debug: verifica se o composable está funcionando
logger.log('FooterBar - changelogUnviewedCount:', changelogUnviewedCount.value)
logger.log('FooterBar - openChangelogModal:', typeof openChangelogModal)

const mobileBadgePopoverOpen = ref(false)
const mobileTextPopoverOpen = ref(false)
const mobileActionsPopoverOpen = ref(false)
const slots = useSlots()

const infosList = computed(() => {
  const source = props.infos as InfoFooter[] | { value?: InfoFooter[] } | null
  if (Array.isArray(source)) return source
  if (source && typeof source === 'object' && Array.isArray(source.value)) return source.value
  return []
})

const textShortContent = computed(() => {
  if (typeof props.textShort === 'string') return props.textShort
  if (props.textShort == null) return ''
  return String(props.textShort)
})

const textLongContent = computed(() => {
  if (typeof props.textLong === 'string') return props.textLong
  if (props.textLong == null) return ''
  return String(props.textLong)
})

const footerSlotNodes = computed(() => slots['footer-content']?.() ?? [])
const actionsSlotNodes = computed(() => slots['footer-actions']?.() ?? [])

const hasCustomFooterSlot = computed(() => footerSlotNodes.value.length > 0)
const hasCustomActionsSlot = computed(() => actionsSlotNodes.value.length > 0)

const hasTextContent = computed(() => {
  if (hasCustomFooterSlot.value) return true
  return !!(textShortContent.value || textLongContent.value)
})

const actionsLength = computed(() => props.actions?.length || 0)

const hasActionsContent = computed(() => {
  if (hasCustomActionsSlot.value) return true
  return actionsLength.value > 0
})

const textToggleFallback = computed(() => props.textButtonLabel || 'Ver texto')
const actionsToggleLabel = computed(() => props.actionsButtonLabel || 'Ver ações')

function goAction(action: ActionFooter) {
  logger.log('goAction', action)
  if (action.action === 'changelog') {
    openChangelogModal()
  } else if (action.href) {
    router.visit(action.href)
  }
}

function handleChangelogClick() {
  logger.log('Changelog button clicked')
  openChangelogModal()
}

function handleMobileAction(action: ActionFooter) {
  mobileActionsPopoverOpen.value = false
  goAction(action)
}
</script>
