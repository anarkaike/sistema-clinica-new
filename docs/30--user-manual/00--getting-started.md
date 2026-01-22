> 🍞 **Caminho**: [Home](../README.md) > [Manual do Usuário](./README.md) > Início Rápido

# 🚀 Início Rápido

**Guia passo-a-passo para rodar o projeto em sua máquina local.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Responsável**: DevOps
>
> ![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)

## ⚡ Instalação e Execução

### Pré-requisitos
*   PHP 8.2+
*   Node.js 20+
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
| **[Guia de UI para Agentes](../00--intro/ai-agents-ui-guide.md)** | Diretrizes de estilização e componentização para agentes de IA. |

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

*   **Fila Viva de Tasks** → use o CLI abaixo (ou `/go-task`) para consultar o SSoT localizado em `.ai-workspace/tasks/` sem precisar abrir o diretório privado:
    ```bash
    npm run ai:tasks:view -- --status in-dev
    npm run ai:tasks:view -- --status backlog
    ```
    Ao fechar uma entrega, execute `npm run ai:tasks:checklist` para garantir o handoff com ClickUp/Changelog.
*   **Planos e Análises** → acesse os relatórios oficiais com:
    ```bash
    npm run ai:analysis:list
    ```
    O comando lista os arquivos de `.ai-workspace/analysis/` e fornece o caminho seguro para leitura. Se precisar de um diagnóstico específico, peça o link ao time técnico.

### 🏛️ Documentação Histórica

Documentação do sistema legado (mantida para referência histórica):

*   **[ERD do Sistema Legado](../90--legacies/history/DATABASE_ERD.md)**
*   **[Segurança Multi-Tenant (Legado)](../90--legacies/history/MULTI_TENANT_SECURITY.md)**
*   **[Tabelas Multi-Tenant (Legado)](../90--legacies/history/TABELAS_MULTI_TENANT.md)**
*   **[Seeders do Sistema Legado](../90--legacies/history/SEEDERS.md)**

## 🗂️ Estrutura de Pastas

```
docs/
├── 00--intro/                       # Introdução e guias para Agentes IA
├── 20--changelog/                   # Histórico de mudanças
├── 30--user-manual/                 # Manuais para o usuário final
│   └── 00--getting-started.md       # Este arquivo
├── 40--tech-manual/                 # Manual técnico
│   ├── 00--nomenclatura.md          # Convenções
│   ├── 00--i18n.md                  # Internacionalização
│   ├── 00--lookups.md               # Lookups
│   ├── 20--project-architecture-patterns/ # Padrões de arquitetura
│   │   ├── backend-patterns/
│   │   ├── frontend-patterns/
│   │   ├── database-patterns/
│   │   └── tests-patterns/
│   ├── 40--entities/                # Documentação de entidades
│   └── 50--devops/                  # Infraestrutura
├── 70--external/                    # Arquivos externos (Postman, etc)
├── 80--analyses-wip/                # Análises em progresso
└── 90--legacies/                    # Documentação legada
```

## 🔗 Referências Cruzadas

### Por Tópico

#### Multi-Tenancy
*   [Padrões Multi-Tenancy](../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)
*   [Memberships](../40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)
*   [Controllers - Filtro Automático](../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md#resourcecontroller---filtro-automático)
*   [Models - TenantOwned](../40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md#1-tenantowned)

#### Lookups
*   [Guia de Lookups](../40--tech-manual/00--lookups.md)
*   [Guia de i18n - Lookups Globais](../40--tech-manual/i18n.md#lookups-globais-ui)

#### Internacionalização
*   [Guia de i18n](../40--tech-manual/i18n.md)

#### Arquitetura Frontend
*   [Catalog Pattern](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)
*   [TanStack Query](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)
*   [Estrutura de Módulos](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)

#### Arquitetura Backend
*   [Controllers](../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)
*   [Models](../40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md)
*   [Authorization](../40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)
*   [Error Handling](../40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)

## 📝 Convenções de Documentação

::: info Regras
- **Documentação Atual**: Arquivos na raiz de `docs/` e subpastas `40--tech-manual/`
- **Documentação Histórica**: Arquivos em `docs/90--legacies/` - referem-se ao sistema legado e são mantidos apenas para referência
- **Referências**: Use links relativos entre documentos para facilitar navegação
- **Atualização**: Documentação deve ser atualizada sempre que houver mudanças significativas no código
:::

## 🚀 Como Começar

Para começar a trabalhar com o sistema:

1.  **Adicionar uma nova entidade**: Leia o [Guia de Adição de Entidades](../40--tech-manual/40--entities/00--getting-started.md)
2.  **Adicionar um novo idioma**: Consulte a seção [Como Adicionar um Novo Idioma](../40--tech-manual/i18n.md#como-adicionar-um-novo-idioma) no guia de i18n
3.  **Entender a arquitetura**: Veja o [README.md](../README.md) na raiz do projeto
4.  **Consultar entidades existentes**: Veja os exemplos em `docs/40--tech-manual/40--entities/`

## 📖 Documentação Adicional

Para informações sobre:
- **Arquitetura geral**: Veja `README.md` na raiz do projeto
- **Configuração de agentes de IA**: Veja `CLAUDE.md`, `AGENTS.md` ou `GEMINI.md` na raiz
- **Estrutura do código**: Explore os diretórios `app/`, `resources/`, `database/` e `tests/`

---

> **Última atualização**: 2025-12-27 | **Versão da documentação**: 2.2

## 📊 Relatório de Padrões

Para análise completa dos padrões implementados e lacunas na documentação, consulte:

*   **[Relatório de Padrões e Lacunas](../80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md)** - Análise detalhada de todos os padrões e oportunidades de melhoria
