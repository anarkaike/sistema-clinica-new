
<div align="center">

<h1>Alpha Clinic</h1>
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
  <a href="#início-rápido">⚡ Início Rápido</a> •
  <a href="#funcionalidades-principais">✨ Funcionalidades</a> •
  <a href="#arquitetura-e-camadas">🏗️ Arquitetura</a> •
  <a href="#entidades-principais">📚 Entidades</a> •
  <a href="#documentação">📚 Documentação</a> •
  <a href="#contribuindo">🤝 Contribuindo</a>
</p>

</div>

---

## Visão Geral

Sistema de gestão de clínica com backend Laravel 12 (PHP 8.2), frontend Vue 3 via Inertia e Vite, banco PostgreSQL e testes abrangentes de back e front.

- **Multi-tenant por `business`**: toda referência a `tenant` é `business` e chaves usam `business_id`
- **API REST padronizada**: Resources, Policies e Repositories, além de páginas SPA via Inertia
- **Arquitetura limpa**: separação de responsabilidades, código testável e manutenível

---

## ✨ Funcionalidades Principais

- **Gestão Multi-Tenant**: Sistema completo de isolamento por business/tenant
- **Agendamentos**: Sistema completo de agendamentos com calendário integrado
- **Gestão de Pacientes**: Cadastro completo de pacientes com anamnese
- **Gestão de Serviços**: Catálogo de serviços, categorias e pacotes
- **Financeiro**: Controle de vendas, transações e relatórios
- **Usuários e Permissões**: Sistema RBAC completo com roles e permissions
- **Integrações**: APIs para integração com sistemas externos (calendários, etc.)
- **Internacionalização**: Suporte completo a múltiplos idiomas (pt-BR, en-US, es-ES)
- **Sincronização Delta**: Sincronização incremental para performance
- **Cache Inteligente**: Sistema de cache com persistência IndexedDB
- **Sugestões de IA**: Sistema de sugestões de correção de erros usando IA (Gemini/OpenAI) integrado aos logs

---

## 📋 Requisitos do Sistema

### Backend
- PHP 8.2 ou superior
- Composer 2.x
- PostgreSQL 14 ou superior
- Extensões PHP: `pdo_pgsql`, `mbstring`, `xml`, `curl`, `zip`, `gd`

### Frontend
- Node.js 18 ou superior
- NPM 9+ ou Yarn 1.22+

### Opcional (para desenvolvimento)
- Docker e Docker Compose (para ambiente containerizado)
- Laravel Sail (já incluído no projeto)

---

## ⚡ Início Rápido

### Instalação

1. **Clone o repositório**
   ```bash
   git clone <repository-url>
   cd sistema-clinica-new
   ```

2. **Instale as dependências do backend**
   ```bash
   composer install
   ```

3. **Configure o ambiente**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   
   Edite o `.env` com suas configurações de banco de dados:
   ```env
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=sistema_clinica
   DB_USERNAME=seu_usuario
   DB_PASSWORD=sua_senha
   ```

4. **Execute as migrations**
   ```bash
   php artisan migrate
   ```

5. **Execute os seeders (opcional)**
   ```bash
   php artisan db:seed
   ```

6. **Instale as dependências do frontend**
   ```bash
   npm install
   ```

7. **Compile os assets**
   ```bash
   npm run build
   ```

### Desenvolvimento

Para iniciar o ambiente de desenvolvimento completo:

```bash
composer dev
```

Este comando inicia:
- Servidor Laravel (`php artisan serve`)
- Fila de jobs (`php artisan queue:work`)
- Logs em tempo real (`php artisan pail`)
- Servidor Vite para hot-reload (`npm run dev`)

### Acesso Inicial

Após executar os seeders, você pode acessar o sistema. As credenciais são exibidas durante a execução do seeder `InitialAccessSeeder`.

---

## 🛠️ Tecnologias

### Backend
- `php` 8.2
- `laravel/framework` 12.x
- `inertiajs/inertia-laravel` 2.x
- `laravel/sanctum` 4.x
- `tailflow/laravel-orion`

### Ferramentas
- `laravel/boost` - Inspeção e diagnóstico
- `laravel/mcp` - Ferramentas MCP locais
- `laravel/pint` - Formatação de código
- `laravel/pail` - Logs em tempo real
- `phpunit` 11.x - Testes backend

### Inteligência Artificial
- Sistema de sugestões de IA para correção de erros (integração automática com logs)
- **AiLogProcessor**: Ferramenta MCP avançada para análise consolidada de logs (Frontend + Backend + DB).
- Suporte a múltiplos provedores (Gemini, OpenAI) com fallback automático

### Frontend
- `vue` 3
- `@inertiajs/vue3` 2.x
- `vite` 7
- `tailwindcss` 4
- `ant-design-vue` - Componentes UI
- `pinia` - Gerenciamento de estado
- `@tanstack/vue-query` - Queries e cache
- `fullcalendar` - Calendário
- `apexcharts` - Gráficos

### Testes Frontend
- `vitest` - Framework de testes
- `@vue/test-utils` - Utilitários de teste Vue
- `jsdom` - DOM para testes
- `msw` - Mock Service Worker

---

## 🏗️ Arquitetura e Camadas

### Backend

- **Controllers**: Recebem HTTP, validam com `Requests`, autorizam com `Policies`, chamam `Repositories`/serviços e retornam `Resources`
- **Requests**: Validação/autorização por formulário; centralizam regras e mensagens
- **Resources**: Serialização estável de modelos e coleções para JSON
- **Policies**: Controle de autorização por entidade/ação
- **Repositories**: Acesso a dados isolado; interfaces em `app/Repositories/Contracts` e binds em `app/Providers/RepositoryServiceProvider.php`
- **Providers**: Registram binds, observers, eventos e integrações
- **Middleware**: Autenticação (`EnsureAuthenticated`), Inertia (`HandleInertiaRequests`) e demais preocupações transversais
- **Models**: Entidades com relacionamentos, casts e scopes; observers e eventos para reações a mudanças
- **Events/Listeners/Jobs**: Fluxo assíncrono para integrações e processamento

### Frontend

- **Módulos**: Estrutura modular por entidade (ex.: `resources/js/modules/users`) com `domain`, `data`, `ui`
- **Catalog Pattern**: Estado normalizado com persistência IndexedDB
- **TanStack Query**: Queries e cache com atualização automática
- **Componentes**: Reutilizáveis e organizados por domínio

---

## 🏢 Multi-Tenancy (Business)

- Tabela de tenant é `business`; colunas relacionais usam `business_id`
- Escopos e validações preservam o isolamento por negócio nas consultas e operações
- Middleware `TenantRequestContext` gerencia contexto do tenant automaticamente

Para mais detalhes, consulte a [documentação de Multi-Tenancy](docs/padroes-backend/multi-tenancy.md).

---

## 📚 Entidades Principais

### Core
- ✅ `Business` - Negócios/tenants
- ✅ `MarketVertical` - Verticais de mercado
- ✅ `Module` - Módulos do sistema
- ✅ `Lookup` - Catálogo central de valores tipados
- ✅ `SystemNotification` - Notificações do sistema

### Unidades
- ✅ `BusinessUnit` - Unidades de negócio
- ✅ `BusinessUnitHour` - Horários de funcionamento

### Usuários e Acesso
- ✅ `User` - Usuários do sistema
- ✅ `Role` - Perfis de acesso
- ✅ `Permission` - Permissões
- ✅ `Membership` - Associações usuário-business
- ✅ `NotificationSetting` - Configurações de notificação
- ✅ `PersonalAccessToken` - Tokens de API

### Procedimentos/Serviços
- ✅ `ServiceCategory` - Categorias de serviços
- ✅ `Service` - Serviços/procedimentos
- ✅ `ProfessionalService` - Serviços por profissional
- ✅ `ServicePackage` - Pacotes de serviços
- ✅ `ServicePackageItem` - Itens de pacotes

### Agendamentos
- ✅ `Appointment` - Agendamentos
- ✅ `ScheduleOverride` - Sobrescritas de agenda
- ✅ `Session` - Sessões
- ✅ `UserWorkSchedule` - Horários de trabalho

### Financeiro
- ✅ `Sale` - Vendas
- ✅ `SaleItem` - Itens de venda
- ✅ `Transaction` - Transações

### Pacientes
- ✅ `UserPatient` - Pacientes
- ✅ `PatientFeedback` - Feedback de pacientes
- ✅ `AnamnesisQuestion` - Questões de anamnese
- ✅ `AnamnesisQuestionScope` - Escopos de questões
- ✅ `AnamnesisAnswer` - Respostas de anamnese

### Integrações
- ✅ `AppointmentIntegration` - Integrações de agendamento
- ✅ `CalendarIntegration` - Integrações de calendário
- ✅ `ApiKey` - Chaves de API

### Utilidades/Sistema
- ✅ `Cache`, `CacheLock`, `Job`, `JobBatch`, `FailedJob`, `PasswordResetToken`, `Migration`

---

## 🔐 API e Autenticação

- **Autenticação**: `laravel/sanctum` com `PersonalAccessToken` e sessão; endpoints protegidos por `Policies`
- **API REST**: Controllers em `app/Http/Controllers/Api/*` com `Resources` e `Repositories`; uso de `laravel-orion` para padrões CRUD
- **Web SPA**: Inertia + Vue 3, páginas em `resources/js/Pages` e componentes reutilizáveis em `resources/js/components`

---

## 🎨 Frontend

### UI
- `ant-design-vue` - Biblioteca de componentes
- `tailwindcss` - Framework CSS utilitário
- `lucide-vue-next` - Ícones
- `apexcharts` - Gráficos

### Estado
- `pinia` - Gerenciamento de estado
- `@tanstack/vue-query` - Queries e cache com persistência (`idb-keyval`)

### Calendário
- `@fullcalendar/vue3` - Calendário completo
- Interações de agenda

### Módulos
- Estrutura modular (ex.: `resources/js/modules/users`) com `domain`, `data`, `ui`

Para mais detalhes sobre padrões frontend, consulte a [documentação de padrões frontend](docs/padroes-frontend/).

---

## 🧪 Testes

### Backend
- **PHPUnit** em `tests/Unit` e `tests/Feature`
- Testes de relações, soft deletes, binds de repositório, cadastro de clínica
- Comando: `composer test`

### Frontend
- **Vitest + Test Utils** em `resources/js/**/__tests__` e `resources/css/__tests__`
- Testes de UI, layout, calendário, gráficos, stores, utils
- Comando: `npm test`

Para mais detalhes, consulte a [documentação de testes](docs/padroes-testes/).

---

## 💾 Banco de Dados

- **Engine**: `pgsql` por padrão (`.env.example` com `DB_CONNECTION=pgsql`)
- **Suporte Multi-Driver**: Migrations compatíveis com SQLite (testes), MySQL e PostgreSQL (produção)
- **Migrations**: Diretório `database/migrations` cobre módulos de negócio, unidades, usuários, procedimentos, financeiro, agenda, pacientes, integrações e utilitários
- **Factories/Seeders**: `database/factories` para todas as entidades; `seeders/InitialAccessSeeder.php` para acesso inicial
- **Convenção**: Relações multi-tenant via `business_id`

Para mais detalhes, consulte a [documentação de banco de dados](docs/padroes-database/).

---

## 📐 Convenções e Padrões

- **Repositories**: Binds em `app/Providers/RepositoryServiceProvider.php` para todas as interfaces/implementações
- **Requests/Resources/Policies**: Controllers finos com validação, autorização e serialização separadas
- **Observers/Events/Jobs**: Efeitos colaterais e integrações assíncronas desacopladas
- **Estilo**: Componentes Vue reutilizáveis; páginas Inertia por domínio; stores e queries com isolamento

---

## 📁 Estrutura de Pastas (alto nível)

- `app/Http/Controllers/Api` - Endpoints REST por domínio
- `app/Repositories` e `app/Repositories/Contracts` - Acesso a dados com interfaces/implementações
- `app/Policies`, `app/Http/Requests`, `app/Http/Resources` - Autorização, validação e serialização
- `app/Providers` - Providers de autenticação, eventos e repositórios
- `resources/js` - Páginas Inertia, componentes, módulos, stores e utilitários
- `database/migrations|factories|seeders` - Schema, geração e carga de dados
- `tests/Unit|Feature` - Testes de back-end; testes de front em `resources/js/**/__tests__`

---

## 🔧 Ferramentas MCP e Boost

- **`laravel/boost`**: Inspeção e diagnóstico de aplicação e código
- **`laravel/mcp`**: Ferramentas MCP locais para obter versão, pacotes e (quando ativo) estrutura de banco
- **Uso**: Relatórios de versão e pacotes via MCP; schema de banco por migrations e ferramentas MCP

---

## ⌨️ Comandos Úteis

- `composer setup` - Instala dependências, configura `.env`, gera chave, migra, instala e build front
- `composer dev` - Ambiente completo com servidor, filas, logs e Vite
- `composer test` - Executa testes de back-end
- `npm test` - Executa testes de front-end
- `npm run build` - Compila assets para produção
- `npm run dev` - Inicia servidor de desenvolvimento Vite

---

## 💡 Exemplos de Uso

### Criar uma Nova Entidade

Siga o [guia completo](docs/guia-adicao-entidade.md) para adicionar uma nova entidade:

```bash
# 1. Criar migration
php artisan make:migration create_exemplo_table

# 2. Criar model
php artisan make:model Exemplo

# 3. Criar controller
php artisan make:controller Api/ExemploController

# 4. Criar resource
php artisan make:resource ExemploResource

# 5. Criar policy
php artisan make:policy ExemploPolicy
```

### Executar Testes

```bash
# Testes backend
composer test

# Testes frontend
npm test

# Testes específicos
php artisan test --filter=UserTest
npm test -- users.store.test.ts
```

### Comandos Úteis

```bash
# Limpar caches
php artisan optimize:clear

# Recriar banco de dados
php artisan migrate:fresh --seed

# Formatar código (Pint)
vendor/bin/pint
```

---

## 📚 Documentação

Este projeto possui documentação extensa e completa. **Comece por aqui:**

### 🚀 Para Começar

- **[Índice Completo da Documentação](docs/README.md)** - Navegue por toda a documentação
- **[Guia de Adição de Entidades](docs/guia-adicao-entidade.md)** - Como adicionar novas entidades ao sistema
- **[Guia de Internacionalização](docs/i18n.md)** - Sistema completo de i18n

### 📖 Guias Principais

- **[Sistema de Lookups](docs/lookups.md)** - Catálogo central de valores tipados
- **[Diretrizes de UI para Agentes](docs/guia-ui-agentes.md)** - Padrões de estilização

### 🏗️ Padrões Arquiteturais

**Backend:**
- [Controllers](docs/padroes-backend/controllers.md) - ResourceController e Orion
- [Models](docs/padroes-backend/models.md) - Traits e Concerns
- [Resources](docs/padroes-backend/resources.md) - Serialização API
- [Authorization](docs/padroes-backend/authorization.md) - Policies
- [Multi-Tenancy](docs/padroes-backend/multi-tenancy.md) - Isolamento por tenant
- [Sync Endpoints](docs/padroes-backend/sync-endpoints.md) - Sincronização incremental
- [Error Handling](docs/padroes-backend/error-handling.md) - Tratamento de erros com sugestões de IA
- [AI Services](docs/padroes-backend/ai-services.md) - Sistema de sugestões de IA para erros
- [Repositories](docs/padroes-backend/repositories.md) - Camada de acesso a dados
- [Services](docs/padroes-backend/services.md) - Lógica de negócio
- [Observers](docs/padroes-backend/observers.md) - Eventos de Model

**Frontend:**
- [Catalog Pattern](docs/padroes-frontend/catalog-pattern.md) - Estado normalizado
- [TanStack Query](docs/padroes-frontend/tanstack-query.md) - Padrões de queries
- [Estrutura de Módulos](docs/padroes-frontend/estrutura-modulos.md) - Organização
- [Componentes Reutilizáveis](docs/padroes-frontend/componentes-reutilizaveis.md) - EntityIndexPage, etc.
- [HTTP Client](docs/padroes-frontend/http-client.md) - Cliente HTTP

**Testes:**
- [Testes Backend](docs/padroes-testes/backend.md) - PHPUnit
- [Testes Frontend](docs/padroes-testes/frontend.md) - Vitest

**Database:**
- [Migrations](docs/padroes-database/migrations.md) - Estrutura e padrões (compatibilidade SQLite/MySQL/PostgreSQL)
- [Factories e Seeders](docs/padroes-database/factories-seeders.md) - Dados de teste

### 📊 Análises e Relatórios

- [Relatório de Padrões e Lacunas](docs/RELATORIO-PADROES-E-LACUNAS.md) - Análise completa
- [Plano de Ação de Melhorias](docs/PLANO-ACAO-MELHORIAS.md) - Melhorias planejadas

### 📜 Documentação Histórica

- [Sistema Legado](docs/historico/) - Documentação do sistema anterior (referência)

---

## 🚀 Deploy em Produção

### Render Blueprint

O projeto inclui suporte para deploy automático via Render Blueprint:

- **[Guia de Deploy com Render](docs/render-blueprint.md)** - Deploy completo com Render

### Configuração de Produção

1. Configure variáveis de ambiente de produção
2. Execute migrations: `php artisan migrate --force`
3. Otimize autoloader: `composer install --optimize-autoloader --no-dev`
4. Cache de configuração: `php artisan config:cache`
5. Cache de rotas: `php artisan route:cache`
6. Cache de views: `php artisan view:cache`
7. Compile assets: `npm run build`

### Variáveis de Ambiente Importantes

```env
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=pgsql
QUEUE_CONNECTION=database
CACHE_DRIVER=redis
SESSION_DRIVER=redis

# IA (apenas desenvolvimento - não habilitar em produção)
AI_ENABLED=false
```

### Comandos de Produção

```bash
# Executar migrations
php artisan migrate --force

# Limpar caches
php artisan optimize:clear

# Otimizar para produção
php artisan optimize

# Compilar assets
npm run build
```

---

## 🤖 Inteligência Artificial

O sistema possui integração completa com serviços de IA para fornecer sugestões inteligentes de correção de erros.

### Características

- **Integração Automática**: Todas as exceções recebem sugestões de IA automaticamente nos logs (quando `APP_DEBUG=true`)
- **Múltiplos Provedores**: Suporte a Google Gemini e OpenAI com fallback automático
- **Extensível**: Arquitetura permite adicionar novos provedores facilmente
- **Seguro**: Funciona apenas em desenvolvimento (`APP_DEBUG=true`)

### Configuração Rápida

```env
AI_ENABLED=true
AI_GEMINI_API_KEY=your_key_here
# ou
AI_OPENAI_API_KEY=your_key_here
```

Para mais detalhes, consulte a [documentação completa de AI Services](docs/padroes-backend/ai-services.md).

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, siga estas diretrizes:

### Processo de Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código

- **Backend**: Siga os padrões Laravel e use `vendor/bin/pint` para formatação
- **Frontend**: Siga os padrões Vue 3 e use ESLint/Prettier
- **Testes**: Adicione testes para novas funcionalidades
- **Documentação**: Atualize a documentação em `/docs` quando necessário

### Antes de Contribuir

- Leia a [documentação completa](docs/README.md)
- Consulte o [guia de adição de entidades](docs/guia-adicao-entidade.md)
- Verifique os [padrões de backend](docs/padroes-backend/) e [frontend](docs/padroes-frontend/)
- Execute os testes: `composer test` e `npm test`

---
