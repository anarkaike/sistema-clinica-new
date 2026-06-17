---
title: Mapa de Camadas e Abstrações
subtitle: Visão Geral da Arquitetura
description: Mapa completo de todas as camadas e abstrações do sistema — backend Laravel (DDD-lite) e frontend Vue/Inertia — com diagramas de fluxo e responsabilidades.
author: Architecture Chapter
status: done
last_updated: 2026-06-17
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](README.md) > Mapa de Camadas

# 🗺️ Mapa de Camadas e Abstrações

**Visão panorâmica de toda a arquitetura — onde cada peça mora, o que ela faz, e como as camadas se comunicam.**

> 📅 **Última Atualização**: 2026-06-17 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [Backend Patterns](backend-patterns/README.md) • [Frontend Patterns](frontend-patterns/README.md) • [Entidades](../../40--entities/README.md) • [Arquitetura DDD-lite](backend-patterns/layered-architecture.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Backend](#-backend) • [Frontend](#-frontend) • [Fluxo de Dados](#-fluxo-de-dados) • [Aliasses Vite](#-aliasses-vite)

---

## 🏛️ Visão Geral

O sistema é um **monólito modular multi-tenant SaaS** para gestão clínica. O backend é Laravel 12 com DDD-lite; o frontend é Vue 3 + Inertia (SPA sem API separada para navegação, mas com REST completo para mobile/sync).

```mermaid
graph TB
    subgraph FE["Frontend (Vue 3 + Inertia)"]
        Pages["Pages (Inertia)"]
        Modules["Modules (domain/data/catalog/ui/utils)"]
        Components["Components (globais reutilizáveis)"]
        Stores["Stores (Pinia)"]
        Common["Common (HTTP, Queries, Filters, Entity)"]
    end

    subgraph BE["Backend (Laravel 12)"]
        HTTP["HTTP Layer (Routes, Controllers, Middlewares, FormRequests)"]
        APP["Application Layer (Commands, Handlers, DTOs)"]
        DOM["Domain Layer (Entities, VOs, Events, Contracts)"]
        INFRA["Infrastructure Layer (Repositories, Gateways)"]
        Classic["Classic Laravel (Models, Services, Policies, Observers)"]
    end

    FE -->|"Inertia + REST API"| BE
    BE -->|"Inertia props + JSON"| FE
```

---

## 🖥️ Backend

### Diagrama completo do backend

```mermaid
flowchart TD
    Browser -->|"HTTP Request"| MW["Middlewares\n(Auth, Tenant, Security, Log)"]
    MW --> Router["Routes\n(web, api, console, ai)"]

    Router -->|"web.php"| InertiaCtrl["Inertia Controllers\n(renderizam Pages Vue)"]
    Router -->|"api.php"| ApiCtrl["API Controllers\n(Orion REST)"]
    Router -->|"routes/ai.php"| MCP["MCP Tools\n(Model Context Protocol)"]

    InertiaCtrl --> FormReq["Form Requests\n(validação + autorização)"]
    ApiCtrl --> FormReq

    FormReq -->|"dados validados"| SvcLayer["Services Layer\n(lógica de negócio simples)"]
    FormReq -->|"casos críticos"| Handlers["Application Handlers\n(Command + Handler)"]

    SvcLayer --> Models["Eloquent Models\n(+ Traits: TenantOwned, SoftDelete)"]
    Handlers --> DomainLayer["Domain Layer\n(Entities, VOs, Events)"]
    DomainLayer -->|"Contracts"| Repos["Infrastructure Repositories\n(Eloquent impl.)"]
    Repos --> DB[(PostgreSQL)]

    SvcLayer --> Cache[("Redis\nCache + Queue")]
    Handlers -->|"Events"| Listeners["Listeners\n(Outbox, Notify, Sync)"]
    Listeners --> Jobs["Jobs (Queue)\n(Finance Outbox,\nModelChanged, CacheWarm)"]

    Models -->|"dispara"| Observers["Observers\n(Model lifecycle)"]
    Observers --> Events["Events\n(ModelChanged, Domain Events)"]

    subgraph Policies
        Gate["Policies (48)\n+ EnforcesTenantOwnership"]
    end
    FormReq -->|"authorize()"| Gate
```

### 1. HTTP Layer

| Artefato | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **Routes** | `routes/web.php`, `api.php`, `console.php`, `ai.php` | Mapeia URLs para controllers. API usa prefixo `/api/v1/`. |
| **Middlewares** | `app/Http/Middleware/` | Auth (`EnsureAuthenticated`), Tenant (`TenantRequestContext`), Segurança (`SecurityHeaders`), Log (`LogActivity`, `ApiAuditLogger`), Inertia (`HandleInertiaRequests`). |
| **Controllers** | `app/Http/Controllers/` | Magros — apenas recebem request, delegam para Service/Handler, retornam resposta. API usa padrão Orion (CRUD automático). |
| **Form Requests** | `app/Http/Requests/` | Validação + `authorize()` por Policy. 80+ classes. |
| **Policies** | `app/Policies/` | 48 policies, uma por Model. Trait `EnforcesTenantOwnership` garante isolamento de tenant em todas. |

> 📄 **Docs**: [Controllers](backend-patterns/controllers.md) • [Authorization](backend-patterns/authorization.md) • [Multi-tenancy](backend-patterns/multi-tenancy.md)

---

### 2. Application Layer — DDD-lite

Usado apenas para fluxos com **invariantes de negócio** (agendar, registrar venda, capturar pagamento, enviar mensagem). CRUD simples usa o caminho clássico.

| Artefato | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **Commands** | `app/Application/<Contexto>/Commands/` | DTO de entrada imutável. Ex.: `RegisterSaleCommand`, `BookAppointmentCommand`. |
| **Handlers** | `app/Application/<Contexto>/Handlers/` | Orquestra: valida invariantes, chama repositório/gateway, despacha eventos. Transacional. |
| **Data (DTOs)** | `app/Application/<Contexto>/Data/` | Tipos intermediários (ex.: `RegisterSaleData`, `BookAppointmentData`). |
| **Services de caso de uso** | `app/Application/<Contexto>/Services/` | Ex.: `SaleItemConsumptionService` — lógica que não cabe num único handler. |

> 📄 **Doc**: [Arquitetura em Camadas DDD-lite](backend-patterns/layered-architecture.md)

---

### 3. Domain Layer

Código **livre de framework** — sem Eloquent, sem Request, sem HTTP. Só regra pura.

| Artefato | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **Entities / Aggregates** | `app/Domain/<Ctx>/Entities/` | Ex.: `SaleAggregate`, `SaleItem`. Raiz de consistência transacional. |
| **Value Objects** | `app/Domain/<Ctx>/ValueObjects/` | Imutáveis, auto-validados. Ex.: `Money`, `PaymentMethod`, `InstallmentPlan`, `TimeSlot`. |
| **Domain Events** | `app/Domain/<Ctx>/Events/` | Ex.: `SaleRegistered`, `PaymentCaptured`, `AppointmentBooked`. |
| **Contracts (Interfaces)** | `app/Domain/<Ctx>/Contracts/` | Ex.: `SalesRepository`, `TransactionsRepository`. Infrastructure implementa; Domain depende de abstração. |
| **Exceptions** | `app/Domain/<Ctx>/Exceptions/` | Ex.: `AppointmentConflictException`. |

**Contextos delimitados ativos:**

| Contexto | Entidades/VOs principais | Eventos |
| :--- | :--- | :--- |
| **Finance** | `SaleAggregate`, `Money`, `PaymentMethod`, `InstallmentPlan` | `SaleRegistered`, `PaymentCaptured`, `SubscriptionStatusChanged` |
| **Agenda** | `TimeSlot` | `AppointmentBooked` |
| **Integrations** | `SendEmailData`, `EmailRecipient`, `SendTextMessageData` | — |

---

### 4. Infrastructure Layer

Implementações concretas dos contratos do domínio.

| Artefato | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **Repositories (Eloquent)** | `app/Infrastructure/<Ctx>/Persistence/` | Implementam os contratos de Domain. Ex.: `EloquentSalesRepository`, `EloquentTransactionsRepository`. |
| **Gateways externos** | `app/Infrastructure/<Ctx>/Gateways/` | Integrações de pagamento (MercadoPago, Dummy, Null). Implementam `PaymentGatewayInterface`. |

O binding Domain ↔ Infrastructure é registrado em `RepositoryServiceProvider` (via `bootstrap/app.php`).

---

### 5. Classic Laravel Layer

Para o CRUD comum (maioria do sistema):

| Artefato | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **Eloquent Models** | `app/Models/` | 70+ models. Traits: `TenantOwned` (multi-tenant scopes), `SoftDelete`. |
| **Services** | `app/Services/` | Lógica de negócio reutilizável. Ex.: `BusinessRegistrationService`, `MetricsService`, `SaleService`. Sub-pastas: `Integrations/`, `Cache/`, `Telemetry/`, `Finance/Outbox/`, `Ai/`. |
| **Repositories (Classic)** | `app/Repositories/` | Queries complexas via interfaces. Separado do DDD Infrastructure. |
| **Observers** | `app/Observers/` | Escutam lifecycle do Eloquent (`created`, `updated`, `deleted`) e disparam `ModelChanged` para sync. |
| **Events & Listeners** | `app/Events/`, `app/Listeners/` | `ModelChanged` → sync. Finance Outbox: `WriteSaleRegisteredToOutbox`, `WritePaymentCapturedToOutbox`. |
| **Jobs** | `app/Jobs/` | `ProcessFinanceOutboxJob`, `ProcessModelChangedJob`, `CacheWarmingJob`. |
| **Commands Artisan** | `app/Console/Commands/` | `EntityScaffold`, `ProcessFinanceOutboxCommand`, `AiLogsCommand`, etc. |
| **Providers** | `app/Providers/` | `AppServiceProvider`, `RepositoryServiceProvider`, `AiServiceProvider`, `NotificationSettingServiceProvider`. |

> 📄 **Docs**: [Models](backend-patterns/models.md) • [Services](backend-patterns/services.md) • [Repositories](backend-patterns/repositories.md) • [Observers](backend-patterns/observers.md)

---

### 6. Multi-Tenancy

| Mecanismo | Onde | Como funciona |
| :--- | :--- | :--- |
| `TenantContext` | `app/Services/TenantContext.php` | Singleton injetado via middleware, expõe `businessId` e `businessUnitId` globalmente. |
| Trait `TenantOwned` | `app/Models/Traits/TenantOwned.php` | Adiciona `whereBusinessId()` como scope global em todos os models. |
| Middleware `TenantRequestContext` | `app/Http/Middleware/` | Extrai o tenant do request (header, domínio, slug) e popula `TenantContext`. |
| `EnforcesTenantOwnership` | `app/Policies/Concerns/` | Concern das Policies que impede cross-tenant. |
| `EnsureBusinessNotBlocked` | `app/Http/Middleware/` | Bloqueia requests se assinatura do tenant expirou. |

> 📄 **Doc**: [Multi-tenancy](backend-patterns/multi-tenancy.md)

---

## 🖼️ Frontend

### Diagrama completo do frontend

```mermaid
flowchart TD
    Inertia["Inertia.js\n(navegação sem reload)"] --> Pages

    subgraph Pages["Pages (resources/js/Pages/)"]
        Auth["Auth/ (Login, AcceptInvite)"]
        Dashboard["Dashboard/ (v1, v2, Métricas, Financeiro, Experiência)"]
        Appointments["Appointments/ (agendamentos)"]
        Services["Services/ (procedimentos, pacotes)"]
        Sales["Sales/ (vendas/comandas)"]
        Patients["Patients/ (pacientes)"]
        Users["Users/ (usuários)"]
        Settings["Settings/ (config + abas)"]
        Other["Schedule, Transactions, Profile, Docs, ThemeBuilder"]
    end

    Pages --> Layouts["Layouts/\nAuthenticatedLayout.vue\n(sidebar, header, theme, notif)"]
    Pages --> GlobalComponents["Components/ (globais)\nui/, forms/, lists/, charts/, calendar/,\nexport/, layout/, pages/"]
    Pages --> Modules

    subgraph Modules["Modules (resources/js/modules/)"]
        direction LR
        ModDomain["domain/\nmodel.ts · validation.ts"]
        ModData["data/\napi.ts · keys.ts · queries.ts"]
        ModCatalog["catalog/\n{entity}.store.ts · selectors.ts"]
        ModUI["ui/\nList{Entity}.vue · {Entity}Form.vue"]
        ModUtils["utils/\nformatting · filter"]
        ModDomain --- ModData --- ModCatalog --- ModUI --- ModUtils
    end

    Modules --> Common

    subgraph Common["Common (resources/js/common/)"]
        HTTP["http/\nAxios + interceptors + ETag"]
        QueryFactory["queries/\nentityQueriesFactory"]
        CatalogFactory["catalog/\ncatalogFactory · selectorsFactory"]
        EntitySys["entity/\nEntityApi + metadata"]
        Filters["filters/\nregistry · providers · factory"]
        Storage["storage/\nLocalStorage typed helpers"]
        Keys["keys/\nquery key patterns"]
        Lists["lists/\nuseEntityIndex · pagination"]
    end

    Modules --> Stores

    subgraph Stores["Stores Pinia (resources/js/stores/)"]
        AuthStore["auth.ts\n(user, token, business, membership)"]
        ThemeStore["theme.ts\n(dark/light, colors)"]
        LocaleStore["locale.ts\n(idioma ativo)"]
        DensityStore["density.ts\n(layout density)"]
    end

    Pages --> Composables["Composables (resources/js/composables/)\nuseDashboardMetrics, useFinancialMetrics,\nuseExport, useChangelog, useFeedbackForm,\nuseFormErrors, useUrlParams..."]

    Common --> TanStack["TanStack Vue Query\n(cache, refetch, mutate)"]
    Common --> HTTP2["Axios HTTP Client\n(auth headers, retry, ETag)"]
```

### 1. Pages (Inertia)

Ponto de entrada de cada rota. Compõem Layouts, Components e Modules. Nunca contêm lógica de negócio diretamente.

| Grupo | Pasta | Pages principais |
| :--- | :--- | :--- |
| Auth | `Pages/Auth/` | `LoginPage.vue`, `AcceptInvitePage.vue` |
| Dashboard | `Pages/NewPages/Dashboard/` | `DashboardPage.vue`, `DashboardV2Page.vue`, `MetricsPage.vue`, `FinancialPage.vue`, `ExperiencePage.vue`, `ReportsPage.vue` |
| Agendamentos | `Pages/NewPages/Appointments/` | `AppointmentsPage.vue` |
| Serviços | `Pages/NewPages/Services/` | `ServicesPage.vue`, `ServicePackagesPage.vue` |
| Vendas | `Pages/NewPages/Sales/` | `SalesPage.vue` |
| Pacientes | `Pages/NewPage/Patients/` | `PatientsPage.vue` |
| Usuários | `Pages/NewPages/Users/` | `UsersPage.vue` |
| Agenda | `Pages/NewPages/Schedule/` | `SchedulePage.vue` |
| Configurações | `Pages/NewPages/Settings/` | `SettingsPage.vue` + `tabs/` |
| Transações | `Pages/Transactions/` | `Index.vue` |
| Perfil | `Pages/Profile/` | `Index.vue` |
| Documentos | `Pages/Docs/` | `Index.vue` |

> 📄 **Doc**: [Pages](frontend-patterns/pages/README.md)

---

### 2. Layouts

| Layout | Responsabilidade |
| :--- | :--- |
| `AuthenticatedLayout.vue` | Shell da aplicação — sidebar, header, user menu, dark mode toggle, notificações. Envolve todas as pages autenticadas. |

---

### 3. Modules (domain/data/catalog/ui/utils)

Cada entidade de negócio tem um módulo próprio em `resources/js/modules/{entidade}/`. **40+ módulos ativos.**

| Sub-camada | Arquivo | Responsabilidade |
| :--- | :--- | :--- |
| **domain** | `model.ts` | TypeScript interfaces e types da entidade |
| **domain** | `validation.ts` | Zod schemas para validação de formulários |
| **data** | `api.ts` | Funções HTTP (`createEntityApi` factory) |
| **data** | `keys.ts` | Query keys para TanStack Query |
| **data** | `queries.ts` | Hooks de leitura/mutação (`createEntityQueries` factory) |
| **catalog** | `{entity}.store.ts` | Pinia store local com cache IndexedDB (`createCatalogStore`) |
| **catalog** | `selectors.ts` | Seletores reativos derivados do store (`createSelectors`) |
| **ui** | `List{Entity}.vue` | Componente de lista específico da entidade |
| **ui** | `{Entity}Form.vue` | Formulário de criação/edição (opcional) |
| **utils** | `formatting.ts`, `filter.ts` | Utilitários específicos do domínio |

**Módulos existentes** (principais): `users`, `patients`, `appointments`, `services`, `service_packages`, `service_package_items`, `sales`, `sale_items`, `transactions`, `roles`, `permissions`, `businesses`, `business_units`, `business_unit_hours`, `schedule_overrides`, `user_work_schedules`, `user_professionals`, `plans`, `products`, `lookups`, `market_verticals`, `api_keys`, `anamnesis_questions`, `anamnesis_answers`, `docs`, `exports`, `notifications`, `notification_settings`, `system_notifications`, `calendar_integrations`, `appointment_integrations`, `auth`, `ui`.

> 📄 **Doc**: [Estrutura de Módulos](frontend-patterns/estrutura-modulos.md)

---

### 4. Components Globais

Componentes Vue reutilizáveis independentes de domínio, em `resources/js/components/`.

| Grupo | Pasta | Exemplos |
| :--- | :--- | :--- |
| UI primitivos | `ui/` | Buttons, Inputs, Selects, Badges, Tags, Spinners, Modals, Toasts |
| Formulários | `forms/` | Form builders, wrappers de validação, campos dinâmicos |
| Listas | `lists/` | Tables, DataGrids, Paginação, Ordenação, Filtros |
| Calendário | `calendar/` | FullCalendar integrado, event rendering |
| Gráficos | `charts/` | Wrappers ApexCharts para dashboards |
| Exportação | `export/` | PDF export, CSV export |
| Layout | `layout/` | Navigation, Sidebar, Breadcrumb |
| Páginas | `pages/` | Templates compostos (`EntityIndexPage`, `EntityFormPage`) |

> 📄 **Doc**: [Componentes Reutilizáveis](frontend-patterns/componentes-reutilizaveis.md) • [Global Components](frontend-patterns/global-components/README.md)

---

### 5. Stores Pinia

Estado global da aplicação (não confundir com os catalog stores por módulo, que são locais).

| Store | Arquivo | Estado mantido |
| :--- | :--- | :--- |
| **Auth** | `stores/auth.ts` | `user`, `token`, `business`, `membership`, `expiresAt`, `isAuthenticated` |
| **Theme** | `stores/theme.ts` | `darkMode`, `colors`, `toggleDarkMode()` |
| **Locale** | `stores/locale.ts` | `currentLocale`, `setLocale()` |
| **Density** | `stores/density.ts` | Densidade do layout (compact, default, comfortable) |

---

### 6. Common — Infraestrutura Frontend

Código compartilhado e factories que sustentam os Modules.

| Sub-camada | Pasta | Responsabilidade |
| :--- | :--- | :--- |
| **HTTP Client** | `common/http/` | Axios configurado: auth headers, interceptors, retry, ETag, multi-tenant header |
| **Query Factories** | `common/queries/` | `entityQueriesFactory` — cria hooks TanStack Query padronizados |
| **Catalog Factories** | `common/catalog/` | `catalogFactory` + `selectorsFactory` — cria Pinia stores + seletores |
| **Entity System** | `common/entity/` | Metadata de entidade, CRUD genérico, forms auto-gerados |
| **Filters** | `common/filters/` | Registry, providers (Text, Select, Date), factory — sistema de filtros genérico |
| **Storage** | `common/storage/` | Helpers tipados para LocalStorage/SessionStorage |
| **Keys** | `common/keys/` | Padrões de query key para TanStack Query |
| **Lists** | `common/lists/` | `useEntityIndex`, paginação, sorting |

> 📄 **Docs**: [TanStack Query](frontend-patterns/tanstack-query.md) • [Catalog Pattern](frontend-patterns/catalog-pattern.md) • [HTTP Client](frontend-patterns/http-client.md)

---

### 7. Composables

Vue 3 Composition API helpers em `resources/js/composables/`.

| Composable | Responsabilidade |
| :--- | :--- |
| `useDashboardMetrics` | Fetch e gerencia métricas do dashboard operacional |
| `useFinancialMetrics` | Métricas financeiras (receita, tickets, status) |
| `useExperienceMetrics` | Métricas de experiência do paciente (feedbacks, NPS) |
| `useChangelog` | Versões e atualizações do sistema |
| `useExport` | Exportação de dados (CSV, PDF) |
| `useFeedbackForm` | Formulário de coleta de feedback de pacientes |
| `useFormErrors` | Exibição padronizada de erros em formulários |
| `useUrlParams` | Parsing e sincronização de parâmetros de URL |
| `useEditingEntity` | Gerenciar entidade em edição (estado de form) |
| `useFilterCounts` | Contagem de filtros ativos |
| `usePasswordRules` | Regras de validação de senha |
| `layoutDensity` | Controla densidade de layout |
| `useValidationNotification` | Notificações de erro de validação |

---

### 8. i18n / Localização

Vue I18n em `resources/js/i18n/`. Suporta: `pt-BR`, `en-US`, `es-ES`, `ja-JP`, `zh-CN`, `fr-FR`, `it-IT`, `de-DE`.

```
i18n/
├── auto/      # Traduções auto-geradas (pt, en)
└── messages/  # Mensagens manuais por módulo
```

---

## 🔄 Fluxo de Dados

### Navegação (Inertia)

```
Browser → Clica link Inertia
  → Laravel route (web.php)
  → Middleware stack (auth, tenant, locale, inertia)
  → Controller::render('Pages/ExamplePage', props)
  → Inertia: atualiza apenas o componente Vue sem reload
  → Page Vue recebe props como defineProps()
```

### API REST (mobile/sync)

```
Cliente → POST /api/v1/{recurso}
  → Middleware (Sanctum, TenantContext, RateLimit)
  → FormRequest (validate + authorize via Policy)
  → Controller → Service/Handler
  → Eloquent Model ↔ PostgreSQL
  → JSON Response (Orion Resource)
```

### CRUD simples (frontend web)

```
Vue Page
  → TanStack Query (useListServices)
    → common/http Axios
      → GET /api/v1/services?business_id=1&page=1
        → Orion Controller → Eloquent → DB
      → Response JSON
    → TanStack caches + hidrata Pinia catalog store
  → Selector reativo → componente renderiza
```

### Fluxo crítico (ex.: registrar venda)

```
SalesPage.vue
  → useCreateSale() mutation
    → POST /api/v1/sales (payload)
      → RegisterSaleFormRequest (validate, authorize)
      → SaleController::store()
        → RegisterSaleHandler::handle(RegisterSaleCommand)
          → SaleAggregate::build() (Domain entity)
          → SalesRepository::createSaleAggregate() (Infrastructure)
          → DB::transaction → sales + sale_items + transactions
          → SaleRegistered event dispatched
            → WriteSaleRegisteredToOutbox listener
              → FinanceEventOutbox (table)
                → ProcessFinanceOutboxJob (queue)
          → return sale_id
      → JSON Response
    → TanStack Query invalida chave 'sales'
  → Lista atualiza automaticamente
```

---

## 📦 Aliasses Vite

Atalhos configurados em `vite.config.js` para imports limpos:

| Alias | Caminho real |
| :--- | :--- |
| `@` | `resources/js/` |
| `@components` | `resources/js/components/` |
| `@modules` | `resources/js/modules/` |
| `@common` | `resources/js/common/` |
| `@composables` | `resources/js/composables/` |
| `@stores` | `resources/js/stores/` |
| `@utils` | `resources/js/utils/` |
| `@i18n` | `resources/js/i18n/` |
| `@pages` | `resources/js/Pages/` |
| `@services` | `resources/js/services/` |
| `@layouts` | `resources/js/Layouts/` |
| `@buttons` | `resources/js/components/ui/buttons/` |

---

## 🔑 Decisões Arquiteturais

| Decisão | Raciocínio |
| :--- | :--- |
| Inertia em vez de API pura | SPA sem custo de API separada para o web app; API REST fica disponível para mobile/sync |
| DDD-lite apenas nos contextos críticos | CRUD simples não justifica o overhead de camadas; Finance e Agenda têm invariantes reais |
| Orion (JSON:API) para controllers API | Elimina boilerplate de 80% dos CRUD controllers — filtros, paginação, includes automáticos |
| Catalog + TanStack Query | Cache normalization: dados ficam no Pinia/IDB, TanStack gerencia staleness/fetch |
| Outbox pattern no Finance | Garante que eventos de venda/pagamento sejam processados mesmo se falhar depois do commit |
| Multi-tenant por `business_id` | Banco compartilhado com isolamento por coluna — mais simples que schema-per-tenant para este porte |
| Factories no frontend (`createEntityApi`, `createCatalogStore`) | Reduz ~80% do código repetido por módulo; novos módulos ficam prontos em minutos |

---

> 🔗 **Veja também**: [Backend Patterns](backend-patterns/README.md) • [Frontend Patterns](frontend-patterns/README.md) • [Finance Outbox](backend-patterns/finance-outbox.md) • [Agenda Booking](backend-patterns/agenda-booking.md) • [Entidades](../../40--entities/README.md) • [Tech Stack](../../../55--tech-stack/README.md)
