<template>
  <AppShell>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold">Categorias de Procedimentos</h1>
          <div class="text-neutral-500 text-sm">Gerencie grupos e itens de procedimentos</div>
        </div>
        <button class="h-9 px-3 rounded-md bg-violet-600 text-white text-sm">+ Nova Categoria</button>
      </div>

      <Card>
        <div class="grid grid-cols-5 px-4 py-2 text-xs text-neutral-600">
          <div class="col-span-2">Categoria</div>
          <div>Qtd. Procedimentos</div>
          <div>Ativo</div>
          <div class="text-right">Ações</div>
        </div>
        <ExpandableList :items="categories" key-field="id">
          <template #row="{ item }">
            <div class="grid grid-cols-5 w-full">
              <div class="col-span-2">
                <div class="font-medium">{{ item.name }}</div>
                <div class="text-sm text-neutral-600">{{ item.description }}</div>
              </div>
              <div class="flex items-center">{{ item.count }}</div>
              <div><Badge :variant="item.active ? 'green' : 'neutral'">{{ item.active ? 'Ativo' : 'Inativo' }}</Badge></div>
              <div class="text-right space-x-2">
                <button class="text-sm">Editar</button>
                <button class="text-sm text-red-600">Excluir</button>
              </div>
            </div>
          </template>
          <template #details="{ item }">
            <Card title="Procedimentos">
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
import AppShell from '../../components/layout/AppShell.vue'
import Card from '../../components/ui/Card.vue'
import Badge from '../../components/ui/Badge.vue'
import ExpandableList from '../../components/lists/ExpandableList.vue'
import { usePage } from '@inertiajs/vue3'

const page = usePage()
const categories = page.props.categories || []
</script>