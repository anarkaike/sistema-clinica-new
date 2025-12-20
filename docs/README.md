# Documentação do Sistema

Bem-vindo à documentação completa do sistema de gestão de clínica. Esta documentação está organizada por categorias para facilitar a navegação.

## 📚 Índice

### Guias Principais

- **[Guia de Adição de Entidades](guia-adicao-entidade.md)** - Guia completo para adicionar novas entidades/tabelas ao sistema (backend e frontend)
- **[Guia de Internacionalização (i18n)](i18n.md)** - Documentação completa sobre internacionalização, incluindo como adicionar novos idiomas
- **[Guia de Lookups](lookups.md)** - Arquitetura e padrões para o sistema de lookups (catálogo central de valores tipados)
- **[Guia de UI para Agentes](guia-ui-agentes.md)** - Diretrizes de estilização e componentização para agentes de IA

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
├── database-migration.md         # Migração de banco de dados
├── render-blueprint.md          # Deploy com Render
├── entidades/                   # Documentação por entidade
│   ├── entidade-users.md
│   └── entidade-services.md
├── tasks/                       # Tarefas e análises
│   └── camadas-entidades.md
└── historico/                   # Documentação histórica (sistema legado)
    ├── DATABASE_ERD.md
    ├── MULTI_TENANT_SECURITY.md
    ├── TABELAS_MULTI_TENANT.md
    └── SEEDERS.md
```

## 🔗 Referências Cruzadas

### Por Tópico

**Multi-Tenancy:**
- [Guia de Adição de Entidades - Convenções de Escopo](guia-adicao-entidade.md#convenções-de-escopo)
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
- [Entidade: Users](entidades/entidade-users.md)
- [Entidade: Services](entidades/entidade-services.md)
- [Análise de Camadas](tasks/camadas-entidades.md)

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

**Última atualização**: 2025-01-XX  
**Versão da documentação**: 1.0
