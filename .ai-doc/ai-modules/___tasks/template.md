---
type: task
title: Título da Task
subtitle: Subtítulo Opcional
description: Descrição detalhada da task
author: Seu Nome
status: backlog # backlog, in-progress, done
recurrence: none # none, daily, weekly, monthly, quarterly, yearly
sprint: SPRINT-YYYY-WXX
epic: EPIC-NAME
team: TEAM-NAME
estimation:
  complexity: S/M/L
  effort_real: 0h
  effort_client: 0h
  confidence: 0%
tags:
  - tag1
  - tag2
---

# Task: Título da Task

**Descrição breve da task.**

> **Criado em**: YYYY-MM-DD | **Assigned**: Nome do Responsável

## Objetivo
Objetivos claros e mensuráveis.

## Acceptance Criteria
- [ ] Critério 1
- [ ] Critério 2

## Plano de Implementação
1. Passo 1
2. Passo 2

## Checklist de Ações
- [ ] Ação 1
- [ ] Ação 2

## Status Atual
**Progresso**: 0/X itens concluídos  
**Status**: Em andamento

## Regras de Movimentação
- Use o script `move-task.js` para mover tasks para `33--in-dev`:
  ```bash
  ./scripts/move-task.js caminho/task.md .ai-doc/tasks/33--in-dev/
  ```
- Movimentos manuais serão bloqueados pelo script de verificação
