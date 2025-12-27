# Documentação do Sistema (Índice Legado)

> ⚠️ **Aviso:** Este é um arquivo de preservação histórica. Muitos links abaixo podem estar quebrados devido à reestruturação da documentação. Para o índice atualizado, consulte [docs/README.md](../README.md) ou [docs/40--tech-manual/README.md](../40--tech-manual/README.md).

Bem-vindo à documentação completa do sistema de gestão de clínica. Esta documentação está organizada por categorias para facilitar a navegação.

## 📚 Índice

### Guias Principais

- **[Guia de Adição de Entidades](guia-adicao-entidade.md)** - Guia completo para adicionar novas entidades/tabelas ao sistema (backend e frontend)
- **[Guia de Internacionalização (i18n)](i18n.md)** - Documentação completa sobre internacionalização, incluindo como adicionar novos idiomas
- **[Guia de Lookups](lookups.md)** - Arquitetura e padrões para o sistema de lookups (catálogo central de valores tipados)
- **[Guia de UI para Agentes](guia-ui-agentes.md)** - Diretrizes de estilização e componentização para agentes de IA

### Padrões Backend

- **[Controllers](padroes-backend/controllers.md)** - ResourceController e padrão Orion
- **[Models](padroes-backend/models.md)** - Traits e Concerns (TenantOwned, SyncScopes)
- **[Resources](padroes-backend/resources.md)** - API Resources e serialização
- **[Authorization](padroes-backend/authorization.md)** - Policies e autorização multi-tenant
- **[Multi-Tenancy](padroes-backend/multi-tenancy.md)** - Estratégia de isolamento por tenant
- **[Sync Endpoints](padroes-backend/sync-endpoints.md)** - Sincronização incremental (delta sync)
- **[Error Handling](padroes-backend/error-handling.md)** - Tratamento de erros (RFC 7807)
- **[AI Services](padroes-backend/ai-services.md)** - Sistema de sugestões de IA para erros
- **[Repositories](padroes-backend/repositories.md)** - Camada de acesso a dados
- **[Services](padroes-backend/services.md)** - Camada de lógica de negócio
- **[Observers](padroes-backend/observers.md)** - Eventos de Model

### Padrões Frontend

- **[Catalog Pattern](padroes-frontend/catalog-pattern.md)** - Arquitetura de estado normalizado
- **[TanStack Query](padroes-frontend/tanstack-query.md)** - Padrões e estratégias de queries
- **[Estrutura de Módulos](padroes-frontend/estrutura-modulos.md)** - Organização de módulos por entidade
- **[Componentes Reutilizáveis](padroes-frontend/componentes-reutilizaveis.md)** - EntityIndexPage, EntityFormPage, etc.
- **[HTTP Client](padroes-frontend/http-client.md)** - Cliente HTTP com ETag e cache

### Padrões de Testes

- **[Testes Backend](padroes-testes/backend.md)** - PHPUnit e padrões de testes
- **[Testes Frontend](padroes-testes/frontend.md)** - Vitest, Vue Test Utils e MSW

### Padrões de Banco de Dados

- **[Migrations](padroes-database/migrations.md)** - Estrutura e padrões de migrations
- **[Factories e Seeders](padroes-database/factories-seeders.md)** - Dados de teste e seeders
- **[Memberships](padroes-database/memberships.md)** - ⚠️ **CRÍTICO**: Relacionamento users ↔ business via memberships

### Convenções

- **[Nomenclatura](convencoes/nomenclatura.md)** - Convenções de nomenclatura (backend e frontend)

### Bibliotecas

- **[Bibliotecas Backend](bibliotecas/backend.md)** - Laravel, Orion, Sanctum, etc.
- **[Bibliotecas Frontend](bibliotecas/frontend.md)** - Vue, TanStack Query, Ant Design, etc.

### Entidades

Documentação específica sobre entidades implementadas:

- **[Entidade: Users](entidades/entidade-users.md)** - Documentação da entidade de usuários
- **[Entidade: Services](entidades/entidade-services.md)** - Documentação da entidade de serviços/procedimentos

### Infraestrutura e Deploy

- **[Migração de Banco de Dados](database-migration.md)** - Especificação de migração do sistema legado para Laravel
- **[Deploy com Render](render-blueprint.md)** - Guia de deploy usando Render Blueprint

### Tarefas e Análises

- **[Análise de Camadas das Entidades](tasks/camadas-entidades.md)** - Análise detalhada das camadas de backend e frontend para entidades

### Documentação Histórica

Documentação do sistema legado (mantida para referência histórica):

- **[ERD do Sistema Legado](historico/DATABASE_ERD.md)** - Diagrama de relacionamento de entidades do sistema legado
- **[Segurança Multi-Tenant (Legado)](historico/MULTI_TENANT_SECURITY.md)** - Sistema de segurança multi-tenant do sistema legado
- **[Tabelas Multi-Tenant (Legado)](historico/TABELAS_MULTI_TENANT.md)** - Análise de tabelas multi-tenant do sistema legado
- **[Seeders do Sistema Legado](historico/SEEDERS.md)** - Documentação sobre seeders do sistema legado

## 🗂️ Estrutura de Pastas

```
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
│   ├── controllers.md
│   ├── models.md
│   ├── resources.md
│   ├── authorization.md
│   ├── multi-tenancy.md
│   ├── sync-endpoints.md
│   ├── error-handling.md
│   ├── ai-services.md
│   ├── repositories.md
│   ├── services.md
│   └── observers.md
│
├── padroes-frontend/            # Padrões de frontend
│   ├── catalog-pattern.md
│   ├── tanstack-query.md
│   ├── estrutura-modulos.md
│   ├── componentes-reutilizaveis.md
│   └── http-client.md
│
├── padroes-testes/              # Padrões de testes
│   ├── backend.md
│   └── frontend.md
│
├── padroes-database/            # Padrões de banco de dados
│   ├── migrations.md
│   └── factories-seeders.md
│
├── convencoes/                  # Convenções
│   └── nomenclatura.md
│
├── bibliotecas/                 # Bibliotecas
│   ├── backend.md
│   └── frontend.md
│
├── entidades/                   # Documentação por entidade
│   ├── entidade-users.md
│   └── entidade-services.md
│
├── tasks/                       # Tarefas e análises
│   └── camadas-entidades.md
│
└── historico/                   # Documentação histórica (sistema legado)
    ├── DATABASE_ERD.md
    ├── MULTI_TENANT_SECURITY.md
    ├── TABELAS_MULTI_TENANT.md
    └── SEEDERS.md
```

## 🔗 Referências Cruzadas

### Por Tópico

**Multi-Tenancy:**
- [Padrões Multi-Tenancy](padroes-backend/multi-tenancy.md) - Estratégia completa
- [Memberships](padroes-database/memberships.md) - ⚠️ **CRÍTICO**: Users NÃO têm business_id - relacionamento via memberships
- [Guia de Adição de Entidades - Convenções de Escopo](guia-adicao-entidade.md#convenções-de-escopo)
- [Controllers - Filtro Automático](padroes-backend/controllers.md#resourcecontroller---filtro-automático)
- [Models - TenantOwned](padroes-backend/models.md#1-tenantowned)
- [Authorization - Policies](padroes-backend/authorization.md)
- [Migração de Banco - Multi-Tenant](database-migration.md#multi-tenant-mapeamento-e-regras)
- [Histórico: Segurança Multi-Tenant](historico/MULTI_TENANT_SECURITY.md)

**Lookups:**
- [Guia de Lookups](lookups.md)
- [Guia de Adição de Entidades - Campos com Lookups](guia-adicao-entidade.md#campos-com-lookups-fk--padrões-e-auxiliares)
- [Guia de i18n - Lookups Globais](i18n.md#lookups-globais-ui)

**Internacionalização:**
- [Guia de i18n](i18n.md)
- [Guia de Adição de Entidades - i18n](guia-adicao-entidade.md) (referência indireta)

**Entidades:**
- [Guia de Adição de Entidades](guia-adicao-entidade.md)
- [Estrutura de Módulos Frontend](padroes-frontend/estrutura-modulos.md)
- [Entidade: Users](entidades/entidade-users.md) - ⚠️ **Ver também**: [Memberships](padroes-database/memberships.md)
- [Entidade: Services](entidades/entidade-services.md)
- [Análise de Camadas](tasks/camadas-entidades.md)

**Arquitetura Frontend:**
- [Catalog Pattern](padroes-frontend/catalog-pattern.md) - Estado normalizado
- [TanStack Query](padroes-frontend/tanstack-query.md) - Queries e cache
- [Estrutura de Módulos](padroes-frontend/estrutura-modulos.md) - Organização
- [Componentes Reutilizáveis](padroes-frontend/componentes-reutilizaveis.md) - EntityIndexPage, etc.
- [HTTP Client](padroes-frontend/http-client.md) - Cliente HTTP

**Arquitetura Backend:**
- [Controllers](padroes-backend/controllers.md) - ResourceController e Orion
- [Models](padroes-backend/models.md) - Traits e Concerns
- [Resources](padroes-backend/resources.md) - Serialização API
- [Authorization](padroes-backend/authorization.md) - Policies
- [Sync Endpoints](padroes-backend/sync-endpoints.md) - Sincronização incremental
- [Error Handling](padroes-backend/error-handling.md) - Tratamento de erros com sugestões de IA
- [AI Services](padroes-backend/ai-services.md) - Sistema de sugestões de IA para erros
- [Repositories](padroes-backend/repositories.md) - Camada de acesso a dados
- [Services](padroes-backend/services.md) - Camada de lógica de negócio
- [Observers](padroes-backend/observers.md) - Eventos de Model

**Testes:**
- [Testes Backend](padroes-testes/backend.md) - PHPUnit
- [Testes Frontend](padroes-testes/frontend.md) - Vitest e MSW

**IA e Debugging:**
- [AI Services](padroes-backend/ai-services.md) - Sistema de sugestões de IA para erros
- [Error Handling](padroes-backend/error-handling.md) - Tratamento de erros com integração de IA

**Banco de Dados:**
- [Migrations](padroes-database/migrations.md) - Compatibilidade SQLite/MySQL/PostgreSQL
- [Factories e Seeders](padroes-database/factories-seeders.md) - Dados de teste
- [Memberships](padroes-database/memberships.md) - ⚠️ **CRÍTICO**: Relacionamento users ↔ business (users NÃO têm business_id)

## 📝 Convenções de Documentação

- **Documentação Atual**: Arquivos na raiz de `docs/` e subpastas `entidades/` e `tasks/`
- **Documentação Histórica**: Arquivos em `docs/historico/` - referem-se ao sistema legado e são mantidos apenas para referência
- **Referências**: Use links relativos entre documentos para facilitar navegação
- **Atualização**: Documentação deve ser atualizada sempre que houver mudanças significativas no código

## 🚀 Início Rápido

Para começar a trabalhar com o sistema:

1. **Adicionar uma nova entidade**: Leia o [Guia de Adição de Entidades](guia-adicao-entidade.md)
2. **Adicionar um novo idioma**: Consulte a seção [Como Adicionar um Novo Idioma](i18n.md#como-adicionar-um-novo-idioma) no guia de i18n
3. **Entender a arquitetura**: Veja o [README.md](../README.md) na raiz do projeto
4. **Consultar entidades existentes**: Veja os exemplos em `docs/entidades/`

## 📖 Documentação Adicional

Para informações sobre:
- **Arquitetura geral**: Veja `README.md` na raiz do projeto
- **Configuração de agentes de IA**: Veja `CLAUDE.md`, `AGENTS.md` ou `GEMINI.md` na raiz
- **Estrutura do código**: Explore os diretórios `app/`, `resources/`, `database/` e `tests/`

---

**Última atualização**: 2025-01-15  
**Versão da documentação**: 2.1

---

## 📊 Relatório de Padrões

Para análise completa dos padrões implementados e lacunas na documentação, consulte:

- **[Relatório de Padrões e Lacunas](RELATORIO-PADROES-E-LACUNAS.md)** - Análise detalhada de todos os padrões e oportunidades de melhoria
