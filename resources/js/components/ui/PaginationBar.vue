<template>
  <div class="flex items-center justify-between text-sm text-neutral-600">
    <div class="flex items-center gap-2">
      <span>{{ t('pagination.page') }} {{ page }} {{ t('pagination.of') }} {{ pages }}</span>
      <span>·</span>
      <span>{{ t('pagination.itemsPerPage') }}</span>
      <a-select v-model:value="localPageSize" size="small" style="width: 80px">
        <a-select-option :value="5">5</a-select-option>
        <a-select-option :value="10">10</a-select-option>
        <a-select-option :value="25">25</a-select-option>
      </a-select>
    </div>
    <div class="flex items-center gap-3">
      <Pagination v-model:page="localPage" :pages="pages" :pageSize="localPageSize" :persistInUrl="true" />
      <slot name="extra" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Pagination from './Pagination.vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  page: { type: Number, default: 1 },
  pages: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 }
})
const emit = defineEmits(['update:page', 'update:pageSize'])

const localPage = ref(props.page)
const localPageSize = ref(props.pageSize)

watch(() => props.page, v => { localPage.value = v })
watch(() => props.pageSize, v => { localPageSize.value = v })
watch(localPage, v => emit('update:page', v))
watch(localPageSize, v => emit('update:pageSize', v))
</script>
const { t } = useI18n()
