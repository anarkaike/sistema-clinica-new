> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Índice Legado

# 🏛️ Índice Legado da Documentação

**Arquivo de preservação histórica do antigo README raiz.**

> 📅 **Última Atualização**: Preservado em 2025 | 👤 **Responsável**: Arquivo
>
> ![Status](https://img.shields.io/badge/Status-Depreciado-red?style=flat-square)
> ![Tipo](https://img.shields.io/badge/Tipo-Arquivo_Histórico-gray?style=flat-square)

---

> [!WARNING]
> **Aviso de Depreciação**: Este arquivo é mantido apenas para referência histórica. Muitos links podem estar quebrados. Para a documentação atual, consulte o [Índice Principal](../README.md).

## 📚 Conteúdo Original

Bem-vindo à documentação completa do sistema de gestão de clínica. Esta documentação está organizada por categorias para facilitar a navegação.

### Guias Principais

- **[Guia de Adição de Entidades](guia-adicao-entidade.md)** - Guia completo para adicionar novas entidades/tabelas ao sistema (backend e frontend)
- **[Guia de Internacionalização (i18n)](../40--tech-manual/i18n.md)** - Documentação completa sobre internacionalização
- **[Guia de Lookups](lookups.md)** - Arquitetura e padrões para o sistema de lookups
- **[Guia de UI para Agentes](ai-agents-ui-guide.md)** - Diretrizes de estilização e componentização

### Padrões Backend

- **[Controllers](../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)** - ResourceController e padrão Orion
- **[Models](../40--tech-manual/20--project-architecture-patterns/backend-patterns/models.md)** - Traits e Concerns (TenantOwned, SyncScopes)
- **[Resources](../40--tech-manual/20--project-architecture-patterns/backend-patterns/resources.md)** - API Resources e serialização
- **[Authorization](../40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)** - Policies e autorização multi-tenant
- **[Multi-Tenancy](../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)** - Estratégia de isolamento por tenant
- **[Sync Endpoints](../40--tech-manual/20--project-architecture-patterns/backend-patterns/sync-endpoints.md)** - Sincronização incremental (delta sync)
- **[Error Handling](../40--tech-manual/20--project-architecture-patterns/backend-patterns/error-handling.md)** - Tratamento de erros (RFC 7807)
- **[AI Services](../40--tech-manual/20--project-architecture-patterns/backend-patterns/ai-services.md)** - Sistema de sugestões de IA para erros
- **[Repositories](../40--tech-manual/20--project-architecture-patterns/backend-patterns/repositories.md)** - Camada de acesso a dados
- **[Services](../40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)** - Camada de lógica de negócio
- **[Observers](../40--tech-manual/20--project-architecture-patterns/backend-patterns/observers.md)** - Eventos de Model

### Padrões Frontend

- **[Catalog Pattern](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)** - Arquitetura de estado normalizado
- **[TanStack Query](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)** - Padrões e estratégias de queries
- **[Estrutura de Módulos](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)** - Organização de módulos por entidade
- **[Componentes Reutilizáveis](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)** - EntityIndexPage, EntityFormPage, etc.
- **[HTTP Client](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/http-client.md)** - Cliente HTTP com ETag e cache

### Padrões de Testes

- **[Testes Backend](../40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)** - PHPUnit e padrões de testes
- **[Testes Frontend](../40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)** - Vitest, Vue Test Utils e MSW

### Padrões de Banco de Dados

- **[Migrations](../40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)** - Estrutura e padrões de migrations
- **[Factories e Seeders](../40--tech-manual/20--project-architecture-patterns/database-patterns/factories-seeders.md)** - Dados de teste e seeders
- **[Memberships](../40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)** - ⚠️ **CRÍTICO**: Relacionamento users ↔ business via memberships

### Convenções

- **[Nomenclatura](../40--tech-manual/00--nomenclatura.md)** - Convenções de nomenclatura (backend e frontend)

### Bibliotecas

- **[Bibliotecas Backend](../40--tech-manual/20--project-architecture-patterns/backend-patterns/backend-libraries.md)** - Laravel, Orion, Sanctum, etc.
- **[Bibliotecas Frontend](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)** - Vue, TanStack Query, Ant Design, etc.

### Entidades

- **[Entidade: Users](../40--tech-manual/40--entities/entities/users.entity.md)** - Documentação da entidade de usuários
- **[Entidade: Services](../40--tech-manual/40--entities/entities/services.entity.md)** - Documentação da entidade de serviços/procedimentos

### Infraestrutura e Deploy

- **[Migração de Banco de Dados](../40--tech-manual/00--database-migration.md)** - Especificação de migração do sistema legado para Laravel
- **[Deploy com Render](../40--tech-manual/50--devops/render-blueprint.md)** - Guia de deploy usando Render Blueprint

### Tarefas e Análises

- **[Análise de Camadas das Entidades](../10--tasks/33--in-dev/00001---camadas-entidades.md)** - Análise detalhada das camadas de backend e frontend para entidades

### Documentação Histórica

- **[ERD do Sistema Legado](../90--legacies/history/DATABASE_ERD.md)** - Diagrama de relacionamento de entidades do sistema legado
- **[Segurança Multi-Tenant (Legado)](../90--legacies/history/MULTI_TENANT_SECURITY.md)** - Sistema de segurança multi-tenant do sistema legado
- **[Tabelas Multi-Tenant (Legado)](../90--legacies/history/TABELAS_MULTI_TENANT.md)** - Análise de tabelas multi-tenant do sistema legado
- **[Seeders do Sistema Legado](../90--legacies/history/SEEDERS.md)** - Documentação sobre seeders do sistema legado

## 🗂️ Estrutura de Pastas Original

```text
docs/
├── README.md                    # Este arquivo - índice principal
├── guia-adicao-entidade.md      # Guia completo para adicionar entidades
├── i18n.md                      # Guia de internacionalização
├── lookups.md                   # Guia de lookups
├── guia-ui-agentes.md           # Guia de UI para agentes
├── database-migration.md        # Migração de banco de dados
├── render-blueprint.md          # Deploy com Render
├── RELATORIO-PADROES-E-LACUNAS.md # Relatório de análise de padrões
│
├── padroes-backend/             # Padrões de backend
├── padroes-frontend/            # Padrões de frontend
├── padroes-testes/              # Padrões de testes
├── padroes-database/            # Padrões de banco de dados
├── convencoes/                  # Convenções
├── bibliotecas/                 # Bibliotecas
├── entidades/                   # Documentação por entidade
├── tasks/                       # Tarefas e análises
└── historico/                   # Documentação histórica (sistema legado)
```
