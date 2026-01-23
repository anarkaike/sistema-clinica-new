<template>
  <div class="space-y-2.5" data-cy="list-card-container">
    <EmptyState
      v-if="items.length === 0 && emptyState"
      :title="emptyState.title"
      :description="emptyState.description"
      :icon="emptyState.icon || 'Smile'"
    >
      <template #actions>
        <slot name="empty-actions" />
      </template>
    </EmptyState>
    <TransitionGroup :name="disableAnimation ? '' : 'list-item'" tag="div" class="space-y-2.5" data-cy="list-items">
      <ListCardItem
        v-for="(item, idx) in items"
        :key="getKey(item, idx)"
        :expanded="!!localExpanded[getKey(item, idx)]"
        :deleting="props.deletingIds?.has(getKey(item, idx) as number) ?? false"
        :disable-animation="props.disableAnimation"
        @update:expanded="val => onChildToggle(getKey(item, idx), val)"
      >
      <template #default>
        <slot name="item" :item="item" :index="idx" />
      </template>
      <template #actions>
        <slot name="item-actions-prefix" :item="item" :index="idx" />
        <EditButton v-if="hasEditClick" data-cy="list-item-edit" :tooltip="t('common.edit')" appearance="ghost" onlyicon @click="editClick(item)" />
        <DeleteConfirmButton v-if="hasDeleteClick" data-cy="list-item-delete" :tooltip="t('common.delete')" appearance="ghost" onlyicon  @confirm="deleteClick(item)" />
        <ViewButton v-if="hasViewClick" :tooltip="t('common.view')" appearance="ghost" onlyicon @click="viewClick(item)" />
        <FocalContextButton v-if="hasDashboardClick" :tooltip="t('common.analyze')" onlyicon @click="dashboardClick(item)" />
        <slot name="item-actions" :item="item" :index="idx" />
      </template>
      <template #expanded>
        <slot name="item-expanded" :item="item" :index="idx" />
      </template>
      </ListCardItem>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts" generic="T extends { id?: string | number }">
import { reactive, watch, computed, useAttrs, getCurrentInstance } from 'vue'
import { useI18n } from 'vue-i18n'

import ListCardItem         from '@components/lists/ListCardItem.vue'
import EmptyState           from '@components/ui/EmptyState.vue'
import EditButton           from '@components/ui/buttons/EditButton.vue'
import DeleteConfirmButton  from '@components/ui/buttons/DeleteConfirmButton.vue'
import ViewButton           from '@components/ui/buttons/ViewButton.vue'
import FocalContextButton   from '../ui/buttons/FocalContextButton.vue'

const { t } = useI18n()

interface EmptyStateConfig {
  title: string;
  description?: string;
  icon?: string;
}

interface ListCardProps<T> {
  items: T[];
  keyField?: string;
  expandedMap?: Record<string, boolean>;
  singleExpand?: boolean;
  persistId?: string;
  persistAuto?: boolean;
  emptyState?: EmptyStateConfig | null;
  deletingIds?: Set<number>;
  showEditButton?: boolean;
  showDeleteButton?: boolean;
  showViewButton?: boolean;
  showDashboardButton?: boolean;
  disableAnimation?: boolean;
}

const props = defineProps<ListCardProps<T>>()

interface ListCardEmits {
  (event: 'update:expandedMap', value: Record<string, boolean>): void;
  (event: 'edit-click', item: T): void;
  (event: 'delete-click', item: T): void;
  (event: 'view-click', item: T): void;
  (event: 'dashboard-click', item: T): void;
}

const emit = defineEmits<ListCardEmits>()
const attrs = useAttrs()
const instance = getCurrentInstance()

// Helper para verificar se um evento tem listener
// No Vue 3, listeners podem aparecer em diferentes formatos:
// - attrs com prefixo 'on' (onEditClick)
// - vnode.props com prefixo 'on' e diferentes formatos (onEditClick, onEdit-click)
function hasListener(eventName: string): boolean {
  if (!instance) return false

  // Converte 'edit-click' para diferentes formatos possíveis
  const camelCase = eventName.split('-').map((part, i) =>
    i === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)
  ).join('')
  const pascalCase = camelCase.charAt(0).toUpperCase() + camelCase.slice(1)

  // Verifica em attrs
  if (`on${pascalCase}` in attrs || `on${camelCase}` in attrs) return true
  if (`on${eventName}` in attrs) return true

  // Verifica em vnode.props
  const props = instance.vnode?.props
  if (props) {
    if (`on${pascalCase}` in props || `on${camelCase}` in props) return true
    if (`on${eventName}` in props) return true
    // Verifica também com hífen
    const hyphenated = `on${eventName.split('-').map((p, i) => i === 0 ? p : p.charAt(0).toUpperCase() + p.slice(1)).join('')}`
    if (hyphenated in props) return true
  }

  return false
}

// Verifica se há listeners passados para os eventos
// Usa props explícitas se fornecidas, caso contrário tenta detectar automaticamente
const hasEditClick = computed(() => {
  // Prioridade: props explícitas > detecção de listener
  if (props.showEditButton !== undefined) {
    return Boolean(props.showEditButton)
  }
  return hasListener('edit-click')
})

const hasDeleteClick = computed(() => {
  // Prioridade: props explícitas > detecção de listener
  if (props.showDeleteButton !== undefined) {
    return Boolean(props.showDeleteButton)
  }
  return hasListener('delete-click')
})

const hasViewClick = computed(() => {
  if (props.showViewButton !== undefined) return Boolean(props.showViewButton)
  return hasListener('view-click')
})

const hasDashboardClick = computed(() => {
  if (props.showDashboardButton !== undefined) return Boolean(props.showDashboardButton)
  return hasListener('dashboard-click')
})

const editClick = (item: T)           => emit('edit-click', item)
const deleteClick = (item: T)         => emit('delete-click', item)
const viewClick = (item: T)           => emit('view-click', item)
const dashboardClick = (item: T)      => emit('dashboard-click', item)


function getPath(){ try { return new URL(window.location.href).pathname || '' } catch { return '' } }
function normalizeKey(s){ return String(s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-_]/g, '') }
const autoId = props.persistAuto ? `${getPath()}:${normalizeKey(String(props.keyField || ''))}` : ''
const STORE_KEY = (props.persistId || autoId) ? `ui:listcard:expanded:${props.persistId || autoId}` : null

const localExpanded = reactive({ ...props.expandedMap })
try {
  if (STORE_KEY) {
    const raw = localStorage.getItem(STORE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      Object.assign(localExpanded, saved)
    }
  }
} catch {}

watch(() => props.expandedMap, v => { Object.keys(localExpanded).forEach(k => delete localExpanded[k]); Object.assign(localExpanded, v || {}) })

function persist(){ try { if (STORE_KEY) localStorage.setItem(STORE_KEY, JSON.stringify(localExpanded)) } catch {} }

function getKey(item: T, idx: number){ return props.keyField ? (item as any)?.[props.keyField] ?? idx : idx }
function onChildToggle(key: string | number, val: boolean){
  if (props.singleExpand && val) {
    Object.keys(localExpanded).forEach(k => { if (String(k) !== String(key)) localExpanded[k] = false })
  }
  localExpanded[key] = val
  emit('update:expandedMap', { ...localExpanded })
  persist()
}
</script>

<style scoped>
.list-item-enter-active {
  transition: all 0.3s ease-out;
}
.list-item-leave-active {
  transition: all 0.4s ease-in;
}
.list-item-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
.list-item-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
}
.list-item-move {
  transition: transform 0.3s ease;
}
</style>

