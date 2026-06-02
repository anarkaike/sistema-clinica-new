---
title: Páginas Frontend
subtitle: Frontend Patterns · Pages
description: Documenta páginas/telas específicas do módulo frontend (layout, dados, testes).
author: Frontend Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Manual Técnico](../../../README.md) > [Frontend Patterns](../README.md) > Pages

# 🧭 Frontend Patterns · Pages

**Coleção de guias que descrevem telas/páginas chave do Alpha Clinic (layout, fluxo de dados, componentes e testes).**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Frontend Chapter

---

## 🎯 Visão Geral

Enquanto `frontend-patterns` explica os padrões arquiteturais gerais, esta subpasta mergulha em páginas específicas (Users, Dashboard, Agenda etc.). Cada arquivo deve responder: quais componentes usa, quais stores/queries alimentam o layout, e como validamos via testes.

> [!TIP]
> Sempre linke a task/epic relacionada (via `/go-task`) e mantenha screenshots ou referências aos componentes globais.

## 📑 Conteúdo

- **[`users-page.md`](./users-page.md)**: Blueprint completo da página de usuários (UI, catálogo, testes).
- **[`schedule-page.md`](./schedule-page.md)**: Blueprint da página de Agenda (`/agenda`, calendário e filtros).
- **[`entity-index-page.md`](./entity-index-page.md)**: Padrão compartilhado das telas de listagem CRUD (`EntityIndexPage` + `useEntityPage`) — cobre comandas, pacientes, procedimentos, pacotes, agendamentos e usuários.
- **[`dashboard-pages.md`](./dashboard-pages.md)**: Família de dashboards (visão geral, métricas, financeiro, relatórios, experiência) — layout + componentes e estado (dados estáticos hoje).
- **[`misc-pages.md`](./misc-pages.md)**: Telas avulsas (perfil, catálogo de componentes, theme builder, página de IAs).
- _(adicione novas páginas conforme criado no produto)._

## 🗺️ Inventário de Páginas

Fonte da verdade: as chamadas `Inertia::render(...)` em `routes/web.php`. Páginas com `__tests__` têm cobertura de testes de componente (Vitest).

### Telas ativas

| URL | Componente Inertia | Testes | Ficha |
| :--- | :--- | :---: | :--- |
| `/dashboard` | `NewPages/Dashboard/DashboardPage` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/dashboard-v2` | `NewPages/Dashboard/DashboardV2Page` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/metricas` | `NewPages/Dashboard/MetricsPage` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/financeiro` | `NewPages/Dashboard/FinancialPage` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/relatorios` | `NewPages/Dashboard/ReportsPage` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/experiencia` | `NewPages/Dashboard/ExperiencePage` | — | ✅ [dashboard-pages](dashboard-pages.md) |
| `/agenda` | `NewPages/Schedule/SchedulePage` | ✅ | ✅ [schedule-page](schedule-page.md) |
| `/agendamentos` | `NewPages/Appointments/AppointmentsPage` | — | ✅ [entity-index-page](entity-index-page.md) |
| `/comandas` | `NewPages/Sales/SalesPage` | — | ✅ [entity-index-page](entity-index-page.md) |
| `/users` | `NewPages/Users/UsersPage` | ✅ | ✅ [users-page](users-page.md) |
| `/procedimentos` | `NewPages/Services/ServicesPage` | ✅ | ✅ [entity-index-page](entity-index-page.md) |
| `/pacotes-de-procedimentos` | `NewPages/Services/ServicePackagesPage` | ✅ | ✅ [entity-index-page](entity-index-page.md) |
| `/pacientes` · `/patients` | `NewPage/Patients/PatientsPage` | — | ✅ [entity-index-page](entity-index-page.md) |
| `/configuracoes` | `NewPages/Settings/SettingsPage` | — | 📄 |
| `/profile` | `Profile/Index` | — | ✅ [misc-pages](misc-pages.md) |
| `/ias` | `IasPage` | — | ✅ [misc-pages](misc-pages.md) ⚠️ stub |
| `/documentos` | `Docs/Index` | — | ✅ [entity-index-page](entity-index-page.md) |
| `/theme-builder` | `ThemeBuilder/Index` | — | ✅ [misc-pages](misc-pages.md) |
| `/componentes` | `components/Componentes` | ✅ | ✅ [misc-pages](misc-pages.md) (showcase de UI) |

### Telas legadas / a consolidar

> ⚠️ Coexistem rotas antigas e novas. Documentadas aqui para evitar edição na tela errada.

| URL | Componente | Observação |
| :--- | :--- | :--- |
| `/sales` · `/sales/create` | `Sales/Index` · `Sales/Create` | Substituídas por `/comandas` (`NewPages/Sales/SalesPage`). |
| `/appointments*` | `Appointments/Index` · `Create` · `Edit` | Versão nova é `/agendamentos`. |
| `/transactions` | `Transactions/Index` | Fluxo financeiro legado. |
| `/patients/create` · `/patients/{id}/edit` | `Patients/Create` · `Patients/Edit` | CRUD legado (a listagem já usa `NewPage/Patients`). |
| — | `Pages/Agenda/Index.vue` | **Não roteada**; legado de calendário. |

> **Legenda**: ✅ tem ficha/testes · 📄 sem ficha (candidata a blueprint) · — sem testes de componente.

## 🤝 Convenções Locais

1. Use o template `tmp--global--doc-user-guide.md` adaptado ao contexto técnico (pode mesclar com `tmp--global--doc-tech-pattern.md`).
2. Inclua seções para **Layout/Componentes**, **Fluxo de Dados**, **Permissões**, **Testes**.
3. Referencie arquivos reais (`resources/js/Pages/...`, `tests/Feature/...`, `tests/Playwright/...`).

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Frontend Patterns (raiz)](../README.md)**: Padrões gerais (catálogo, estrutura de módulos, UI Guidelines).
> *   **[Catálogo de Componentes Globais](../global-components/README.md)**.
> *   **[Workflow `/ai-tpl-default`](../../../../../.windsurf/workflows/ai-tpl-default.md)** para escrever novos guias de página.
