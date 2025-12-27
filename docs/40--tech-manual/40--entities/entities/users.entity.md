---
title: Entidade Users
subtitle: Usuários e Acessos
description: Documentação técnica da entidade Users e sua relação com Businesses.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Users

# 📦 Entidade: Users

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Documentação técnica da entidade Users e sua relação com Businesses.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Services Entity](services.entity.md) • [Memberships](../../20--project-architecture-patterns/database-patterns/memberships.md)
> 📑 **Índice**: [Utilidade](#-utilidade) • [Colunas](#-colunas-principais) • [Regras](#-regras) • [Backend](#-backend)


## Utilidade
- Representa usuários do sistema (operadores/administradores) e metadados associados.
- Multi-tenant via memberships (usuário vinculado a um `business_id`).

> [!CAUTION]
> **CRÍTICO**: A tabela `users` **NÃO possui** a coluna `business_id` diretamente. O relacionamento com `business`, `business_unit` e `role` é feito **EXCLUSIVAMENTE** através da tabela `memberships`.
>
> 📚 **Documentação Completa**: Veja [Memberships](../../20--project-architecture-patterns/database-patterns/memberships.md) para detalhes completos sobre como trabalhar com usuários e businesses.

## Colunas principais
- `id` (PK)
- `name`, `email`, `full_name`, `phone`, `cpf`, `avatar_url`
- `birth_date`, `last_login_at`
- `is_active`, `force_clear_cache`
- `created_by`, `updated_by`, `deleted_by`
- `timestamps`: `created_at`, `updated_at`, `deleted_at`

## Regras
- Busca: `name`, `email`, `phone`, `full_name` com `ILIKE`.
- Escopo `forBusiness(businessId)`: via relacionamento `memberships` (users **NÃO tem** business_id direto).
- Sync Delta: `changedSince(updated_since)`, `excludeIds(ids)`, `onlyDeleted()`.

> [!WARNING]
> **IMPORTANTE**:
> - ❌ **NUNCA** use `User::where('business_id', $id)` - essa coluna não existe!
> - ✅ **SEMPRE** use `User::forBusiness($id)` - filtra via relacionamento memberships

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


