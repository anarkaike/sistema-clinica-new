---
title: Histórico do Sistema Legado
subtitle: 90--legacies/history
description: Arquivos originais de banco e decisões técnicas do sistema anterior (React/Node/Postgres).
author: Legacy Taskforce
status: archived
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Legacies](../README.md) > History

# 🏛️ Histórico (Legacy)

**Depósito oficial de artefatos históricos do sistema antigo.** Utilize estes arquivos para investigações, migrações pontuais ou para entender por que determinada regra existia.

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Legacy Taskforce

---

## 🎯 Visão Geral

Este diretório armazena arquivos de referência vindos do projeto legado (React + Node + Postgres). Inclui diagramas ER, políticas de segurança multi-tenant e scripts SQL que embasaram migrações para o novo stack Laravel/Inertia.

> [!TIP]
> Sempre que precisar resgatar contexto do legado, consulte aqui antes de abrir scripts antigos. Se criar novos artefatos históricos, avalie movê-los para `.ai-workspace/analysis/legacies` (SSoT privado) e apenas linkar nesta pasta pública.

## 📑 Conteúdo

### 📄 Documentos principais
- **[`DATABASE_ERD.md`](./DATABASE_ERD.md)**: Diagrama entidade-relacionamento do banco antigo.
- **[`MULTI_TENANT_SECURITY.md`](./MULTI_TENANT_SECURITY.md)**: Estratégias de segurança e RLS.
- **[`SEEDERS.md`](./SEEDERS.md)**: Como eram gerados os dados iniciais do legado.
- **[`TABELAS_MULTI_TENANT.md`](./TABELAS_MULTI_TENANT.md)**: Listagem de tabelas e escopos multi-tenant.

### 📂 Scripts SQL (subpasta `legacy-system-react/`)
> [!NOTE]
> Dumps completos usados como base de migração. São volumosos; abra apenas quando necessário.

- `0000_baseline_schema.sql`: Estrutura inicial do banco.
- `0001_baseline_rls.sql`: Políticas RLS.
- `0002_baseline_seeds.sql`: Seeds iniciais.
- `0003_database_objects.sql`: Funções, views e triggers.
- `0004_expand_demo_schedules.sql`: Ajustes de horários demo.
- `schema.ts`: Representação TypeScript (Drizzle) do legado.

## 🤝 Convenções Locais

1. **Imutabilidade**: Não altere os arquivos históricos. Em caso de correção, documente em `.ai-workspace/changelog/changelog.json`.
2. **Novos artefatos**: Adicione apenas materiais confirmados como legados. Conteúdo ativo deve ficar em `/docs` ou `.ai-workspace`.
3. **Referências cruzadas**: Sempre que citar estes arquivos em novas docs, deixe claro que são “Legacy/Read-only”.

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Legacies README](../README.md)**: Visão geral da pasta 90--legacies.
> *   **[docs/40--tech-manual/00--database-migration.md](../../40--tech-manual/00--database-migration.md)**: Estratégia de migração do legado para o sistema atual.
> *   **[docs/55--tech-stack/postgresql.md](../../55--tech-stack/postgresql.md)**: Padrões oficiais pós-migração.
