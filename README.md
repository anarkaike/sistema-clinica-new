<div align="center">

# 🏥 Alpha Clinic
### Sistema de Gestão de Clínicas SaaS Multi-Tenant

<p align="center">
  <img src="https://via.placeholder.com/1200x600.png?text=Alpha+Clinic+Dashboard+Preview" alt="Alpha Clinic Dashboard" width="100%" style="border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
</p>

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![PHP](https://img.shields.io/badge/PHP-8.2-777BB3?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![Inertia](https://img.shields.io/badge/Inertia-2.0-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](https://inertiajs.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<br>

**[⚡ Início Rápido](#-início-rápido) • [🏗️ Arquitetura](#️-arquitetura-e-padrões) • [📦 Módulos](#-funcionalidades-e-módulos) • [🧪 Testes](#-estratégia-de-testes) • [📚 Documentação](#-mapa-da-documentação)**

</div>

---

## 👋 Visão Geral e Propósito

O **Alpha Clinic** não é apenas um sistema de gestão; é uma **implementação de referência técnica** para arquiteturas SaaS modernas. Ele foi projetado para resolver o desafio de escalar aplicações multi-tenant mantendo a base de código limpa, testável e modular.

Diferente de monolitos tradicionais, o Alpha Clinic adota uma abordagem **Modular Monolith** no frontend e **Service-Oriented** no backend, permitindo que equipes cresçam sem colidir constantemente no mesmo código.

### 🎯 Diferenciais Técnicos
- **Single Database Multi-Tenancy**: Isolamento lógico robusto sem a complexidade de múltiplos bancos de dados.
- **Offline-First Readiness**: Arquitetura de "Sync Endpoints" preparada para sincronização futura com dispositivos móveis.
- **AI-Driven Development**: O projeto já nasce integrado com ferramentas de LLM para análise de logs e auto-correção de erros (via Laravel Boost/MCP).
- **Domain-Driven Frontend**: O frontend Vue.js não é apenas uma "view", mas possui camadas de domínio, dados e UI separadas por funcionalidade.

---

## 🛠️ Stack Tecnológica

Uma seleção curada de ferramentas de ponta para 2025.

| Categoria | Tecnologia | Versão | Propósito |
| :--- | :--- | :--- | :--- |
| **Backend** | **Laravel** | `12.0` | Framework core. |
| | **PHP** | `8.2` | Linguagem base com strict typing. |
| | **Laravel Sanctum** | `4.2` | Autenticação SPA e API Tokens. |
| | **Laravel Orion** | `2.23` | Criação rápida de APIs REST completas. |
| | **MailerSend** | `2.12` | Gateway transacional de e-mails. |
| **Frontend** | **Vue.js** | `3.5` | Framework reativo (Composition API). |
| | **Inertia.js** | `2.0` | Monolito moderno (sem API REST complexa para views). |
| | **Tailwind CSS** | `4.0` | Estilização utility-first (nova engine). |
| | **Ant Design Vue** | `4.2` | Biblioteca de componentes UI Enterprise. |
| | **Pinia** | `3.0` | Gerenciamento de estado global. |
| | **TanStack Query** | `5.0` | Gerenciamento de estado de servidor (caching). |
| **Dados** | **PostgreSQL** | `14+` | Banco de dados relacional. |
| | **Redis** | `7.0` | Cache e Filas (recomendado para prod). |
| **QA** | **Playwright** | `1.57` | Testes End-to-End (E2E). |
| | **Vitest** | `4.0` | Testes Unitários de Componentes Frontend. |
| | **PHPUnit** | `11.5` | Testes Unitários e de Feature Backend. |

---

## 🏗️ Arquitetura e Padrões

### 🔄 Ciclo de Vida da Requisição (Backend)

O backend segue uma arquitetura em camadas estrita para evitar "Controllers Gordos".

1.  **Request**: Chega via HTTP.
2.  **Middleware (`TenantContext`)**: Intercepta a requisição, identifica o `business_id` (via Header ou Sessão) e injeta no contexto global.
3.  **FormRequest**: Valida os dados de entrada antes de atingir o controlador.
4.  **Controller**: Apenas orquestra. Recebe dados validados e chama o Serviço.
5.  **Service Layer**: Contém a regra de negócio real (ex: "Não pode agendar se médico estiver de férias").
6.  **Repository (Opcional)**: Abstrai queries complexas do Eloquent.
7.  **Model**: Entidade do banco, protegida por **Global Scopes** de Tenant.
8.  **API Resource**: Transforma o Model em JSON, removendo campos sensíveis.

### 🎨 Estrutura de Módulos (Frontend)

O frontend Vue.js organiza-se por **Domínio** (DDD), não por tipo de arquivo.

```mermaid
graph TD
    M[Module: Appointments] --> Data[Data Layer]
    M --> Domain[Domain Layer]
    M --> UI[UI Layer]
    M --> Catalog[Catalog Layer]
    
    Data --> API[api.ts: Axios Calls]
    Data --> Keys[keys.ts: Query Keys]
    
    Domain --> Models[model.ts: Interfaces]
    Domain --> Validation[validation.ts: Zod Schemas]
    
    Catalog --> Store[store.ts: Pinia]
    Catalog --> Selectors[selectors.ts: Computed Logic]
    
    UI --> Components[Vue Components]
```

*   **Data**: Comunicação pura com API.
*   **Domain**: Tipos TypeScript e validações Zod agnósticas de framework.
*   **Catalog**: Estado global daquela entidade (lista cacheada).
*   **UI**: Componentes visuais que consomem o Catalog.

---

## 📦 Funcionalidades e Módulos

O sistema é dividido em módulos funcionais isolados:

### 🏥 Core & Administração
*   **Auth**: Login, Registro, Recuperação de Senha, Contexto de Sessão, Envio de convite.
*   **Businesses**: Gestão da Clínica (Tenant), Configurações.
*   **Business Units**: Gestão de Filiais/Unidades de atendimento.
*   **Roles & Permissions**: Controle de acesso granular (ACL).
*   **API Keys**: Gestão de chaves para integrações externas.

### 📅 Operação Clínica
*   **Appointments**: Agendamento, Status (Confirmado, Cancelado), Reagendamento.
*   **Patients**: Prontuário, Dados Pessoais, Histórico.
*   **Professionals**: Médicos, Dentistas, Terapeutas (vinculados a Users).
*   **Business Unit Hours**: Configuração de horários de funcionamento por unidade.


### 💰 Financeiro & Vendas
*   **Sales**: Venda de serviços, orçamentos.
*   **Sale Items**: Itens individuais de uma venda.
*   **Services**: Catálogo de procedimentos e consultas com preços.
*   **Service Categories**: Organização taxonômica dos serviços.

### ⚙️ Configurações & Auxiliares
*   **Market Verticals**: Segmentação de mercado da clínica (Odonto, Médica, Estética).
*   **Lookups**: Tabelas auxiliares do sistema.
*   **Docs**: Gestão de documentos e templates.

---

## 🔐 Segurança e Multi-Tenancy

A segurança é garantida em três níveis de profundidade:

1.  **Nível de Rota (Middleware)**:
    *   O `TenantRequestContext` garante que toda requisição tenha um `business_id` válido associado.
    *   Tentativas de acesso cruzado (Cross-Tenant) são bloqueadas na raiz.

2.  **Nível de Aplicação (Policies)**:
    *   Laravel Policies (`EnforcesTenantOwnership`) verificam se o recurso solicitado (ex: Paciente ID 50) pertence ao Business ID atual.

3.  **Nível de Banco de Dados (Global Scopes)**:
    *   A Trait `TenantOwned` aplica automaticamente `where('business_id', $currentId)` em todas as queries Eloquent.
    *   Isso previne vazamento de dados mesmo se o desenvolvedor esquecer de filtrar manualmente.

---

## 🧪 Estratégia de Testes

Não aceitamos código sem testes. Nossa pirâmide de testes é:

1.  **Testes Unitários Backend (PHPUnit)**: Para Services e Helpers isolados.
    *   *Comando*: `php artisan test --filter=NomeDoTeste`
2.  **Testes Unitários Frontend (Vitest)**: Para componentes Vue, Stores e Hooks.
    *   *Comando*: `npm run test`
    *   *Ferramentas*: Vue Test Utils, MSW (Mock Service Worker).
3.  **Testes de Integração Backend (PHPUnit)**: Para Controllers e fluxos de API (`tests/Feature` e `tests/Integration`).
    *   *Foco*: Garantir que o JSON retornado está correto e o banco foi alterado.
4.  **Testes E2E (Playwright)**: Para fluxos críticos do usuário no navegador.
    *   *Cenários*: "Agendar consulta", "Fazer Login", "Criar Paciente".
    *   *Comando*: `npm run test:e2e`

> 💡 **Dica**: Use o diretório `tests/playwright/changelog` para criar testes de reprodução de bugs antes de corrigi-los.

---

## 🚀 Guia de Desenvolvimento

Para garantir consistência e qualidade, todo novo módulo deve implementar as camadas listadas abaixo. Consulte o [Guia Completo de Nova Entidade](docs/40--tech-manual/40--entities/11--new-entity-guide.md) para detalhes técnicos.

### 🐘 Backend (Laravel)

| Camada | Arquivo/Path | Status | Descrição |
| :--- | :--- | :--- | :--- |
| **Migration** | `database/migrations/xxx_create_table.php` | 🔴 **Obrigatório** | Schema com `business_id` (FK), SoftDeletes e Índices. |
| **Model** | `app/Models/Entity.php` | 🔴 **Obrigatório** | Eloquent com `TenantOwned` e `SoftDeletes`. |
| **FormRequest** | `app/Http/Requests/EntityStoreRequest.php` | 🔴 **Obrigatório** | Validação e autorização (`authorize()`). |
| **Policy** | `app/Policies/EntityPolicy.php` | 🔴 **Obrigatório** | ACL (view, create, update, delete, restore). |
| **Resource** | `app/Http/Resources/EntityResource.php` | 🔴 **Obrigatório** | Transformação JSON canônica (sem campos sensíveis). |
| **Controller** | `app/Http/Controllers/EntityController.php` | 🔴 **Obrigatório** | Orquestração CRUD usando `TenantContext`. |
| **Route** | `routes/api.php` | 🔴 **Obrigatório** | Endpoints versionados (`v1`) e protegidos (`auth:sanctum`). |
| **Factory** | `database/factories/EntityFactory.php` | 🔴 **Obrigatório** | Geração de dados dummy coerentes com Tenant. |
| **Seeder** | `database/seeders/EntitySeeder.php` | 🔴 **Obrigatório** | População inicial para dev/staging. |
| **Feature Test** | `tests/Feature/Api/EntityTest.php` | 🔴 **Obrigatório** | Testes de integração de API e Banco. |
| **Service** | `app/Services/EntityService.php` | 🟡 **Opcional** | Regras de negócio complexas (se Controller engordar). |
| **Observer** | `app/Observers/EntityObserver.php` | 🟡 **Opcional** | Side-effects (logs, disparos de eventos). |

### 🎨 Frontend (Vue.js + DDD)

| Camada | Arquivo/Path | Status | Descrição |
| :--- | :--- | :--- | :--- |
| **API Client** | `modules/<entity>/api.ts` | 🔴 **Obrigatório** | Funções Axios (`list`, `create`, `syncDelta`). |
| **Queries** | `modules/<entity>/queries.ts` | 🔴 **Obrigatório** | Hooks TanStack Query (`useList`, `useCreate`). |
| **Model/Type** | `modules/<entity>/models.ts` | 🔴 **Obrigatório** | Interfaces TypeScript estritas. |
| **Validation** | `modules/<entity>/validation.ts` | 🔴 **Obrigatório** | Schemas Zod para forms e validação de domínio. |
| **Store** | `modules/<entity>/catalog/store.ts` | 🔴 **Obrigatório** | Pinia Store para catálogo normalizado. |
| **Selectors** | `modules/<entity>/catalog/selectors.ts` | 🔴 **Obrigatório** | Lógica de seleção e computed properties. |
| **UI List** | `modules/<entity>/ui/ListEntity.vue` | 🔴 **Obrigatório** | Componente de listagem isolado. |
| **UI Form** | `modules/<entity>/ui/EntityForm.vue` | 🔴 **Obrigatório** | Componente de formulário reutilizável. |
| **Page Index** | `Pages/<Entity>/Index.vue` | 🔴 **Obrigatório** | Usa `EntityIndexPage` (Layout Padrão). |
| **Page Actions** | `Pages/<Entity>/Create.vue` | 🔴 **Obrigatório** | Usa `EntityFormPage` (Layout Padrão). |
| **Unit Test** | `modules/<entity>/__tests__/*.test.ts` | 🔴 **Obrigatório** | Testes de componentes e lógica de domínio. |

### Convenções de Código
*   **PHP**: Strict types (`declare(strict_types=1);`). PSR-12.
*   **Vue**: Composition API com `<script setup lang="ts">`.
*   **CSS**: Tailwind v4 apenas. Evite CSS customizado (`.css`) a menos que estritamente necessário.
*   **i18n**: Nunca use strings hardcoded. Use `{{ $t('module.key') }}`.

---

## 📚 Mapa da Documentação

Para aprofundamento, consulte os manuais específicos organizados por área:

### 📘 [Tech Manual](docs/40--tech-manual/README.md)
A "bíblia" técnica. Detalhes profundos de implementação e padrões.
- **[Nomenclatura](docs/40--tech-manual/00--nomenclatura.md)**: Convenções de nomes para arquivos, classes e variáveis.
- **[Internacionalização (i18n)](docs/40--tech-manual/i18n.md)**: Padrões de tradução e localização.
- **[Entidades](docs/40--tech-manual/40--entities/README.md)**: Documentação específica de cada entidade de negócio.

### 🐘 [Backend Patterns](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)
Arquitetura Laravel, Services e Eloquent.
- **[Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Segurança e isolamento de dados por clínica.
- **[Services](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**: Camada de regras de negócio.
- **[Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)**: Camada de orquestração HTTP.
- **[Resources](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/resources.md)**: Transformação e serialização de dados (API).
- **[Authorization](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)**: Policies, Gates e controle de acesso.
- **[Sync Endpoints](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**: Padrões para sincronização offline-first.
- **[Error Handling](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)**: Padronização de erros e exceções.

### 🎨 [Frontend Patterns](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)
Vue.js, Pinia, Inertia e padrões de UI.
- **[Estrutura de Módulos](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**: Arquitetura DDD no frontend (Data/Domain/Catalog/UI).
- **[Catalog Pattern](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)**: Gerenciamento de estado global normalizado (Pinia).
- **[TanStack Query](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)**: Caching e Server State.
- **[HTTP Client](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md)**: Configuração do Axios e Interceptors.
- **[Componentes Reutilizáveis](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)**: Biblioteca de componentes UI.

### 💾 [Database Schema](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/README.md)
Modelagem de dados e persistência.
- **[Memberships](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)**: Relação complexa Usuário <-> Negócio (Tenant).
- **[Migrations](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)**: Padrões para criação de tabelas e índices.
- **[Soft Deletes](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/soft-deletes.md)**: Estratégia de exclusão lógica.
- **[Factories & Seeders](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)**: Geração de dados de teste.

### 🧪 [Testing Strategy](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)
Garantia de qualidade e testes automatizados.
- **[Backend Tests](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)**: Padrões para PHPUnit/Pest.
- **[Frontend Tests](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)**: Padrões para Vitest.
- **[E2E (Playwright)](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md)**: Testes de ponta a ponta.

### 👥 [User Manual](docs/30--user-manual/README.md)
Guias para operação do sistema.
- **[Getting Started](docs/30--user-manual/00--getting-started.md)**: Primeiros passos no sistema.
- **[Fluxos de Uso](docs/30--user-manual/33--flows/README.md)**: Navegação pelos fluxos principais.

### 🚀 [DevOps](docs/40--tech-manual/50--devops/README.md)
Infraestrutura e Deploy.
- **[Render Blueprint](docs/40--tech-manual/50--devops/render-blueprint.md)**: Configuração de deploy no Render.com.

---

## 🧪 Ambiente Demo (Credenciais)

O comando `php artisan db:seed` cria um cenário completo.

| Papel | E-mail | Senha | Acesso |
| :--- | :--- | :--- | :--- |
| **Dono (Admin)** | `admin@alphaclinic.com` | `password` | Total + Configurações |
| **Profissional** | `dr.house@alphaclinic.com` | `password` | Agenda + Prontuários |
| **Recepção** | `recepcao@alphaclinic.com` | `password` | Agenda + Pacientes |

---

## ❓ FAQ (Perguntas Frequentes)

**P: Onde configuro o nome da minha clínica?**
R: No menu "Configurações > Minha Clínica" (requer permissão de Admin).

**P: Como adiciono um novo usuário?**
R: Envie um convite por e-mail via "Equipe > Convidar Membro". O usuário receberá um link mágico.

**P: O sistema funciona offline?**
R: Parcialmente. A arquitetura suporta, mas o frontend PWA ainda está em desenvolvimento (Roadmap 2025).

---

<div align="center">
  <sub>Alpha Clinic System © 2024-2025 • Documentação Interna Confidencial</sub>
</div>
