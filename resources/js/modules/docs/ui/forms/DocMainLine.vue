<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.title" class="relative top-[3px] md:top-0">
      <template v-if="localForm.title">
        {{ localForm.title }}
      </template>
      <template v-else>
        {{ t('docs.newDoc') }}
      </template>
      <span class="text-[10px] relative -top-[0.5px]" :class="`${getVisibilityClass(localForm.visibility_level)}`">
        <span class="relative top-[0.3px] ml-1">
          <EyeOutlined v-if="localForm.visibility_level === 'public_link'" class="w-[10px] h-[10px]" />
          <TeamOutlined v-else-if="localForm.visibility_level === 'business'" class="w-[10px] h-[10px]" />
          <ApartmentOutlined v-else-if="localForm.visibility_level === 'unit'" class="w-[10px] h-[10px]" />
          <LockOutlined v-else class="w-[10px] h-[10px]" />
        </span>
        {{ getVisibilityLabel(localForm.visibility_level) }}
      </span>
    </div>

    <a-tag class="!text-[10px] !hidden md:!block" v-if="localForm.excerpt">
      <FileTextOutlined class="relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
      {{ truncate(localForm.excerpt, 30) }}
    </a-tag>

    <div class="flex gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px]">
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
import { EyeOutlined, TeamOutlined, ApartmentOutlined, LockOutlined, FileTextOutlined, UserOutlined } from '@ant-design/icons-vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Partial<Doc>
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const getVisibilityClass = (level?: string) => {
  switch (level) {
    case 'public_link':
      return '!text-blue-500'
    case 'business':
      return '!text-green-500'
    case 'unit':
      return '!text-yellow-500'
    default:
      return '!text-gray-500'
  }
}

const getVisibilityLabel = (level?: string) => {
  if (!level) return t('docs.access.levels.private')
  return t(`docs.access.levels.${level}`)
}

const truncate = (text: string | null | undefined, maxLength: number) => {
  if (!text) return ''
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
}
</script>

