<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div class="relative top-[3px] md:top-0">
      {{ t('docs.settings.title') }}
      <span class="text-[10px] relative -top-[0.5px] ml-1">
        <SettingOutlined class="w-[10px] h-[10px] !text-slate-500" />
      </span>
    </div>

    <div class="flex gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px]">
        <a-tooltip :title="t('docs.tooltips.accessControl')">
          <a-tag class="!text-[10px]">
            <SafetyOutlined class="relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            {{ getVisibilityLabel(localForm.visibility_level) }}
          </a-tag>
        </a-tooltip>

        <a-tooltip :title="t('docs.tooltips.participants')">
          <a-tag class="!text-[10px]">
            <UserOutlined class="relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            {{ localForm.users?.length || 0 }} {{ t('docs.participants.title') }}
          </a-tag>
        </a-tooltip>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Doc } from '../../domain/model'
import { SettingOutlined, SafetyOutlined, UserOutlined } from '@ant-design/icons-vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Partial<Doc>
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const getVisibilityLabel = (level?: string) => {
  if (!level) return t('docs.access.levels.private')
  return t(`docs.access.levels.${level}`)
}
</script>





