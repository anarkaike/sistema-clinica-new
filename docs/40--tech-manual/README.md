> 🍞 **Caminho**: [Home](../../README.md) > [Docs](../README.md) > Manual Técnico

<div align="center">

# 🛠️ Manual Técnico Alpha Clinic

![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-Laravel_%2B_Vue-red?style=flat-square)

**O guia definitivo para entender as engrenagens, parafusos e códigos do sistema.**

</div>

---

## 🏗️ O que você vai encontrar aqui?

Este diretório contém a documentação técnica detalhada do Sistema Clínica. É a nossa "sala de máquinas". Aqui explicamos não apenas **como** fazer, mas **por que** foi feito dessa forma.

!!! info "Objetivo"
    Padronizar o conhecimento técnico, facilitar o onboarding de novos desenvolvedores e garantir a consistência arquitetural do projeto.

---

## 📚 Índice Técnico

Organizamos o conteúdo de forma que você possa ir do macro (arquitetura) ao micro (detalhes de implementação).

### 📐 Arquitetura e Padrões
A base de tudo. Se você não ler isso, vai escrever código legado no dia 1.
*   **[Arquitetura de Projeto](20--project-architecture-patterns/README.md)**: Padrões de **[Backend](20--project-architecture-patterns/backend-patterns/README.md)** (**[Laravel](../55--tech-stack/laravel.md)**) e **[Frontend](20--project-architecture-patterns/frontend-patterns/README.md)** (**[Vue](../55--tech-stack/vue.md)**/**[Inertia](../55--tech-stack/inertia.md)**).
*   **[Multi-Tenancy](20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Como separamos os dados dos clientes (**[Business vs Tenant](20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**).
*   **[Internacionalização (i18n)](i18n.md)**: Como falamos múltiplas línguas.

### 🧩 Entidades e Dados
*   **[Catálogo de Entidades](40--entities/README.md)**: Documentação específica por tabela/model (Users, Services, etc.).
*   **[Lookups](00--lookups.md)**: Nosso sistema unificado de tabelas auxiliares e enums.
*   **[Migração de Banco](00--database-migration.md)**: Como trouxemos dados do sistema legado.

### ⚙️ Operacional e Convenções
*   **[Nomenclatura](00--nomenclatura.md)**: Como dar nomes às coisas (e evitar brigas nos PRs).
*   **[DevOps](50--devops/README.md)**: Pipelines, deploy e infraestrutura.
*   **[Erros Conhecidos](60--known-errors/README.md)**: Se deu ruim, olhe aqui antes de chorar.

> 🔗 **Veja também**:
> *   **[Tech Stack](../55--tech-stack/README.md)**: Lista de tecnologias e versões.
> *   **[Workflow `/go-task`](../.windsurf/workflows/go-task.md)**: Abre o board oficial de tasks e status em tempo real.

---

## 🗺️ Mapa de Navegação Rápida

| Documento | Descrição | Status |
| :--- | :--- | :--- |
| **[Migração de DB](00--database-migration.md)** | Estratégia de migração do legado. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Lookups](00--lookups.md)** | Tabelas auxiliares e cache. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Templates](../.ai-doc/ai-modules/___templates/assets/README.md)** | Modelos padrão de documentação. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Nomenclatura](00--nomenclatura.md)** | Padrões de nomes (camelCase, snake_case, etc). | ![Status](https://img.shields.io/badge/Status-Mandatory-red) |
| **[i18n](i18n.md)** | Estrutura de traduções. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Arquitetura](20--project-architecture-patterns/README.md)** | MVC, Services, Repositories. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Entidades](40--entities/README.md)** | Detalhes de Models e regras. | ![Status](https://img.shields.io/badge/Status-In_Progress-yellow) |
| **[DevOps](50--devops/README.md)** | CI/CD e Deploy. | ![Status](https://img.shields.io/badge/Status-Draft-gray) |

---

## 📂 Detalhamento por Diretório

Explicação detalhada do que você encontrará em cada pasta deste manual.

### [`20--project-architecture-patterns`](20--project-architecture-patterns/) (Padrões de Arquitetura)
Define as regras do jogo. O **[README de Arquitetura](20--project-architecture-patterns/README.md)** é o ponto de partida.
*   **[backend-patterns](20--project-architecture-patterns/backend-patterns/)**: Padrões **[Laravel](../55--tech-stack/laravel.md)** (**[Controllers](20--project-architecture-patterns/backend-patterns/controllers.md)**, **[Services](20--project-architecture-patterns/backend-patterns/services.md)**, **[Repositories](20--project-architecture-patterns/backend-patterns/repositories.md)**, **[Models](20--project-architecture-patterns/backend-patterns/models.md)**).
*   **[business-patterns](20--project-architecture-patterns/business-patterns/)**: Regras de negócio específicas por domínio (Ex: **[Agendamentos](20--project-architecture-patterns/business-patterns/appointments/README.md)**).
*   **[database-patterns](20--project-architecture-patterns/database-patterns/)**: Estrutura de dados, **[Migrations](20--project-architecture-patterns/database-patterns/migrations.md)** e **[Multi-tenancy](20--project-architecture-patterns/database-patterns/memberships.md)**.
*   **[frontend-patterns](20--project-architecture-patterns/frontend-patterns/)**: Arquitetura **[Vue.js](../55--tech-stack/vue.md)**, **[Estrutura de Módulos](20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**, **[Componentes Reutilizáveis](20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)** e **[Componentes Globais](20--project-architecture-patterns/frontend-patterns/global-components/README.md)**.
*   **[tests-patterns](20--project-architecture-patterns/tests-patterns/)**: Estratégias de teste (**[Backend](20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)**, **[Frontend](20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)**, **[E2E](20--project-architecture-patterns/tests-patterns/playwright.md)**).

> 🔗 **Veja também**:
> *   **[Service Layer](20--project-architecture-patterns/backend-patterns/services.md)**: Entenda por que não usamos controllers gordos.
> *   **[Catalog Pattern](20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)**: Como gerenciamos estado no front.

### [`40--entities`](40--entities/) (Entidades)
O Dicionário de Dados do sistema.
*   **[entities](40--entities/entities/)**: Documentação individual de cada Model (ex: **[Patient](40--entities/entities/patient.entity.md)**, **[Appointment](40--entities/entities/appointment.entity.md)**).
*   **Guias**: **[Como criar nova entidade](40--entities/11--new-entity-guide.md)** e **[Lista de Páginas](40--entities/22--entity-page-list.md)**.

> 🔗 **Veja também**:
> *   **[Padrões de Banco de Dados](20--project-architecture-patterns/database-patterns/README.md)**: Migrations e Seeders.
> *   **[Lookups](00--lookups.md)**: Tabelas auxiliares.

### [`50--devops`](50--devops/) (DevOps)
Infraestrutura e Deploy.
*   **[Blueprint do Render](50--devops/render-blueprint.md)**: Configuração de PaaS.

> 🔗 **Veja também**:
> *   **[Tech Stack](../55--tech-stack/README.md)**: Tecnologias de infra.
> *   **[Variáveis de Ambiente](../55--tech-stack/laravel.md)**: Configurações do Laravel.

### [`60--known-errors`](60--known-errors/) (Erros Conhecidos)
Base de conhecimento para troubleshooting.
*   **[Protocolo de Erros](60--known-errors/00-protocolo-erros-conhecidos.md)**: Como registrar novos bugs.

> 🔗 **Veja também**:
> *   **[Test Patterns](20--project-architecture-patterns/tests-patterns/README.md)**: Como prevenir erros.

### [`80--backlog`](80--backlog/) (Débitos Técnicos)
Lista de melhorias técnicas e refatorações pendentes.

---

## 🗺️ Mapa da Documentação

Abaixo, a estrutura completa em árvore deste diretório:

- **[`40--tech-manual/`](./)**
    - [`README.md`](README.md): Este arquivo.
    - [`00--database-migration.md`](00--database-migration.md): Estratégia de migração do legado.
    - [`00--lookups.md`](00--lookups.md): Documentação de tabelas auxiliares.
    - [`00--nomenclatura.md`](00--nomenclatura.md): Padrões de nomenclatura do projeto.
    - [`i18n.md`](i18n.md): Guia de internacionalização.
    - **[`20--project-architecture-patterns/`](20--project-architecture-patterns/)**
        - [`README.md`](20--project-architecture-patterns/README.md): Índice de padrões.
        - **[`backend-patterns/`](20--project-architecture-patterns/backend-patterns/)**
            - [`ai-services.md`](20--project-architecture-patterns/backend-patterns/ai-services.md): Integração com IA.
            - [`authorization.md`](20--project-architecture-patterns/backend-patterns/authorization.md): ACL e Policies.
            - [`controllers.md`](20--project-architecture-patterns/backend-patterns/controllers.md): Padrão de Controllers.
            - [`models.md`](20--project-architecture-patterns/backend-patterns/models.md): Padrão de Models Eloquent.
            - [`multi-tenancy.md`](20--project-architecture-patterns/backend-patterns/multi-tenancy.md): Arquitetura Multi-tenant.
            - [`services.md`](20--project-architecture-patterns/backend-patterns/services.md): Service Layer.
            - [`sync-endpoints.md`](20--project-architecture-patterns/backend-patterns/sync-endpoints.md): Sincronização offline-first.
        - **[`business-patterns/`](20--project-architecture-patterns/business-patterns/)**
            - **[`appointments/`](20--project-architecture-patterns/business-patterns/appointments/)**: Regras de Agendamento.
            - **[`businesses/`](20--project-architecture-patterns/business-patterns/businesses/)**: Regras de Clínicas.
            - **[`users/`](20--project-architecture-patterns/business-patterns/users/)**: Regras de Usuários.
        - **[`database-patterns/`](20--project-architecture-patterns/database-patterns/)**
            - [`migrations.md`](20--project-architecture-patterns/database-patterns/migrations.md): Padrão de Migrations.
            - [`factories-seeders.md`](20--project-architecture-patterns/database-patterns/factories-seeders.md): Factories e Seeders.
        - **[`frontend-patterns/`](20--project-architecture-patterns/frontend-patterns/)**
            - [`estrutura-modulos.md`](20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md): Arquitetura Modular Vue.
            - [`catalog-pattern.md`](20--project-architecture-patterns/frontend-patterns/catalog-pattern.md): Gerenciamento de Estado (Pinia).
            - [`tanstack-query.md`](20--project-architecture-patterns/frontend-patterns/tanstack-query.md): Data Fetching.
        - **[`tests-patterns/`](20--project-architecture-patterns/tests-patterns/)**
            - [`backend-test-patterns.md`](20--project-architecture-patterns/tests-patterns/backend-test-patterns.md): Testes PHPUnit.
            - [`frontend-test-patterns.md`](20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md): Testes Vitest.
            - [`playwright.md`](20--project-architecture-patterns/tests-patterns/playwright.md): Testes E2E.
    - **[`40--entities/`](40--entities/)**
        - [`README.md`](40--entities/README.md): Índice de Entidades.
        - **[`entities/`](40--entities/entities/)**: (Contém documentação de todas as 25+ entidades do sistema).
    - **[`50--devops/`](50--devops/)**
        - [`README.md`](50--devops/README.md): Guia DevOps.
        - [`render-blueprint.md`](50--devops/render-blueprint.md): Deploy no Render.
    - **[`60--known-errors/`](60--known-errors/)**
        - [`README.md`](60--known-errors/README.md): Erros comuns e soluções.
    - **[`80--backlog/`](80--backlog/)**
        - [`README.md`](80--backlog/README.md): Débitos técnicos.

---

<div align="center">
  <small>Alpha Clinic Docs • Manual Técnico</small>
</div>

<!-- ------------------------------------ [AI-DOC-SMART] AUTO-GENERATED SECTION START ------------------------------------ -->
## 🗺️ Mapa da Documentação (Auto)

> _Seção sincronizada automaticamente. Edite a estrutura em `docs/40--tech-manual`._

Gerado em: 2026-01-05T08:09:10.953Z

- **[`40--tech-manual/`](./)**
  - **[`20--project-architecture-patterns/`](20--project-architecture-patterns/)**
    - **[`backend-patterns/`](20--project-architecture-patterns/backend-patterns/)**
      - [`ai-log-processor.md`](20--project-architecture-patterns/backend-patterns/ai-log-processor.md)
      - [`ai-services.md`](20--project-architecture-patterns/backend-patterns/ai-services.md)
      - [`authorization.md`](20--project-architecture-patterns/backend-patterns/authorization.md)
      - [`backend-libraries.md`](20--project-architecture-patterns/backend-patterns/backend-libraries.md)
      - [`controllers.md`](20--project-architecture-patterns/backend-patterns/controllers.md)
      - [`error-handling.md`](20--project-architecture-patterns/backend-patterns/error-handling.md)
      - [`models.md`](20--project-architecture-patterns/backend-patterns/models.md)
      - [`multi-tenancy.md`](20--project-architecture-patterns/backend-patterns/multi-tenancy.md)
      - [`observers.md`](20--project-architecture-patterns/backend-patterns/observers.md)
      - [`README.md`](20--project-architecture-patterns/backend-patterns/README.md)
      - [`repositories.md`](20--project-architecture-patterns/backend-patterns/repositories.md)
      - [`resources.md`](20--project-architecture-patterns/backend-patterns/resources.md)
      - [`services.md`](20--project-architecture-patterns/backend-patterns/services.md)
      - [`sync-endpoints.md`](20--project-architecture-patterns/backend-patterns/sync-endpoints.md)
    - **[`business-patterns/`](20--project-architecture-patterns/business-patterns/)**
      - **[`appointments/`](20--project-architecture-patterns/business-patterns/appointments/)**
        - [`appointment-cancellation.md`](20--project-architecture-patterns/business-patterns/appointments/appointment-cancellation.md)
        - [`appointment-confirmation-attendance.md`](20--project-architecture-patterns/business-patterns/appointments/appointment-confirmation-attendance.md)
        - [`appointment-rescheduling.md`](20--project-architecture-patterns/business-patterns/appointments/appointment-rescheduling.md)
        - [`appointment-scheduling.md`](20--project-architecture-patterns/business-patterns/appointments/appointment-scheduling.md)
        - [`README.md`](20--project-architecture-patterns/business-patterns/appointments/README.md)
      - **[`businesses/`](20--project-architecture-patterns/business-patterns/businesses/)**
        - [`business-block-by-payment.md`](20--project-architecture-patterns/business-patterns/businesses/business-block-by-payment.md)
        - [`business-create.md`](20--project-architecture-patterns/business-patterns/businesses/business-create.md)
        - [`business-delete.md`](20--project-architecture-patterns/business-patterns/businesses/business-delete.md)
        - [`business-update.md`](20--project-architecture-patterns/business-patterns/businesses/business-update.md)
        - [`README.md`](20--project-architecture-patterns/business-patterns/businesses/README.md)
      - **[`users/`](20--project-architecture-patterns/business-patterns/users/)**
        - [`README.md`](20--project-architecture-patterns/business-patterns/users/README.md)
        - [`user-block.md`](20--project-architecture-patterns/business-patterns/users/user-block.md)
        - [`user-create.md`](20--project-architecture-patterns/business-patterns/users/user-create.md)
        - [`user-delete.md`](20--project-architecture-patterns/business-patterns/users/user-delete.md)
        - [`user-send-invitation-link.md`](20--project-architecture-patterns/business-patterns/users/user-send-invitation-link.md)
        - [`user-update.md`](20--project-architecture-patterns/business-patterns/users/user-update.md)
      - [`README.md`](20--project-architecture-patterns/business-patterns/README.md)
    - **[`database-patterns/`](20--project-architecture-patterns/database-patterns/)**
      - [`factories-seeders.md`](20--project-architecture-patterns/database-patterns/factories-seeders.md)
      - [`memberships.md`](20--project-architecture-patterns/database-patterns/memberships.md)
      - [`migrations.md`](20--project-architecture-patterns/database-patterns/migrations.md)
      - [`README.md`](20--project-architecture-patterns/database-patterns/README.md)
      - [`soft-deletes.md`](20--project-architecture-patterns/database-patterns/soft-deletes.md)
    - **[`design-patterns/`](20--project-architecture-patterns/design-patterns/)**
      - [`README.md`](20--project-architecture-patterns/design-patterns/README.md)
    - **[`frontend-patterns/`](20--project-architecture-patterns/frontend-patterns/)**
      - **[`global-components/`](20--project-architecture-patterns/frontend-patterns/global-components/)**
        - [`AdvancedUI.md`](20--project-architecture-patterns/frontend-patterns/global-components/AdvancedUI.md)
        - [`AppModal.md`](20--project-architecture-patterns/frontend-patterns/global-components/AppModal.md)
        - [`AppShell.md`](20--project-architecture-patterns/frontend-patterns/global-components/AppShell.md)
        - [`CalendarComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/CalendarComponents.md)
        - [`Card.md`](20--project-architecture-patterns/frontend-patterns/global-components/Card.md)
        - [`ChartComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/ChartComponents.md)
        - [`ComplexFields.md`](20--project-architecture-patterns/frontend-patterns/global-components/ComplexFields.md)
        - [`DomainComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/DomainComponents.md)
        - [`FeedbackComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/FeedbackComponents.md)
        - [`FieldInput.md`](20--project-architecture-patterns/frontend-patterns/global-components/FieldInput.md)
        - [`FieldSelect.md`](20--project-architecture-patterns/frontend-patterns/global-components/FieldSelect.md)
        - [`FieldUpload.md`](20--project-architecture-patterns/frontend-patterns/global-components/FieldUpload.md)
        - [`GlobalButton.md`](20--project-architecture-patterns/frontend-patterns/global-components/GlobalButton.md)
        - [`LayoutComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/LayoutComponents.md)
        - [`ListComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/ListComponents.md)
        - [`PageTemplates.md`](20--project-architecture-patterns/frontend-patterns/global-components/PageTemplates.md)
        - [`README.md`](20--project-architecture-patterns/frontend-patterns/global-components/README.md)
        - [`SpecializedButtons.md`](20--project-architecture-patterns/frontend-patterns/global-components/SpecializedButtons.md)
        - [`SpecializedSelects.md`](20--project-architecture-patterns/frontend-patterns/global-components/SpecializedSelects.md)
        - [`UtilityComponents.md`](20--project-architecture-patterns/frontend-patterns/global-components/UtilityComponents.md)
      - **[`pages/`](20--project-architecture-patterns/frontend-patterns/pages/)**
        - [`README.md`](20--project-architecture-patterns/frontend-patterns/pages/README.md)
        - [`users-page.md`](20--project-architecture-patterns/frontend-patterns/pages/users-page.md)
      - [`ai-ui-guidelines.md`](20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md)
      - [`catalog-pattern.md`](20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)
      - [`componentes-reutilizaveis.md`](20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)
      - [`estrutura-modulos.md`](20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)
      - [`frontend-libraries.md`](20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)
      - [`http-client.md`](20--project-architecture-patterns/frontend-patterns/http-client.md)
      - [`interaction-flow.md`](20--project-architecture-patterns/frontend-patterns/interaction-flow.md)
      - [`README.md`](20--project-architecture-patterns/frontend-patterns/README.md)
      - [`tanstack-query.md`](20--project-architecture-patterns/frontend-patterns/tanstack-query.md)
    - **[`tests-patterns/`](20--project-architecture-patterns/tests-patterns/)**
      - **[`tests/`](20--project-architecture-patterns/tests-patterns/tests/)**
        - **[`phpunit/`](20--project-architecture-patterns/tests-patterns/tests/phpunit/)**
        - [`phpunit-UserControllerCreateTest.md`](20--project-architecture-patterns/tests-patterns/tests/phpunit-UserControllerCreateTest.md)
        - [`phpunit-UsersListTest.md`](20--project-architecture-patterns/tests-patterns/tests/phpunit-UsersListTest.md)
        - [`playwright-UsersPage.md`](20--project-architecture-patterns/tests-patterns/tests/playwright-UsersPage.md)
        - [`README.md`](20--project-architecture-patterns/tests-patterns/tests/README.md)
        - [`vitest-ListUsers.spec.md`](20--project-architecture-patterns/tests-patterns/tests/vitest-ListUsers.spec.md)
      - [`backend-test-patterns.md`](20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)
      - [`frontend-test-patterns.md`](20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)
      - [`playwright-examples.md`](20--project-architecture-patterns/tests-patterns/playwright-examples.md)
      - [`playwright-selectors.md`](20--project-architecture-patterns/tests-patterns/playwright-selectors.md)
      - [`playwright.md`](20--project-architecture-patterns/tests-patterns/playwright.md)
      - [`README.md`](20--project-architecture-patterns/tests-patterns/README.md)
      - [`services-coverage-plan.md`](20--project-architecture-patterns/tests-patterns/services-coverage-plan.md)
      - [`services-coverage-summary.md`](20--project-architecture-patterns/tests-patterns/services-coverage-summary.md)
    - [`README.md`](20--project-architecture-patterns/README.md)
  - **[`40--entities/`](40--entities/)**
    - **[`entities/`](40--entities/entities/)**
      - [`anamnesis_question.entity.md`](40--entities/entities/anamnesis_question.entity.md)
      - [`anamnesis.entity.md`](40--entities/entities/anamnesis.entity.md)
      - [`api_key.entity.md`](40--entities/entities/api_key.entity.md)
      - [`appointment_integration.entity.md`](40--entities/entities/appointment_integration.entity.md)
      - [`appointment.entity.md`](40--entities/entities/appointment.entity.md)
      - [`business_unit_hour.entity.md`](40--entities/entities/business_unit_hour.entity.md)
      - [`business_unit.entity.md`](40--entities/entities/business_unit.entity.md)
      - [`business.entity.md`](40--entities/entities/business.entity.md)
      - [`calendar_integration.entity.md`](40--entities/entities/calendar_integration.entity.md)
      - [`doc.entity.md`](40--entities/entities/doc.entity.md)
      - [`lookup.entity.md`](40--entities/entities/lookup.entity.md)
      - [`market_vertical.entity.md`](40--entities/entities/market_vertical.entity.md)
      - [`membership.entity.md`](40--entities/entities/membership.entity.md)
      - [`module.entity.md`](40--entities/entities/module.entity.md)
      - [`notification.entity.md`](40--entities/entities/notification.entity.md)
      - [`patient_feedback.entity.md`](40--entities/entities/patient_feedback.entity.md)
      - [`patient.entity.md`](40--entities/entities/patient.entity.md)
      - [`permission.entity.md`](40--entities/entities/permission.entity.md)
      - [`plan.entity.md`](40--entities/entities/plan.entity.md)
      - [`professional_service.entity.md`](40--entities/entities/professional_service.entity.md)
      - [`README.md`](40--entities/entities/README.md)
      - [`role.entity.md`](40--entities/entities/role.entity.md)
      - [`sale_item.entity.md`](40--entities/entities/sale_item.entity.md)
      - [`sale.entity.md`](40--entities/entities/sale.entity.md)
      - [`schedule_override.entity.md`](40--entities/entities/schedule_override.entity.md)
      - [`service_category.entity.md`](40--entities/entities/service_category.entity.md)
      - [`service_package.entity.md`](40--entities/entities/service_package.entity.md)
      - [`service.entity.md`](40--entities/entities/service.entity.md)
      - [`system_notification.entity.md`](40--entities/entities/system_notification.entity.md)
      - [`taxonomy.entity.md`](40--entities/entities/taxonomy.entity.md)
      - [`transaction.entity.md`](40--entities/entities/transaction.entity.md)
      - [`user_changelog_view.entity.md`](40--entities/entities/user_changelog_view.entity.md)
      - [`user_professional.entity.md`](40--entities/entities/user_professional.entity.md)
      - [`users.entity.md`](40--entities/entities/users.entity.md)
      - [`work_schedule.entity.md`](40--entities/entities/work_schedule.entity.md)
    - [`11--new-entity-guide.md`](40--entities/11--new-entity-guide.md)
    - [`22--entity-page-list.md`](40--entities/22--entity-page-list.md)
    - [`README.md`](40--entities/README.md)
  - **[`41--ia/`](41--ia/)**
    - [`README.md`](41--ia/README.md)
  - **[`50--devops/`](50--devops/)**
    - [`README.md`](50--devops/README.md)
    - [`render-blueprint.md`](50--devops/render-blueprint.md)
  - **[`50--testing/`](50--testing/)**
    - [`30--test-optimizations.md`](50--testing/30--test-optimizations.md)
    - [`README.md`](50--testing/README.md)
  - **[`60--known-errors/`](60--known-errors/)**
    - [`00-protocolo-erros-conhecidos.md`](60--known-errors/00-protocolo-erros-conhecidos.md)
    - [`README.md`](60--known-errors/README.md)
  - **[`80--backlog/`](80--backlog/)**
    - [`README.md`](80--backlog/README.md)
  - [`00--database-migration.md`](00--database-migration.md)
  - [`00--lookups.md`](00--lookups.md)
  - [`00--nomenclatura.md`](00--nomenclatura.md)
  - [`i18n.md`](i18n.md)
  - [`README.md`](README.md)
<!-- ------------------------------------ [AI-DOC-SMART] AUTO-GENERATED SECTION END ------------------------------------ -->
