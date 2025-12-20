
<div align="center">

<h1>Sistema de Clínica</h1>
<h2>Sistema para gerenciar agendamentos</h2>
<p><strong>Laravel 12 + Vue 3 (Inertia) + PostgreSQL</strong><br/>Arquitetura limpa, multi-tenant por <code>business</code>, APIs padronizadas e testes completos.</p>

<p>
  <img alt="Laravel" src="https://img.shields.io/badge/Laravel-12.x-FF2D20?logo=laravel&logoColor=white"/>
  <img alt="PHP" src="https://img.shields.io/badge/PHP-8.2-777BB3?logo=php&logoColor=white"/>
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?logo=postgresql&logoColor=white"/>
  <img alt="Vue" src="https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white"/>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white"/>
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white"/>
  <img alt="Inertia" src="https://img.shields.io/badge/Inertia-2-5A67D8"/>
  <img alt="Sanctum" src="https://img.shields.io/badge/Sanctum-4-0EA5E9"/>
  <img alt="PHPUnit" src="https://img.shields.io/badge/PHPUnit-11-6C757D?logo=php"/>
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white"/>
</p>

<p>
  <a href="#setup-e-execucao">⚡ Início Rápido</a> •
  <a href="#arquitetura-e-camadas">🏗️ Arquitetura</a> •
  <a href="#entidades-principais">📚 Entidades</a> •
  <a href="#api-e-autenticacao">🔐 API</a> •
  <a href="#frontend">🎨 Frontend</a> •
  <a href="#testes">🧪 Testes</a>
</p>

</div>

**Visão Geral**
- Sistema de gestão de clínica com backend Laravel 12 (PHP 8.2), frontend Vue 3 via Inertia e Vite, banco PostgreSQL e testes abrangentes de back e front.
- Multi-tenant por `business`: toda referência a `tenant` é `business` e chaves usam `business_id`.
- API REST padronizada com Resources, Policies e Repositories, além de páginas SPA via Inertia.

**Tecnologias**
- Backend: `php` 8.2, `laravel/framework` 12.x, `inertiajs/inertia-laravel` 2.x, `laravel/sanctum` 4.x, `tailflow/laravel-orion`.
- Ferramentas: `laravel/boost`, `laravel/mcp`, `laravel/pint`, `laravel/pail`, `phpunit` 11.x.
- Frontend: `vue` 3, `@inertiajs/vue3`, `vite` 7, `tailwindcss` 4, `ant-design-vue`, `pinia`, `@tanstack/vue-query`, `fullcalendar`, `apexcharts`.
- Testes front: `vitest`, `@vue/test-utils`, `jsdom`, `msw`.

**Arquitetura e Camadas**
- Controllers: recebem HTTP, validam com `Requests`, autorizam com `Policies`, chamam `Repositories`/serviços e retornam `Resources`.
- Requests: validação/autorização por formulário; centralizam regras e mensagens.
- Resources: serialização estável de modelos e coleções para JSON.
- Policies: controle de autorização por entidade/ação.
- Repositories: acesso a dados isolado; interfaces em `app/Repositories/Contracts` e binds em `app/Providers/RepositoryServiceProvider.php`.
- Providers: registram binds, observers, eventos e integrações.
- Middleware: autenticação (`EnsureAuthenticated`), Inertia (`HandleInertiaRequests`) e demais preocupações transversais.
- Models: entidades com relacionamentos, casts e scopes; observers e eventos para reações a mudanças.
- Events/Listeners/Jobs: fluxo assíncrono para integrações e processamento.

**Multi-Tenancy (Business)**
- Tabela de tenant é `business`; colunas relacionais usam `business_id`.
- Escopos e validações preservam o isolamento por negócio nas consultas e operações.

**Entidades Principais**
- Core: ✅ `Business`, ✅ `MarketVertical`, ✅ `Module`, ✅ `Lookup`, ✅ `SystemNotification`.
- Unidades: ✅ `BusinessUnit`, ✅ `BusinessUnitHour`.
- Usuários e Acesso: ✅ `User`, ✅ `Role`, ✅ `Permission`, ✅ `Membership`, ✅ `NotificationSetting`, ✅ `PersonalAccessToken`.
- Procedimentos/Serviços: ✅ `ServiceCategory`, ✅ `Service`, ✅ `ProfessionalService`, ✅ `ServicePackage`, ✅ `ServicePackageItem`.
- Agendamentos: ✅ `Appointment`, ✅ `ScheduleOverride`, ✅ `Session`, ✅ `UserWorkSchedule`.
- Financeiro: ✅ `Sale`, ✅ `SaleItem`, ✅ `Transaction`.
- Pacientes: ✅ `UserPatient`, ✅ `PatientFeedback`, ✅ `AnamnesisQuestion`, ✅ `AnamnesisQuestionScope`, ✅ `AnamnesisAnswer`.
- Integrações: ✅ `AppointmentIntegration`, ✅ `CalendarIntegration`, ✅ `ApiKey`.
- Utilidades/Sistema: ✅ `Cache`, ✅ `CacheLock`, ✅ `Job`, ✅ `JobBatch`, ✅ `FailedJob`, ✅ `PasswordResetToken`, ✅ `Migration`.

**API e Autenticação**
- Autenticação: `laravel/sanctum` com `PersonalAccessToken` e sessão; endpoints protegidos por `Policies`.
- API REST: controllers em `app/Http/Controllers/Api/*` com `Resources` e `Repositories`; uso de `laravel-orion` para padrões CRUD.
- Web SPA: Inertia + Vue 3, páginas em `resources/js/Pages` e componentes reutilizáveis em `resources/js/components`.

**Frontend**
- UI:
  - `ant-design-vue`
  - `tailwindcss`
  - ícones `lucide-vue-next`
  - gráficos `apexcharts`
- Estado:
  - `pinia`
  - `@tanstack/vue-query` com persistência (`idb-keyval`)
- Calendário:
  - `@fullcalendar/vue3`
  - interações de agenda
- Módulos:
  - estrutura modular (ex.: `resources/js/modules/users`) com `domain`, `data`, `ui`

**Testes**
- Back-end: PHPUnit em `tests/Unit` e `tests/Feature` (ex.: relações, soft deletes, binds de repositório, cadastro de clínica).
- Front-end: Vitest + Test Utils em `resources/js/**/__tests__` e `resources/css/__tests__` (UI, layout, calendário, gráficos, stores, utils).
- Comandos: `composer test` para back; `npm test` para front.

**Setup e Execução**
- Requisitos: `PHP 8.2+`, `Node 18+`, `PostgreSQL 14+`.
- Instalação: `composer setup` para composer, `.env`, `key:generate`, `migrate`, `npm install` e `npm run build`.
- Desenvolvimento: `composer dev` inicia `php artisan serve`, fila, logs (`pail`) e `vite` simultaneamente.
- Scripts frontend: `npm run dev`, `npm run build`, `npm test`.

**Banco de Dados**
- Engine: `pgsql` por padrão (`.env.example` com `DB_CONNECTION=pgsql`).
- Migrations: diretório `database/migrations` cobre módulos de negócio, unidades, usuários, procedimentos, financeiro, agenda, pacientes, integrações e utilitários.
- Factories/Seeders: `database/factories` para todas as entidades; `seeders/InitialAccessSeeder.php` para acesso inicial.
- Convenção: relações multi-tenant via `business_id`.

**Convenções e Padrões**
- Repositories: binds em `app/Providers/RepositoryServiceProvider.php` para todas as interfaces/implementações.
- Requests/Resources/Policies: controllers finos com validação, autorização e serialização separadas.
- Observers/Events/Jobs: efeitos colaterais e integrações assíncronas desacopladas.
- Estilo: componentes Vue reutilizáveis; páginas Inertia por domínio; stores e queries com isolamento.

**Estrutura de Pastas (alto nível)**
- `app/Http/Controllers/Api`: endpoints REST por domínio.
- `app/Repositories` e `app/Repositories/Contracts`: acesso a dados com interfaces/implementações.
- `app/Policies`, `app/Http/Requests`, `app/Http/Resources`: autorização, validação e serialização.
- `app/Providers`: providers de autenticação, eventos e repositórios.
- `resources/js`: páginas Inertia, componentes, módulos, stores e utilitários.
- `database/migrations|factories|seeders`: schema, geração e carga de dados.
- `tests/Unit|Feature`: testes de back-end; testes de front em `resources/js/**/__tests__`.

**Ferramentas MCP e Boost**
- `laravel/boost`: inspeção e diagnóstico de aplicação e código.
- `laravel/mcp`: ferramentas MCP locais para obter versão, pacotes e (quando ativo) estrutura de banco.
- Uso: relatórios de versão e pacotes via MCP; schema de banco por migrations e ferramentas MCP.

**Comandos Úteis**
- `composer setup`: instala dependências, configura `.env`, gera chave, migra, instala e build front.
- `composer dev`: ambiente completo com servidor, filas, logs e Vite.
- `composer test`: executa testes de back-end.
- `npm test`: executa testes de front-end.

**Documentação**
- Documentação completa disponível em `/docs` - consulte `docs/README.md` para o índice principal.
- Guias principais:
  - `docs/guia-adicao-entidade.md` - Guia completo para adicionar novas entidades
  - `docs/i18n.md` - Guia de internacionalização
  - `docs/lookups.md` - Sistema de lookups
  - `docs/guia-ui-agentes.md` - Diretrizes de UI para agentes de IA
- Documentação histórica do sistema legado em `docs/historico/`.

**Licença**
- Projeto sob licença MIT.

---
## Catálogo Local e Paginação (Users)

Arquitetura de cache e listagem foi padronizada para performance e consistência:

- Catálogo Pinia por entidade (`users.store`):
  - `records`: Map id → registro
  - `order`: array de ids na ordem
  - `indexes`: metadados por chave de consulta (ids, meta, lastSyncAt)
  - `summaries`: metadados agregados por consulta (meta.total, serverTime)
- Persistência:
  - IndexedDB `sistema-clinica/catalog` com chave `users`
  - Payload: `{ records, order, indexes, summaries }`
  - Migração automática do legado (`byId/allIds`)
- Busca:
  - Client-side instantânea com `searchLive`
  - Server-side com debounce usando `search` e atualização do catálogo ao retornar
- Paginação:
  - UI calcula páginas com `summary.meta.total` do servidor e `pageSize` da UI
  - Independente de quantas páginas foram carregadas
- Utilitários comuns:
  - `common/http/queryParams.ts`: normaliza `search`, `page`, `filters` e mapeia `per_page → limit`
  - `common/lists/useFilteredPagedList.ts`: filtra, escopa e pagina sobre o catálogo
  - `common/lists/pagination.ts`: `computePages(total, pageSize)`
  - `common/lists/lastSync.ts`: `formatLastSync(meta)`

### Fluxo
1. Hidratar o catálogo no bootstrap antes do `app.mount`
2. Renderizar sempre do catálogo para resposta instantânea
3. Disparar request com debounce; ao retornar, atualizar `records`, `indexes` e `summaries`
4. Calcular páginas com `total` do servidor e `pageSize` da UI

### Replicação
Para novas entidades, criar `modules/<entidade>/utils/filter.ts`, store `<entidade>.store.ts` com mesmo contrato e usar os utilitários comuns.
