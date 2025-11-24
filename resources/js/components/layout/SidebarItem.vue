<template>
  <div>
    <a v-if="!item.children" :href="item.href" class="flex items-center gap-2 px-3 py-2 rounded hover:bg-neutral-100 text-neutral-700">
      <Icon :name="item.icon" class="w-5 h-5" />
      <span v-if="!collapsed" class="text-sm">{{ item.label }}</span>
    </a>
    <div v-else>
      <button @click="open = !open" class="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-neutral-100 text-neutral-700">
        <Icon :name="item.icon" class="w-5 h-5" />
        <span v-if="!collapsed" class="flex-1 text-left text-sm">{{ item.label }}</span>
        <Icon v-if="!collapsed" name="ChevronDown" class="w-4 h-4 ml-auto" :class="open ? 'rotate-180' : ''" />
      </button>
      <div v-show="open && !collapsed" class="ml-9 mt-1 space-y-1">
        <a v-for="child in item.children" :key="child.key" :href="child.href" class="block text-sm px-3 py-1.5 rounded hover:bg-neutral-100 text-neutral-700">{{ child.label }}</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Icon from '../ui/Icon.vue'
defineProps({ item: Object, collapsed: Boolean })
const open = ref(false)
</script>