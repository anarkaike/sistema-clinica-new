# Guia para Adicionar Nova Entidade/Tabela

## Visão Geral
- Objetivo: definir camadas, arquivos e convenções para incluir uma nova entidade/tabela com escopo multi-tenant (`business_id`) e catálogo global reativo.
- Abrangência: backend (Laravel) e frontend (Vue + Inertia + TanStack Query + Catálogo normalizado).
- Princípios: fonte única de verdade no catálogo, requests centralizados, chaves de cache com escopo, testes em todas as camadas.

## Convenções de Escopo
- Todas as consultas e mutações devem considerar `business_id` (tenant atual), incluído em filtros, policies e escopos.
- Chaves de cache: prefixar `queryKey` com `['business', businessId, '<entidade>', params]`.
- Persistência e broadcast: o storage/broadcast devem incluir um fingerprint por usuário e `business_id`.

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
- `app/Services/<Entidade>Service.php` (opcional)
  - Orquestra regras de negócio complexas, evitando lógica no controller.
- `app/Http/Controllers/<Entidade>Controller.php`
  - Endpoints CRUD; paginar, filtrar por `business_id`, ordenar; usar Resources.
- `routes/api.php`
  - Rotas RESTful (`/api/<entidade>`), incluindo sync/delta (ver seção Sync).
- `database/factories/<Entidade>Factory.php` e `database/seeders/<Entidade>Seeder.php`
  - Dados de teste/seed; sempre atribuir `business_id` coerente.
- `app/Observers/<Entidade>Observer.php` (opcional)
  - Auditoria, normalização ou side-effects ao criar/atualizar/excluir.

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
- `resources/js/modules/<entidade>/queries.ts`
  - Hooks com TanStack Query: `useList`, `useById`, `useCreate`, `useUpdate`, `useRemove`, `useSyncDelta`.
- `resources/js/catalog/entities/<entidade>.ts`
  - Estado normalizado: `byId`, `allIds`, `indexes: Map<queryKeyString, { ids, meta }>`; operações `upsert`, `remove`, atualização de índices.
- `resources/js/catalog/selectors/<entidade>.ts`
  - Seletores reativos para listas/combos/detalhes a partir do catálogo.
- `resources/js/app/bootstrap/queryClient.ts`
  - Inicializa `QueryClient`, persistência IndexedDB, broadcast entre abas e Devtools.
- `resources/js/utils/keys.ts`
  - Convenções de `queryKey` com escopo `business_id` e filtros.
- `resources/js/validation/<entidade>.ts`
  - Schemas (ex.: zod) para entrada/saída.
- Páginas e componentes:
  - `resources/js/Pages/<Entidade>/Index.vue`, `Create.vue`, `Edit.vue`, `Show.vue`.
  - `resources/js/components/<entidade>/<Entidade>Form.vue`, `List.vue`, `Combo.vue`.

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
- `catalog/<entidade>.ts`:
```ts
export const state = {
  byId: new Map<number, any>(),
  allIds: [] as number[],
  indexes: new Map<string, { ids: number[]; meta: any }>(),
};
export function upsert(entity) { /* atualiza byId/allIds */ }
export function remove(id) { /* remove byId/allIds/indexes */ }
```

## Catálogo e Cache
- UI lê sempre do Catálogo via seletores; TanStack Query serve para estado de rede e revalidação (`stale-while-revalidate`).
- Persistência: IndexedDB para cache de queries; opcional persistir o Catálogo (Pinia) também.
- Broadcast: sincronizar invalidations/limpezas entre abas por fingerprint (usuário + `business_id`).

## Sync/Delta Criativo (Desatualizados)
- Padrão recomendado: endpoint de delta com `updated_since` e tombstones de exclusão.
  - `GET /api/<entidade>/sync?business_id=...&updated_since=ISO8601`
  - Resposta: `{ changed: [...], deleted: [{id, deleted_at}, ...], serverTime }`.
- Alternativa: enviar mapa de versões do cliente (ids + `updated_at`) ou `exclude_ids[]`.
  - `GET /api/<entidade>/sync?exclude_ids[]=1&exclude_ids[]=2&business_id=...`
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
- Frontend:
  - `api.ts` com funções CRUD e `syncDelta`.
  - `queries.ts` com `queryKey` escopados.
  - `catalog` entidade + seletores.
  - Páginas e componentes essenciais.
  - Bootstrap de `QueryClient` com persistência/broadcast.
  - Validações e utils.
- Testes: unidade, integração e E2E.

## Observações
- Respeitar `business_id` em toda a cadeia.
- Manter serialização canônica no Resource para merges determinísticos.
- Configurar `staleTime/gcTime/keepPreviousData` por tipo de dado.
- Usar `buster` na persistência quando houver mudanças de versão/formato.
