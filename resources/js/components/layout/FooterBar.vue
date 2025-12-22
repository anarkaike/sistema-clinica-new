<template>
  <footer
    class="fixed bottom-0 right-0 z-2 !h-[44px] md:!h-[48px] pr-6 pl-4 py-3 gap-5 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between border-t border-slate-200 shadow-[0_0_25px_0_rgba(0,0,0,0.1)] backdrop-blur-[8px] bg-neutral-50/60 dark:bg-slate-950/60"
    v-bind="$attrs"
  >
    <div class="hidden md:block">
      <a-tag
        v-for="(info, index) in infos"  :key="index"  v-bind="info.props||{}"
        class="!py-0 !px-1 !inline-flex !gap-[4px] !border !border-solid !border-slate-200 !border-[2px]"
      >
        {{info.label}}
      </a-tag>
    </div>
    <div class=flex-1>
      <slot name="footer-content" />
    </div>
    <div class="inline-flex items-center gap-3 pr-15">
      <slot name="footer-actions" />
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
      <button
        v-for="(action, index) in actions"
        :key="index"
        type="button"
        class="inline-flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 relative cursor-pointer"
        @click="goAction(action)"
        :aria-label="action.label"
      >
        <Icon :name="action.icon" class="w-4 h-4" />
      </button>
    </div>
  </footer>
</template>

<script setup lang="ts">
import Icon from '@components/ui/Icon.vue'
import { router } from '@inertiajs/vue3'
import { PropType } from 'vue'
import { useChangelog } from '@/composables/useChangelog'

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

defineProps({
  infos:    { type: Array as PropType<InfoFooter[]>, default: () => [] },
  actions:  { type: Array as PropType<ActionFooter[]>, default: () => [] },
})

const { changelogUnviewedCount, openChangelogModal } = useChangelog()

// Debug: verifica se o composable está funcionando
console.log('FooterBar - changelogUnviewedCount:', changelogUnviewedCount.value)
console.log('FooterBar - openChangelogModal:', typeof openChangelogModal)

function goAction(action: ActionFooter) {
  console.log('goAction', action)
  if (action.action === 'changelog') {
    openChangelogModal()
  } else if (action.href) {
    router.visit(action.href)
  }
}

function handleChangelogClick() {
  console.log('Changelog button clicked')
  openChangelogModal()
}
</script>
