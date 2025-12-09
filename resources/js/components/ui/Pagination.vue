<template>
  <div class="flex items-center gap-2">
    <button
      class="ant-pagination-item-link"
      :disabled="page <= 1"
      @click="goFirst"
      aria-label="Primeira"
    >«</button>
    <a-pagination
      :current="page"
      :total="total"
      :pageSize="pageSize"
      :showSizeChanger="showSizeChanger"
      :pageSizeOptions="pageSizeOptions"
      size="small"
      @change="onChange"
      @showSizeChange="onShowSizeChange"
    />
    <button
      class="ant-pagination-item-link"
      :disabled="page >= pages"
      @click="goLast"
      aria-label="Última"
    >»</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  pages: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 },
  showSizeChanger: { type: Boolean, default: false },
  pageSizeOptions: { type: Array, default: () => [5, 10, 25, 50] }
})

const emit = defineEmits(['update:page', 'update:pageSize'])

const total = computed(() => props.pages * props.pageSize)

function onChange(page, size) {
  if (typeof page === 'number') emit('update:page', page)
  if (typeof size === 'number' && size !== props.pageSize) emit('update:pageSize', size)
}

function onShowSizeChange(current, size) {
  if (typeof size === 'number') emit('update:pageSize', size)
  if (typeof current === 'number') emit('update:page', current)
}

function goFirst() {
  if (props.page > 1) emit('update:page', 1)
}

function goLast() {
  if (props.page < props.pages) emit('update:page', props.pages)
}
</script>
