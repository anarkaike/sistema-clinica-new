---
title: Página Agenda (Schedule)
subtitle: Frontend Patterns · Pages
description: Blueprint da página de agenda (/agenda) — layout, componentes de calendário, fluxo de dados e filtros.
author: Frontend Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > [Pages](README.md) > Agenda

# 📅 Página: Agenda (Schedule)

**Tela central de operação da clínica: calendário de agendamentos com mini-mês, ocupação do dia, legenda de status e visões dia/semana/lista.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Frontend Chapter

---

> 🔗 **Relacionados**: [Componentes de Calendário](../global-components/CalendarComponents.md) • [AppShell](../global-components/AppShell.md) • [Appointment (entidade)](../../../40--entities/entities/appointment.entity.md) • [Catalog Pattern](../catalog-pattern.md)

## 📋 Metadados

| Atributo | Valor |
| :--- | :--- |
| **Rota (URL)** | `/agenda` |
| **Componente Inertia** | `NewPages/Schedule/SchedulePage` |
| **Arquivo** | `resources/js/Pages/NewPages/Schedule/SchedulePage.vue` |
| **Middleware** | `EnsureAuthenticated` |
| **i18n namespace** | `agenda.*`, `common.*` |

> ⚠️ **Legado**: `resources/js/Pages/Agenda/Index.vue` **não** é a tela ativa de `/agenda` — a rota aponta para `NewPages/Schedule/SchedulePage`. Trate `Agenda/Index.vue` como legado (ver [inventário](README.md#-inventário-de-páginas)).

## 🧩 Layout & Componentes

A página usa o shell padrão **`AppShell`** (`useGridLayout`) com `footerInfos` de KPIs (total, confirmados, no-show, cancelados).

```
AppShell
├── #header-actions
│   ├── FiltersButton   (filtros persistidos na URL, paramPrefix="uf")
│   └── CreateUpdateButton  ("Novo agendamento")
└── #body-content  (grid 12 / lg:4)
    ├── Coluna esquerda (lg:1)
    │   ├── Card → MiniMonth        (mini calendário, dots/contagens por dia)
    │   ├── Card → OccupancyList    (ocupação do dia selecionado)
    │   └── Card → StatusLegend     (legenda/contagem por status)
    └── Coluna direita (lg:3)
        ├── GlobalButton ×3         (alterna view: day | week | list)
        └── ClinicCalendar          (renderiza eventos quando view==='week')
```

Componentes de calendário detalhados em **[CalendarComponents](../global-components/CalendarComponents.md)**: `MiniMonth`, `OccupancyList`, `StatusLegend`, `ClinicCalendar`.

## 🔄 Fluxo de Dados

| Fonte | Papel |
| :--- | :--- |
| `useAuthStore` (Pinia) | `business_id` do usuário autenticado (escopo tenant) |
| `useLookupsByType` | Lookups (status, categorias) para filtros/legenda |
| `useFilterCounts` | Contadores por categoria de filtro (`filterCounts`) |
| `useLayoutDensity` | Densidade responsiva (`mobileView`) |
| `useI18n` | Textos (`t('agenda.*')`), com `defaultMessages` de fallback |

**Estado local (refs):** `selectedDate`, `view` (`day`/`week`/`list`), `filters`, `search`.

**Eventos derivados (computed):** `filteredEvents`, `eventDots`, `dayCounts`, `occupancy`, `statusStats`, `totalsByDay`. O filtro de busca (`eventMatches`) casa por título, profissional, role e procedimento.

## 🔒 Permissões

- Acesso exige sessão autenticada (`EnsureAuthenticated`).
- Dados são escopados ao `business_id` do usuário (multi-tenant) — ver **[Multi-Tenancy](../../backend-patterns/multi-tenancy.md)**.

## ✅ Testes

- **Unit/Component**: `resources/js/Pages/Agenda/__tests__/Index.spec.ts` (Vitest).
- Para a tela ativa (`SchedulePage`), siga **[Frontend Test Patterns](../../tests-patterns/frontend-test-patterns.md)**: montar com stores fakes (Pinia), mockar queries de lookups e asserir troca de `view` e seleção de data.

## 🚧 Notas / Débitos

- A visão `day` e `list` estão presentes nos botões, mas o `ClinicCalendar` só é renderizado para `view==='week'` (demais views com placeholder) — oportunidade de evolução.
- KPIs do `footerInfos` usam valores ilustrativos no template; conectar às contagens reais (`statusStats`) é um próximo passo.

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Frontend Chapter | Criação do blueprint (página sem ficha; existia só `users-page.md`). |
