<template>
  <div class="flex items-center gap-2" data-cy="pagination-root">
    <button
      class="ant-pagination-item-link flex items-center justify-center !-mb-0.5"
      :disabled="page <= 1"
      @click="goFirst"
      aria-label="Primeira"
    >
      <DoubleLeftOutlined class="anticon" style="font-size: 14px" />
    </button>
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
      class="ant-pagination-item-link flex items-center justify-center  !-mb-0.5"
      :disabled="page >= pages"
      @click="goLast"
      aria-label="Última"
    >
      <DoubleRightOutlined class="anticon" style="font-size: 14px" />
    </button>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { DoubleLeftOutlined, DoubleRightOutlined } from '@ant-design/icons-vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  pages: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 },
  showSizeChanger: { type: Boolean, default: false },
  pageSizeOptions: { type: Array, default: () => [5, 10, 25, 50] },
  persistInUrl: { type: Boolean, default: false },
  pageParam: { type: String, default: 'page' },
  pageSizeParam: { type: String, default: 'pageSize' }
})

const emit = defineEmits(['update:page', 'update:pageSize'])

const total = computed(() => props.pages * props.pageSize)

function onChange(page, size) {
  if (typeof page === 'number') emit('update:page', page)
  if (typeof size === 'number' && size !== props.pageSize) emit('update:pageSize', size)
  if (props.persistInUrl) updateUrl(page, size ?? props.pageSize)
}

function onShowSizeChange(current, size) {
  if (typeof size === 'number') emit('update:pageSize', size)
  if (typeof current === 'number') emit('update:page', current)
  if (props.persistInUrl) updateUrl(current, size)
}

function goFirst() {
  if (props.page > 1) emit('update:page', 1)
  if (props.persistInUrl) updateUrl(1, props.pageSize)
}

function goLast() {
  if (props.page < props.pages) emit('update:page', props.pages)
  if (props.persistInUrl) updateUrl(props.pages, props.pageSize)
}

function clampPage(p) {
  if (typeof p !== 'number') return props.page
  return Math.max(1, Math.min(props.pages, p))
}

function updateUrl(page, size) {
  try {
    const u = new URL(window.location.href)
    u.searchParams.set(props.pageParam, String(clampPage(page)))
    u.searchParams.set(props.pageSizeParam, String(size))
    const relative = `${u.pathname}?${u.searchParams.toString()}${u.hash}`
    window.history.replaceState(window.history.state, '', relative)
  } catch {}
}

onMounted(() => {
  if (!props.persistInUrl) return
  try {
    const u = new URL(window.location.href)
    const pRaw = u.searchParams.get(props.pageParam)
    const sRaw = u.searchParams.get(props.pageSizeParam)
    const p = pRaw ? clampPage(parseInt(pRaw, 10)) : null
    const s = sRaw ? parseInt(sRaw, 10) : null
    if (typeof p === 'number' && !Number.isNaN(p)) emit('update:page', p)
    if (typeof s === 'number' && !Number.isNaN(s)) emit('update:pageSize', s)
  } catch {}
})
</script>
