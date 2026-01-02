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
