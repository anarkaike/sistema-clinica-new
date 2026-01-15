<template>
  <div class="flex flex-row md:flex-row items-start md:items-center justify-between" v-bind="$attrs">
    <div class="text-left !space-y-0">
      <h1 class="text-lg/5 md:text-2xl font-bold" data-cy="page-title">
        {{ title }}
      </h1>
      <div
        v-if="subtitle"
        class="text-neutral-500 dark:text-neutral-400 text-xs md:text-sm"
        data-cy="page-subtitle"
      >
        {{ subtitle }}
      </div>
    </div>
    <div class="hidden md:flex items-center gap-2 !text-right">
      <slot name="actions" />
    </div>
    <div class="md:hidden !min-w-[100px] nowrap !text-right flex flex-col md:flex-row items-center !justify-end tex-right">
      <GlobalButton
        onlyicon
        icon="MoreHorizontal"
        color="neutral"
        appearance="soft"
        stickyPopover
        popover
        :tooltip="t('common.actions')"
        class="!rounded-full w-9 h-11 -mr-[65px] !mt-[1px] text-right"
      >
        <template #popover>
          <div class="min-w-[280px] !w-[calc(100vw-40px)] max-w-[350px] p-1 space-y-2 [&>*]:!w-full [&>*]:justify-between [&_.ant-btn]:!w-full [&_.ant-btn]:!justify-between">
            <slot name="actions" />
          </div>
        </template>
      </GlobalButton>
      <div v-if="mobileMenuInfo" class="text-[10px] text-neutral-500 dark:text-neutral-400 text-right -mr-[50px]" v-html="safeMobileMenuText">
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { useI18n } from 'vue-i18n'
import { useSanitize } from '@composables/useSanitize'

const { t } = useI18n()
const { safe } = useSanitize()

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  mobileMenuInfo: { type: String, default: 'normal' }
})

// Sanitiza o texto do mobile menu para prevenir XSS
const safeMobileMenuText = safe(computed(() => 
  props.mobileMenuInfo === 'compact' ? 'Visão <br />Compacta' : 'Visão <br />Padrão'
))
</script>
