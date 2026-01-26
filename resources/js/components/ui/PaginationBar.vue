<template>
  <div class="flex flex-col md:flex-row space-y-3 my-2 md:space-y-0 items-center justify-between text-sm text-neutral-600" data-cy="pagination-wrapper" data-cy-pagination="bar" data-testid="pagination-bar">
    <div class="flex items-center gap-2" data-cy="pagination-info">
      <span class="text-[12px] md:text-md">{{ t('pagination.page') }} {{ page }} {{ t('pagination.of') }} {{ pages }}</span>
      <span>·</span>
      <span class="flex gap-2 items-center">
        <span class="text-[12px] md:text-md">{{ t('pagination.itemsPerPage') }}</span>
        <a-select v-model:value="localPageSize" size="small" style="width: 80px" data-cy="pagination-size-select">
          <a-select-option :value="2">2</a-select-option>
          <a-select-option :value="5">5</a-select-option>
          <a-select-option :value="10">10</a-select-option>
          <a-select-option :value="25">25</a-select-option>
          <a-select-option :value="50">50</a-select-option>
          <a-select-option :value="100">100</a-select-option>
        </a-select>
      </span>
    </div>

    <!-- Central Info (Sync) -->
    <div class="flex items-center justify-center">
       <slot name="extra" />
    </div>

    <div class="flex items-center gap-3 flex-col md:flex-row">
      <Pagination data-cy="pagination-control" v-model:page="localPage" :pages="pages" :pageSize="localPageSize" :persistInUrl="true" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Pagination from './Pagination.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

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
