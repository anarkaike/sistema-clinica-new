---
title: Estrutura de Módulos
subtitle: Organização de Arquivos e Pastas
description: Padrão de organização de módulos frontend por entidade (Domain-Driven).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > Estrutura de Módulos

# 🏗️ Estrutura de Módulos

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Organização de arquivos e pastas seguindo princípios de Domain-Driven Design no frontend.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Catalog Pattern](catalog-pattern.md) • [TanStack Query](tanstack-query.md) • [Entities](../../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Camadas](#-camadas) • [Exemplo](#-exemplo-prático)

## 🔭 Visão Geral

Cada entidade no frontend possui um módulo dedicado em `resources/js/modules/{entidade}/` seguindo uma estrutura padronizada que separa responsabilidades em camadas claras.

## Estrutura Padrão

```
modules/{entidade}/
├── data/
│   ├── api.ts              # Funções de API HTTP
│   ├── keys.ts             # Query keys para TanStack Query
│   ├── queries.ts          # Hooks TanStack Query
│   └── lookups.ts          # Lookups específicos (opcional)
├── catalog/
│   ├── {entidade}.store.ts # Pinia store (catalog)
│   └── selectors.ts        # Seletores reativos
├── domain/
│   ├── model.ts            # TypeScript types/interfaces
│   └── validation.ts       # Zod schemas
├── ui/
│   ├── List{Entidade}.vue  # Componente de lista
│   └── {Entidade}Form.vue  # Componente de formulário (opcional)
└── utils/
    └── filter.ts           # Filtros específicos (opcional)
```

## Camadas Detalhadas

### 1. Data Layer (`data/`)

#### `api.ts` - Funções de API

Contém todas as funções que fazem requests HTTP:

```typescript
import { createEntityApi } from '../../../common/api/entityApiFactory'

export const {
  list: listServices,
  listNoCache: listServicesNoCache,
  getById: getServiceById,
  create: createService,
  update: updateService,
  remove: removeService,
  syncDelta
} = createEntityApi({
  basePath: '/api/v1/services',
  syncPath: '/api/v1/services/sync',
  normalizeListItem: (entity, business_id) => ({
    id: entity.service_id ?? entity.id,
    ...entity,
    business_id
  }),
  normalizeById: (entity, business_id) => ({
    id: entity.service_id ?? entity.id,
    ...entity,
    business_id
  })
})
```

**Responsabilidades:**
- Normalização de dados (ex: `service_id → id`)
- Tratamento de erros HTTP
- Formatação de parâmetros

#### `keys.ts` - Query Keys

Define as chaves usadas pelo TanStack Query:

```typescript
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

## Integração com Pages (Inertia)

Os módulos são agnósticos de rota e são consumidos pelas **Pages** do Inertia.

### Estrutura de Pages

**Diretório:** `resources/js/Pages/{Entidade}/`

- **Index.vue**: Página de listagem.
  - Usa `EntityIndexPage` (layout).
  - Importa `List{Entidade}` do módulo (`ui/`).
  - Usa `useEntityIndex` para orquestrar dados.
- **Create.vue / Edit.vue**: Páginas de formulário.
  - Usa `EntityFormPage` (layout).
  - Importa `{Entidade}Form` do módulo (`ui/`).

### Exemplo: `Pages/Services/Index.vue`

```vue
<script setup>
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListServices from '@modules/services/ui/ListServices.vue'
import { useServicesCatalog } from '@modules/services/catalog/services.store'
import { useEntityIndex } from '@common/lists/useEntityIndex'

// 1. Configura Store e Filtros
const store = useServicesCatalog()
const { pages, onSyncNow } = useEntityIndex(..., store, ...)
</script>

<template>
  <EntityIndexPage :pages="pages" ...>
    <ListServices ... />
  </EntityIndexPage>
</template>
```
```

**Convenções:**
- Sempre incluir `business_id` no início
- Usar `indexes` para listas paginadas/filtradas
- Usar `byId` ou `record` para registros individuais

#### `queries.ts` - TanStack Query Hooks

Cria hooks usando `entityQueriesFactory`:

```typescript
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'
import { servicesKeys } from './keys'
import { useServicesCatalog } from '../catalog/services.store'
import * as api from './api'

const q = createEntityQueries<Service>({
  keys: servicesKeys,
  api,
  useCatalog: useServicesCatalog,
  placeholderFilter: (service, term) => {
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

#### `lookups.ts` - Lookups Específicos (Opcional)

Wrappers para lookups relacionados à entidade:

```typescript
import { useLookupsByType } from '../../lookups/data/queries'

export function useServiceStatusOptions(idMode: 'id' | 'value' = 'value') {
  return useLookupsByType('service_status', { idMode })
}
```

### 2. Catalog Layer (`catalog/`)

#### `{entidade}.store.ts` - Pinia Store

Cria store usando `catalogFactory`:

```typescript
import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'

export const useServicesCatalog = createCatalogStore<Service>(
  'services',              // Chave IndexedDB
  'catalog.services',      // Nome store Pinia
  keyToString              // Função para stringificar keys
)
```

#### `selectors.ts` - Seletores Reativos

Cria seletores usando `selectorsFactory`:

```typescript
import { useServicesCatalog } from './services.store'
import { servicesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<Service>(
  () => useServicesCatalog(pinia),
  servicesKeys,
  keyToString
)

export const selectList = base.selectList
export const selectById = base.selectById
```

### 3. Domain Layer (`domain/`)

#### `model.ts` - TypeScript Types

Define interfaces e tipos:

```typescript
export interface Service {
  id: number
  business_id: number
  name: string
  description?: string
  duration_minutes: number
  price: number
  is_active: boolean
  created_at: string
  updated_at: string
  deleted_at?: string
}
```

#### `validation.ts` - Zod Schemas

Define schemas de validação:

```typescript
import { z } from 'zod'

export const serviceSchema = z.object({
  id: z.number().optional(),
  business_id: z.number(),
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  duration_minutes: z.number().positive(),
  price: z.number().nonnegative(),
  is_active: z.boolean()
})

export type ServiceInput = z.infer<typeof serviceSchema>
```

### 4. UI Layer (`ui/`)

#### `List{Entidade}.vue` - Componente de Lista

Componente para exibir lista:

```vue
<template>
  <div>
    <div v-for="service in services" :key="service.id">
      {{ service.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { selectList } from '../catalog/selectors'
import { useListServices } from '../data/queries'

const props = defineProps<{
  businessId: number
  search?: string
  page?: number
  per_page?: number
}>()

const { data, isLoading } = useListServices(props.businessId, {
  search: props.search,
  page: props.page,
  per_page: props.per_page
})

const { items: services } = selectList(props.businessId, {
  search: props.search,
  page: props.page,
  per_page: props.per_page
})
</script>
```

#### `{Entidade}Form.vue` - Componente de Formulário (Opcional)

Componente para criar/editar:

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="form.name" />
    <button type="submit">Salvar</button>
  </form>
</template>

<script setup lang="ts">
import { useCreateService } from '../data/queries'

const { mutate, isPending } = useCreateService()

const form = reactive({
  name: '',
  business_id: 1
})

function handleSubmit() {
  mutate(form)
}
</script>
```

### 5. Utils Layer (`utils/`)

#### `filter.ts` - Filtros Específicos (Opcional)

Funções de filtro customizadas:

```typescript
import { normalizeText } from '../../../utils/text'

export function filterServices(services: Service[], term: string): Service[] {
  const normalized = normalizeText(term)
  return services.filter(service =>
    normalizeText(service.name).includes(normalized) ||
    normalizeText(service.description || '').includes(normalized)
  )
}
```

## Quando Criar Cada Arquivo

### Arquivos Obrigatórios

- ✅ `data/api.ts` - Sempre necessário
- ✅ `data/keys.ts` - Sempre necessário
- ✅ `data/queries.ts` - Sempre necessário
- ✅ `catalog/{entidade}.store.ts` - Sempre necessário
- ✅ `catalog/selectors.ts` - Sempre necessário
- ✅ `domain/model.ts` - Sempre necessário
- ✅ `domain/validation.ts` - Sempre necessário

### Arquivos Opcionais

- ⚠️ `data/lookups.ts` - Apenas se entidade usa lookups específicos
- ⚠️ `ui/List{Entidade}.vue` - Apenas se precisa componente de lista
- ⚠️ `ui/{Entidade}Form.vue` - Apenas se precisa formulário customizado
- ⚠️ `utils/filter.ts` - Apenas se precisa filtros específicos

## Exemplos Completos

### Módulo Simples (Service)

Ver estrutura completa em `resources/js/modules/services/`

### Módulo com Lookups (User)

Ver estrutura em `resources/js/modules/users/` com `data/lookups.ts`

### Módulo com Utils (Sales)

Ver estrutura em `resources/js/modules/sales/` com `utils/totals.ts`

## Boas Práticas

### 1. Separar Responsabilidades

✅ **Bom:**
```
data/     → Lógica de dados
catalog/  → Estado normalizado
domain/   → Tipos e validações
ui/       → Componentes
utils/    → Utilitários
```

❌ **Ruim:**
```
// Tudo misturado em um arquivo
services.ts // API + Store + Types + Components
```

### 2. Usar Factories

✅ **Bom:**
```typescript
createEntityApi({...})
createEntityQueries({...})
createCatalogStore(...)
createSelectors(...)
```

❌ **Ruim:**
```typescript
// Implementação manual sem padrão
export const useListServices = () => {
  // Código customizado sem reutilização
}
```

### 3. Manter Consistência

✅ **Bom:**
```typescript
// Mesma estrutura em todos os módulos
modules/services/
modules/users/
modules/sales/
```

### 4. Documentar Tipos

✅ **Bom:**
```typescript
export interface Service {
  id: number
  name: string
  // ...
}
```

## Referências

- **Exemplos**: 
  - `resources/js/modules/services/`
  - `resources/js/modules/users/`
  - `resources/js/modules/sales/`

---

**Última atualização**: 2025-01-XX
