---
type: task-ae
title: AE - Scripts de gestão de sprints
subtitle: Criar comandos npm para criar, planejar e gerenciar sprints
description: Implementar scripts completos para gestão de sprints (create, active, plan, assign, review)
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: L
  effort_real: 15h
  effort_client: 22h
  confidence: 65%
  risks:
    - "Complexidade de interação com múltiplos arquivos"
    - "Validação de consistência entre sprint e tasks"
tags:
  - sprint
  - management
  - cli
  - automation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# 🏃 AE - Scripts de Gestão de Sprints

**Categoria**: SPRINT | **Prioridade**: Alta | **Complexidade**: L (Large)

---

## 🎯 Objetivo

Criar suite completa de scripts npm para gestão de sprints, incluindo criação, planejamento, atribuição de tasks e retrospectiva.

**Acceptance Criteria**:
- [ ] `npm run ai:sprint:create` - Criar nova sprint
- [ ] `npm run ai:sprint:active` - Mostrar sprint ativa
- [ ] `npm run ai:sprint:plan` - Planejar sprint (selecionar tasks)
- [ ] `npm run ai:sprint:assign` - Atribuir task a sprint
- [ ] `npm run ai:sprint:review` - Finalizar sprint com retrospectiva
- [ ] `npm run ai:sprint:daily` - Gerar relatório daily

---

## 🧭 Contexto

**Problema**: Gestão de sprints é manual, sem ferramentas de apoio.

**Impacto**: Processo lento, propenso a erros, difícil rastrear progresso.

**Solução**: Scripts automatizados que facilitam todas as operações de sprint.

---

## 🛠 Plano de Implementação

### 1. Sprint Create
- [ ] Criar `.ai-doc/scripts/sprint/create-sprint.js`
- [ ] Template interativo (nome, datas, team, epic)
- [ ] Criar arquivo em `ids/SPRINTs/`
- [ ] Criar subpastas em tasks/

### 2. Sprint Plan
- [ ] Listar tasks do backlog
- [ ] Seleção interativa de tasks
- [ ] Mover tasks para `22--get-a-new-task/SPRINT-XXX/`
- [ ] Atualizar arquivo da sprint

### 3. Sprint Assign
- [ ] Mover task de get-new-task para in-dev
- [ ] Atualizar frontmatter da task
- [ ] Atualizar arquivo da sprint

### 4. Sprint Review
- [ ] Coletar métricas da sprint
- [ ] Template de retrospectiva
- [ ] Atualizar status da sprint
- [ ] Gerar relatório

### 5. Sprint Daily
- [ ] Listar tasks em progresso
- [ ] Mostrar burndown
- [ ] Identificar impedimentos

---

## 📊 Estimativas

- **Esforço Real**: 15h
- **Esforço Cliente**: 22h
- **Complexidade**: L (Large)
- **Confiança**: 65%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
