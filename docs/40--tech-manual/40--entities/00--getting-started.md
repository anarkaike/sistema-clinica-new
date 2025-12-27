---
title: Guia de Nova Entidade
subtitle: Adicionando Novas Tabelas e Models
description: Guia completo para adicionar novas entidades/tabelas ao sistema.
last_updated: 2025-12-27
author: Sistema Clínica Team
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Entidades](README.md) > Getting Started

# 🚀 Guia Completo para Adicionar Nova Entidade/Tabela

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../../../README.md) para navegar por toda a documentação do sistema.

> [!NOTE]
> **Documentação Relacionada**:
> - [Guia de Lookups](../00--lookups.md) - Para campos com lookups (FK)
> - [Guia de i18n](../i18n.md) - Para internacionalização
> - [Entidade: Users](entities/users.entity.md) - Exemplo de implementação completa
> - [Entidade: Services](entities/services.entity.md) - Exemplo de implementação completa

## 📑 Conteúdo

| Seção | Descrição |
| :--- | :--- |
| [Visão Geral](#visão-geral) | Objetivos e princípios básicos |
| [Backend](#backend-laravel) | Migrations, Models, Controllers e Policies |
| [Frontend](#frontend-vue--inertia) | Estrutura de pastas, API e Componentes |
| [Checklist](#checklist-de-criaçãomodificação) | Passos para garantir a implementação correta |

## Visão Geral
- **Objetivo**: incluir uma nova entidade/tabela com escopo multi-tenant (`business_id`) e catálogo global reativo persistido.
- **Abrangência**: backend (Laravel) e frontend (Vue + Inertia + TanStack Query + Catálogo normalizado).
- **Princípios**: fonte única de verdade no catálogo, requests centralizados, chaves de cache com escopo, render sempre do catálogo, testes em todas as camadas.

## Convenções de Escopo
- Todas as consultas e mutações devem considerar `business_id` (tenant atual), incluído em filtros, policies e escopos.
- Chaves de cache: prefixar `queryKey` com `['business', businessId, '<entidade>', 'list', params]` e `['business', businessId, '<entidade>', 'byId', id]`.
- Persistência: IndexedDB database `sistema-clinica`, object store `catalog`, chave por entidade (ex.: `users`, `services`).

## Backend (Laravel)

### Arquivos e Funções
- `database/migrations/xxxx_xx_xx_xxxxxx_create_<entidade>_table.php`
  - Cria tabela com campos, incluindo `business_id` (FK ou coluna indexada), chaves únicas e índices.
- `app/Models/<Entidade>.php`
  - Define fillable/hidden/casts, relacionamentos e escopo por `business_id` (Global Scope ou query builder utilitário).
- `app/Http/Requests/<Entidade>StoreRequest.php` e `UpdateRequest.php`
  - Validação e autorização; garantir que dados respeitam o tenant.
- `app/Policies/<Entidade>Policy.php`
  - Regras de acesso baseadas em usuário/roles e `business_id`.
- `app/Http/Resources/<Entidade>Resource.php` e `Resources/<Entidade>Collection.php`
  - Serialização estável/canônica para o frontend.
  - Nunca expor campos sensíveis; para `users`, ocultar `password/remember_token` e normalizar campos.
  - Usar `BaseResource` para helpers de serialização (ex.: `ISO8601` via `iso()`), mantendo consistência de timestamps.
- Traits reutilizáveis:
  - `App/Models/Concerns/SyncScopes`: fornece `changedSince/excludeIds/onlyDeleted` genéricos por tabela/modelo.
  - `App/Http/Controllers/Concerns/SyncableController`: padroniza o endpoint `sync` com `{changed, deleted, serverTime}` usando scopes do modelo e `Resource` opcional.
  - `App/Support/SyncValidator`: validação compartilhada para `updated_since/exclude_ids` e `business_id` (opcional/obrigatório).
  - `App/Support/SearchBuilder`: helper para aplicar busca `LIKE` em múltiplas colunas com normalização de case.
- `app/Services/<Entidade>Service.php` (opcional)
  - Orquestra regras de negócio complexas, evitando lógica no controller.
- `app/Http/Controllers/<Entidade>Controller.php`
  - Endpoints CRUD; paginar, filtrar por `business_id`, ordenar; usar Resources.
  - Para entidades sem coluna direta `business_id` (ex.: `users`), use `ResourceController` com escopo por `TenantContext` e aplique policies por posse (membership).
  - **⚠️ IMPORTANTE**: Veja [Memberships](../20--project-architecture-patterns/database-patterns/memberships.md) - users **NÃO tem** business_id, relacionamento via `memberships`.
  - Preferir herdar a lógica de `sync` via `SyncableController` definindo apenas colunas de `deleted` (ex.: `services.service_id as id` ou `users.id`) e `Resource` da entidade.
  - Para entidades globais (ex.: `roles`), desabilitar filtro por `business_id` e expor `sync` global; endpoints CRUD continuam sob `v1` autenticado.
  - Para entidades derivadas (ex.: `patients` em `user_patients`), escopar por `business_id` via relacionamento (`users.memberships`) e retornar dados combinados (user + patient) no `Resource`.
- `routes/api.php`
  - Rotas RESTful (`/api/v1/<entidade>`), incluindo sync/delta (ver seção Sync), protegidas por `auth:sanctum`.
  - Rotas CRUD devem estar versionadas (`/api/v1`) e protegidas por `auth:sanctum` e `throttle:api`.
- `database/factories/<Entidade>Factory.php` e `database/seeders/<Entidade>Seeder.php`
  - Dados de teste/seed; sempre atribuir `business_id` coerente.
- `app/Observers/<Entidade>Observer.php` (opcional)
  - Auditoria, normalização ou side-effects ao criar/atualizar/excluir.
  - Para `users`, criar `Membership` automaticamente no `created` usando `TenantContext`/`business_id` da request.
  - **⚠️ CRÍTICO**: users **NÃO tem** business_id - sempre criar via `memberships` table. Veja [Memberships](../20--project-architecture-patterns/database-patterns/memberships.md).

### Estruturas (exemplos simplificados)
- Migration:
```php
Schema::create('itens', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('business_id')->index();
    $table->string('nome');
    $table->json('meta')->nullable();
    $table->timestamps();
    $table->softDeletes();
    $table->index(['business_id', 'updated_at']);
});
```
- Model:
```php
class Item extends Model {
    protected $fillable = ['business_id','nome','meta'];
    protected $casts = ['meta' => 'array'];
}
```
- Controller (listagem com escopo):
```php
public function index(Request $request) {
    $businessId = $request->user()->business_id;
    $query = Item::query()->where('business_id', $businessId);
    // filtros/paginação
    return ItemResource::collection($query->paginate($request->integer('per_page', 20)));
}
```

## Frontend (Vue + Inertia)

### Estrutura de Pastas
- `resources/js/services/http.ts`
  - Cliente HTTP único (fetch/axios) com interceptors de auth, ETag/If-None-Match, cancelamento.
- `resources/js/modules/<entidade>/api.ts`
  - Funções de request: `list`, `getById`, `create`, `update`, `remove`, `syncDelta`.
  - Usar `entityApiFactory` para criar APIs REST compartilhadas com normalizadores por entidade (ex.: `service_id → id`, zod em `users`).
  - Para entidades globais (ex.: `roles`), manter `basePath` no factory e `syncPath` em `v1/<entidade>/sync` sem `business_id` obrigatório na consulta.
  - Para `patients`, normalizar `user_patient_id → id` e incluir campos de `user` no schema.

#### entityApiFactory - Criação de APIs Padronizadas

**Arquivo:** `resources/js/common/api/entityApiFactory.ts`

**Propósito:** Factory que cria funções CRUD padronizadas com normalização automática.

**Uso:**
```typescript
import { createEntityApi } from '@/common/api/entityApiFactory'

export const servicesApi = createEntityApi({
  basePath: '/api/v1/services',
  syncPath: '/api/v1/services/sync', // opcional
  normalizeListItem: (entity, business_id) => ({
    id: entity.service_id,
    business_id,
    name: entity.name,
    // ... outros campos normalizados
  }),
  normalizeById: (entity, business_id) => ({
    id: entity.service_id,
    business_id,
    name: entity.name,
    // ... campos completos normalizados
  }),
})
```

**Funções Geradas:**
- `list(params)` - Lista com cache ETag
- `listNoCache(params)` - Lista sem cache (bypass ETag)
- `getById(business_id, id)` - Busca por ID
- `create(payload)` - Cria registro
- `update(id, payload)` - Atualiza registro
- `remove(id)` - Remove registro
- `syncDelta(params)` - Sincronização incremental

#### Normalização de Dados

**Por que normalizar:**
- Backend usa `service_id`, frontend usa `id`
- Unificar formato entre diferentes entidades
- Garantir consistência de tipos

**Exemplo de Normalização:**
```typescript
normalizeListItem: (entity, business_id) => ({
  // Normalizar primary key
  id: entity.service_id,
  
  // Garantir business_id
  business_id: business_id || entity.business_id,
  
  // Campos diretos
  name: entity.name,
  description: entity.description,
  
  // Normalizar timestamps
  created_at: entity.created_at,
  updated_at: entity.updated_at,
}),

normalizeById: (entity, business_id) => ({
  // Mesma normalização de listItem
  id: entity.service_id,
  business_id: business_id || entity.business_id,
  
  // Campos completos (incluindo relacionamentos)
  name: entity.name,
  description: entity.description,
  service_category: entity.service_category ? {
    id: entity.service_category.service_categorie_id,
    name: entity.service_category.name,
  } : null,
}),
```

#### listNoCache - Bypass de Cache ETag

**Quando usar `listNoCache`:**
- Forçar atualização imediata após mutations
- Quando dados podem ter mudado fora do sistema
- Para garantir dados frescos em operações críticas

**Exemplo:**
```typescript
// Após criar/atualizar, forçar refresh sem cache
await servicesApi.create(payload)
const freshData = await servicesApi.listNoCache({ business_id: 1 })
```

**Diferença:**
- `list()` - Usa ETag/If-None-Match, retorna 304 se não mudou
- `listNoCache()` - Sempre faz request completo, ignora ETag

#### Tratamento de ETag/304

**Como funciona:**
1. Primeira requisição retorna dados + header `ETag`
2. Próximas requisições enviam `If-None-Match: <etag>`
3. Se não mudou, servidor retorna `304 Not Modified` (sem corpo)
4. Cliente usa dados do cache

**Implementação no HTTP Client:**
```typescript
// resources/js/services/http.ts
// Cache automático de ETag
// Retorna dados do cache em caso de 304
```

**Uso em Queries:**
```typescript
// TanStack Query gerencia cache automaticamente
// ETag é usado para invalidar cache quando necessário
const { data } = useServicesList(businessId, { page: 1 })
```
- `resources/js/modules/<entidade>/queries.ts`
  - Hooks com TanStack Query: `useList`, `useById`, `useCreate`, `useUpdate`, `useRemove`, `useSyncDelta`.
  - Usar `entityQueriesFactory` para gerar hooks com atualização de catálogo, índice e `placeholderData` com filtro customizável.
- `resources/js/modules/<entidade>/catalog/<entidade>.store.ts`
  - Estado normalizado: `records` (Map id→registro), `order` (ids), `indexes: Record<key, { ids, meta, lastSyncAt }>` e `summaries: Record<key, { meta, lastSyncAt }>`; operações `upsert`, `remove`, `setIndex`, `setSummary` e persistência.
  - Usar `catalogFactory` para criar stores: `resources/js/common/catalog/catalogFactory.ts` (`createCatalogStore(entityKey, storeName, keyToString)`).
- `resources/js/modules/<entidade>/catalog/selectors.ts`
  - Seletores reativos para listas/combos/detalhes a partir do catálogo.
  - Implementar seletores para todas as entidades (`users`, `services`) com meta derivada do índice.
  - Usar `selectorsFactory`: `resources/js/common/catalog/selectorsFactory.ts` para `selectList/selectById` com `useStore`, `keys` e `keyToString`.
- `resources/js/app/bootstrap/queryClient.ts`
  - Inicializa `QueryClient`, persistência IndexedDB, broadcast entre abas e Devtools.
- `resources/js/utils/keys.ts`
  - Convenções de `queryKey` com escopo `business_id` e filtros.
 - `resources/js/utils/text.ts`
  - `normalizeText` para buscas acento-insensíveis.
- `resources/js/validation/<entidade>.ts`
  - Schemas (ex.: zod) para entrada/saída.
  - Definir schemas para `services` alinhados às migrations (campos `nullable`).
 - Páginas e componentes:
 - `resources/js/Pages/<Entidade>/Index.vue`, `Create.vue`, `Edit.vue`, `Show.vue`.
 - `resources/js/modules/<entidade>/ui/List<Entidade>.vue`, combos e forms.
 - Componentes globais:
   - `components/pages/EntityIndexPage.vue`: página base para índices com cabeçalho, busca (debounce), paginação e sincronização; aceita slots `header-actions`, `toolbar` e `default` (lista), e props/v-model `search`, `page`, `pageSize`, `filters`.
   - `components/pages/EntityFormPage.vue`: página base para formulários Create/Edit com cabeçalho, alerts de sucesso/erro e ações padrão (Salvar/Cancelar). Props: `title`, `subtitle`, `saving`, `success`, `error`, `submitLabel`, `submitIcon`, `cancelLabel`, `cancelIcon`, `onSubmit`, `onCancel`. Slot: `fields` para o conteúdo do formulário.
   - `components/lists/ListEntityItem.vue`: item padrão com avatar inicial, título, subtítulo e ações.
   - `components/ui/Alert.vue`: feedback visual padronizado (sucesso/erro).

### Exemplo: Index.vue usando EntityIndexPage

> [!TIP]
> **Documentação Completa**: Veja [Telas de Listagem de Entidade](../../../30--user-manual/README.md) para documentação detalhada sobre EntityIndexPage, padrões, fluxos e implementação completa.

```vue
<template>
  <EntityIndexPage
    :title="'Serviços'"
    :subtitle="'Gerencie seus serviços'"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="'Última sincronização'"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="'Buscar serviços...'"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton :label="'Novo Serviço'" icon="Plus" />
    </template>
    <template #toolbar>
      <FiltersButton :categories="serviceFilterCategories" v-model:modelValue="filters" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServices :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>
```

**📖 Para implementação completa e detalhada, consulte:**
- [Telas de Listagem de Entidade](guia-adicao-entidade/telas-listagem.md) - Documentação completa sobre EntityIndexPage

### Estruturas (exemplos simplificados)
- `api.ts`:
```ts
export async function list(params) { /* GET /api/itens */ }
export async function getById(id) { /* GET /api/itens/:id */ }
export async function create(payload) { /* POST /api/itens */ }
export async function update(id, payload) { /* PUT /api/itens/:id */ }
export async function remove(id) { /* DELETE /api/itens/:id */ }
export async function syncDelta(params) { /* GET /api/itens/sync */ }
```
- `queries.ts` (chaves com escopo):
```ts
export const keys = {
  list: (businessId, q) => ['business', businessId, 'itens', 'list', q],
  byId: (businessId, id) => ['business', businessId, 'itens', 'byId', id],
};
```
### Catálogo e Persistência
- UI lê sempre do Catálogo via seletores; TanStack Query cuida de estado de rede e revalidação.
- Persistência do catálogo: IndexedDB `sistema-clinica/catalog`, chave por entidade; payload `{ records, order, indexes, summaries }`.
- Migração automática de formatos legados (`byId/allIds`).
- Throttle para gravação (sugestão: 750ms) e logs controlados em dev.

## Busca, Paginação e Sync
- Busca instantânea: `searchLive` filtra client-side sobre `records` usando `useFilteredPagedList`.
- Request com debounce: `search` dispara o request; `queryFn` atualiza catálogo, índices e resumo.
- Paginação: calcular páginas com `summary.meta.total` + `pageSize` da UI; ignorar `last_page` se `pageSize` da UI diferir do backend.
- `lastSyncLabel`: ler `index.meta.lastSyncAt`; fallback para `summary.meta.serverTime`.

## Sync/Delta
- Padrão recomendado: endpoint de delta com `updated_since` e tombstones de exclusão.
  - `GET /api/v1/<entidade>/sync?business_id=...&updated_since=ISO8601`
  - Resposta: `{ changed: [...], deleted: [{id, deleted_at}, ...], serverTime }`.
- Alternativa: enviar mapa de versões do cliente (ids + `updated_at`) ou `exclude_ids[]`.
  - `GET /api/v1/<entidade>/sync?exclude_ids[]=1&exclude_ids[]=2&business_id=...`
- Otimização: ETag por lista (`queryKey`), `If-None-Match` para 304 sem corpo; para registros individuais, ETag por `id`.
- No Catálogo: manter `lastSyncAt` por índice e `updatedAt` por item; método `resyncStale(maxAge)` aciona `syncDelta` apenas para itens/índices fora do SLA.

## Testes
- Unidade: `catalog` (`upsert/remove/indexes`), `api` adapters e validações.
- Integração: `queries` com MSW simulando paginação, filtros, 304/ETag, sync delta.
- E2E: fluxos CRUD, paginação, filtros e resync em múltiplas abas; verificação de reatividade.

## Checklist de Criação/Modificação
- Backend:
  - Migration com `business_id`, índices e soft delete.
  - Model com casts/relacionamentos e escopo por `business_id`.
  - Requests, Policy, Resource e Controller CRUD + `sync`.
  - Rotas em `routes/api.php` (incluindo `sync`).
  - Factory/Seeder.
  - Para `users`: usar `ResourceController`, aplicar Policy por membership e criar `Membership` no `Observer`.
  - Reutilizar `SyncScopes` no Model e `SyncableController` no Controller.
- Frontend:
  - `api.ts` com funções CRUD e `syncDelta`.
  - `queries.ts` com `queryKey` escopados.
  - `catalog` entidade + seletores (preferir `catalogFactory` e `selectorsFactory`).
  - Páginas e componentes essenciais.
  - Bootstrap de `QueryClient` com persistência/broadcast.
  - Validações e utils.
  - Para `services`: incluir `domain/validation.ts` e `catalog/selectors.ts`.
- Testes: unidade, integração e E2E.

## Observações
- Respeitar `business_id` em toda a cadeia.
- Manter serialização canônica no Resource para merges determinísticos.
- Configurar `staleTime/gcTime/keepPreviousData` por tipo de dado.
- Usar `buster` na persistência quando houver mudanças de versão/formato.

## Compatibilidade e Autorização
- Multi-driver: preferir migrations idempotentes com `Schema::hasTable/hasColumn`; evitar FKs em tabelas usadas por testes SQLite.
- Postgres-only: criar objetos de BD (views/functions) somente quando `DB::getDriverName() === 'pgsql'` e cobrir com testes condicionais.
- Binding de rotas: definir `getRouteKeyName()` no Model para chaves não padrão (`service_id`, etc.).
- Controllers Orion: evitar `authorizeResource` redundante quando Orion gerencia policies; confiar no escopo de consulta por `business_id`.
- Escopo cross-tenant: operações sobre recursos de outro tenant devem retornar `404` sob escopo; nunca vazar existência com `403`.

## Campos com Lookups (FK) — Padrões e Auxiliares

### Backend
- Migration: criar coluna FK para lookup quando o campo for catálogo (ex.: `status_lookup_id`, `category_lookup_id`).
  - `foreign('status_lookup_id')->references('lookup_id')->on('lookups')` (quando suportado pelo driver).
- Validação: usar `exists:lookups,lookup_id` para FKs de lookups em `Store/UpdateRequest`.
- Seeds: garantir que o `type` usado pela entidade exista em `LookupSeeder` e tenha `label`, `display_order`, `is_active` e, quando aplicável, `color_hex`.

### Frontend — Obtenção de Opções
- Por tipo (simples):
  - `useLookupsByType('<type>', { idMode })` retorna `{ value, label, color? }` já mapeados.
  - Use `idMode: 'id'` para selects de FK (envia `lookup_id`); `idMode: 'value'` para filtros/enums textuais.
- Por entidade/campo (convencional):
  - `useEntityFieldOptions('<entidade>', '<campo>', { idMode })` mapeia entidade/campo para o `type` correto (ex.: `users.status → user_status`).
- Wrappers por entidade (preferível quando já existente):
  - Users: `useUserStatusOptions(idMode)`
  - Services: `useServiceStatusOptions(idMode)`
  - Appointments: `useAppointmentStatusOptions(idMode)`
  - Notifications: `useNotificationCategoryOptions(idMode)`, `useNotificationSubcategoryOptions(idMode)`

### Exemplos de Uso
- Select com FK (services.status → `service_status`):
```ts
import { computed, ref } from 'vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import { useLookupsByType } from '@/modules/lookups/data/queries'

const status = ref<number|null>(null)
const serviceStatus = useLookupsByType('service_status', { idMode: 'id' })
const options = computed(() => serviceStatus.data?.value || [])
```
- Filtro por entidade/campo (users.status → `user_status`):
```ts
import { computed, ref } from 'vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import { useEntityFieldOptions } from '@/modules/lookups/data/entityQueries'

const filters = ref({})
const userStatus = useEntityFieldOptions('users', 'status', { idMode: 'value' })
const categories = computed(() => ([
  { key:'status', label:'Status', icon:'BadgeCheck', type:'options', selection:'single', options: userStatus.data?.value || [] }
]))
```

### Testes
- Dados: usar `msw` para simular `/api/v1/lookups?filter[type]=...` e validar que hooks retornam opções mapeadas.
- UI: validar que selects/filtros renderizam rótulos e aplicam cores (`color_hex`) quando disponíveis.
- Integração: quando o campo é FK, garantir que o `value` do select é `lookup_id` (`idMode: 'id'`) e que o envio ao backend reflete essa escolha.

### Referências
- Núcleo Lookups (frontend): `resources/js/modules/lookups/*`
- Hooks por tipo: `resources/js/modules/lookups/data/queries.ts`
- Hook por entidade/campo: `resources/js/modules/lookups/data/entityQueries.ts`
- Wrappers: `resources/js/modules/*/data/lookups.ts`
- Seeder: `database/seeders/LookupSeeder.php`
- Guia detalhado de Lookups: `docs/lookups.md`

## Validações e Requests (Orion)

### Estrutura de Request

Todos os Requests herdam de `Orion\Http\Requests\Request` e implementam três métodos:

```php
<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class ServiceRequest extends Request
{
    public function commonRules(): array
    {
        // Regras aplicadas em CREATE e UPDATE
        return [
            'business_id' => 'required|integer|exists:businesses,business_id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ];
    }

    public function storeRules(): array
    {
        // Regras APENAS para CREATE (POST)
        return [
            'name' => 'required|string|max:255|unique:services,name',
        ];
    }

    public function updateRules(): array
    {
        // Regras APENAS para UPDATE (PUT/PATCH)
        // Use 'sometimes' para permitir PATCH parcial
        return [
            'business_id' => 'sometimes|integer|exists:businesses,business_id',
            'name' => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
        ];
    }
}
```

### Quando Usar Cada Método

#### `commonRules()`
- Regras aplicadas em **ambos** CREATE e UPDATE
- Use para campos que sempre têm as mesmas regras
- Exemplo: `business_id` sempre obrigatório e válido

#### `storeRules()`
- Regras **apenas** para CREATE (POST)
- Use para validações específicas de criação
- Exemplo: `name` deve ser único ao criar, mas pode ser atualizado

#### `updateRules()`
- Regras **apenas** para UPDATE (PUT/PATCH)
- **Sempre use `sometimes`** para permitir PATCH parcial
- Exemplo: Campos opcionais que podem ser atualizados individualmente

### Validação de Relacionamentos (FK)

**Validar existência de relacionamento:**
```php
public function commonRules(): array
{
    return [
        'business_id' => 'required|integer|exists:businesses,business_id',
        'service_categorie_id' => 'integer|exists:service_categories,service_categorie_id',
        'user_id' => 'integer|exists:users,id',
    ];
}
```

**Validar unicidade com ignore (UPDATE):**
```php
public function updateRules(): array
{
    return [
        'name' => [
            'sometimes',
            'string',
            'max:255',
            Rule::unique('services', 'name')
                ->ignore($this->route('service'), 'service_id')
        ],
    ];
}
```

### Validação Multi-Tenant

**Sempre validar `business_id`:**
```php
public function commonRules(): array
{
    return [
        'business_id' => 'required|integer|exists:businesses,business_id',
        // ... outros campos
    ];
}
```

**Validar relacionamentos dentro do mesmo tenant:**
```php
public function commonRules(): array
{
    return [
        'business_id' => 'required|integer|exists:businesses,business_id',
        'service_categorie_id' => [
            'integer',
            'exists:service_categories,service_categorie_id',
            // Validação customizada para garantir mesmo tenant
        ],
    ];
}
```

### PATCH Parcial vs PUT Completo

**Orion suporta ambos:**
- **PUT**: Requer todos os campos (exceto os com `sometimes`)
- **PATCH**: Permite atualização parcial (campos com `sometimes`)

**Exemplo:**
```php
public function updateRules(): array
{
    return [
        // Campos com 'sometimes' podem ser omitidos no PATCH
        'name' => 'sometimes|string|max:255',
        'description' => 'sometimes|nullable|string',
        'is_active' => 'sometimes|boolean',
    ];
}
```

### Boas Práticas

1. **Sempre validar `business_id` em `commonRules()`:**
```php
'business_id' => 'required|integer|exists:businesses,business_id'
```

2. **Usar `sometimes` em `updateRules()` para PATCH:**
```php
'name' => 'sometimes|string|max:255'
```

3. **Validações de unicidade em `storeRules()` e `updateRules()`:**
```php
// storeRules
'name' => 'required|string|max:255|unique:services,name'

// updateRules
'name' => [
    'sometimes',
    'string',
    'max:255',
    Rule::unique('services', 'name')->ignore($id, 'service_id')
]
```

4. **Validar relacionamentos com `exists`:**
```php
'service_categorie_id' => 'integer|exists:service_categories,service_categorie_id'
```

5. **Campos opcionais devem ter `nullable`:**
```php
'description' => 'nullable|string'
```

## Integrações HTTP (Evolution)
- Configurações: `evolution.base_url`, `evolution.default_token`, `evolution.idempotency.header`, `evolution.retry.times`, `evolution.timeout`.
- Idempotência: enviar cabeçalho configurável quando houver `idempotencyKey` no payload; garantir headers em testes com `Http::fake`.
- Retry: reexecutar requests em `500` até o limite configurado, retornando sucesso quando disponível.
- Persistência: condicionar gravação em tabelas de integração à existência da tabela e evitar em SQLite quando a feature não for necessária nos testes.

## Padrões de Testes
- Autorização: usar `Bearer` + `X-Business-Id`; criar `Membership` com `DB::table('memberships')` quando factories tiverem campos fora do schema.
- Cross-tenant: validar `404` para operações em entidades de outro `business` (escopo aplicado).
- Retry/Idempotência: usar `Http::fakeSequence` para simular 500→200 e validar headers/idempotência.
- Postgres: marcar testes de objetos de BD como skipped quando o driver não for `pgsql`.
### Exemplo: Create/Edit usando EntityFormPage
```vue
<template>
  <EntityFormPage
    :title="'Editar Serviço'"
    :subtitle="'Atualizar dados do serviço'"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm">Nome</label>
        <input v-model="form.name" class="mt-1 w-full h-10 rounded border px-3" />
      </div>
      <div>
        <label class="block text-sm">Descrição</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border px-3" />
      </div>
    </template>
  </EntityFormPage>
</template>
```
