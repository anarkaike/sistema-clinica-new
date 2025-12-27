---
title: Entidade Services
subtitle: Serviços e Procedimentos
description: Documentação técnica da entidade Services (Serviços e Procedimentos).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Services

# 📦 Entidade: Services

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Documentação técnica da entidade Services (Serviços e Procedimentos).**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Users Entity](users.entity.md) • [Guia de Adição](../00--getting-started.md)
> 📑 **Índice**: [Utilidade](#-utilidade) • [Colunas](#-colunas-principais) • [Regras](#-regras) • [Backend](#-backend)


## Utilidade
- Representa serviços/procedimentos oferecidos pela clínica.
- Multi-tenant por coluna `business_id` no próprio registro.

## Colunas principais
- `service_id` (PK), normalizado como `id` nas respostas
- `business_id` (FK), `business_unit_id`, `service_categorie_id`
- `name`, `description`, `duration_minutes`
- `price`, `price_promotional`
- `min_sessions`, `max_sessions`, `session_frequency_notes`
- `pre_service_recommendations`, `post_service_recommendations`
- `is_active`, `is_package_only`
- `created_by`, `updated_by`, `deleted_by`
- `timestamps`: `created_at`, `updated_at`, `deleted_at`

## Regras
- Busca: `name`, `description` com `ILIKE`.
- Escopo `forBusiness(businessId)`: coluna direta `services.business_id`.
- Sync Delta: `changedSince(updated_since)`, `excludeIds(ids)`, `onlyDeleted()`.

## Backend
- Model: `App\Models\Service` com escopos citados.
- Controller: `Api\ServiceController` (baseado em Orion)
  - `searchableBy`: `name,description`
  - `buildFetchQueryBase`: aplica `search(term)` além do escopo via `ResourceController`
  - `sync`: retorna `{ changed (ServiceResource::collection), deleted, serverTime }`
- Requests: `ServiceRequest`, `SyncServicesRequest`
- Policy: `ServicePolicy` (habilita ações básicas; ajustar conforme permissões reais)
- Rotas: `GET /api/services`, `GET /api/services/sync` (grupo com `TenantRequestContext`), Inertia `/services`.

## Frontend
- Catálogo: `modules/services/catalog/services.store.ts`
  - `records/order/indexes/summaries`, persistência IndexedDB (`sistema-clinica/catalog` → key `services`)
- Keys: `modules/services/data/keys.ts` (`list/byId/summary`)
- API: `modules/services/data/api.ts` (normaliza `service_id` → `id`) com `buildListParams`
- Queries: `modules/services/data/queries.ts` (`useListServices`, `useServiceById`, `useServicesSyncDelta`, `resyncStaleServices`)
- Filtros: `modules/services/utils/filter.ts` (`serviceMatches`, `scopeByBusiness`)
- UI: `Pages/Services/Index.vue`, `modules/services/ui/ListServices.vue`
- Paginação: usa `summary.meta.total` + `pageSize` da UI; busca client-side instantânea com `searchLive` e request debounced com `search`.


