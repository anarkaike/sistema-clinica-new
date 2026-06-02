---
title: Padrão de Página · EntityIndexPage (Listagem CRUD)
subtitle: Frontend Patterns · Pages
description: Blueprint do template compartilhado de páginas de listagem/CRUD (comandas, pacientes, procedimentos, pacotes, agendamentos, usuários).
author: Frontend Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > [Pages](README.md) > EntityIndexPage

# 🧱 Padrão de Página: EntityIndexPage (Listagem CRUD)

**A maioria das telas de listagem do produto não é uma página "artesanal": são instâncias do mesmo template `EntityIndexPage` + composable `useEntityPage`, parametrizados por um módulo de domínio. Documentar o padrão cobre todas elas de uma vez.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Frontend Chapter

---

> 🔗 **Relacionados**: [Catalog Pattern](../catalog-pattern.md) • [Estrutura de Módulos](../estrutura-modulos.md) • [TanStack Query](../tanstack-query.md) • [Sync Endpoints](../../backend-patterns/sync-endpoints.md)

## 🎯 Visão Geral

Cada página de listagem combina **3 peças**:

```
Página (NewPages/<X>/<X>Page.vue)
├── <EntityIndexPage>                 ← template visual (AppShell + busca + filtros + modal de form)
│   ├── #header-actions → <FiltersButton> + <CreateUpdateButton>
│   └── #default        → <List{Entity}>   (tabela/lista do domínio)
│   └── (modal)         → <{Entity}Form>    (criar/editar)
├── useEntityPage<{Entity}>(...)      ← composable: estado + dados + sync + contadores
└── @modules/{entity}/*               ← módulo de domínio (store, queries, model, filtros)
```

## 🧩 Componente `EntityIndexPage`

Arquivo: `resources/js/components/pages/EntityIndexPage.vue`

- **Props** (titles, `searchPlaceholder`, `formModalTitle/Subtitle`, `createButtonLabel`, `lastSyncText`, etc.) configuram o `AppShell` e o modal de formulário.
- **Slots** expõem o estado de busca/paginação/filtros para o conteúdo:
  - `header-actions`, `pre-body-content`, `default` (corpo), `pos-body-content`.
  - Cada slot recebe `{ search, searchLive, page, per_page, filters }`.
- **Emits**: `update:search`, `update:page`, `update:pageSize`, `update:filters`, `update:editingEntity`, `update:formData`, `edit-entity`.

## ⚙️ Composable `useEntityPage<T>`

Arquivo: `resources/js/composables/useEntityPage.ts`

Recebe `{ store, summaryKey, resyncFn, matchFn, businessIdRef? }` e devolve o estado pronto para a página:

| Retorno | Papel |
| :--- | :--- |
| `search`, `page`, `pageSize`, `filters` | Estado reativo (busca/paginação/filtros) |
| `editingEntity` | Entidade em edição (abre o modal) |
| `pages`, `meta` | Lista paginada/filtrada (via `useFilteredPagedList` + `useEntityIndex`) |
| `lastSyncLabel`, `onSyncNow` | Sincronização offline-first (resync delta) |
| `filterCounts` | Contadores por categoria de filtro (`useFilterCounts`) |

O `businessId` vem do `useAuthStore` (escopo multi-tenant) por padrão.

## 🗂️ Módulo de domínio (`@modules/{entity}`)

Convenção (ver [Estrutura de Módulos](../estrutura-modulos.md)):

| Caminho | Conteúdo |
| :--- | :--- |
| `domain/model.ts` | Tipos do domínio (ex.: `Sale`, `Patient`) |
| `catalog/{entity}.store.ts` | Store Pinia (catálogo normalizado — ver [Catalog Pattern](../catalog-pattern.md)) |
| `data/queries.ts`, `data/keys.ts` | Queries TanStack + chaves de cache + `resyncStale{Entity}` |
| `ui/List{Entity}.vue`, `ui/{Entity}Form.vue` | Lista e formulário |
| `utils/filter.ts` | `{entity}Matches()` (busca local) + `scopeByBusiness()` |

## 📋 Páginas que usam este padrão

| Página | URL | Módulo | Lista / Form | Filtros (prefixo URL) |
| :--- | :--- | :--- | :--- | :--- |
| Comandas | `/comandas` | `@modules/sales` | `ListSales` / `SaleForm` | status (`sf`) |
| Pacientes | `/pacientes` · `/patients` | `@modules/patients` | `ListPatients` / `PatientFormModal` | origem (`patient_origin`), status (`pf`) |
| Procedimentos | `/procedimentos` | `@modules/services` | `ListServices` / `ServiceForm` | categorias (`uf`) |
| Pacotes | `/pacotes-de-procedimentos` | `@modules/services` | `ListServicePackages` / form | — |
| Agendamentos | `/agendamentos` | `@modules/appointments` | `ListAppointments` / `AppointmentForm` | — |
| Usuários | `/users` | `@modules/users` | ver **[users-page](users-page.md)** (blueprint detalhado) |
| Documentos | `/documentos` | `@modules/docs` | `ListDocs` / `DocForm` | — |

> [!TIP]
> Para criar uma nova listagem de entidade, **reutilize** `EntityIndexPage` + `useEntityPage` e crie o módulo `@modules/{entity}` seguindo a convenção. Evite páginas artesanais.

## ✅ Testes

Páginas com `__tests__` (Vitest): Services, ServicePackages, Sales, Transactions, Users, Roles. Seguir [Frontend Test Patterns](../../tests-patterns/frontend-test-patterns.md): mockar store/queries e asserir busca, filtros, paginação e abertura do modal.

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Frontend Chapter | Criação do blueprint do padrão (cobre as telas de listagem antes sem ficha). |
