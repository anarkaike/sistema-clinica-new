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
*   **[Integrações Externas](50--integrations/README.md)**: Provedores de terceiros (pagamentos, webhooks).
*   **[Erros Conhecidos](60--known-errors/README.md)**: Se deu ruim, olhe aqui antes de chorar.

> 🔗 **Veja também**:
> *   **[Tech Stack](../55--tech-stack/README.md)**: Lista de tecnologias e versões.
> *   **Fila viva de tasks**: execute `npm run ai:tasks:view -- --status in-dev` (ou `/go-task`) para consultar o SSoT localizado em `.ai-workspace/tasks/`. O arquivo privado `README.md` é acessado automaticamente pelos scripts; não abra manualmente.

---

## 🗺️ Mapa de Navegação Rápida

| Documento | Descrição | Status |
| :--- | :--- | :--- |
| **[Migração de DB](00--database-migration.md)** | Estratégia de migração do legado. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Lookups](00--lookups.md)** | Tabelas auxiliares e cache. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Templates](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/README.md)** | Modelos padrão (pacote `ai-agent-ide-context-sync`). | ![Status](https://img.shields.io/badge/Status-Active-success) |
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

### [`50--integrations`](50--integrations/) (Integrações Externas)
Conexões com provedores de terceiros (pagamentos, webhooks).
*   **[Mercado Pago](50--integrations/mercadopago.md)**: Gateway de pagamento multi-tenant.

> 🔗 **Veja também**:
> *   **[BusinessIntegration](40--entities/entities/business_integration.entity.md)**: Credenciais por tenant.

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
