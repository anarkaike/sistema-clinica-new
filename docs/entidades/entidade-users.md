# Entidade: Users

> 📚 **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../guia-adicao-entidade.md) - Guia completo para adicionar novas entidades
> - [Entidade: Services](entidade-services.md) - Outro exemplo de implementação

## Utilidade
- Representa usuários do sistema (operadores/administradores) e metadados associados.
- Multi-tenant via memberships (usuário vinculado a um `business_id`).

## Colunas principais
- `id` (PK)
- `name`, `email`, `full_name`, `phone`, `cpf`, `avatar_url`
- `birth_date`, `last_login_at`
- `is_active`, `force_clear_cache`
- `created_by`, `updated_by`, `deleted_by`
- `timestamps`: `created_at`, `updated_at`, `deleted_at`

## Regras
- Busca: `name`, `email`, `phone`, `full_name` com `ILIKE`.
- Escopo `forBusiness(businessId)`: via relacionamento `memberships`.
- Sync Delta: `changedSince(updated_since)`, `excludeIds(ids)`, `onlyDeleted()`.

## Backend
- Controller: `Api\UserController` (Orion)
  - `searchableBy`: `name,email,phone,full_name`
  - `buildFetchQueryBase`: aplica `forBusiness` e `search(term)`
  - `sync`: retorna `{ changed, deleted, serverTime }`
- Policy: `UserPolicy` (mapeada em `AuthServiceProvider`)
- Requests: `UserRequest`, `SyncUsersRequest`

## Frontend
- Catálogo: `modules/users/catalog/users.store.ts`
  - `records/order/indexes/summaries`, persistência em IndexedDB (`sistema-clinica/catalog` → key `users`)
- Keys: `modules/users/data/keys.ts` (`list/byId/summary`)
- API: `modules/users/data/api.ts` (`list/getById/create/update/remove/syncDelta`) usando `buildListParams`
- Queries: `modules/users/data/queries.ts` (`useListUsers`, `useUserById`, `useSyncDelta`, `resyncStale`)
- Filtros: `modules/users/utils/filter.ts` (`userMatches`, `scopeByBusiness`)
- UI: `Pages/Users/Index.vue`, `modules/users/ui/ListUsers.vue`
- Paginação: usa `summary.meta.total` + `pageSize` da UI; busca client-side instantânea com `searchLive` e request debounced com `search`.

