---
type: task-ae
title: AE - Integrar relatório de movimentações ao dashboard
subtitle: Unificar dashboard e movement report em visualização única
description: Integrar relatório de movimentações de tasks ao dashboard principal para visão consolidada
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W02
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 4h
  effort_client: 6h
  confidence: 90%
tags:
  - dashboard
  - integration
  - reports
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W02

# 📊 AE - Integrar Movement Report ao Dashboard

**Categoria**: DASHBOARD | **Prioridade**: Média | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Integrar relatório de movimentações ao dashboard principal, criando visualização consolidada de métricas e movimentações recentes.

**Acceptance Criteria**:
- [ ] Dashboard inclui seção "Últimas Movimentações"
- [ ] Mostra últimas 10 tasks movidas entre estágios
- [ ] Inclui estatísticas de movimentação (tasks/dia, tasks/agente)
- [ ] Link para relatório completo de movimentações
- [ ] Performance mantida (< 2s para gerar dashboard)

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Revisar `tasks-movement-report.js`
- [ ] Identificar dados relevantes para dashboard
- [ ] Definir formato de integração

### 2. Desenvolvimento
- [ ] Extrair lógica de movimentações para módulo compartilhado
- [ ] Integrar ao `generate-dashboard.js`
- [ ] Adicionar seção no template de dashboard
- [ ] Otimizar queries git para performance

### 3. Validação
- [ ] Testar performance com histórico grande
- [ ] Validar precisão dos dados
- [ ] Revisar formatação visual

---

## 📊 Estimativas

- **Esforço Real**: 4h
- **Esforço Cliente**: 6h
- **Complexidade**: S (Small)
- **Confiança**: 90%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
