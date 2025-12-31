---
type: task-ae
title: AE - Scripts de gestão de teams
subtitle: Criar comandos npm para criar e gerenciar times
description: Implementar scripts para criar times, adicionar/remover membros e visualizar métricas por time
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 75%
tags:
  - team
  - management
  - cli
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# 👥 AE - Scripts de Gestão de Teams

**Categoria**: TEAM | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Criar scripts npm para gestão completa de times, incluindo criação, gerenciamento de membros e visualização de métricas.

**Acceptance Criteria**:
- [ ] `npm run ai:team:create` - Criar novo time
- [ ] `npm run ai:team:list` - Listar todos os times
- [ ] `npm run ai:team:members` - Ver/editar membros de um time
- [ ] `npm run ai:team:metrics` - Métricas de produtividade do time
- [ ] Validação de consistência (membros existem, WIP limit respeitado)

---

## 🛠 Plano de Implementação

### 1. Team Create
- [ ] Template interativo (nome, foco, membros, capacity)
- [ ] Validar membros existem em IAs/ ou DEVs/
- [ ] Criar arquivo em `ids/TEAMs/`

### 2. Team Members
- [ ] Listar membros atuais
- [ ] Adicionar/remover membros
- [ ] Atualizar capacity do time

### 3. Team Metrics
- [ ] Velocity do time (tasks/sprint)
- [ ] WIP atual do time
- [ ] Lead time médio
- [ ] Taxa de conclusão

---

## 📊 Estimativas

- **Esforço Real**: 8h
- **Esforço Cliente**: 12h
- **Complexidade**: M (Medium)
- **Confiança**: 75%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
