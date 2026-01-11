<template>
  <div
    ref="containerRef"
    class="virtual-list-container"
    @scroll="handleScroll"
    :style="{ height: containerHeight + 'px', overflow: 'auto' }"
  >
    <div
      class="virtual-list-spacer"
      :style="{ height: totalHeight + 'px', position: 'relative' }"
    >
      <div
        class="virtual-list-content"
        :style="{ transform: `translateY(${offsetY}px)` }"
      >
        <div
          v-for="item in visibleItems"
          :key="getItemKey(item)"
          class="virtual-list-item"
          :style="{ height: itemHeight + 'px' }"
          :data-index="getItemIndex(item)"
        >
          <slot :item="item" :index="getItemIndex(item)"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

interface Props {
  items: any[]
  itemHeight: number
  containerHeight: number
  keyField?: string
  overscan?: number
}

const props = withDefaults(defineProps<Props>(), {
  keyField: 'id',
  overscan: 5
})

const emit = defineEmits<{
  scroll: [{ scrollTop: number, scrollDirection: 'up' | 'down' }]
}>()

const containerRef = ref<HTMLElement>()
const scrollTop = ref(0)
const lastScrollTop = ref(0)

// Computed values
const totalHeight = computed(() => props.items.length * props.itemHeight)
const visibleCount = computed(() => Math.ceil(props.containerHeight / props.itemHeight))
const startIndex = computed(() => Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - props.overscan))
const endIndex = computed(() => Math.min(
  props.items.length - 1,
  startIndex.value + visibleCount.value + props.overscan * 2
))
const offsetY = computed(() => startIndex.value * props.itemHeight)
const visibleItems = computed(() =>
  props.items.slice(startIndex.value, endIndex.value + 1)
)

// Methods
const getItemKey = (item: any) => {
  if (typeof item === 'object' && item !== null) {
    return item[props.keyField] || JSON.stringify(item)
  }
  return item
}

const getItemIndex = (item: any) => {
  if (typeof item === 'object' && item !== null) {
    return props.items.findIndex(i =>
      (i[props.keyField] || JSON.stringify(i)) === getItemKey(item)
    )
  }
  return props.items.indexOf(item)
}

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop

  // Determine scroll direction
  const scrollDirection = scrollTop.value > lastScrollTop.value ? 'down' : 'up'
  lastScrollTop.value = scrollTop.value

  emit('scroll', { scrollTop: scrollTop.value, scrollDirection })
}

// Auto-scroll to item
const scrollToItem = (index: number, alignment: 'start' | 'center' | 'end' = 'start') => {
  if (!containerRef.value) return

  let scrollPosition = index * props.itemHeight

  if (alignment === 'center') {
    scrollPosition = scrollPosition - (props.containerHeight - props.itemHeight) / 2
  } else if (alignment === 'end') {
    scrollPosition = scrollPosition - props.containerHeight + props.itemHeight
  }

  scrollPosition = Math.max(0, Math.min(scrollPosition, totalHeight.value - props.containerHeight))

  containerRef.value.scrollTop = scrollPosition
}

// Scroll to top/bottom
const scrollToTop = () => {
  if (containerRef.value) {
    containerRef.value.scrollTop = 0
  }
}

const scrollToBottom = () => {
  if (containerRef.value) {
    containerRef.value.scrollTop = totalHeight.value
  }
}

// Expose methods
defineExpose({
  scrollToItem,
  scrollToTop,
  scrollToBottom
})

// Watch for items changes and reset scroll position
watch(() => props.items.length, () => {
  if (containerRef.value) {
    containerRef.value.scrollTop = 0
  }
})

// Cleanup
onUnmounted(() => {
  // Cleanup if needed
})
</script>

<style scoped>
.virtual-list-container {
  position: relative;
}

.virtual-list-spacer {
  position: relative;
  overflow: hidden;
}

.virtual-list-content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.virtual-list-item {
  position: absolute;
  left: 0;
  right: 0;
}

/* Performance optimizations */
.virtual-list-container {
  will-change: scroll-position;
}

.virtual-list-content {
  will-change: transform;
}

/* Smooth scrolling */
.virtual-list-container {
  scroll-behavior: smooth;
}

/* Hide scrollbar if needed */
.virtual-list-container.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.virtual-list-container.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
