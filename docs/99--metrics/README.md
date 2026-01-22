---
title: Observabilidade da Documentação
subtitle: 99--metrics
description: Relatórios automatizados de qualidade (lint, dashboards, indicadores DocOps).
author: AI DocOps Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > 99--metrics

# 📊 99--metrics · Painel de Qualidade

**Centraliza todos os relatórios gerados por scripts (lint, dashboards, health checks) que monitoram a higiene da documentação.**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: AI DocOps

---

## 🎯 Visão Geral

Esta pasta funciona como a “sala de controle” da documentação. Tudo que for medido automaticamente sobre `/docs` ou `.ai-workspace` deve resultar em arquivos aqui para consulta rápida (ex.: lint report, dashboards, índices históricos).

> [!TIP]
> Antes de abrir um PR importante, consulte o `lint-report.md` e execute `npm run ai:lint` + `npm run ai:publish-lint` para manter o status verde.

## 📑 Conteúdo

### 📄 Relatórios principais
- **[`lint-report.md`](./lint-report.md)**: Resultado publicado do `npm run ai:publish-lint`. O SSoT permanece em `.ai-workspace/analysis/lint-report.md`.
- **[`dashboard.md`](./dashboard.md)** *(se existente)*: Visão consolidada dos scanners DocOps. Os links `@.ai-workspace/...` apontam para os arquivos privados originais.

### 📁 Convenções
- Relatórios gerados automaticamente devem citar o script responsável e timestamp.
- Relatórios antigos podem ser arquivados em `.ai-workspace/analysis/` (SSoT) ou compactados quando ultrapassarem 30 dias. Use `/docs/99--metrics` apenas como espelho público.

## 🤝 Convenções Locais

1. **Somente arquivos derivados de scripts**: nada feito manualmente aqui; use `.ai-workspace/analysis` para rascunhos (privado) e publique em `/docs/99--metrics` apenas o espelho validado.
2. **Metadados obrigatórios**: cada relatório precisa indicar script, autor (usuário), data/hora e status (erros/avisos).

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Docs Health Report](../../.ai-workspace/analysis/docs-health.md)**: Lista completa de issues detectadas.
> *   **[Kernel DocOps](../../node_modules/ai-agent-ide-context-sync/modules/analysis/)**: Scripts que geram os relatórios.
> *   **[Workflow `/go-task`](../../.windsurf/workflows/go-task.md)**: Use para registrar ações corretivas como tasks oficiais.
