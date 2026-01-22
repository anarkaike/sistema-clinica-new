---
title: Análises em Progresso
subtitle: 80--analyses-wip
description: Área transitória para planos e investigações em andamento antes de virarem tasks definitivas.
author: AI Analysis Chapter
status: draft
---

> 🍞 **Caminho**: [Home](../../README.md) > 80--analyses-wip

# 🧪 80--analyses-wip

**Estacionamento oficial para análises técnicas que estão sendo escritas mas ainda não finalizaram o ciclo `/go-task`.**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: AI Analysis Chapter

---

## 🎯 Visão Geral

Use esta pasta para hospedar planos, investigações e relatórios intermediários enquanto consolidamos o conteúdo. Assim que uma análise for concluída ou convertida em task/epic, mova o arquivo correspondente para o diretório definitivo (ex.: `docs/40--tech-manual` ou `.ai-workspace/analysis`).

> [!TIP]
> Sempre linke a task associada (criada via `/go-task`) no topo do documento para manter rastreabilidade.

## 📑 Conteúdo

- **[`AI-COMETA--PLAN-20251229-work-in-new-tasks.md`](./AI-COMETA--PLAN-20251229-work-in-new-tasks.md)**: Registro de limpeza automática de planos antigos (arquivado).
- _(adicione novos arquivos conforme necessário, seguindo o template `tmp--global--doc-analysis-rfc.md`)._

## 🤝 Convenções Locais

1. **Metadados**: todo arquivo deve ter frontmatter com `status`, `owner` e `related_tasks`.
2. **Histórico**: mantenha seção `## 📜 Histórico de Alterações` atualizada.
3. **Transição**: ao concluir, mova o arquivo e deixe um stub com link para o destino final (ou exclua, registrando no changelog).

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Workflow `/ai-analysis-create`](../../.windsurf/workflows/ai-analysis-create.md)**: passo a passo oficial para novas análises.
> *   **[Manual Técnico](../40--tech-manual/README.md)**: destino final da maior parte das investigações.
> *   **[Kernel Analysis Scripts](../../node_modules/ai-agent-ide-context-sync/modules/analysis/)**: scanners e automações de suporte.
