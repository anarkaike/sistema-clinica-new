<template>
  <header class="h-17.5 min-h-17.5 md:h-17.5 md:min-h-17.5 bg-white border-b border-neutral-200 flex items-center px-4 gap-3 sticky top-0 z-10">
    <div class="text-sm text-neutral-600">Demo Clinic</div>
    <div class="flex-1 flex justify-center">
      <SearchBar class="w-full max-w-xl" />
    </div>
    <NotificationBell class="mr-1" />
    <AvatarMenu :user="user" @logout="$emit('logout')" @go-profile="$emit('go-profile')" @go-settings="$emit('go-settings')" />
  </header>
</template>

<script setup>
import SearchBar from '../ui/SearchBar.vue'
import NotificationBell from '../ui/NotificationBell.vue'
import AvatarMenu from '../ui/AvatarMenu.vue'
defineProps({ user: Object, collapsed: Boolean })
</script>
