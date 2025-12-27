---
title: Catalog Pattern
subtitle: Arquitetura de Estado Normalizado
description: Padrão de gerenciamento de estado normalizado com Pinia e IndexedDB.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > Catalog Pattern

# 🗃️ Catalog Pattern

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Arquitetura de estado normalizado para gerenciamento eficiente de dados no frontend.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [TanStack Query](tanstack-query.md) • [Estrutura de Módulos](estrutura-modulos.md) • [Entities](../../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Estrutura](#-estrutura) • [Stores](#-stores)

## 🔭 Visão Geral

O **Catalog Pattern** é a arquitetura central de gerenciamento de estado no frontend. Ele implementa um padrão de **estado normalizado** similar ao Redux, mas usando Pinia, com persistência IndexedDB e sincronização incremental com o backend.

### Princípios Fundamentais

1. **Fonte única de verdade**: Dados sempre vêm do Catalog
2. **Estado normalizado**: Dados armazenados em Map (id → registro)
3. **Persistência local**: IndexedDB para offline-first
4. **Sincronização incremental**: Delta sync com backend
5. **Índices e summaries**: Metadados de listas e filtros

## Arquitetura

```
UI Component
    ↓
Selectors (selectList, selectById)
    ↓
Catalog Store (Pinia)
    ↓
TanStack Query (cache de rede)
    ↓
API Backend
```

### Fluxo de Dados

```
1. Componente solicita dados via Selector
2. Selector lê do Catalog Store
3. Se dados não existem, TanStack Query busca da API
4. Query atualiza Catalog Store após resposta
5. Catalog Store persiste em IndexedDB
6. Selector retorna dados reativos ao Componente
```

## Estrutura do Catalog Store

### Estado (State)

```typescript
{
  records: Map<number, T>,           // Registros normalizados (id → registro)
  order: number[],                   // Ordem dos IDs (legado/compatibilidade)
  indexes: {                         // Índices de listas/filtros
    [key: string]: {
      ids: number[],                 // IDs da lista
      meta: {                        // Metadados (total, per_page, etc)
        total: number,
        per_page: number,
        current_page: number,
        lastSyncAt?: string
      },
      lastSyncAt?: number            // Timestamp da última sincronização
    }
  },
  summaries: {                        // Resumos de listas
    [key: string]: {
      meta: any,                     // Metadados do resumo
      lastSyncAt?: number
    }
  },
  hydrated: boolean,                  // Se dados foram carregados do IndexedDB
  hydrating: boolean                  // Flag de carregamento
}
```

### Operações Principais

#### `upsert(entity: T & { id: number })`

Adiciona ou atualiza um registro no catalog:

```typescript
store.upsert({ id: 1, name: 'Serviço 1', ... })
```

- Se `id` existe, atualiza o registro
- Se `id` não existe, adiciona ao `records` e `order`
- Agenda persistência automática (throttle 750ms)

#### `remove(id: number)`

Remove um registro do catalog:

```typescript
store.remove(1)
```

- Remove do `records` e `order`
- Remove de todos os `indexes` que contêm o ID
- Agenda persistência

#### `setIndex(key: readonly unknown[], ids: number[], meta: any)`

Define um índice de lista/filtro:

```typescript
store.setIndex(
  ['business', 1, 'services', 'list', { page: 1 }],
  [1, 2, 3],
  { total: 10, per_page: 20, current_page: 1 }
)
```

- Armazena IDs e metadados da lista
- Usado para cache de listas paginadas/filtradas
- Chave é stringificada para lookup

#### `getIndex(key: readonly unknown[]): Index | undefined`

Recupera um índice:

```typescript
const index = store.getIndex(['business', 1, 'services', 'list', { page: 1 }])
// { ids: [1, 2, 3], meta: {...}, lastSyncAt: 1234567890 }
```

#### `setSummary(key: readonly unknown[], meta: any)`

Define um resumo (agregações, totais, etc):

```typescript
store.setSummary(
  ['business', 1, 'services', 'summary'],
  { total: 10, active: 8, inactive: 2 }
)
```

#### `getSummary(key: readonly unknown[]): Summary | undefined`

Recupera um resumo.

## Catalog Factory

### Criando um Catalog Store

Use `createCatalogStore` para criar stores padronizadas:

```typescript
// modules/services/catalog/services.store.ts
import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'

export const useServicesCatalog = createCatalogStore<any>(
  'services',                    // Chave da entidade (IndexedDB)
  'catalog.services',            // Nome da store Pinia
  keyToString                    // Função para stringificar keys
)
```

### Parâmetros

1. **entityKey** (`string`): Chave usada no IndexedDB (ex: `'services'`)
2. **storeName** (`string`): Nome da store Pinia (ex: `'catalog.services'`)
3. **keyToString** (`function`): Função para converter array de keys em string
4. **extraGetters** (`object`, opcional): Getters adicionais customizados

### Exemplo com Getters Customizados

```typescript
export const useServicesCatalog = createCatalogStore<Service>(
  'services',
  'catalog.services',
  keyToString,
  {
    // Getter customizado
    activeServices(state) {
      return Array.from(state.records.values())
        .filter(s => s.is_active)
    }
  }
)
```

## Selectors Factory

### Criando Selectors

Selectors são funções reativas que leem do Catalog Store:

```typescript
// modules/services/catalog/selectors.ts
import { useServicesCatalog } from './services.store'
import { servicesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'

const base = createSelectors<Service>(
  () => useServicesCatalog(pinia),
  servicesKeys,
  keyToString
)

export const selectList = base.selectList
export const selectById = base.selectById
```

### `selectList(businessId: number, params: any)`

Retorna lista reativa de registros baseada em um índice:

```typescript
const { items, meta } = selectList(1, { page: 1, per_page: 20 })

// items: ComputedRef<Service[]>
// meta: ComputedRef<{ total, per_page, current_page, ... }>
```

**Comportamento:**

1. Busca índice correspondente aos params
2. Mapeia IDs para registros do `records` Map
3. Retorna lista reativa e metadados
4. Suporta fallback para chaves legadas

### `selectById(id: number)`

Retorna registro individual:

```typescript
const service = selectById(1)
// ComputedRef<Service | null>
```

## Persistência IndexedDB

### Estrutura de Armazenamento

```
Database: sistema-clinica
  └── Object Store: catalog
      └── Key: {entityKey} (ex: "services")
          └── Value: {
                records: T[],
                order: number[],
                indexes: Index[],
                summaries: Summary[]
              }
```

### Operações de Persistência

#### Leitura (`readEntity`)

```typescript
const payload = await readEntity('services')
```

- Lê dados do IndexedDB
- Migra formatos legados automaticamente
- Retorna `null` se não existir

#### Escrita (`writeEntity`)

```typescript
await writeEntity('services', {
  records: [...],
  order: [...],
  indexes: [...],
  summaries: [...]
})
```

- Grava dados no IndexedDB
- Throttle de 750ms para evitar escritas excessivas
- Clona dados antes de gravar (deep clone)

### Hydration

O catalog store precisa ser "hidratado" (carregado) do IndexedDB na inicialização:

```typescript
// No bootstrap da aplicação
await useServicesCatalog().hydrate()
```

**Processo:**

1. Lê dados do IndexedDB
2. Popula `records` Map
3. Restaura `order` array
4. Restaura `indexes` e `summaries`
5. Marca como `hydrated`

### Migração de Formatos Legados

O catalog suporta migração automática de formatos antigos:

**Formato Legado 1:**
```typescript
{
  byId: { [id: number]: T },
  allIds: number[]
}
```

**Formato Legado 2:**
```typescript
{
  records: T[],
  order: number[]
}
```

**Formato Atual:**
```typescript
{
  records: T[],
  order: number[],
  indexes: Index[],
  summaries: Summary[]
}
```

## Integração com TanStack Query

### Atualização Automática do Catalog

Quando uma query TanStack Query retorna dados, ela automaticamente atualiza o catalog:

```typescript
// modules/services/data/queries.ts
export const useServicesList = (businessId: number, params: any) => {
  const store = useServicesCatalog()
  
  return useQuery({
    queryKey: servicesKeys.list(businessId, params),
    queryFn: async () => {
      const res = await api.list({ business_id: businessId, ...params })
      
      // Atualiza catalog
      res.items.forEach(item => store.upsert(item))
      
      // Atualiza índice
      const ids = res.items.map(item => item.id)
      store.setIndex(
        servicesKeys.list(businessId, params),
        ids,
        res.meta
      )
      
      // Persiste
      await store.persistNow()
      
      return { ids, meta: res.meta, rows: res.items }
    }
  })
}
```

### Placeholder Data

Queries podem usar dados do catalog como placeholder enquanto carregam:

```typescript
queryFn: async () => { ... },
placeholderData: () => {
  // Retorna dados do catalog enquanto busca da API
  const index = store.getIndex(servicesKeys.list(businessId, params))
  if (index) {
    return {
      ids: index.ids,
      meta: index.meta,
      rows: index.ids.map(id => store.records.get(id)).filter(Boolean)
    }
  }
}
```

## Sincronização Incremental (Delta Sync)

### Conceito

Em vez de buscar todos os dados sempre, o sistema usa sincronização incremental:

1. Cliente envia `updated_since` (timestamp da última sync)
2. Backend retorna apenas registros modificados desde então
3. Catalog atualiza apenas o que mudou

### Implementação

```typescript
export const useServicesSyncDelta = (businessId: number, opts: {
  updated_since?: string,
  exclude_ids?: number[]
}) => {
  const store = useServicesCatalog()
  
  return useQuery({
    queryKey: ['business', businessId, 'sync', opts],
    queryFn: async () => {
      const { changed, deleted, serverTime } = await api.syncDelta({
        business_id: businessId,
        updated_since: opts.updated_since,
        exclude_ids: opts.exclude_ids
      })
      
      // Atualiza registros modificados
      changed.forEach(item => store.upsert(item))
      
      // Remove registros deletados
      deleted.forEach(({ id }) => store.remove(id))
      
      // Atualiza timestamp do índice
      const key = servicesKeys.list(businessId, {})
      const index = store.getIndex(key)
      if (index) {
        store.setIndex(key, index.ids, {
          ...index.meta,
          lastSyncAt: serverTime
        })
      }
      
      return { changedIds: changed.map(c => c.id), deletedIds: deleted.map(d => d.id) }
    }
  })
}
```

### Resync Stale

Função helper para resincronizar índices "stale" (antigos):

```typescript
async function resyncStale(
  businessId: number,
  params: { search?: string; page?: number; per_page?: number },
  maxAgeMs = 60000  // 1 minuto
) {
  const store = useServicesCatalog()
  const key = servicesKeys.list(businessId, params)
  const index = store.getIndex(key)
  const lastSyncAt = index?.meta?.lastSyncAt
  
  // Se último sync foi há mais de maxAgeMs, resincroniza
  if (!lastSyncAt || Date.now() - lastSyncAt > maxAgeMs) {
    const since = typeof lastSyncAt === 'string' ? lastSyncAt : undefined
    const ids = index?.ids || []
    
    const { changed, deleted, serverTime } = await api.syncDelta({
      business_id: businessId,
      updated_since: since,
      exclude_ids: ids
    })
    
    changed.forEach(item => store.upsert(item))
    deleted.forEach(({ id }) => store.remove(id))
    
    const current = store.getIndex(key)
    if (current) {
      store.setIndex(key, current.ids, {
        ...current.meta,
        lastSyncAt: serverTime
      })
    }
  }
}
```

## Uso em Componentes

### Exemplo: Lista de Serviços

```vue
<template>
  <div>
    <div v-for="service in services" :key="service.id">
      {{ service.name }}
    </div>
    <div>Total: {{ meta.total }}</div>
  </div>
</template>

<script setup lang="ts">
import { selectList } from '@/modules/services/catalog/selectors'
import { useServicesList } from '@/modules/services/data/queries'

const businessId = 1
const params = { page: 1, per_page: 20 }

// Busca dados da API (atualiza catalog automaticamente)
const { data, isLoading } = useServicesList(businessId, params)

// Lê dados do catalog (reativo)
const { items: services, meta } = selectList(businessId, params)
</script>
```

### Exemplo: Detalhes de Serviço

```vue
<template>
  <div v-if="service">
    <h1>{{ service.name }}</h1>
    <p>{{ service.description }}</p>
  </div>
</template>

<script setup lang="ts">
import { selectById } from '@/modules/services/catalog/selectors'
import { useServiceById } from '@/modules/services/data/queries'

const serviceId = 1
const businessId = 1

// Busca da API se não existir no catalog
const { data } = useServiceById(businessId, serviceId)

// Lê do catalog (com fallback)
const service = selectById(serviceId)
</script>
```

## Boas Práticas

### 1. Sempre Use Selectors para Ler Dados

✅ **Bom:**
```typescript
const { items } = selectList(businessId, params)
```

❌ **Ruim:**
```typescript
const store = useServicesCatalog()
const items = Array.from(store.records.values()) // Não usa índices
```

### 2. Deixe TanStack Query Atualizar o Catalog

✅ **Bom:**
```typescript
// Query atualiza catalog automaticamente
const { data } = useServicesList(businessId, params)
const { items } = selectList(businessId, params) // Lê do catalog
```

❌ **Ruim:**
```typescript
// Atualização manual desnecessária
const { data } = useServicesList(businessId, params)
data.value?.items.forEach(item => store.upsert(item)) // Já feito pela query
```

### 3. Use Índices para Listas Paginadas/Filtradas

✅ **Bom:**
```typescript
// Cada combinação de filtros tem seu próprio índice
selectList(businessId, { page: 1, filters: { status: 'active' } })
selectList(businessId, { page: 1, filters: { status: 'inactive' } })
```

❌ **Ruim:**
```typescript
// Tentar reutilizar mesmo índice para filtros diferentes
selectList(businessId, { page: 1 }) // Não funciona com filtros diferentes
```

### 4. Hydrate Stores na Inicialização

✅ **Bom:**
```typescript
// No bootstrap
await useServicesCatalog().hydrate()
```

❌ **Ruim:**
```typescript
// Componente tenta usar antes de hydratar
const { items } = selectList(businessId, params) // Pode estar vazio
```

### 5. Use Sync Delta para Atualizações Incrementais

✅ **Bom:**
```typescript
// Resincroniza apenas o que mudou
await resyncStale(businessId, params, 60000)
```

❌ **Ruim:**
```typescript
// Busca tudo sempre
const { data } = useServicesList(businessId, params) // Sempre busca tudo
```

## Troubleshooting

### Problema: Dados Não Aparecem no Componente

**Causa:** Catalog não foi hidratado

**Solução:**
```typescript
// Garantir hydration antes de usar
await useServicesCatalog().hydrate()
```

### Problema: Dados Desatualizados

**Causa:** Índice não foi atualizado após mutation

**Solução:**
```typescript
// Invalidar query após mutation
const { mutate } = useUpdateService()
mutate({ id: 1, name: 'Novo Nome' }, {
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: servicesKeys.list(businessId, params) })
  }
})
```

### Problema: Persistência Não Funciona

**Causa:** IndexedDB não disponível ou erro de permissão

**Solução:**
- Verificar se browser suporta IndexedDB
- Verificar console por erros
- Usar `persistNow()` para forçar persistência imediata

## Referências

- **Catalog Factory**: `resources/js/common/catalog/catalogFactory.ts`
- **Selectors Factory**: `resources/js/common/catalog/selectorsFactory.ts`
- **Persistência**: `resources/js/common/storage/catalogPersist.ts`
- **Exemplo**: `resources/js/modules/services/catalog/`

---

**Última atualização**: 2025-01-XX
