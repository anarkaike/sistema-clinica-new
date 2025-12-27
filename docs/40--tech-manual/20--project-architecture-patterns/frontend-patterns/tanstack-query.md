---
title: TanStack Query
subtitle: Server State Management
description: Estratégias de cache, sincronização e gerenciamento de estado do servidor.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > TanStack Query

# ⚡ TanStack Query

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Padrões e estratégias para gerenciamento de estado do servidor, cache e sincronização.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Catalog Pattern](catalog-pattern.md) • [HTTP Client](http-client.md) • [Sync Endpoints](../backend-patterns/sync-endpoints.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Padrões](#-padrões-de-query) • [Mutations](#-mutations)

## 🔭 Visão Geral

O projeto usa **TanStack Query (React Query)** para gerenciamento de estado de servidor, cache e sincronização. Todas as queries seguem padrões consistentes através do `entityQueriesFactory`.

### Princípios

1. **Fonte única de verdade**: Catalog Store é a fonte de dados
2. **Cache inteligente**: TanStack Query gerencia cache de rede
3. **Placeholder data**: Usa dados do catalog enquanto carrega
4. **Atualização automática**: Mutations atualizam catalog automaticamente
5. **Sincronização incremental**: Sync delta para atualizações eficientes

## Entity Queries Factory

### Criando Queries para uma Entidade

```typescript
// modules/services/data/queries.ts
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'
import { servicesKeys } from './keys'
import { useServicesCatalog } from '../catalog/services.store'
import * as api from './api'

const q = createEntityQueries<Service>({
  keys: servicesKeys,
  api: {
    list: api.listServices,
    listNoCache: api.listServicesNoCache,
    getById: api.getServiceById,
    create: api.createService,
    update: api.updateService,
    remove: api.removeService,
    syncDelta: api.syncDelta
  },
  useCatalog: useServicesCatalog,
  placeholderFilter: (service, term) => {
    // Filtro para placeholder data
    const normalized = normalizeText(term)
    return normalizeText(service.name).includes(normalized)
  }
})

export const useListServices = q.useList
export const useServiceById = q.useById
export const useCreateService = q.useCreate
export const useUpdateService = q.useUpdate
export const useRemoveService = q.useRemove
export const useServicesSyncDelta = q.useSyncDelta
export const resyncStaleServices = q.resyncStale
```

### Hooks Gerados

#### `useList(businessId, params)`

Hook para listagem paginada/filtrada:

```typescript
const { data, isLoading, isError } = useListServices(1, {
  page: 1,
  per_page: 20,
  search: 'massagem',
  filters: { status: 'active' }
})

// data: { ids: number[], meta: {...}, rows: Service[] }
```

**Comportamento:**

1. Busca índice correspondente no catalog
2. Se índice existe e dados estão no catalog, retorna placeholder data
3. Faz request para API
4. Atualiza catalog com resultados
5. Atualiza índice com IDs e meta
6. Retorna dados do catalog (reativo)

#### `useById(businessId, id)`

Hook para registro individual:

```typescript
const { data, isLoading } = useServiceById(1, 123)

// data: Service | null
```

**Comportamento:**

1. Verifica se registro existe no catalog
2. Se existe, retorna do catalog (reativo)
3. Se não existe, busca da API

## Integração com Componentes

### useEntityIndex

Para listagens, o padrão é usar o composable `useEntityIndex` em `resources/js/common/lists/useEntityIndex.ts`. Ele abstrai a complexidade de conectar a paginação, busca e filtros com o Catalog Store e as queries de sincronização.

```typescript
// Em Pages/Services/Index.vue
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId,
  store,             // Pinia Store
  servicesKeys,      // Query Keys
  resyncStaleServices, // Query Function
  { searchRef, pageRef, pageSizeRef, filtersRef }
)
```
4. Atualiza catalog após busca

#### `useCreate()`

Hook para criação:

```typescript
const { mutate, mutateAsync, isPending } = useCreateService()

mutate({
  name: 'Novo Serviço',
  business_id: 1
}, {
  onSuccess: (service) => {
    // Service já está no catalog
    console.log('Criado:', service)
  }
})
```

**Comportamento:**

1. Envia request para API
2. Atualiza catalog com resposta
3. Mostra notificação de sucesso (i18n)
4. Trata erros de validação (Zod)

#### `useUpdate()`

Hook para atualização:

```typescript
const { mutate } = useUpdateService()

mutate({
  id: 123,
  payload: { name: 'Atualizado' }
})
```

**Comportamento:**

1. Envia request para API
2. Atualiza catalog com resposta
3. Mostra notificação de sucesso
4. Trata erros de validação

#### `useRemove()`

Hook para exclusão:

```typescript
const { mutate } = useRemoveService()

mutate(123, {
  onSuccess: () => {
    // Registro já removido do catalog
  }
})
```

**Comportamento:**

1. Envia request para API
2. Remove do catalog
3. Remove de todos os índices
4. Mostra notificação de sucesso

#### `useSyncDelta(businessId, opts)`

Hook para sincronização incremental:

```typescript
const { data } = useServicesSyncDelta(1, {
  updated_since: '2024-01-01T00:00:00Z',
  exclude_ids: [1, 2, 3]
})

// data: { changedIds: number[], deletedIds: number[] }
```

**Comportamento:**

1. Envia request de sync delta
2. Atualiza catalog com `changed`
3. Remove `deleted` do catalog
4. Atualiza timestamp do índice

#### `resyncStale(businessId, params, maxAgeMs)`

Função helper para resincronizar índices antigos:

```typescript
await resyncStaleServices(1, { page: 1 }, 60000) // Resync se > 1 minuto
```

## Query Keys

### Estrutura Padrão

```typescript
// modules/services/data/keys.ts
export const servicesKeys = {
  list: (businessId: number, params: any) => 
    ['business', businessId, 'services', 'list', params],
  
  indexes: (businessId: number, params: any) =>
    ['business', businessId, 'services', 'indexes', params],
  
  byId: (businessId: number, id: number) =>
    ['business', businessId, 'services', 'byId', id],
  
  record: (businessId: number, id: number) =>
    ['business', businessId, 'services', 'record', id],
  
  summary: (businessId: number, params: any) =>
    ['business', businessId, 'services', 'summary', params]
}

export function keyToString(key: readonly unknown[]): string {
  return JSON.stringify(key)
}
```

### Convenções

1. **Sempre incluir `business_id`**: `['business', businessId, ...]`
2. **Usar `indexes` para listas**: `['business', businessId, 'entity', 'indexes', params]`
3. **Usar `byId` ou `record` para individuais**: `['business', businessId, 'entity', 'byId', id]`
4. **Usar `summary` para agregações**: `['business', businessId, 'entity', 'summary', params]`

## Estratégias de Cache

### staleTime

Tempo que dados são considerados "frescos":

```typescript
useQuery({
  queryKey: [...],
  queryFn: ...,
  staleTime: 5 * 60 * 1000 // 5 minutos
})
```

**Padrão:** `0` (sempre considera stale, busca do catalog primeiro)

### gcTime (anteriormente cacheTime)

Tempo que dados ficam em cache após não serem usados:

```typescript
useQuery({
  queryKey: [...],
  queryFn: ...,
  gcTime: 10 * 60 * 1000 // 10 minutos
})
```

**Padrão:** Configurado globalmente no QueryClient

### placeholderData

Dados exibidos enquanto carrega:

```typescript
useQuery({
  queryKey: [...],
  queryFn: ...,
  placeholderData: () => {
    // Retorna dados do catalog enquanto busca da API
    const index = store.getIndex(keys.list(businessId, params))
    if (index) {
      return {
        ids: index.ids,
        meta: index.meta,
        rows: index.ids.map(id => store.records.get(id)).filter(Boolean)
      }
    }
  }
})
```

## Invalidação de Queries

### Invalidação Manual

```typescript
import { useQueryClient } from '@tanstack/vue-query'

const queryClient = useQueryClient()

// Invalidar todas as queries de uma entidade
queryClient.invalidateQueries({
  queryKey: ['business', businessId, 'services']
})

// Invalidar query específica
queryClient.invalidateQueries({
  queryKey: servicesKeys.list(businessId, params)
})
```

### Invalidação Após Mutations

```typescript
const { mutate } = useUpdateService()

mutate({ id: 123, payload: {...} }, {
  onSuccess: () => {
    // Invalidar lista para refletir mudanças
    queryClient.invalidateQueries({
      queryKey: ['business', businessId, 'services', 'list']
    })
  }
})
```

## Tratamento de Erros

### Erros de Validação (Zod)

```typescript
onError(err) {
  if (err instanceof ZodError) {
    const msgs = translateIssues(err.issues)
    errorRaw(String(msgs[0] || ''))
    return
  }
  errorT('components.notifications.serverError', 'components.notifications.tryLater')
}
```

### Erros de Rede

```typescript
onError(err) {
  if (err instanceof NetworkError) {
    errorT('components.notifications.networkError', 'components.notifications.checkConnection')
    return
  }
  errorT('components.notifications.serverError', 'components.notifications.tryLater')
}
```

## Query Client Configuration

### Configuração Global

```typescript
// app/bootstrap/queryClient.ts
import { QueryClient } from '@tanstack/vue-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0, // Sempre busca do catalog primeiro
      gcTime: 10 * 60 * 1000, // 10 minutos
      retry: 1, // Retry uma vez em caso de erro
      refetchOnWindowFocus: false, // Não refetch ao focar janela
    },
    mutations: {
      retry: false // Mutations não retry
    }
  }
})
```

### Persistência

```typescript
import { persistQueryClient } from '@tanstack/query-persist-client-core'
import { createIDBPersister } from './persistence'

persistQueryClient({
  queryClient,
  persister: createIDBPersister('query-cache'),
  maxAge: 24 * 60 * 60 * 1000 // 24 horas
})
```

## Boas Práticas

### 1. Sempre Use Entity Queries Factory

✅ **Bom:**
```typescript
const q = createEntityQueries({...})
export const useListServices = q.useList
```

❌ **Ruim:**
```typescript
// Criar queries manualmente sem padrão
export const useListServices = () => {
  return useQuery({...}) // Perde integração com catalog
}
```

### 2. Use Placeholder Data do Catalog

✅ **Bom:**
```typescript
placeholderData: () => {
  const index = store.getIndex(keys.list(businessId, params))
  // Retorna dados do catalog
}
```

### 3. Atualize Catalog Após Queries

✅ **Bom:**
```typescript
queryFn: async () => {
  const res = await api.list(...)
  res.items.forEach(item => store.upsert(item)) // Atualiza catalog
  return res
}
```

### 4. Invalide Queries Após Mutations

✅ **Bom:**
```typescript
mutate({...}, {
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: [...] })
  }
})
```

### 5. Use Sync Delta para Atualizações Incrementais

✅ **Bom:**
```typescript
// Resincroniza apenas o que mudou
await resyncStaleServices(businessId, params, 60000)
```

❌ **Ruim:**
```typescript
// Busca tudo sempre
const { data } = useListServices(businessId, params) // Sempre busca tudo
```

## Troubleshooting

### Problema: Dados Não Atualizam Após Mutation

**Causa:** Catalog não atualizado ou query não invalidada

**Solução:**
```typescript
// Verificar se mutation atualiza catalog
// Invalidar query após mutation
queryClient.invalidateQueries({ queryKey: [...] })
```

### Problema: Placeholder Data Não Funciona

**Causa:** Índice não existe no catalog

**Solução:**
```typescript
// Garantir que índice foi criado antes
store.setIndex(keys.list(businessId, params), ids, meta)
```

### Problema: Queries Duplicadas

**Causa:** Query keys diferentes para mesma query

**Solução:**
```typescript
// Usar mesma função de keys
const key1 = servicesKeys.list(1, { page: 1 })
const key2 = servicesKeys.list(1, { page: 1 })
// Devem ser iguais
```

## Referências

- **Entity Queries Factory**: `resources/js/common/queries/entityQueriesFactory.ts`
- **Query Client Config**: `resources/js/app/bootstrap/queryClient.ts`
- **Exemplos**: 
  - `resources/js/modules/services/data/queries.ts`
  - `resources/js/modules/users/data/queries.ts`

---

**Última atualização**: 2025-01-XX
