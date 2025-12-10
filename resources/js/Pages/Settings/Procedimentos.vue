<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">{{ t('settings.procedures.title') }}</h1>
          <div class="text-neutral-500 text-sm">{{ t('settings.procedures.subtitle') }}</div>
        </div>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">{{ t('settings.procedures.newCategory') }}</button>
      </div>

      <Card>
        <div class="grid grid-cols-5 px-4 py-2 text-xs text-neutral-600">
          <div class="col-span-2">{{ t('settings.procedures.category') }}</div>
          <div>{{ t('settings.procedures.count') }}</div>
          <div>{{ t('settings.procedures.active') }}</div>
          <div class="text-right">{{ t('settings.procedures.actions') }}</div>
        </div>
        <ExpandableList :items="categories" key-field="id">
          <template #row="{ item }">
            <div class="grid grid-cols-5 w-full">
              <div class="col-span-2">
                <div class="font-medium">{{ item.name }}</div>
                <div class="text-sm text-neutral-600">{{ item.description }}</div>
              </div>
              <div class="flex items-center">{{ item.count }}</div>
              <div><Badge :variant="item.active ? 'green' : 'neutral'">{{ item.active ? t('settings.procedures.badgeActive') : t('settings.procedures.badgeInactive') }}</Badge></div>
              <div class="text-right space-x-2">
                <button class="text-sm">{{ t('common.edit') }}</button>
                <button class="text-sm text-red-600">{{ t('common.delete') }}</button>
              </div>
            </div>
          </template>
          <template #details="{ item }">
            <Card :title="t('settings.procedures.procedures')">
              <div class="grid grid-cols-3 gap-3">
                <div v-for="p in item.items" :key="p.id" class="rounded-md border border-neutral-200 p-3">
                  <div class="font-medium">{{ p.name }}</div>
                  <div class="text-sm text-neutral-600">Preço: R$ {{ p.price }}</div>
                </div>
              </div>
            </Card>
          </template>
        </ExpandableList>
      </Card>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import Badge from '@components/ui/Badge.vue'
import ExpandableList from '@components/lists/ExpandableList.vue'
import { usePage } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const page = usePage()
const categories = page.props.categories || []
</script>
