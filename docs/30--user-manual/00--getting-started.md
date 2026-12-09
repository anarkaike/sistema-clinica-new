> 🍞 **Caminho**: [Home](../README.md) > [Manual do Usuário](./README.md) > Início Rápido

# 🚀 Início Rápido

**Guia passo-a-passo para rodar o projeto em sua máquina local.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Responsável**: DevOps
>
> ![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)

## ⚡ Instalação e Execução

### Pré-requisitos
*   PHP 8.4+
*   Node.js 22.12+
*   PostgreSQL 14+
*   Composer
*   Redis (Opcional para dev, recomendado)

### 1. Configuração Inicial

```bash
# Instalar dependências PHP e Node
composer install
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Gerar chave da aplicação
php artisan key:generate
```

### 2. Banco de Dados

Crie um banco de dados vazio no PostgreSQL e configure o `.env`:

```ini
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=sistema_clinica
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

Em seguida, rode o script de ambiente fresco:

```bash
# Cria tabelas e popula com dados de teste
npm run db:fresh-env
```

### 3. Rodando o Servidor

Utilize o comando unificado para rodar Backend (Laravel), Frontend (Vite) e Queue Worker:

```bash
npm run dev
```

Acesse: `http://localhost:8000`

---

# 📚 Índice de Documentação

**Bem-vindo à documentação completa do sistema de gestão de clínica. Esta documentação está organizada por categorias para facilitar a navegação.**

> ![Tipo](https://img.shields.io/badge/Tipo-Índice_Geral-blue?style=flat-square)

## 📚 Índice de Documentação

### 🌟 Guias Principais

| Guia | Descrição |
| :--- | :--- |
| **[Guia de Adição de Entidades](../40--tech-manual/40--entities/00--getting-started.md)** | Guia completo para adicionar novas entidades/tabelas ao sistema (backend e frontend). |
| **[Guia de Internacionalização (i18n)](../40--tech-manual/i18n.md)** | Documentação completa sobre internacionalização, incluindo como adicionar novos idiomas. |
| **[Guia de Lookups](../40--tech-manual/00--lookups.md)** | Arquitetura e padrões para o sistema de lookups (catálogo central de valores tipados). |
| **[Guia de UI para Agentes](../00--intro/ui-guide.md)** | Diretrizes de estilização e componentização para agentes de IA. |

### 🛠️ Padrões Backend

<details>
<summary><strong>Ver Padrões de Backend</strong></summary>

| Padrão | Descrição |
| :--- | :--- |
| **[Controllers](../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)** | ResourceController e padrão Orion. |
| **[Models](../40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md)** | Traits e Concerns (TenantOwned, SyncScopes). |
| **[Resources](../40--tech-manual/20--project-architecture-patterns/backend-patterns/resources.md)** | API Resources e serialização. |
| **[Authorization](../40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)** | Policies e autorização multi-tenant. |
| **[Multi-Tenancy](../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)** | Estratégia de isolamento por tenant. |
| **[Sync Endpoints](../40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)** | Sincronização incremental (delta sync). |
| **[Error Handling](../40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)** | Tratamento de erros (RFC 7807). |
| **[AI Services](../40--tech-manual/20--project-architecture-patterns/backend-patterns/ai-services.md)** | Sistema de sugestões de IA para erros. |
| **[Repositories](../40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md)** | Camada de acesso a dados. |
| **[Services](../40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)** | Camada de lógica de negócio. |
| **[Observers](../40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md)** | Eventos de Model. |

</details>

### 💻 Padrões Frontend

<details>
<summary><strong>Ver Padrões de Frontend</strong></summary>

| Padrão | Descrição |
| :--- | :--- |
| **[Catalog Pattern](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)** | Arquitetura de estado normalizado. |
| **[TanStack Query](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)** | Padrões e estratégias de queries. |
| **[Estrutura de Módulos](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)** | Organização de módulos por entidade. |
| **[Componentes Reutilizáveis](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)** | EntityIndexPage, EntityFormPage, etc. |
| **[HTTP Client](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md)** | Cliente HTTP com ETag e cache. |

</details>

### 🧪 Padrões de Testes

| Padrão | Descrição |
| :--- | :--- |
| **[Testes Backend](../40--tech-manual/20--project-architecture-patterns/tests-patterns/backend.md)** | PHPUnit e padrões de testes. |
| **[Testes Frontend](../40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend.md)** | Vitest, Vue Test Utils e MSW. |

### 🗄️ Padrões de Banco de Dados

| Padrão | Descrição |
| :--- | :--- |
| **[Migrations](../40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)** | Estrutura e padrões de migrations. |
| **[Factories e Seeders](../40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)** | Dados de teste e seeders. |
| **[Memberships](../40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)** | ⚠️ **CRÍTICO**: Relacionamento users ↔ business via memberships. |

### 📝 Convenções

*   **[Nomenclatura](../40--tech-manual/00--nomenclatura.md)** - Convenções de nomenclatura (backend e frontend)

### 📦 Bibliotecas

*   **[Bibliotecas Backend](../40--tech-manual/20--project-architecture-patterns/backend-patterns/backend-libraries.md)** - Laravel, Orion, Sanctum, etc.
*   **[Bibliotecas Frontend](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)** - Vue, TanStack Query, Ant Design, etc.

### 🧩 Entidades

Documentação específica sobre entidades implementadas:

*   **[Entidade: Users](../40--tech-manual/40--entities/entities/users.entity.md)** - Documentação da entidade de usuários
*   **[Entidade: Services](../40--tech-manual/40--entities/entities/services.entity.md)** - Documentação da entidade de serviços/procedimentos

### 🏗️ Infraestrutura e Deploy

*   **[Migração de Banco de Dados](../40--tech-manual/00--database-migration.md)** - Especificação de migração do sistema legado para Laravel
*   **[Deploy com Render](../40--tech-manual/50--devops/render-blueprint.md)** - Guia de deploy usando Render Blueprint

### 📋 Tarefas e Análises
