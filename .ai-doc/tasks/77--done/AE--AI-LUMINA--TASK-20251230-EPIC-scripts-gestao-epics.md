---
type: task-ae
title: AE - Scripts de gestão de EPICs
subtitle: Criar comandos npm para criar e gerenciar EPICs
description: Implementar scripts para criar EPICs, vincular sprints e visualizar progresso macro
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 6h
  effort_client: 9h
  confidence: 80%
tags:
  - epic
  - management
  - cli
  - roadmap
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# 🎭 AE - Scripts de Gestão de EPICs

**Categoria**: EPIC | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Criar scripts npm para gestão de EPICs, incluindo criação, vinculação de sprints e visualização de progresso macro.

**Acceptance Criteria**:
- [ ] `npm run ai:epic:create` - Criar novo EPIC
- [ ] `npm run ai:epic:list` - Listar todos os EPICs
- [ ] `npm run ai:epic:status` - Status detalhado de um EPIC
- [ ] `npm run ai:epic:roadmap` - Roadmap visual de EPICs
- [ ] Cálculo automático de progresso baseado em sprints

---

## 🛠 Plano de Implementação

### 1. Epic Create
- [ ] Template interativo (nome, objetivo, datas, owner)
- [ ] Criar arquivo em `ids/EPICs/`
- [ ] Vincular a team

### 2. Epic Status
- [ ] Listar sprints do EPIC
- [ ] Calcular progresso (% tasks concluídas)
- [ ] Mostrar métricas (velocity, burndown)
- [ ] Identificar riscos e bloqueios

### 3. Epic Roadmap
- [ ] Visualização ASCII de todos os EPICs
- [ ] Timeline com datas
- [ ] Status visual (planejado/ativo/concluído)

---

## 📊 Estimativas

- **Esforço Real**: 6h
- **Esforço Cliente**: 9h
- **Complexidade**: M (Medium)
- **Confiança**: 80%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
