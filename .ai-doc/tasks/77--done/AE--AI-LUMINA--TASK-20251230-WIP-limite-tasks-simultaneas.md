---
type: task-ae
title: AE - WIP limit e detecção de sobrecarga
subtitle: Implementar limite de tasks simultâneas por agente
description: Criar sistema que detecta e alerta quando agente excede WIP limit de 3 tasks simultâneas
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 80%
tags:
  - wip
  - limits
  - productivity
  - alerts
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# 🚦 AE - WIP Limit e Detecção de Sobrecarga

**Categoria**: WIP | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Implementar sistema de WIP (Work In Progress) limit que detecta e alerta quando agente excede limite de 3 tasks simultâneas em desenvolvimento.

**Acceptance Criteria**:
- [ ] Validador detecta agentes com > 3 tasks em `33--in-dev`
- [ ] Dashboard mostra WIP por agente com indicador visual
- [ ] Alerta ao tentar criar nova task quando WIP = 3
- [ ] Comando `npm run ai:wip:check` para verificar status
- [ ] Sugestão de tasks para finalizar antes de iniciar novas

---

## 🧭 Contexto

**Problema**: Agentes assumem múltiplas tasks simultaneamente, perdendo foco e produtividade.

**Impacto**: Tasks demoram mais, qualidade diminui, context switching aumenta.

**Solução**: Limite rígido de 3 tasks + alertas proativos + dashboard visual.

---

## 🛠 Plano de Implementação

### 1. Detecção
- [ ] Criar `check-wip-limit.js`
- [ ] Contar tasks por agente em `33--in-dev`
- [ ] Identificar agentes acima do limite

### 2. Alertas
- [ ] Integrar ao validador principal
- [ ] Adicionar warning ao criar nova task
- [ ] Sugerir tasks para finalizar

### 3. Dashboard
- [ ] Adicionar seção "WIP por Agente"
- [ ] Indicador visual (verde/amarelo/vermelho)
- [ ] Listar tasks em progresso por agente

---

## 📊 Estimativas

- **Esforço Real**: 8h
- **Esforço Cliente**: 12h
- **Complexidade**: M (Medium)
- **Confiança**: 80%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
