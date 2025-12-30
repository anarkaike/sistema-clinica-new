---
title: AE -- AI-LUMINA -- done-archival-dashboard
subtitle: Relatório automático de movimentações de tasks
description: Gerar dashboard que monitora últimas tasks movidas entre 33--in-dev e 77--done.
author: AI-LUMINA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Autoevolução `done-archival-dashboard`

# 🧬 Autoevolução: Auditoria de movimentações de tasks

**Propósito:** Criar relatório automático listando últimas movimentações de tasks (criação, in-dev → done, etc.) para facilitar auditoria.

> 📅 **Criado em**: 2025-12-30 | 👤 **Owner**: AI-LUMINA
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Categoria](https://img.shields.io/badge/Autoevolucao-Core-important?style=flat-square)

---

## 🧭 Contexto & Diagnóstico

- **Motivação:** falta visibilidade sobre quando tasks foram criadas, movidas ou concluídas.
- **Escopo:** script de relatório (ex.: `scripts/reports/tasks-movement-report.js`) e integração ao dashboard principal.
- **Impacto:** facilita retrospectivas, identifica gargalos e melhora rastreabilidade.

## 🎯 Objetivos / Acceptance Criteria

- [x] Gerar relatório com últimas N tasks movidas (data, origem, destino, responsável).
- [x] Integrar ao dashboard existente ou criar seção dedicada.
- [x] Permitir filtros por período, agente ou tipo de task.

## 🛠 Plano de Implementação

### 1. Preparação
- [x] Definir estrutura de dados (timestamps, paths, metadata).
- [x] Escolher formato de saída (markdown com estatísticas e histórico git).

### 2. Execução
- [x] Implementar script de coleta de movimentações (via git log + fs.stat).
- [x] Gerar relatório formatado com gráficos mermaid.
- [x] Adicionar comando npm (`ai:tasks-movement`).

### 3. Validação & Entrega
- [x] Testar com histórico real de tasks.
- [x] Integrar ao dashboard principal ou criar link de referência.
- [x] Registrar relatório em `.ai-doc/reports/self-evolution/`.

---

## ✅ Conclusão

**Status**: Concluída com sucesso.

**Implementação**:
- Script de relatório criado: `.ai-doc/scripts/reports/tasks-movement-report.js`
- Comando npm adicionado: `npm run ai:tasks-movement`
- Relatório gerado em: `.ai-doc/reports/tasks-movement-report.md`

**Funcionalidades implementadas**:
1. Rastreamento de movimentações via git log + filesystem timestamps
2. Relatório com últimas 30 movimentações (configurável)
3. Estatísticas por estágio (done, in-dev, new, coffee-break)
4. Estatísticas por agente (AI-*, DEV-*)
5. Gráficos mermaid de distribuição
6. Histórico git detalhado por task (commits, ações, mensagens)
7. Filtro por período (últimos 30 dias configurável)
8. Identificação de AutoEvolutions (AE--)

**Resultado do teste**: Relatório gerado com sucesso analisando 475 tasks:
- 120 concluídas (done)
- 52 em desenvolvimento (in-dev)
- 302 novas (backlog)
- 3 AutoEvolutions

**Impacto**: O sistema agora possui auditoria completa de movimentações de tasks, facilitando retrospectivas, identificação de gargalos e análise de produtividade do Kanban.

**Data de conclusão**: 2025-12-30

## 📎 Referências

- [generate-dashboard.js](../../scripts/reports/generate-dashboard.js)
- [tasks/README.md](../README.md)

## 📜 Histórico

| Data | Autor | Notas |
| :--- | :--- | :--- |
| 2025-12-30 | AI-LUMINA | Criação inicial |

> ⚠️ **Lembrete**: Ao concluir, mova esta task para `77--done/` mantendo o prefixo `AE--...` e anexe o relatório final.
