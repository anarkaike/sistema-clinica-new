<div align="center">

# 🏥 Alpha Clinic
### Sistema de Gestão de Clínicas [SaaS Multi-Tenant](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)

<p align="center">
  <img src="https://via.placeholder.com/1200x600.png?text=Alpha+Clinic+Dashboard+Preview" alt="Alpha Clinic Dashboard" width="100%" style="border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
</p>

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](docs/55--tech-stack/laravel.md)
[![PHP](https://img.shields.io/badge/PHP-8.2-777BB3?style=for-the-badge&logo=php&logoColor=white)](docs/55--tech-stack/php.md)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)](docs/55--tech-stack/vue.md)
[![Inertia](https://img.shields.io/badge/Inertia-2.0-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](docs/55--tech-stack/inertia.md)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](docs/55--tech-stack/postgresql.md)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](docs/55--tech-stack/tailwind-css.md)

<br>

**[⚡ Início Rápido](docs/30--user-manual/00--getting-started.md) • [🏗️ Arquitetura](docs/40--tech-manual/20--project-architecture-patterns/README.md) • [📦 Módulos](#-funcionalidades-e-módulos) • [🧪 Testes](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md) • [📚 Documentação](docs/README.md)**

</div>

---

## 👋 Visão Geral e Propósito

O **Alpha Clinic** é um sistema de gestão **[SaaS (Software as a Service)](docs/10--business/README.md)** multi-tenant projetado para escalar horizontalmente desenvolvido com **[Laravel](docs/55--tech-stack/laravel.md)** + **[VueJS](docs/55--tech-stack/vue.md)**. A arquitetura resolve problemas comuns de isolamento de dados e manutenção de código em aplicações de grande porte.

O propósito central do projeto é servir como uma **Implementação de Referência** para arquiteturas Laravel modernas, demonstrando como desacoplar regras de negócio (**[Backend Service Layer](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**) da interface de usuário (**[Frontend Modular Monolith](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**). O sistema suporta múltiplas clínicas (**[Tenants](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**) em uma única base de dados, utilizando isolamento lógico rigoroso em três níveis. As clínicas podem gerenciar filiais.

> 🔗 **Veja também**:
> *   **[Manual do Usuário](docs/30--user-manual/README.md)**: Visão funcional do sistema para quem opera.
> *   **[Tarefas e Backlog](docs/10--tasks/README.md)**: O que estamos construindo e o que já foi entregue.
> *   **[Manual Técnico](docs/40--tech-manual/README.md)**: Documentação profunda para desenvolvedores.

---

## 🎯 Diferenciais Técnicos

Abaixo listamos as decisões arquiteturais que diferenciam este projeto de um CRUD padrão.

### Backend & Core
*   **[Single Database Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Isolamento de dados via [`Global Scopes`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md) e [`TenantContext`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md) middleware, eliminando a sobrecarga de gerenciar múltiplos bancos de dados.
*   **[Service-Oriented Architecture (SOA)](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**: **[Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)** magros que delegam lógica para **[Services](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**, facilitando testes unitários e reutilização (ex: API vs Web).
*   **Strict Typing & DTOs**: Uso intensivo de **[PHP 8.2](docs/55--tech-stack/php.md)** features, [Data Transfer Objects](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md) e Enums para garantir integridade de dados entre camadas.
*   **[Orion API](docs/55--tech-stack/laravel-orion.md)**: Implementação de [APIs RESTful](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md) completas com filtragem avançada, sorting e includes via `tailflow/laravel-orion`, reduzindo boilerplate.
*   **Transactional Emails**: Integração com **[MailerSend](docs/55--tech-stack/mailersend.md)** para alta entregabilidade de notificações transacionais.
*   **Cloud Storage Ready**: Configurado com **[Flysystem S3](docs/55--tech-stack/flysystem-s3.md)** para escalabilidade de armazenamento de arquivos (prontuários, exames).

### Frontend & UX
*   **[Modular Monolith Frontend](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**: **[Vue.js](docs/55--tech-stack/vue.md)** organizado por domínios (DDD), onde cada módulo possui suas próprias camadas de UI, Dados e Estado.
*   **Offline-First Readiness**: Protocolo de **["Sync Endpoints"](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)** desenhado para suportar futura sincronização com aplicativos móveis em ambientes instáveis.
*   **State Management Normalizado**: Padrão **["Catalog"](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)** com **[Pinia](docs/55--tech-stack/pinia.md)**, evitando duplicação de entidades na memória e inconsistências de UI.
*   **Type-Safe Forms**: Validação robusta com **[`Zod`](docs/55--tech-stack/vee-validate-zod.md)** e `Vee-Validate` integrada aos tipos **[TypeScript](docs/55--tech-stack/typescript.md)** gerados do backend.
*   **Componentes Enterprise**: Wrappers customizados (**[Global Components](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/README.md)**) sobre **[`Ant Design Vue`](docs/55--tech-stack/ant-design-vue.md)** para padronização visual e comportamental.

### DevOps & Qualidade
*   **[AI-Driven Development](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/ai-services.md)**: Integração nativa com LLMs para análise de logs e auto-correção (Laravel Boost/MCP).
*   **[Test Pyramid Strategy](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**: Cobertura abrangente com Unitários (**[PHPUnit](docs/55--tech-stack/phpunit.md)**/**[Vitest](docs/55--tech-stack/vitest.md)**), Integração e E2E (**[Playwright](docs/55--tech-stack/playwright.md)**).
*   **Dockerized Environment**: Ambiente de desenvolvimento padronizado via **[Laravel Sail](docs/40--tech-manual/50--devops/README.md)**/Docker.

> 🔗 **Veja também**:
> *   **[Tech Stack](docs/55--tech-stack/README.md)**: Lista detalhada de todas as tecnologias.
> *   **[DevOps](docs/40--tech-manual/50--devops/README.md)**: Infraestrutura e Deploy.

---

## 🛠️ Stack Tecnológica

Ferramentas selecionadas para garantir performance, tipagem estática e manutenibilidade.

| Categoria | Tecnologia | Versão | Propósito |
| :--- | :--- | :--- | :--- |
| **Backend** | **[Laravel](docs/55--tech-stack/laravel.md)** | `12.0` | Framework core. |
| | **[PHP](docs/55--tech-stack/php.md)** | `8.2` | Linguagem base com strict typing. |
| | **[Laravel Sanctum](docs/55--tech-stack/laravel-sanctum.md)** | `4.2` | Autenticação SPA e API Tokens. |
| | **[Laravel Orion](docs/55--tech-stack/laravel-orion.md)** | `2.23` | APIs RESTful rápidas e padronizadas. |
| | **[MailerSend](docs/55--tech-stack/mailersend.md)** | `2.12` | Gateway transacional de e-mails. |
| | **[Flysystem S3](docs/55--tech-stack/flysystem-s3.md)** | `3.0` | Abstração de armazenamento em nuvem. |
| **Frontend** | **[Vue.js](docs/55--tech-stack/vue.md)** | `3.5` | Framework reativo (Composition API). |
| | **[TypeScript](docs/55--tech-stack/typescript.md)** | `5.6` | Superset tipado para JavaScript (Strict). |
| | **[Inertia.js](docs/55--tech-stack/inertia.md)** | `2.0` | Monolito moderno (SPA sem complexidade de API). |
| | **[Tailwind CSS](docs/55--tech-stack/tailwind-css.md)** | `4.0` | Estilização utility-first (nova engine). |
| | **[Ant Design Vue](docs/55--tech-stack/ant-design-vue.md)** | `4.2` | Biblioteca de componentes UI Enterprise. |
| | **[Pinia](docs/55--tech-stack/pinia.md)** | `3.0` | Gerenciamento de estado global. |
| | **[TanStack Query](docs/55--tech-stack/tanstack-query.md)** | `5.0` | Gerenciamento de estado de servidor (caching). |
| | **[Vee-Validate + Zod](docs/55--tech-stack/vee-validate-zod.md)** | `4.15` | Validação de formulários e schemas. |
| | **[ApexCharts](docs/55--tech-stack/apexcharts.md)** | `3.0` | Dashboards e visualização de dados. |
| | **[FullCalendar](docs/55--tech-stack/fullcalendar.md)** | `6.1` | Gestão complexa de agendas e eventos. |
| | **[Day.js](docs/55--tech-stack/dayjs.md)** | `1.11` | Manipulação leve de datas e timezones. |
| **Dados** | **[PostgreSQL](docs/55--tech-stack/postgresql.md)** | `14+` | Banco de dados relacional. |
| | **[Redis](docs/55--tech-stack/redis.md)** | `7.0` | Cache e Filas (recomendado para prod). |
| **QA** | **[Playwright](docs/55--tech-stack/playwright.md)** | `1.57` | Testes End-to-End (E2E). |
| | **[Vitest](docs/55--tech-stack/vitest.md)** | `4.0` | Testes Unitários de Componentes Frontend. |
| | **[PHPUnit](docs/55--tech-stack/phpunit.md)** | `11.5` | Testes Unitários e de Feature Backend. |

---

## 🏗️ Arquitetura e Padrões

### 🔄 Ciclo de Vida da Requisição (End-to-End)

O fluxo de dados é bidirecional e estritamente tipado, garantindo integridade desde o clique do usuário até a persistência no banco.

#### Frontend (Origem)
1.  **Interaction**: Usuário interage com o Componente Vue (ex: `<AppointmentForm>`).
2.  **Validation (Client-Side)**: `Zod` valida o schema do formulário em tempo real (UX imediata).
3.  **Store/Action**: O componente dispara uma ação na **[`Pinia Store`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)** ou **[`TanStack Query Mutation`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)**.
4.  **[HTTP Client](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md)**: Axios intercepta a requisição, anexa o Token Bearer e o `X-Localization`.

#### Backend (Processamento)
5.  **Middleware (**[`TenantContext`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**)**: Intercepta a requisição, identifica o `business_id` (via Header ou Sessão) e injeta no contexto global.
6.  **[FormRequest](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)**: Valida os dados de entrada novamente (Segurança/Regra de Negócio).
7.  **[Controller](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)**: Apenas orquestra. Recebe dados validados e chama o Serviço.
8.  **[Service Layer](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**: Contém a regra de negócio real (ex: "Não pode agendar se médico estiver de férias").
9.  **[Repository](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md)/[Model](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md)**: Acesso ao banco protegido por **Global Scopes** de Tenant (**[`TenantOwned`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**).
10. **[API Resource](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/resources.md)**: Transforma o Model em JSON, removendo campos sensíveis.

#### Frontend (Retorno)
11. **Reactivity**: A resposta atualiza o Cache do **[`TanStack Query`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)**, refletindo instantaneamente na UI sem reload.

### 🎨 Estrutura de Módulos (Frontend)

O frontend Vue.js organiza-se por **Domínio** (DDD) e utiliza **Factories** para padronização. A arquitetura vai muito além de componentes visuais.

```mermaid
graph TD
    M[Module: Appointments] --> Data[Data Layer]
    M --> Domain[Domain Layer]
    M --> UI[UI Layer]
    M --> Catalog[Catalog Layer]
    
    Data --> Factory[entityApiFactory.ts]
    Factory --> API[api.ts: Axios + Interceptors]
    Data --> Keys[keys.ts: Query Keys]
    
    Domain --> Models[model.ts: Interfaces]
    Domain --> Validation[validation.ts: Zod Schemas]
    
    Catalog --> Store[store.ts: Pinia]
    Catalog --> Selectors[selectors.ts: Computed Logic]
    
    UI --> Components[Vue Components]
```

#### Camadas Internas do Módulo
*   **[Data Layer](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md) (`data/`)**:
    *   **API**: Gerado via `createEntityApi`, lida com CRUD e normalização de dados.
    *   **Queries**: Hooks do **[TanStack Query](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)** (`useList`, `useById`) gerados via `entityQueriesFactory`.
    *   **Lookups**: Dicionários estáticos ou dinâmicos para preenchimento de selects.
*   **[Domain Layer](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md) (`domain/`)**:
    *   **Models**: Interfaces TypeScript puras que espelham o backend.
    *   **Validation**: Schemas `Zod` para validação de formulários.
*   **[Catalog Layer](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md) (`catalog/`)**:
    *   **Store**: Estado global normalizado (**[Pinia](docs/55--tech-stack/pinia.md)**) para evitar prop drilling.
    *   **Selectors**: Lógica de seleção e filtros reusáveis sobre o estado.
*   **[UI Layer](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md) (`ui/`)**:
    *   **[Components](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)**: Componentes "burros" que recebem dados via props ou consomem Hooks.

#### Camadas Globais (Core)
*   **[Service HTTP](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md) (`services/http.ts`)**:
    *   **Interceptors**: Gerenciamento automático de ETag (Cache) e Tokens.
    *   **Retry Logic**: Re-tentativa automática em falhas de rede (429, 503).
*   **Factories (`common/`)**:
    *   **EntityFactory**: Reduz boilerplate gerando métodos padrão de API e Queries.
    *   **FiltersRegistry**: Sistema dinâmico de filtros globais.

> 🔗 **Veja também**:
> *   **[Arquitetura de Projeto](docs/40--tech-manual/20--project-architecture-patterns/README.md)**: Visão completa dos padrões.
> *   **[Catalog Pattern](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)**: Detalhes do gerenciamento de estado.

---

## 🧩 Componentização Frontend

Adotamos uma filosofia de **Wrapper Pattern** rigorosa. Não utilizamos componentes de bibliotecas de terceiros (como **[Ant Design Vue](docs/55--tech-stack/ant-design-vue.md)**) diretamente nas páginas de negócio.

### 🏛️ Filosofia
1.  **Desacoplamento**: Isolamos a biblioteca de UI do código de negócio.
2.  **Padronização**: Garantimos consistência visual e comportamental (ex: máscaras, validações).
3.  **Produtividade**: Componentes pré-configurados para o domínio de saúde.

### 📦 Componentes Globais
Todos os componentes residem em `resources/js/components/` e são documentados em **[Global Components](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/README.md)**.

| Categoria | Componentes Principais | Descrição |
| :--- | :--- | :--- |
| **Forms** | **[`FieldInput`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/FieldInput.md)**, **[`FieldSelect`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/FieldSelect.md)** | Inputs padronizados com validação e máscaras. |
| **UI** | **[`AppModal`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/AppModal.md)**, **[`GlobalButton`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/GlobalButton.md)** | Elementos visuais base e interativos. |
| **Layout** | **[`AppShell`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/AppShell.md)**, **[`Card`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/Card.md)** | Estrutura macro e containers de conteúdo. |
| **Lists** | **[`ListCard`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/ListComponents.md)**, **[`Pagination`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/ListComponents.md)** | Exibição de coleções de dados. |
| **Visual** | **[`ChartComponents`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/ChartComponents.md)** | Gráficos e dashboards (**[ApexCharts](docs/55--tech-stack/apexcharts.md)**). |
| **Calendar** | **[`CalendarComponents`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/CalendarComponents.md)** | Agendas e cronogramas (**[FullCalendar](docs/55--tech-stack/fullcalendar.md)**). |

> 🔗 **Veja também**:
> *   **[Guia de Componentes Globais](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/README.md)**: Documentação completa.
> *   **[Estrutura de Módulos](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**: Como usar componentes nos módulos.

---

## 📦 Funcionalidades e Módulos

O sistema é dividido em módulos funcionais isolados, cobrindo 100% das operações de uma clínica moderna e garantindo cobertura total das entidades do sistema.

### 🏥 Core & Administração (SaaS)
*   **Businesses (Tenants)**: Gestão da Clínica, Configurações de Marca, Fuso Horário e Localização (**[`Business`](docs/40--tech-manual/40--entities/entities/business.entity.md)**).
*   **Business Units**: Gestão de Filiais/Unidades de atendimento físicas (**[`BusinessUnit`](docs/40--tech-manual/40--entities/entities/business_unit.entity.md)**, `BusinessUnitHour`).
*   **Market Verticals**: Segmentação de nicho da clínica (ex: Dental, Psicologia) para personalização (**[`MarketVertical`](docs/40--tech-manual/40--entities/entities/market_vertical.entity.md)**).
*   **Plans & Subscription**: Gestão de Planos SaaS, Limites e Ciclos de Cobrança (**[`Plan`](docs/40--tech-manual/40--entities/entities/plan.entity.md)**, `PlanTranslation`).
*   **Modules Management**: Ativação/Desativação de módulos de sistema (Feature Toggles) (**[`Module`](docs/40--tech-manual/40--entities/entities/module.entity.md)**, `PlanModule`).

### 🔐 Acesso & Segurança
*   **Auth & Session**: Login, Registro, Recuperação, Token de Acesso Pessoal e Sessão (**[`User`](docs/40--tech-manual/40--entities/entities/users.entity.md)**, `PersonalAccessToken`, `Session`).
*   **[Roles & Permissions](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)**: Controle de acesso granular (RBAC) e Matriz de Permissões (**[`Role`](docs/40--tech-manual/40--entities/entities/role.entity.md)**, **[`Permission`](docs/40--tech-manual/40--entities/entities/permission.entity.md)**, `RolePermission`).
*   **[Memberships](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)**: Vínculo entre Usuário e Clínica com controle de status e papéis (**[`Membership`](docs/40--tech-manual/40--entities/entities/membership.entity.md)**).
*   **API Keys**: Gestão de chaves de API para integrações externas e webhooks (`ApiKey`).

### 📅 Operação Clínica & Agenda
*   **Appointments**: Agendamento, Status (Confirmado, Cancelado, Atendido) e Reagendamento (**[`Appointment`](docs/40--tech-manual/40--entities/entities/appointment.entity.md)**).
*   **Integrations**: Sincronização com calendários externos como Google/Outlook (`AppointmentIntegration`, `CalendarIntegration`).
*   **Patients**: Prontuário Eletrônico (PEP), Dados Demográficos e Vínculos (**[`UserPatient`](docs/40--tech-manual/40--entities/entities/patient.entity.md)**).
*   **Anamnesis**: Fichas de Anamnese dinâmicas com perguntas e respostas (**[`AnamnesisQuestion`](docs/40--tech-manual/40--entities/entities/anamnesis.entity.md)**, `AnamnesisAnswer`).
*   **Professionals**: Cadastro de Corpo Clínico e gestão de profissionais (**[`UserProfessional`](docs/40--tech-manual/40--entities/entities/user_professional.entity.md)**).
*   **Work Schedules**: Escalas de trabalho, turnos e bloqueios de agenda (**[`UserWorkSchedule`](docs/40--tech-manual/40--entities/entities/work_schedule.entity.md)**, `ScheduleOverride`).
*   **Feedback (NPS)**: Coleta de avaliação e feedback de pacientes pós-consulta (`PatientFeedback`).

### 💰 Financeiro & Vendas
*   **Sales & Budgets**: Criação de Orçamentos, Vendas e Pedidos (**[`Sale`](docs/40--tech-manual/40--entities/entities/sale.entity.md)**, **[`SaleItem`](docs/40--tech-manual/40--entities/entities/sale_item.entity.md)**).
*   **Transactions**: Controle de Pagamentos, Estornos, Fluxo de Caixa (**[`Transaction`](docs/40--tech-manual/40--entities/entities/transaction.entity.md)**).
*   **Services**: Catálogo de procedimentos e serviços oferecidos (**[`Service`](docs/40--tech-manual/40--entities/entities/service.entity.md)**, `ServiceTranslation`).
*   **Service Packages**: Pacotes promocionais e tratamentos seriados (**[`ServicePackage`](docs/40--tech-manual/40--entities/entities/service_package.entity.md)**, `ServicePackageItem`).
*   **Taxonomies**: Categorias de Serviços e Classificações (`ServiceCategory`, **[`Taxonomy`](docs/40--tech-manual/40--entities/entities/taxonomy.entity.md)**).
*   **Professionals Services**: Vínculo de serviços habilitados por profissional (`ProfessionalService`).

### ⚙️ Configurações & Sistema
*   **Notifications**: Central de Notificações e Configurações de Preferência (**[`SystemNotification`](docs/40--tech-manual/40--entities/entities/notification.entity.md)**, `NotificationSetting`).
*   **Docs & Templates**: Gestão de documentos, Termos e Modelos (**[`Doc`](docs/40--tech-manual/40--entities/entities/doc.entity.md)**, `DocUser`).
*   **[Lookups](docs/40--tech-manual/00--lookups.md)**: Tabelas auxiliares e Dicionários de Dados (**[`Lookup`](docs/40--tech-manual/40--entities/entities/lookup.entity.md)**).
*   **Auditing & Logs**: Logs de Auditoria, Rastreabilidade e Jobs (`UserChangelogView`, `Job`, `FailedJob`).
*   **Cache & Locks**: Gestão de Cache Distribuído e Concorrência (**[`Cache`](docs/55--tech-stack/redis.md)**, `CacheLock`).

> 🔗 **Veja também**:
> *   **[Catálogo de Entidades](docs/40--tech-manual/40--entities/README.md)**: Detalhes de banco de dados.
> *   **[Estrutura de Pastas](docs/00--intro/README.md)**: Onde encontrar cada coisa.
