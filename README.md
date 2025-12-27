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

O **Alpha Clinic** é um sistema de gestão SaaS (Software as a Service) multi-tenant projetado para escalar horizontalmente desenvolvido com Laravel + VueJS. A arquitetura resolve problemas comuns de isolamento de dados e manutenção de código em aplicações de grande porte.

O propósito central do projeto é servir como uma **Implementação de Referência** para arquiteturas Laravel modernas, demonstrando como desacoplar regras de negócio (Backend Service Layer) da interface de usuário (Frontend Modular Monolith). O sistema suporta múltiplas clínicas (Tenants) em uma única base de dados, utilizando isolamento lógico rigorosode três níveis. As clínicas podem gerenciar filiais.

---

## 🎯 Diferenciais Técnicos

Abaixo listamos as decisões arquiteturais que diferenciam este projeto de um CRUD padrão.

### Backend & Core
*   **Single Database Multi-Tenancy**: Isolamento de dados via `Global Scopes` e `TenantContext` middleware, eliminando a sobrecarga de gerenciar múltiplos bancos de dados.
*   **Service-Oriented Architecture (SOA)**: Controllers magros que delegam lógica para Services, facilitando testes unitários e reutilização (ex: API vs Web).
*   **Strict Typing & DTOs**: Uso intensivo de PHP 8.2 features, Data Transfer Objects e Enums para garantir integridade de dados entre camadas.
*   **Orion API**: Implementação de APIs RESTful completas com filtragem avançada, sorting e includes via `tailflow/laravel-orion`, reduzindo boilerplate.
*   **Transactional Emails**: Integração com `MailerSend` para alta entregabilidade de notificações transacionais.
*   **Cloud Storage Ready**: Configurado com `Flysystem S3` para escalabilidade de armazenamento de arquivos (prontuários, exames).

### Frontend & UX
*   **Modular Monolith Frontend**: Vue.js organizado por domínios (DDD), onde cada módulo possui suas próprias camadas de UI, Dados e Estado.
*   **Offline-First Readiness**: Protocolo de "Sync Endpoints" desenhado para suportar futura sincronização com aplicativos móveis em ambientes instáveis.
*   **State Management Normalizado**: Padrão "Catalog" com Pinia, evitando duplicação de entidades na memória e inconsistências de UI.
*   **Type-Safe Forms**: Validação robusta com `Zod` e `Vee-Validate` integrada aos tipos TypeScript gerados do backend.
*   **Componentes Enterprise**: Wrappers customizados sobre `Ant Design Vue` para padronização visual e comportamental.

### DevOps & Qualidade
*   **AI-Driven Development**: Integração nativa com LLMs para análise de logs e auto-correção (Laravel Boost/MCP).
*   **Test Pyramid Strategy**: Cobertura abrangente com Unitários (PHPUnit/Vitest), Integração e E2E (Playwright).
*   **Dockerized Environment**: Ambiente de desenvolvimento padronizado via Laravel Sail/Docker.

---

## 🛠️ Stack Tecnológica

Ferramentas selecionadas para garantir performance, tipagem estática e manutenibilidade.

| Categoria | Tecnologia | Versão | Propósito |
| :--- | :--- | :--- | :--- |
| **Backend** | **Laravel** | `12.0` | Framework core. |
| | **PHP** | `8.2` | Linguagem base com strict typing. |
| | **Laravel Sanctum** | `4.2` | Autenticação SPA e API Tokens. |
| | **Laravel Orion** | `2.23` | APIs RESTful rápidas e padronizadas. |
| | **MailerSend** | `2.12` | Gateway transacional de e-mails. |
| | **Flysystem S3** | `3.0` | Abstração de armazenamento em nuvem. |
| **Frontend** | **Vue.js** | `3.5` | Framework reativo (Composition API). |
| | **TypeScript** | `5.6` | Superset tipado para JavaScript (Strict). |
| | **Inertia.js** | `2.0` | Monolito moderno (SPA sem complexidade de API). |
| | **Tailwind CSS** | `4.0` | Estilização utility-first (nova engine). |
| | **Ant Design Vue** | `4.2` | Biblioteca de componentes UI Enterprise. |
| | **Pinia** | `3.0` | Gerenciamento de estado global. |
| | **TanStack Query** | `5.0` | Gerenciamento de estado de servidor (caching). |
| | **Vee-Validate + Zod** | `4.15` | Validação de formulários e schemas. |
| | **ApexCharts** | `3.0` | Dashboards e visualização de dados. |
| | **FullCalendar** | `6.1` | Gestão complexa de agendas e eventos. |
| | **Day.js** | `1.11` | Manipulação leve de datas e timezones. |
| **Dados** | **PostgreSQL** | `14+` | Banco de dados relacional. |
| | **Redis** | `7.0` | Cache e Filas (recomendado para prod). |
| **QA** | **Playwright** | `1.57` | Testes End-to-End (E2E). |
| | **Vitest** | `4.0` | Testes Unitários de Componentes Frontend. |
| | **PHPUnit** | `11.5` | Testes Unitários e de Feature Backend. |

---

## 🏗️ Arquitetura e Padrões

### 🔄 Ciclo de Vida da Requisição (End-to-End)

O fluxo de dados é bidirecional e estritamente tipado, garantindo integridade desde o clique do usuário até a persistência no banco.

#### Frontend (Origem)
1.  **Interaction**: Usuário interage com o Componente Vue (ex: `<AppointmentForm>`).
2.  **Validation (Client-Side)**: `Zod` valida o schema do formulário em tempo real (UX imediata).
3.  **Store/Action**: O componente dispara uma ação na `Pinia Store` ou `TanStack Query Mutation`.
4.  **HTTP Client**: Axios intercepta a requisição, anexa o Token Bearer e o `X-Localization`.

#### Backend (Processamento)
5.  **Middleware (`TenantContext`)**: Intercepta a requisição, identifica o `business_id` (via Header ou Sessão) e injeta no contexto global.
6.  **FormRequest**: Valida os dados de entrada novamente (Segurança/Regra de Negócio).
7.  **Controller**: Apenas orquestra. Recebe dados validados e chama o Serviço.
8.  **Service Layer**: Contém a regra de negócio real (ex: "Não pode agendar se médico estiver de férias").
9.  **Repository/Model**: Acesso ao banco protegido por **Global Scopes** de Tenant (`TenantOwned`).
10. **API Resource**: Transforma o Model em JSON, removendo campos sensíveis.

#### Frontend (Retorno)
11. **Reactivity**: A resposta atualiza o Cache do `TanStack Query`, refletindo instantaneamente na UI sem reload.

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
*   **Data Layer (`data/`)**:
    *   **API**: Gerado via `createEntityApi`, lida com CRUD e normalização de dados.
    *   **Queries**: Hooks do TanStack Query (`useList`, `useById`) gerados via `entityQueriesFactory`.
    *   **Lookups**: Dicionários estáticos ou dinâmicos para preenchimento de selects.
*   **Domain Layer (`domain/`)**:
    *   **Models**: Interfaces TypeScript puras que espelham o backend.
    *   **Validation**: Schemas `Zod` para validação de formulários.
*   **Catalog Layer (`catalog/`)**:
    *   **Store**: Estado global normalizado (Pinia) para evitar prop drilling.
    *   **Selectors**: Lógica de seleção e filtros reusáveis sobre o estado.
*   **UI Layer (`ui/`)**:
    *   **Components**: Componentes "burros" que recebem dados via props ou consomem Hooks.

#### Camadas Globais (Core)
*   **Service HTTP (`services/http.ts`)**:
    *   **Interceptors**: Gerenciamento automático de ETag (Cache) e Tokens.
    *   **Retry Logic**: Re-tentativa automática em falhas de rede (429, 503).
*   **Factories (`common/`)**:
    *   **EntityFactory**: Reduz boilerplate gerando métodos padrão de API e Queries.
    *   **FiltersRegistry**: Sistema dinâmico de filtros globais.

---

## 📦 Funcionalidades e Módulos

O sistema é dividido em módulos funcionais isolados, cobrindo 100% das operações de uma clínica moderna e garantindo cobertura total das entidades do sistema.

### 🏥 Core & Administração (SaaS)
*   **Businesses (Tenants)**: Gestão da Clínica, Configurações de Marca, Fuso Horário e Localização (`Business`).
*   **Business Units**: Gestão de Filiais/Unidades de atendimento físicas (`BusinessUnit`, `BusinessUnitHour`).
*   **Market Verticals**: Segmentação de nicho da clínica (ex: Dental, Psicologia) para personalização (`MarketVertical`).
*   **Plans & Subscription**: Gestão de Planos SaaS, Limites e Ciclos de Cobrança (`Plan`, `PlanTranslation`).
*   **Modules Management**: Ativação/Desativação de módulos de sistema (Feature Toggles) (`Module`, `PlanModule`).

### 🔐 Acesso & Segurança
*   **Auth & Session**: Login, Registro, Recuperação, Token de Acesso Pessoal e Sessão (`User`, `PersonalAccessToken`, `Session`).
*   **Roles & Permissions**: Controle de acesso granular (RBAC) e Matriz de Permissões (`Role`, `Permission`, `RolePermission`).
*   **Memberships**: Vínculo entre Usuário e Clínica com controle de status e papéis (`Membership`).
*   **API Keys**: Gestão de chaves de API para integrações externas e webhooks (`ApiKey`).

### 📅 Operação Clínica & Agenda
*   **Appointments**: Agendamento, Status (Confirmado, Cancelado, Atendido) e Reagendamento (`Appointment`).
*   **Integrations**: Sincronização com calendários externos como Google/Outlook (`AppointmentIntegration`, `CalendarIntegration`).
*   **Patients**: Prontuário Eletrônico (PEP), Dados Demográficos e Vínculos (`UserPatient`).
*   **Anamnesis**: Fichas de Anamnese dinâmicas com perguntas e respostas (`AnamnesisQuestion`, `AnamnesisAnswer`).
*   **Professionals**: Cadastro de Corpo Clínico e gestão de profissionais (`UserProfessional`).
*   **Work Schedules**: Escalas de trabalho, turnos e bloqueios de agenda (`UserWorkSchedule`, `ScheduleOverride`).
*   **Feedback (NPS)**: Coleta de avaliação e feedback de pacientes pós-consulta (`PatientFeedback`).

### 💰 Financeiro & Vendas
*   **Sales & Budgets**: Criação de Orçamentos, Vendas e Pedidos (`Sale`, `SaleItem`).
*   **Transactions**: Controle de Pagamentos, Estornos, Fluxo de Caixa (`Transaction`).
*   **Services**: Catálogo de procedimentos e serviços oferecidos (`Service`, `ServiceTranslation`).
*   **Service Packages**: Pacotes promocionais e tratamentos seriados (`ServicePackage`, `ServicePackageItem`).
*   **Taxonomies**: Categorias de Serviços e Classificações (`ServiceCategory`, `Taxonomy`).
*   **Professionals Services**: Vínculo de serviços habilitados por profissional (`ProfessionalService`).

### ⚙️ Configurações & Sistema
*   **Notifications**: Central de Notificações e Configurações de Preferência (`SystemNotification`, `NotificationSetting`).
*   **Docs & Templates**: Gestão de documentos, Termos e Modelos (`Doc`, `DocUser`).
*   **Lookups**: Tabelas auxiliares e Dicionários de Dados (`Lookup`).
*   **Auditing & Logs**: Logs de Auditoria, Rastreabilidade e Jobs (`UserChangelogView`, `Job`, `FailedJob`).
*   **Cache & Locks**: Gestão de Cache Distribuído e Concorrência (`Cache`, `CacheLock`).

---

## 🔐 Segurança e Multi-Tenancy

A segurança é garantida em três níveis de profundidade:

1.  **Nível de Rota (Middleware)**:
    *   O `TenantRequestContext` garante que toda requisição tenha um `business_id` válido associado.
    *   Tentativas de acesso cruzado (Cross-Tenant) são bloqueadas na raiz.

2.  **Nível de Aplicação (Policies & Permissions)**:
    *   Integração com `spatie/laravel-permission` (via adapter customizado) para controle granular de funcionalidades (ex: `appointments.create`).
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

## 🔑 Ambiente Demo (Credenciais)

Use as credenciais abaixo para explorar os diferentes perfis de acesso no ambiente local ou de staging.

| Role | E-mail | Senha | Acesso |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@demo.com` | `password` | Acesso total ao sistema e configurações globais. |
| **Clinic Owner** | `owner@demo.com` | `password` | Gestão completa de uma clínica (Tenant). |
| **Manager** | `manager@demo.com` | `password` | Gestão operacional (sem acesso a financeiro sensível). |
| **Doctor** | `doctor@demo.com` | `password` | Agenda, Prontuários e Anamneses. |
| **Receptionist** | `reception@demo.com` | `password` | Agendamento e cadastro de pacientes. |
| **Patient** | `patient@demo.com` | `password` | Visualização de agendamentos e histórico próprio. |

> **Nota**: A senha padrão para todos os usuários demo é `password`.

---

## ❓ FAQ (Perguntas Frequentes)

### Geral
1.  **O que é um Tenant?**
    R: É uma "Business" ou Clínica. Cada clínica tem seus dados isolados das outras.
2.  **Posso instalar em servidor compartilhado?**
    R: Sim, mas recomenda-se VPS (DigitalOcean/AWS) devido ao uso de filas e workers.
3.  **O sistema é compatível com LGPD/GDPR?**
    R: Sim, possui recursos de Soft Deletes, Logs de Auditoria e exportação de dados.
4.  **Existe aplicativo móvel?**
    R: Atualmente é um PWA (Progressive Web App) totalmente responsivo.
5.  **Como atualizo o sistema?**
    R: Via `git pull`, `composer install`, `php artisan migrate` e `npm run build`.

### Técnico
6.  **Por que Inertia.js e não API REST separada?**
    R: Para reduzir a complexidade de manter duas rotas, serializadores e estados duplicados. O Inertia oferece a experiência de SPA com a produtividade de Monolito.
7.  **O que é o `TenantContext`?**
    R: É um singleton que armazena o ID da clínica atual durante a requisição.
8.  **Como adiciono uma nova coluna no banco?**
    R: Crie uma migration padrão do Laravel. O sistema é banco único, então a alteração reflete para todos os tenants.
9.  **Posso usar UUIDs?**
    R: O sistema usa IDs incrementais por padrão para performance de indexação, mas suporta UUIDs se configurado.
10. **Onde ficam as regras de validação?**
    R: No Backend em `FormRequests` e no Frontend em schemas `Zod`.
11. **Como debugar erros em produção?**
    R: Os logs são salvos em `storage/logs`. Recomendamos usar o `laravel_boost.AiLogProcessor`.
12. **O que é o "Sync Endpoint"?**
    R: Um padrão de API que retorna apenas dados alterados desde a última sincronização (Delta Sync).

### Desenvolvimento
13. **Como crio um novo módulo?**
    R: Siga o guia em `docs/40--tech-manual/40--entities/11--new-entity-guide.md`.
14. **Preciso saber Vue.js avançado?**
    R: Conhecimentos de Composition API e Pinia são essenciais.
15. **Como rodo os testes apenas de um arquivo?**
    R: `php artisan test tests/Feature/MeuTeste.php` ou `npx vitest meu-componente`.
16. **O CSS não está aplicando, o que fazer?**
    R: Verifique se o `npm run dev` está rodando ou se fez o build do Tailwind v4.
17. **Posso usar jQuery?**
    R: Não. O projeto é estritamente Vue.js/Reactive.
18. **Como adiciono uma nova tradução?**
    R: Adicione as chaves em `lang/pt_BR/module.php` e use `{{ $t('module.key') }}`.
19. **O que é o `laravel-orion`?**
    R: Uma lib que gera endpoints de API CRUD automaticamente baseada em Models e Policies.
20. **Como criar um usuário admin via terminal?**
    R: Use o seeder: `php artisan db:seed --class=InitialAccessSeeder`.

### Banco de Dados & Performance
21. **O banco aguenta quantos tenants?**
    R: Com PostgreSQL bem tunado, milhares. O isolamento é lógico (row-level security).
22. **Como funcionam os índices?**
    R: Toda tabela tenant-aware deve ter índice composto `(business_id, column)`.
23. **Redis é obrigatório?**
    R: Opcional em dev, altamente recomendado em produção para Cache e Filas.
24. **Como fazer backup de um tenant específico?**
    R: O backup é do banco inteiro. A restauração parcial requer scripts customizados.
25. **Onde são salvos os arquivos de upload?**
    R: Localmente em `storage/app/public` ou S3 (configurável via `.env`).

### Segurança
26. **Como funciona a autenticação?**
    R: Laravel Sanctum (Cookies para Web, Tokens para API externa).
27. **Um tenant pode ver dados de outro?**
    R: Não. O `TenantOwned` scope impede isso no nível da query SQL.
28. **As senhas são criptografadas?**
    R: Sim, usando Bcrypt/Argon2 (padrão Laravel).
29. **Existe Log de Auditoria?**
    R: Sim, alterações críticas são registradas na tabela `user_changelog_views`.
30. **Como rotacionar API Keys?**
    R: O usuário pode revogar e gerar novas chaves no painel de configurações.

---

## 📚 Mapa da Documentação

Navegue pela árvore completa de documentação para acessar conhecimentos detalhados sobre cada aspecto do sistema.

### 📂 [Root](docs/README.md)
Documentação raiz do projeto.
*   **[README.md](docs/README.md)**: Mapa geral da documentação (este arquivo).

### 📂 [Intro](docs/00--intro/README.md)
Documentos introdutórios e guias de comportamento para agentes de IA.
*   **[README.md](docs/00--intro/README.md)**: Visão geral da pasta Intro.
*   **[Tone & Persona](docs/00--intro/ai-agent-tone.md)**: Diretrizes de tom e persona para Agentes de IA.
*   **[Agent Maintenance](docs/00--intro/ai-agents-maintenance.md)**: Guia de manutenção e atualização de agentes.
*   **[MCP Instructions](docs/00--intro/ai-agents-mcp-instructions.md)**: Instruções de uso do Protocolo MCP.
*   **[MCP Recommendations](docs/00--intro/ai-agents-mcp-recommendations.md)**: Recomendações de ferramentas e práticas MCP.
*   **[UI Guide](docs/00--intro/ai-agents-ui-guide.md)**: Guia de Interface de Usuário para Agentes.
*   **[Legacy Index](docs/00--intro/legacy-index.md)**: Índice de documentação legada.

### 📂 [Tasks](docs/10--tasks/README.md)
Gestão de tarefas, backlog e rastreamento de progresso.
*   **[README.md](docs/10--tasks/README.md)**: Visão geral da gestão de tarefas.
*   **[New Tasks](docs/10--tasks/55--new/README.md)**: Tarefas novas aguardando triagem.
*   **[Done Tasks](docs/10--tasks/77--done/README.md)**: Arquivo de tarefas concluídas.
*   **📂 In Development**:
    *   **[README.md](docs/10--tasks/33--in-dev/README.md)**: Tarefas atualmente em desenvolvimento.
    *   **[Camadas Entidades](docs/10--tasks/33--in-dev/00001---camadas-entidades.md)**: Análise das camadas de entidades.
    *   **[Cobertura Testes Usuários](docs/10--tasks/33--in-dev/00002---analise-cobertura-testes-usuarios.md)**: Análise de cobertura de testes.

### 📂 [Changelog](docs/20--changelog/README.md)
Registro de alterações e histórico de versões.
*   **[README.md](docs/20--changelog/README.md)**: Índice do Changelog.
*   **[Changelog Guide](docs/20--changelog/changelog-guide.md)**: Guia de como escrever logs de alteração eficazes.

### 📂 [User Manual](docs/30--user-manual/README.md)
Manuais voltados para o usuário final do sistema.
*   **[README.md](docs/30--user-manual/README.md)**: Índice do Manual do Usuário.
*   **[Getting Started](docs/30--user-manual/00--getting-started.md)**: Guia de primeiros passos no sistema.
*   **[Flows](docs/30--user-manual/33--flows/README.md)**: Fluxos de uso principais detalhados.

### 📂 [Tech Manual](docs/40--tech-manual/README.md)
A "bíblia" técnica do projeto, contendo padrões, guias e referências.
*   **[README.md](docs/40--tech-manual/README.md)**: Índice do Manual Técnico.
*   **[Lookups](docs/40--tech-manual/00--lookups.md)**: Referência de tabelas auxiliares (Lookups).
*   **[Nomenclatura](docs/40--tech-manual/00--nomenclatura.md)**: Convenções de nomenclatura de arquivos e classes.
*   **[i18n](docs/40--tech-manual/i18n.md)**: Guia de internacionalização e traduções.
*   **[Known Errors](docs/40--tech-manual/60--known-errors/README.md)**: Base de conhecimento de erros conhecidos.
*   **[Backlog](docs/40--tech-manual/80--backlog/README.md)**: Backlog técnico e débitos técnicos.

#### 📂 [Arquitetura & Padrões](docs/40--tech-manual/20--project-architecture-patterns/README.md)
*   **[Visão Geral](docs/40--tech-manual/20--project-architecture-patterns/README.md)**: Introdução aos padrões de arquitetura.
*   **📂 Backend Patterns**:
    *   **[README.md](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md)**: Índice de padrões backend.
    *   **[AI Services](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/ai-services.md)**: Integração com LLMs e IA.
    *   **[Authorization](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)**: Controle de acesso e Policies.
    *   **[Libraries](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/backend-libraries.md)**: Bibliotecas backend aprovadas.
    *   **[Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)**: Padrões para controladores.
    *   **[Error Handling](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)**: Tratamento de exceções.
    *   **[Models](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md)**: Eloquent e Models.
    *   **[Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Isolamento de dados por Tenant.
    *   **[Observers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md)**: Eventos de modelo e observers.
    *   **[Repositories](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md)**: Padrão Repository (opcional).
    *   **[Services](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**: Camada de serviço e regras de negócio.
    *   **[Sync Endpoints](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)**: Sincronização offline-first.
*   **📂 Business Patterns**:
    *   **📂 Appointments**:
        *   **[README](docs/40--tech-manual/20--project-architecture-patterns/business-patterns/appointments/README.md)**: Visão geral de Agendamentos.
        *   **[Cancelamento](docs/40--tech-manual/20--project-architecture-patterns/business-patterns/appointments/appointment-cancellation.md)**: Fluxo de cancelamento.
        *   **[Reagendamento](docs/40--tech-manual/20--project-architecture-patterns/business-patterns/appointments/appointment-rescheduling.md)**: Fluxo de reagendamento.
        *   **[Agendamento](docs/40--tech-manual/20--project-architecture-patterns/business-patterns/appointments/appointment-scheduling.md)**: Fluxo de criação de agendamento.
    *   **📂 Businesses**:
        *   **[README](docs/40--tech-manual/20--project-architecture-patterns/business-patterns/businesses/README.md)**: Visão geral de Clínicas.
*   **📂 Database Patterns**:
    *   **[README.md](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/README.md)**: Índice de padrões de banco de dados.
    *   **[Factories & Seeders](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)**: Geração de dados de teste.
    *   **[Memberships](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)**: Relacionamento Usuário-Clínica.
    *   **[Migrations](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)**: Controle de versão do banco.
    *   **[Soft Deletes](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/soft-deletes.md)**: Exclusão lógica de dados.
*   **📂 Design Patterns**:
    *   **[README.md](docs/40--tech-manual/20--project-architecture-patterns/design-patterns/README.md)**: Padrões de Design de Código.
*   **📂 Frontend Patterns**:
    *   **[README.md](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/README.md)**: Índice de padrões frontend.
    *   **[Reusable Components](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)**: Componentes UI compartilhados.
    *   **[Module Structure](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**: Organização DDD no frontend.
    *   **[HTTP Client](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md)**: Configuração do Axios.
    *   **[TanStack Query](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)**: Gerenciamento de estado server-side.
*   **📂 Test Patterns**:
    *   **[README.md](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)**: Índice de padrões de testes.
    *   **[Backend Tests](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)**: Padrões para testes PHPUnit.
    *   **[Frontend Tests](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)**: Padrões para testes Vitest.
    *   **[Playwright](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md)**: Testes E2E.

#### 📂 [Entities](docs/40--tech-manual/40--entities/README.md)
*   **[README.md](docs/40--tech-manual/40--entities/README.md)**: Índice de Entidades.
*   **[New Entity Guide](docs/40--tech-manual/40--entities/11--new-entity-guide.md)**: Guia passo-a-passo para criar novas entidades.

### 📂 [DevOps](docs/40--tech-manual/50--devops/README.md)
*   **[README.md](docs/40--tech-manual/50--devops/README.md)**: Práticas de DevOps e Deploy.

### 📂 [External](docs/70--external/README.md)
Arquivos e referências externas.
*   **[Postman Collection](docs/70--external/EvolutionAPI.postman_collection.json)**: Coleção do Postman para testes de API.
