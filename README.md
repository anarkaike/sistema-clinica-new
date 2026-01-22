<div align="center">

# 🏥 Alpha Clinic
### Sistema de Gestão de Clínicas [SaaS Multi-Tenant](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](docs/55--tech-stack/laravel.md)
[![PHP](https://img.shields.io/badge/PHP-8.2-777BB3?style=for-the-badge&logo=php&logoColor=white)](docs/55--tech-stack/php.md)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)](docs/55--tech-stack/vue.md)
[![Inertia](https://img.shields.io/badge/Inertia-2.0-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](docs/55--tech-stack/inertia.md)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](docs/55--tech-stack/postgresql.md)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](docs/55--tech-stack/tailwind-css.md)

<br>

**[⚡ Início Rápido](docs/30--user-manual/00--getting-started.md) • [🏗️ Arquitetura](docs/40--tech-manual/20--project-architecture-patterns/README.md) • [📦 Módulos](#-funcionalidades-e-módulos) • [🧪 Testes](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md) • [📚 Documentação](docs/README.md)**

</div>

> ℹ️ **Sobre este arquivo**: o README raiz repete e reforça trechos críticos de `/docs` de forma deliberada para servir como _landing page_ operacional. Considere-o uma cola rápida – mantenha este espelho sincronizado com as fontes oficiais indicadas nos links.

</div>

---

## 👋 Visão Geral e Propósito

O **Alpha Clinic** é um sistema de gestão **[SaaS (Software as a Service)](docs/00--intro/README.md)** multi-tenant projetado para escalar horizontalmente desenvolvido com **[Laravel](docs/55--tech-stack/laravel.md)** + **[VueJS](docs/55--tech-stack/vue.md)**. A arquitetura resolve problemas comuns de isolamento de dados e manutenção de código em aplicações de grande porte.

O propósito central do projeto é servir como uma **Implementação de Referência** para arquiteturas Laravel modernas, demonstrando como desacoplar regras de negócio (**[Backend Service Layer](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)**) da interface de usuário (**[Frontend Modular Monolith](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)**). O sistema suporta múltiplas clínicas (**[Tenants](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**) em uma única base de dados, utilizando isolamento lógico rigoroso em três níveis. As clínicas podem gerenciar filiais.

### 📊 Estado Operacional Atual · Wave 1 (AI-GAARA)

> Fonte oficial: `.ai-workspace/memory/project-state.json`

| Item | Valor |
| :--- | :--- |
| **Fase** | Wave 1 — **AI-GAARA** |
| **Sprint** | #5 · 04/01/2026 → 18/01/2026 |
| **Objetivo** | Executar a Onda 1 e normalizar o kernel após a auditoria |
| **Task ativa** | `wave-1-ai-gaara` |

> 💡 **Ritual Diário**: rode `npm run ai:auto-ritual` para processar fila, dashboard, lint e presença em um único fluxo (detalhes em `docs/40--tech-manual/41--ia/README.md`).

> 🔗 **Veja também**:
> *   **[Manual do Usuário](docs/30--user-manual/README.md)**: Visão funcional do sistema para quem opera.
> *   **[Tarefas e Backlog](.ai-workspace/tasks/README.md)**: O que estamos construindo e o que já foi entregue.
> *   **[Manual Técnico](docs/40--tech-manual/README.md)**: Documentação profunda para desenvolvedores.

---

## 🤖 Instruções para Agentes de IA e Humanos

**⚠️ LEITURA OBRIGATÓRIA**: Antes de começar, leia o **[Kernel do Agente (ai-agent-ide-context-sync)](node_modules/ai-agent-ide-context-sync/README.md)**. Ele explica nossa filosofia "Docs First", o uso de Personas e os scripts de automação.

Sempre que ler este README.md da raiz, consulte as identidades em `.ai-workspace/personas/README.md` e o estado em `.ai-workspace/memory/project-state.json`.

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

### 🛰️ Insights Contextuais do Kernel
- `npm run ai:insights:add-event -- --source ci --type tests --severity high --message "Playwright falhou"`  
  Registra eventos normalizados em `.ai-workspace/analysis/insights/events/<data>-<fonte>.json`.
- `npm run ai:insights:watch`  
  Consolida todos os eventos e atualiza `.ai-workspace/analysis/insights/insights.json` com totais, alertas e recomendações.
- Integração sugerida em CI (GitHub Actions):
  ```yaml
  - name: Registrar evento CI
    run: npm run ai:insights:add-event -- \
      --source ci --type tests --severity ${{ needs.tests.result == 'success' && 'info' || 'high' }} \
      --message "Vitest ${{ needs.tests.result }}"
  - name: Atualizar insights
    run: npm run ai:insights:watch
  ```
  (Substitua `needs.tests.result` conforme o job do pipeline e publique `insights.json` como artifact ou comentário automático.)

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

## 🛡️ Implementações de Segurança

O sistema implementa múltiplas camadas de proteção seguindo as melhores práticas da **[OWASP Top 10](https://owasp.org/www-project-top-ten/)** e padrões de segurança para aplicações SaaS multi-tenant.

**📖 Documentação Completa**: [Security Implementations Guide](docs/40--tech-manual/security-implementations.md)

### Proteções Implementadas

#### 🔒 Proteção contra XSS (Cross-Site Scripting)
- **Editor TipTap**: Migração do Quill (vulnerável) para TipTap com sanitização nativa
- **DOMPurify**: Sanitização de todo conteúdo HTML dinâmico via helpers e composables
- **Componentes Protegidos**: `ChangelogModal`, `SessionHeader`, `PageHeader`, `UserMainLine`
- **Arquivos**: `resources/js/utils/sanitize.ts`, `resources/js/composables/useSanitize.ts`

#### 🚦 Rate Limiting (Proteção contra Força Bruta)
Limitadores de taxa configurados por endpoint:
- **Login**: 5 req/min por IP
- **Registro**: 10 req/hora por IP  
- **Password Reset**: 5 req/min por IP
- **Uploads**: 20 req/min por usuário
- **API Geral**: 120 req/min

**Configuração**: `app/Providers/AppServiceProvider.php`

#### 🔐 Segurança de Sessão
- **Criptografia**: `SESSION_ENCRYPT=true` (dados criptografados no Redis/File)
- **Cookies Seguros**: `SESSION_SECURE_COOKIE=true` (produção, apenas HTTPS)
- **SameSite Policy**: `SESSION_SAME_SITE=lax` (proteção CSRF)
- **HTTP Only**: Cookies inacessíveis via JavaScript

#### 🔒 Security Headers HTTP
Middleware customizado (`app/Http/Middleware/SecurityHeaders.php`) que adiciona:
- **X-Frame-Options**: Proteção contra Clickjacking
- **X-Content-Type-Options**: Previne MIME sniffing
- **Content-Security-Policy**: Controle rigoroso de recursos permitidos
- **Strict-Transport-Security**: Força HTTPS (produção)
- **Permissions-Policy**: Bloqueia acesso a câmera, microfone, geolocalização

#### 🌐 CORS Restritivo
Configuração em `config/cors.php` permite apenas origens autorizadas:
- `APP_URL` (produção)
- `localhost:5173` (Vite dev)
- `supports_credentials: true` (autenticação via cookies)

#### 📤 Validação de Upload de Arquivos
Validação rigorosa em `app/Http/Requests/UploadRequest.php`:
- Verificação de extensão (`mimes`)
- Verificação de MIME type real (`mimetypes`)
- Limite de tamanho (5MB)
- Armazenamento isolado por tenant

#### 🏢 Multi-tenancy Seguro
- **Trait `TenantOwned`**: Isolamento automático de dados por `business_id`
- **Middleware `TenantRequestContext`**: Validação de contexto em cada requisição
- **Global Scopes**: Aplicados automaticamente em todos os modelos

#### 🔍 Auditoria de Dependências
Monitoramento contínuo de vulnerabilidades:
```bash
npm audit    # 0 vulnerabilities
composer audit  # No security advisories
```

### Score de Segurança: ✅ 100/100

**Vulnerabilidades Resolvidas**:
- ✅ XSS via Quill Editor (CVE GHSA-4943-9vgg-gr5r)
- ✅ XSS via v-html sem sanitização
- ✅ Força bruta em endpoints de autenticação
- ✅ Vazamento de sessão via cookies inseguros
- ✅ CORS permissivo
- ✅ Upload de arquivos maliciosos

**Próximos Passos Recomendados** (Produção):
- 2FA (Two-Factor Authentication) para administradores
- Monitoramento com Sentry/Bugsnag
- CSP com Nonces (remover `unsafe-inline`)
- Auditoria de acesso a dados sensíveis (LGPD/HIPAA)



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
    *   **createEntityApi**: Reduz boilerplate gerando métodos padrão de API e Queries.
    *   **FilterProviderRegistry**: Sistema dinâmico de filtros globais.

> 🔗 **Veja também**:
> *   **[Arquitetura de Projeto](docs/40--tech-manual/20--project-architecture-patterns/README.md)**: Visão completa dos padrões.
> *   **[Catalog Pattern](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)**: Detalhes do gerenciamento de estado.

---

## 🎨 Design System da Documentação

Nossa documentação segue uma **Filosofia de "Docs as Code"**, onde a documentação é tratada com o mesmo rigor e versionamento do código-fonte. O objetivo é reduzir a **Carga Cognitiva** de quem lê (seja um desenvolvedor júnior, sênior ou um Agente de IA), padronizando a estrutura visual e informacional.

### 🧠 Filosofia & Estratégia
1.  **Single Source of Truth**: Se não está na doc, não existe "oficialmente".
2.  **Consistência Visual**: Todo arquivo do mesmo tipo deve ter a mesma "cara", facilitando o *scan* visual.
3.  **Navegabilidade**: Links cruzados ("Veja também") e Breadcrumbs são obrigatórios para evitar becos sem saída.
4.  **IA-Friendly**: Estruturas claras ajudam Agentes de IA a entenderem o contexto e recuperarem informações com precisão.
5.  **Padronização de Títulos**: Títulos devem ser claros e descritivos. Utilize âncoras (links com `#`) para referenciar seções específicas dentro dos documentos, facilitando a navegação direta.

---

### 📄 Detalhamento dos Templates
Abaixo, detalhamos cada template disponível, sua filosofia de uso e a explicação de seus blocos internos.

#### 1. Folder README ([`tmp--global--doc-folder-readme.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-folder-readme.md))
*   **Propósito**: Atuar como o "Index" ou "Capa" de cada diretório. Nenhum diretório deve existir sem um README explicativo.
*   **Visão**: Quem entra na pasta deve entender em 5 segundos: O que tem aqui? Quem cuida disso? O que é importante?
*   **Estrutura Interna**:
    *   `🎯 Visão Geral`: O "Pitch" do diretório. Resumo executivo.
    *   `📑 Conteúdo`: Lista curada dos arquivos mais importantes (não liste tudo, apenas o vital).
    *   `🤝 Convenções Locais`: Regras que só valem ali (ex: "Aqui usamos Snake Case").

#### 2. Entidade de Dados ([`tmp--global--doc-entity.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-entity.md))
*   **Propósito**: Documentar um "Objeto de Negócio" (Model) de ponta a ponta (Banco -> Backend -> Frontend).
*   **Visão**: Eliminar a necessidade de abrir o banco de dados para entender uma tabela.
*   **Estrutura Interna**:
    *   `📋 Metadados`: Tabela, Model, se é Multi-tenant, se tem Soft Delete.
    *   `🏗 Estrutura de Dados`: Diagrama ERD (Mermaid) e Dicionário de Dados (Tabela de colunas).
    *   `🔒 Regras & Policies`: Quem pode criar, editar, ver? (Authorization).
    *   `💻 Implementação`: Rotas da API, Observers, e onde estão os arquivos Vue relacionados.

#### 3. Padrão Técnico ([`tmp--global--doc-tech-pattern.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-pattern.md))
*   **Propósito**: Registrar decisões de arquitetura e padrões de código (ADRs - Architecture Decision Records).
*   **Visão**: Evitar "re-inventar a roda" e debates circulares. Se decidimos um padrão, ele vira lei.
*   **Estrutura Interna**:
    *   `🎯 Contexto & Problema`: A "dor" que originou o padrão. Por que mudamos?
    *   `💡 Solução Proposta`: O "remédio". Diagramas conceituais e explicação teórica.
    *   `🛠 Implementação`: Como fazer na prática (Snippets de código, estrutura de pastas).
    *   `⚠️ Anti-Patterns`: O que **NÃO** fazer. Vacinas contra erros comuns.

#### 4. Tarefa / Feature ([`___tasks/template.md`](../node_modules/ai-agent-ide-context-sync/modules/tasks/instruction.md))
*   **Propósito**: Especificação técnica de uma demanda antes de escrever código (Tech Spec).
*   **Visão**: "Pensar antes de codar". Reduzir retrabalho alinhando expectativas técnicas e de negócio.
*   **Estrutura Interna**:
    *   `🎯 Objetivos (DoD)`: Definition of Done. Lista de checkboxes clara do que é "Pronto".
    *   `🛠 Plano de Implementação`: Checklist técnico dividido em Backend, Frontend e Validação.
    *   `❓ Dúvidas & Riscos`: Mapeamento prévio de bloqueios (ex: dependência de API externa).

#### 5. Análise / RFC ([`tmp--global--doc-analysis-rfc.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-analysis-rfc.md))
*   **Propósito**: Investigação profunda de problemas complexos ou propostas de grandes mudanças (Request for Comments).
*   **Visão**: Debugar com método científico (Hipótese -> Teste -> Conclusão).
*   **Estrutura Interna**:
    *   `🧐 Problema / Cenário`: Descrição rica do cenário (Logs, contexto).
    *   `🧪 Hipóteses`: Tabela de suspeitas e status de validação.
    *   `🔍 Processo`: Diário de bordo da investigação (Logs, Queries, Tentativas).
    *   `💡 Conclusão`: Veredito final e recomendação de correção.

#### 6. Guia do Usuário ([`tmp--global--doc-user-guide.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-user-guide.md))
*   **Propósito**: Ensinar o usuário final a realizar uma tarefa no sistema.
*   **Visão**: Empatia total. Linguagem simples, sem "technobabble" (jargão técnico).
*   **Estrutura Interna**:
    *   `👣 Passo a Passo`: Instruções numeradas e sequenciais.
    *   `📸 Screenshots`: Imagens ilustrativas (obrigatório).
    *   `❓ FAQ / Troubleshooting`: "Se der erro, faça isso". Antecipar frustrações.

#### 7. Bug Report ([`tmp--global--doc-test-case.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-test-case.md))
*   **Propósito**: Padronizar o relato de erros para facilitar a reprodução e correção.
*   **Visão**: Um bug mal relatado é um bug não corrigido. Fatos > Opiniões.
*   **Estrutura Interna**:
    *   `🔄 Passos para Reproduzir`: Receita de bolo para causar o erro.
    *   `📸 Evidências`: Prints, Logs do Backend, Logs do Console (obrigatório).
    *   `🕵️‍♂️ Análise Técnica`: Espaço para o dev documentar a causa raiz (Root Cause Analysis).

#### 8. Regra de Negócio ([`tmp--global--doc-business-rule.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-business-rule.md))
*   **Propósito**: Isolar e documentar uma lógica de negócio complexa e reutilizável.
*   **Visão**: Regras de negócio não devem ficar escondidas em `if/else` no código. Devem ser explícitas.
*   **Estrutura Interna**:
    *   `📜 Definição Detalhada`: A regra em português claro.
    *   `🧪 Cenários (Gherkin)`: "Dado que... Quando... Então...". Testes de aceitação legíveis.
    *   `💻 Implementação`: Onde essa regra vive no código (Service/Class) e snippet.

#### 9. Item de Tech Stack ([`tmp--global--doc-tech-stack.md`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-stack.md))
*   **Propósito**: Justificar e explicar o uso de uma tecnologia específica no projeto.
*   **Visão**: Cada dependência é um compromisso. Precisamos saber por que "casamos" com ela.
*   **Estrutura Interna**:
    *   `🏆 Por que escolhemos?`: Motivação técnica e de negócio.
    *   `🏗 Implementação`: Como configuramos isso aqui? (Não copie a doc oficial, explique a *nossa* config).
    *   `⚠️ Desafios`: Pegadinhas e lições aprendidas (Knowledge Base).

> [!TIP]
> **Acesso Rápido**: Os templates ficam em [`node_modules/ai-agent-ide-context-sync/modules/templates/assets/`](../node_modules/ai-agent-ide-context-sync/modules/templates/assets/). Copie o conteúdo "raw" e seja feliz!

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

---

## ❓ FAQ (Perguntas Frequentes)

### Geral
1.  **O que é um Tenant?**
    R: É uma "Business" ou Clínica. Cada clínica tem seus dados isolados das outras ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
2.  **Posso instalar em servidor compartilhado?**
    R: Sim, mas recomenda-se VPS (DigitalOcean/AWS) devido ao uso de filas ([Redis](docs/55--tech-stack/redis.md)) e workers.
3.  **O sistema é compatível com LGPD/GDPR?**
    R: Sim, possui recursos de [Soft Deletes](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/soft-deletes.md), Logs de Auditoria e exportação de dados.
4.  **Existe aplicativo móvel?**
    R: Atualmente é um PWA (Progressive Web App) totalmente responsivo.
5.  **Como atualizo o sistema?**
    R: Via `git pull`, `composer install`, `php artisan migrate` e `npm run build` ([DevOps](docs/40--tech-manual/50--devops/README.md)).

### Técnico
6.  **Por que [Inertia.js](docs/55--tech-stack/inertia.md) e não API REST separada?**
    R: Para reduzir a complexidade de manter duas rotas, serializadores e estados duplicados. O Inertia oferece a experiência de SPA com a produtividade de Monolito.
7.  **O que é o `TenantContext`?**
    R: É um singleton que armazena o ID da clínica atual durante a requisição ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
8.  **Como adiciono uma nova coluna no banco?**
    R: Crie uma [Migration](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md) padrão do Laravel. O sistema é banco único, então a alteração reflete para todos os tenants.
9.  **Posso usar UUIDs?**
    R: O sistema usa IDs incrementais por padrão para performance de indexação, mas suporta UUIDs se configurado ([PostgreSQL](docs/55--tech-stack/postgresql.md)).
10. **Onde ficam as regras de validação?**
    R: No Backend em `FormRequests` ([Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)) e no Frontend em schemas [`Zod`](docs/55--tech-stack/vee-validate-zod.md).
11. **Como debugar erros em produção?**
    R: Os logs são salvos em `storage/logs`. Recomendamos usar o `laravel_boost.AiLogProcessor` ([Error Handling](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)).
12. **O que é o "Sync Endpoint"?**
    R: Um padrão de API que retorna apenas dados alterados desde a última sincronização ([Sync Endpoints](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)).

### Desenvolvimento
13. **Como crio um novo módulo?**
    R: Siga o [Guia de Criação de Entidades](docs/40--tech-manual/40--entities/11--new-entity-guide.md).
14. **Preciso saber [Vue.js](docs/55--tech-stack/vue.md) avançado?**
    R: Conhecimentos de Composition API e [Pinia](docs/55--tech-stack/pinia.md) são essenciais.
15. **Como rodo os testes apenas de um arquivo?**
    R: `php artisan test tests/Feature/MeuTeste.php` ([PHPUnit](docs/55--tech-stack/phpunit.md)) ou `npx vitest meu-componente` ([Vitest](docs/55--tech-stack/vitest.md)).
16. **O CSS não está aplicando, o que fazer?**
    R: Verifique se o `npm run dev` está rodando ou se fez o build do [Tailwind v4](docs/55--tech-stack/tailwind-css.md).
17. **Posso usar jQuery?**
    R: Não. O projeto é estritamente [Vue.js](docs/55--tech-stack/vue.md)/Reactive.
18. **Como adiciono uma nova tradução?**
    R: Adicione as chaves em `lang/pt_BR/module.php` e use `{{ $t('module.key') }}` ([i18n](docs/40--tech-manual/i18n.md)).
19. **O que é o [`laravel-orion`](docs/55--tech-stack/laravel-orion.md)?**
    R: Uma lib que gera endpoints de API CRUD automaticamente baseada em Models e Policies.
20. **Como criar um usuário admin via terminal?**
    R: Use o seeder: `php artisan db:seed --class=InitialAccessSeeder` ([Factories & Seeders](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)).

### Banco de Dados & Performance
21. **O banco aguenta quantos tenants?**
    R: Com [PostgreSQL](docs/55--tech-stack/postgresql.md) bem tunado, milhares. O isolamento é lógico ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
22. **Como funcionam os índices?**
    R: Toda tabela tenant-aware deve ter índice composto `(business_id, column)`.
23. **[Redis](docs/55--tech-stack/redis.md) é obrigatório?**
    R: Opcional em dev, altamente recomendado em produção para Cache e Filas.
24. **Como fazer backup de um tenant específico?**
    R: O backup é do banco inteiro. A restauração parcial requer scripts customizados ([DevOps](docs/40--tech-manual/50--devops/README.md)).
25. **Onde são salvos os arquivos de upload?**
    R: Localmente em `storage/app/public` ou S3 (configurável via `.env`) ([Flysystem S3](docs/55--tech-stack/flysystem-s3.md)).

### Segurança
26. **Como funciona a autenticação?**
    R: [Laravel Sanctum](docs/55--tech-stack/laravel-sanctum.md) (Cookies para Web, Tokens para API externa).
27. **Um tenant pode ver dados de outro?**
    R: Não. O `TenantOwned` scope impede isso no nível da query SQL ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
28. **As senhas são criptografadas?**
    R: Sim, usando Bcrypt/Argon2 (padrão [Laravel](docs/55--tech-stack/laravel.md)).
29. **Existe Log de Auditoria?**
    R: Sim, alterações críticas são registradas na tabela `user_changelog_views` ([Observers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md)).
30. **Como rotacionar API Keys?**
    R: O usuário pode revogar e gerar novas chaves no painel de configurações.

---

> 🔗 **Veja também**:
> *   **[Catálogo de Entidades](docs/40--tech-manual/40--entities/README.md)**: Detalhes de banco de dados.
> *   **[Estrutura de Pastas](node_modules/ai-agent-ide-context-sync/README.md)**: Onde encontrar cada coisa.

---

## 🔐 Segurança e Multi-Tenancy

A segurança é garantida em três níveis de profundidade:

1.  **Nível de Rota (Middleware)**:
    *   O [`TenantRequestContext`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md) garante que toda requisição tenha um `business_id` válido associado.
    *   Tentativas de acesso cruzado (Cross-Tenant) são bloqueadas na raiz.

2.  **Nível de Aplicação ([Policies](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md) & Permissions)**:
    *   Integração com `spatie/laravel-permission` (via adapter customizado) para controle granular de funcionalidades (ex: `appointments.create`).
    *   Laravel Policies (`EnforcesTenantOwnership`) verificam se o recurso solicitado (ex: Paciente ID 50) pertence ao Business ID atual.

3.  **Nível de Banco de Dados (Global Scopes)**:
    *   A Trait [`TenantOwned`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md) aplica automaticamente `where('business_id', $currentId)` em todas as queries Eloquent.
    *   Isso previne vazamento de dados mesmo se o desenvolvedor esquecer de filtrar manualmente.

---

## 🧪 Estratégia de Testes

Nossa pirâmide de testes é:

1.  **Testes Unitários Backend ([PHPUnit](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md))**: Para Services e Helpers isolados.
    *   *Comando*: `php artisan test --filter=NomeDoTeste`
2.  **Testes Unitários Frontend ([Vitest](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md))**: Para componentes Vue, Stores e Hooks.
    *   *Comando*: `npm run test`
    *   *Ferramentas*: Vue Test Utils, MSW (Mock Service Worker).
3.  **Testes de Integração Backend (PHPUnit)**: Para Controllers e fluxos de API (`tests/Feature` e `tests/Integration`).
    *   *Foco*: Garantir que o JSON retornado está correto e o banco foi alterado.
4.  **Testes E2E ([Playwright](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md))**: Para fluxos críticos do usuário no navegador.
    *   *Cenários*: "Agendar consulta", "Fazer Login", "Criar Paciente".
    *   *Comando*: `npm run test:e2e`

> 💡 **Dica**: Use o diretório `tests/playwright/changelog` para criar testes de reprodução de bugs antes de corrigi-los.

---

## 🚀 Instalação e Configuração

### Pré-requisitos
*   [PHP 8.2+](https://www.php.net/)
*   [Composer](https://getcomposer.org/)
*   [Node.js 20+](https://nodejs.org/)
*   [PostgreSQL 14+](https://www.postgresql.org/) (Ou use Docker)

---

### Opção A: Com Laravel Sail (Recomendado) ⛵
O Sail é uma interface leve para interagir com o Docker no ambiente Laravel.

1.  **Instale as dependências**
    ```bash
    composer install
    npm install
    ```
2.  **Inicie o Sail**
    ```bash
    ./vendor/bin/sail up -d
    ```
3.  **Setup Inicial**
    ```bash
    cp .env.example .env
    ./vendor/bin/sail artisan key:generate
    ./vendor/bin/sail artisan migrate --seed
    ```
4.  **Acesse a Aplicação**
    *   URL: [http://localhost:80](http://localhost:80) (O Sail expõe na porta 80 por padrão, configure no docker-compose.yml se necessário)

---

### Opção B: Com Docker Compose Puro 🐳
Para quem prefere gerenciar os containers diretamente sem o wrapper do Sail.

1.  **Configure o Ambiente**
    ```bash
    cp .env.example .env
    ```
2.  **Inicie os Containers**
    ```bash
    docker-compose up -d
    ```
3.  **Setup da Aplicação**
    Execute os comandos dentro do container `app`:
    ```bash
    docker-compose exec app composer install
    docker-compose exec app php artisan key:generate
    docker-compose exec app php artisan migrate --seed
    ```
4.  **Acesse a Aplicação**
    *   URL: [http://localhost:8080](http://localhost:8080) (Porta definida no `docker-compose.yml`)

---

### Opção C: Manualmente (Sem Docker) 🛠️
Para rodar serviços nativamente na máquina do jeito antigo (requer PHP, Node e Postgres instalados).

1.  **Instalação e Configuração**
    ```bash
    composer install
    npm install
    cp .env.example .env
    php artisan key:generate
    ```
2.  **Banco de Dados**
    *   Crie um banco PostgreSQL vazio (ex: `clinica`).
    *   Configure o `.env` (DB_HOST, DB_PASSWORD, etc).
    *   Rode as migrações: `php artisan migrate --seed`
3.  **Executar**
    ```bash
    composer dev
    ```
4.  **Acesse a Aplicação**
    *   URL: [http://localhost:8000](http://localhost:8000)

---

## 🔐 Segurança e Variáveis de Ambiente

### 📋 Configuração de Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para configuração sensível. **NUNCA commite arquivos `.env` no repositório**.

#### Setup Inicial

1. **Copie o arquivo de exemplo**:
   ```bash
   cp .env.example .env
   ```

2. **Configure as variáveis obrigatórias**:
   ```bash
   # Aplicação
   APP_KEY=                    # Gerado via: php artisan key:generate
   APP_ENV=local              # local, staging, production
   APP_DEBUG=true             # false em produção
   APP_URL=http://localhost:8000

   # Banco de Dados
   DB_CONNECTION=pgsql
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=sistema_clinica
   DB_USERNAME=postgres
   DB_PASSWORD=sua_senha_aqui

   # AI Services (Opcional)
   AI_GEMINI_API_KEY=sua_chave_gemini_aqui
   AI_OPENAI_API_KEY=sua_chave_openai_aqui

   # Email (Produção)
   MAILERSEND_API_KEY=sua_chave_mailersend_aqui

   # Storage S3 (Produção)
   AWS_ACCESS_KEY_ID=sua_access_key_aqui
   AWS_SECRET_ACCESS_KEY=sua_secret_key_aqui
   AWS_DEFAULT_REGION=us-east-1
   AWS_BUCKET=seu_bucket_aqui
   ```

3. **Gere a chave da aplicação**:
   ```bash
   php artisan key:generate
   ```

#### Variáveis Críticas

| Variável | Descrição | Obrigatório | Ambiente |
|:---------|:----------|:------------|:---------|
| `APP_KEY` | Chave de criptografia Laravel | ✅ Sim | Todos |
| `DB_PASSWORD` | Senha do banco de dados | ✅ Sim | Todos |
| `AI_GEMINI_API_KEY` | Google Gemini API (IA) | ⚠️ Opcional | Dev/Prod |
| `AI_OPENAI_API_KEY` | OpenAI API (IA) | ⚠️ Opcional | Dev/Prod |
| `MAILERSEND_API_KEY` | Envio de emails transacionais | ⚠️ Prod | Produção |
| `AWS_ACCESS_KEY_ID` | S3 Storage (arquivos) | ⚠️ Prod | Produção |
| `AWS_SECRET_ACCESS_KEY` | S3 Storage (arquivos) | ⚠️ Prod | Produção |

> 📖 **Documentação completa**: Ver [SECURITY.md](SECURITY.md) para políticas de segurança e melhores práticas.

---

### 🛡️ Proteções de Segurança Ativas

Este repositório possui proteções automáticas contra commits acidentais de credenciais:

#### Pre-commit Hooks (git-secrets)

**Status**: ✅ Configurado

O `git-secrets` bloqueia automaticamente commits que contenham:
- ✅ AWS Access Keys e Secret Keys
- ✅ Google Gemini API Keys (`AIzaSy...`)
- ✅ OpenAI API Keys (`sk-proj-...`)
- ✅ MailerSend API Keys (`mlsn....`)
- ✅ Supabase Tokens (`sbp_...`)
- ✅ Render API Tokens (`rnd_...`)
- ✅ ClickUp API Keys (`pk_...`)

**Teste de funcionamento**:
```bash
# Criar arquivo com credencial fake
echo "AIzaSyTest123456789012345678901234567" > test-secret.txt

# Tentar commitar (deve ser bloqueado)
git add test-secret.txt
git commit -m "test"
# ❌ Resultado esperado: Commit bloqueado!

# Limpar teste
rm test-secret.txt
```

#### GitHub Secrets Scanning (Recomendado)

Para ativar detecção automática de credenciais no GitHub:

1. Acesse: https://github.com/anarkaike/sistema-clinica-new/settings/security_analysis
2. Ative **Secret scanning**
3. Ative **Push protection**
4. Ative **Dependabot alerts**

> 📖 **Guia completo**: Ver documentação em `.gemini/antigravity/brain/.../github-secrets-scanning-guide.md`

---

### 🔒 Boas Práticas de Segurança

1. **Nunca commite credenciais**
   - Use `.env` files (já em `.gitignore`)
   - Use variáveis de ambiente
   - Use secrets managers em produção

2. **Rotação de credenciais**
   - API keys: a cada 90 dias
   - Senhas de banco: a cada 6 meses
   - APP_KEY: após incidentes de segurança

3. **Senhas fortes**
   - Mínimo 16 caracteres
   - Mix de letras, números e símbolos
   - Use gerenciadores de senha

4. **Mantenha dependências atualizadas**
   ```bash
   composer update
   npm update
   ```

5. **Revise código antes de commitar**
   ```bash
   git diff --cached
   ```

> 📖 **Mais informações**: Ver [SECURITY.md](SECURITY.md) para política completa de segurança.

---

## 🔑 Ambiente Demo (Dados Pré-populados)

O **Ambiente Demo** é um cenário pronto para uso imediato, populado automaticamente pelos [Seeders](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md) durante a instalação (`migrate --seed`).

**Objetivo:** Permitir testes rápidos, demonstração de funcionalidades e desenvolvimento sem a necessidade de cadastrar dados manualmente. O banco já vem com:
*   🏢 **Clínicas (Tenants)** configuradas.
*   👥 **Usuários** com diferentes perfis e permissões.
*   📅 **Agendamentos**, Pacientes e Prontuários fictícios.

Use as credenciais abaixo para explorar os diferentes perfis:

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

## 📚 Mapa da Documentação

Abaixo, a estrutura completa em árvore da nossa documentação:

- **[`docs/`](docs/)**
    - **[`.ai-workspace/`](.ai-workspace/)** _(SSoT local do workspace)_
        - [`README.md`](.ai-workspace/README.md): Visão geral do workspace e estrutura mínima.
        - [`memory/`](.ai-workspace/memory/): Estado do projeto e memória operacional.
        - [`analysis/`](.ai-workspace/analysis/): Relatórios, insights e diagnósticos.
        - [`tasks/`](.ai-workspace/tasks/): Kanban e backlog ativo do projeto.
    - **[`node_modules/ai-agent-ide-context-sync/`](node_modules/ai-agent-ide-context-sync/)** _(Kernel + módulos)_
        - [`README.md`](node_modules/ai-agent-ide-context-sync/README.md): Visão geral do kernel e CLI.
        - [`modules/`](node_modules/ai-agent-ide-context-sync/modules/): Módulos oficiais (core, analysis, templates, etc.).
        - [`cli/`](node_modules/ai-agent-ide-context-sync/cli/): Entrypoints e comandos do `ai-doc`.
    - **[`20--changelog/`](docs/20--changelog/)** _(Registro de Mudanças)_
        - [`README.md`](docs/20--changelog/README.md): Histórico de versões, releases e atualizações do sistema.
    - **[`30--user-manual/`](docs/30--user-manual/)** _(Documentação para Usuários Finais)_
        - [`README.md`](docs/30--user-manual/README.md): Índice do manual do usuário.
        - [`00--getting-started.md`](docs/30--user-manual/00--getting-started.md): Guia de primeiros passos para novos usuários.
        - **[`33--flows/`](docs/30--user-manual/33--flows/)**: Documentação detalhada de fluxos de uso (ex: Agendamento).
    - **[`40--tech-manual/`](docs/40--tech-manual/)** _(Manual Técnico e Arquitetura)_
        - [`README.md`](docs/40--tech-manual/README.md): Visão geral técnica e mapa do manual técnico.
        - [`00--nomenclatura.md`](docs/40--tech-manual/00--nomenclatura.md): Convenções de nomes para código, banco de dados e arquivos.
        - [`i18n.md`](docs/40--tech-manual/i18n.md): Guia de Internacionalização e tradução.
        - **[`20--project-architecture-patterns/`](docs/40--tech-manual/20--project-architecture-patterns/)** _(Padrões de Arquitetura)_
            - [`README.md`](docs/40--tech-manual/20--project-architecture-patterns/README.md): Índice de padrões arquiteturais.
            - **[`backend-patterns/`](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/)**: Padrões de Backend (Controllers, Services, Repositories).
            - **[`database-patterns/`](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/)**: Padrões de Banco de Dados (Migrations, Seeders, Multi-tenancy).
            - **[`frontend-patterns/`](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/)**: Padrões de Frontend (Vue, Pinia, Componentes).
            - **[`tests-patterns/`](docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/)**: Estratégias e padrões de Testes (Unitários, E2E).
        - **[`40--entities/`](docs/40--tech-manual/40--entities/)** _(Dicionário de Dados)_
            - [`README.md`](docs/40--tech-manual/40--entities/README.md): Índice e mapa de relacionamento das entidades.
            - [`11--new-entity-guide.md`](docs/40--tech-manual/40--entities/11--new-entity-guide.md): Guia passo-a-passo para criar novas entidades.
            - [`22--entity-page-list.md`](docs/40--tech-manual/40--entities/22--entity-page-list.md): Mapeamento de Entidades vs Páginas do Sistema.
            - **[`entities/`](docs/40--tech-manual/40--entities/entities/)**: Documentação detalhada de cada entidade (Model).
                - [`anamnesis.entity.md`](docs/40--tech-manual/40--entities/entities/anamnesis.entity.md): Fichas de Anamnese.
                - [`appointment.entity.md`](docs/40--tech-manual/40--entities/entities/appointment.entity.md): Agendamentos e Consultas.
                - [`business.entity.md`](docs/40--tech-manual/40--entities/entities/business.entity.md): Clínicas (Tenants).
                - [`business_unit.entity.md`](docs/40--tech-manual/40--entities/entities/business_unit.entity.md): Unidades de Negócio.
                - [`doc.entity.md`](docs/40--tech-manual/40--entities/entities/doc.entity.md): Documentos e Arquivos (GED).
                - [`lookup.entity.md`](docs/40--tech-manual/40--entities/entities/lookup.entity.md): Tabelas Auxiliares e Dicionários.
                - [`market_vertical.entity.md`](docs/40--tech-manual/40--entities/entities/market_vertical.entity.md): Segmentos de Mercado.
                - [`membership.entity.md`](docs/40--tech-manual/40--entities/entities/membership.entity.md): Vínculo Usuário-Clínica.
                - [`module.entity.md`](docs/40--tech-manual/40--entities/entities/module.entity.md): Módulos do Sistema.
                - [`notification.entity.md`](docs/40--tech-manual/40--entities/entities/notification.entity.md): Notificações do Sistema.
                - [`patient.entity.md`](docs/40--tech-manual/40--entities/entities/patient.entity.md): Pacientes.
                - [`permission.entity.md`](docs/40--tech-manual/40--entities/entities/permission.entity.md): Permissões de Acesso.
                - [`plan.entity.md`](docs/40--tech-manual/40--entities/entities/plan.entity.md): Planos e Assinaturas SaaS.
                - [`role.entity.md`](docs/40--tech-manual/40--entities/entities/role.entity.md): Papéis de Usuário.
                - [`sale.entity.md`](docs/40--tech-manual/40--entities/entities/sale.entity.md): Vendas e Orçamentos.
                - [`sale_item.entity.md`](docs/40--tech-manual/40--entities/entities/sale_item.entity.md): Itens de Venda.
                - [`service.entity.md`](docs/40--tech-manual/40--entities/entities/service.entity.md): Serviços Oferecidos.
                - [`service_package.entity.md`](docs/40--tech-manual/40--entities/entities/service_package.entity.md): Pacotes de Serviços.
                - [`taxonomy.entity.md`](docs/40--tech-manual/40--entities/entities/taxonomy.entity.md): Categorias e Classificações.
                - [`transaction.entity.md`](docs/40--tech-manual/40--entities/entities/transaction.entity.md): Transações Financeiras.
                - [`user_professional.entity.md`](docs/40--tech-manual/40--entities/entities/user_professional.entity.md): Profissionais de Saúde.
                - [`users.entity.md`](docs/40--tech-manual/40--entities/entities/users.entity.md): Usuários do Sistema.
                - [`work_schedule.entity.md`](docs/40--tech-manual/40--entities/entities/work_schedule.entity.md): Escalas de Trabalho.
        - **[`50--devops/`](docs/40--tech-manual/50--devops/)** _(Infraestrutura)_
            - [`README.md`](docs/40--tech-manual/50--devops/README.md): Visão geral de DevOps.
            - [`render-blueprint.md`](docs/40--tech-manual/50--devops/render-blueprint.md): Configuração de Deploy no Render.
        - **[`60--known-errors/`](docs/40--tech-manual/60--known-errors/)** _(Base de Conhecimento)_
            - [`README.md`](docs/40--tech-manual/60--known-errors/README.md): Soluções para erros conhecidos.
        - **[`80--backlog/`](docs/40--tech-manual/80--backlog/)** _(Débitos Técnicos)_
            - [`README.md`](docs/40--tech-manual/80--backlog/README.md): Lista de melhorias e débitos técnicos.
    - **[`55--tech-stack/`](docs/55--tech-stack/)** _(Pilha Tecnológica)_
        - [`README.md`](docs/55--tech-stack/README.md): Visão geral das tecnologias utilizadas.
        - [`ant-design-vue.md`](docs/55--tech-stack/ant-design-vue.md): Biblioteca de Componentes UI.
        - [`apexcharts.md`](docs/55--tech-stack/apexcharts.md): Biblioteca de Gráficos.
        - [`dayjs.md`](docs/55--tech-stack/dayjs.md): Manipulação de Datas e Horas.
        - [`flysystem-s3.md`](docs/55--tech-stack/flysystem-s3.md): Armazenamento de Arquivos (S3).
        - [`fullcalendar.md`](docs/55--tech-stack/fullcalendar.md): Componente de Calendário.
        - [`inertia.md`](docs/55--tech-stack/inertia.md): Protocolo de Monólito Moderno.
        - [`laravel.md`](docs/55--tech-stack/laravel.md): Framework PHP Backend.
        - [`laravel-orion.md`](docs/55--tech-stack/laravel-orion.md): API REST e JSON-API.
        - [`laravel-sanctum.md`](docs/55--tech-stack/laravel-sanctum.md): Autenticação SPA/API.
        - [`mailersend.md`](docs/55--tech-stack/mailersend.md): Serviço de Envio de Emails.
        - [`php.md`](docs/55--tech-stack/php.md): Linguagem de Programação Backend.
        - [`phpunit.md`](docs/55--tech-stack/phpunit.md): Framework de Testes Backend.
        - [`pinia.md`](docs/55--tech-stack/pinia.md): Gerenciamento de Estado Global.
        - [`playwright.md`](docs/55--tech-stack/playwright.md): Testes End-to-End (E2E).
        - [`postgresql.md`](docs/55--tech-stack/postgresql.md): Sistema de Banco de Dados Relacional.
        - [`redis.md`](docs/55--tech-stack/redis.md): Cache e Filas em Memória.
        - [`tailwind-css.md`](docs/55--tech-stack/tailwind-css.md): Framework CSS Utilitário.
        - [`tanstack-query.md`](docs/55--tech-stack/tanstack-query.md): Gerenciamento de Estado de Servidor.
        - [`typescript.md`](docs/55--tech-stack/typescript.md): Superset Tipado de JavaScript.
        - [`vee-validate-zod.md`](docs/55--tech-stack/vee-validate-zod.md): Validação de Formulários e Schemas.
        - [`vitest.md`](docs/55--tech-stack/vitest.md): Runner de Testes Unitários Frontend.
        - [`vue.md`](docs/55--tech-stack/vue.md): Framework JavaScript Reativo.
    - **[`70--external/`](docs/70--external/)** _(Recursos Externos)_
        - [`README.md`](docs/70--external/README.md): Links e referências externas.
        - [`EvolutionAPI.postman_collection.json`](docs/70--external/EvolutionAPI.postman_collection.json): Collection Postman da API de Mensagens.
    - **[`80--analyses-wip/`](docs/80--analyses-wip/)** _(Análises em Progresso - Docs)_
        - [`README.md`](docs/80--analyses-wip/README.md): Índice de análises e rascunhos (documentação).
    - **[`90--legacies/`](docs/90--legacies/)** _(Legado)_
        - [`README.md`](docs/90--legacies/README.md): Documentação de sistemas e códigos legados.
        - **[`history/`](docs/90--legacies/history/)**: Histórico de banco de dados e decisões.
            - [`DATABASE_ERD.md`](docs/90--legacies/history/DATABASE_ERD.md): Diagrama ER de versões anteriores.
            - [`MULTI_TENANT_SECURITY.md`](docs/90--legacies/history/MULTI_TENANT_SECURITY.md): Análise de segurança multi-tenant legada.
            - [`SEEDERS.md`](docs/90--legacies/history/SEEDERS.md): Histórico de estratégias de seeders.
            - [`TABELAS_MULTI_TENANT.md`](docs/90--legacies/history/TABELAS_MULTI_TENANT.md): Estrutura de tabelas legadas.
        - **[`legacy-system-react/`](docs/90--legacies/legacy-system-react/)**: Dump e schemas do sistema antigo em React.
            - [`0000_baseline_schema.sql`](docs/90--legacies/legacy-system-react/0000_baseline_schema.sql): Schema base SQL.
            - [`0001_baseline_rls.sql`](docs/90--legacies/legacy-system-react/0001_baseline_rls.sql): Row Level Security (RLS) SQL.
            - [`0002_baseline_seeds.sql`](docs/90--legacies/legacy-system-react/0002_baseline_seeds.sql): Seeds base SQL.
            - [`0003_database_objects.sql`](docs/90--legacies/legacy-system-react/0003_database_objects.sql): Objetos de banco SQL.
            - [`0004_expand_demo_schedules.sql`](docs/90--legacies/legacy-system-react/0004_expand_demo_schedules.sql): Expansão de agendamentos demo SQL.
            - [`schema.ts`](docs/90--legacies/legacy-system-react/schema.ts): Schema TypeScript do sistema legado.
    - **[`99--tmps/`](docs/99--tmps/)** _(Temporários)_
        - [`README.md`](docs/99--tmps/README.md): Área de arquivos temporários e descartáveis.
        - [`theme.json`](docs/99--tmps/theme.json): Configuração de tema temporária.
    - **[`node_modules/ai-agent-ide-context-sync/modules/templates/assets/`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/)** _(Modelos de Documentação)_
        - [`README.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/README.md): Guia de uso dos templates.
        - [`tmp--global--doc-folder-readme.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-folder-readme.md): Template para README de diretório.
        - [`tmp--global--doc-entity.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-entity.md): Template para documentação de Entidade.
        - [`tmp--global--doc-tech-pattern.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-pattern.md): Template para Padrão Técnico.
        - [`tmp--global--doc-analysis-rfc.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-analysis-rfc.md): Template para RFC ou Análise Técnica.
        - [`tmp--global--doc-user-guide.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-user-guide.md): Template para Guia do Usuário.
        - [`tmp--global--doc-business-rule.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-business-rule.md): Template para Regra de Negócio.
        - [`tmp--global--doc-tech-stack.md`](node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-tech-stack.md): Template para Item de Stack Tecnológica.

---

## ❓ FAQ (Perguntas Frequentes)

### Geral
1.  **O que é um Tenant?**
    R: É uma "Business" ou Clínica. Cada clínica tem seus dados isolados das outras ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
2.  **Posso instalar em servidor compartilhado?**
    R: Sim, mas recomenda-se VPS (DigitalOcean/AWS) devido ao uso de filas ([Redis](docs/55--tech-stack/redis.md)) e workers.
3.  **O sistema é compatível com LGPD/GDPR?**
    R: Sim, possui recursos de [Soft Deletes](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/soft-deletes.md), Logs de Auditoria e exportação de dados.
4.  **Existe aplicativo móvel?**
    R: Atualmente é um PWA (Progressive Web App) totalmente responsivo.
5.  **Como atualizo o sistema?**
    R: Via `git pull`, `composer install`, `php artisan migrate` e `npm run build` ([DevOps](docs/40--tech-manual/50--devops/README.md)).

### Técnico
6.  **Por que [Inertia.js](docs/55--tech-stack/inertia.md) e não API REST separada?**
    R: Para reduzir a complexidade de manter duas rotas, serializadores e estados duplicados. O Inertia oferece a experiência de SPA com a produtividade de Monolito.
7.  **O que é o `TenantContext`?**
    R: É um singleton que armazena o ID da clínica atual durante a requisição ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
8.  **Como adiciono uma nova coluna no banco?**
    R: Crie uma [Migration](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md) padrão do Laravel. O sistema é banco único, então a alteração reflete para todos os tenants.
9.  **Posso usar UUIDs?**
    R: O sistema usa IDs incrementais por padrão para performance de indexação, mas suporta UUIDs se configurado ([PostgreSQL](docs/55--tech-stack/postgresql.md)).
10. **Onde ficam as regras de validação?**
    R: No Backend em `FormRequests` ([Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)) e no Frontend em schemas [`Zod`](docs/55--tech-stack/vee-validate-zod.md).
11. **Como debugar erros em produção?**
    R: Os logs são salvos em `storage/logs`. Recomendamos usar o `laravel_boost.AiLogProcessor` ([Error Handling](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)).
12. **O que é o "Sync Endpoint"?**
    R: Um padrão de API que retorna apenas dados alterados desde a última sincronização ([Sync Endpoints](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)).

### Desenvolvimento
13. **Como crio um novo módulo?**
    R: Siga o [Guia de Criação de Entidades](docs/40--tech-manual/40--entities/11--new-entity-guide.md).
14. **Preciso saber [Vue.js](docs/55--tech-stack/vue.md) avançado?**
    R: Conhecimentos de Composition API e [Pinia](docs/55--tech-stack/pinia.md) são essenciais.
15. **Como rodo os testes apenas de um arquivo?**
    R: `php artisan test tests/Feature/MeuTeste.php` ([PHPUnit](docs/55--tech-stack/phpunit.md)) ou `npx vitest meu-componente` ([Vitest](docs/55--tech-stack/vitest.md)).
16. **O CSS não está aplicando, o que fazer?**
    R: Verifique se o `npm run dev` está rodando ou se fez o build do [Tailwind v4](docs/55--tech-stack/tailwind-css.md).
17. **Posso usar jQuery?**
    R: Não. O projeto é estritamente [Vue.js](docs/55--tech-stack/vue.md)/Reactive.
18. **Como adiciono uma nova tradução?**
    R: Adicione as chaves em `lang/pt_BR/module.php` e use `{{ $t('module.key') }}` ([i18n](docs/40--tech-manual/i18n.md)).
19. **O que é o [`laravel-orion`](docs/55--tech-stack/laravel-orion.md)?**
    R: Uma lib que gera endpoints de API CRUD automaticamente baseada em Models e Policies.
20. **Como criar um usuário admin via terminal?**
    R: Use o seeder: `php artisan db:seed --class=InitialAccessSeeder` ([Factories & Seeders](docs/40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)).

### Banco de Dados & Performance
21. **O banco aguenta quantos tenants?**
    R: Com [PostgreSQL](docs/55--tech-stack/postgresql.md) bem tunado, milhares. O isolamento é lógico ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
22. **Como funcionam os índices?**
    R: Toda tabela tenant-aware deve ter índice composto `(business_id, column)`.
23. **[Redis](docs/55--tech-stack/redis.md) é obrigatório?**
    R: Opcional em dev, altamente recomendado em produção para Cache e Filas.
24. **Como fazer backup de um tenant específico?**
    R: O backup é do banco inteiro. A restauração parcial requer scripts customizados ([DevOps](docs/40--tech-manual/50--devops/README.md)).
25. **Onde são salvos os arquivos de upload?**
    R: Localmente em `storage/app/public` ou S3 (configurável via `.env`) ([Flysystem S3](docs/55--tech-stack/flysystem-s3.md)).

### Segurança
26. **Como funciona a autenticação?**
    R: [Laravel Sanctum](docs/55--tech-stack/laravel-sanctum.md) (Cookies para Web, Tokens para API externa).
27. **Um tenant pode ver dados de outro?**
    R: Não. O `TenantOwned` scope impede isso no nível da query SQL ([Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)).
28. **As senhas são criptografadas?**
    R: Sim, usando Bcrypt/Argon2 (padrão [Laravel](docs/55--tech-stack/laravel.md)).
29. **Existe Log de Auditoria?**
    R: Sim, alterações críticas são registradas na tabela `user_changelog_views` ([Observers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md)).
30. **Como rotacionar API Keys?**
    R: O usuário pode revogar e gerar novas chaves no painel de configurações.

---

<div align="center">
  <small>Documentação markdown mantida com 💜</small>
</div>
