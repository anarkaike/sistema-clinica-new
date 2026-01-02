---
type: task-ae
title: AE - Sistema de estimativas de esforço
subtitle: Implementar tracking de esforço real vs estimado
description: Adicionar campos de estimativa no frontmatter e dashboard para comparar esforço estimado vs real
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: L
  effort_real: 12h
  effort_client: 18h
  confidence: 70%
  risks:
    - "Tracking manual de horas pode ser impreciso"
    - "Integração com git log pode ser complexa"
tags:
  - estimation
  - tracking
  - metrics
  - planning
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# ⏱️ AE - Sistema de Estimativas de Esforço

**Categoria**: ESTIMATE | **Prioridade**: Alta | **Complexidade**: L (Large)

---

## 🎯 Objetivo

Implementar sistema completo de estimativas de esforço, incluindo campos no frontmatter, tracking de tempo real e dashboard comparativo.

**Acceptance Criteria**:
- [ ] Frontmatter suporta `estimation: {effort_real, effort_client, complexity, confidence}`
- [ ] Dashboard compara estimado vs real
- [ ] Métricas de precisão de estimativas (erro médio, tendência)
- [ ] Comando para atualizar esforço real de task
- [ ] Histórico de estimativas por agente

---

## 🧭 Contexto

**Problema**: Não há tracking de esforço, impossibilitando melhorar estimativas futuras.

**Impacto**: Planejamento impreciso, prazos não confiáveis, impossível medir produtividade real.

**Solução**: Sistema de estimativas com tracking automático via git + manual override.

---

## 🛠 Plano de Implementação

### 1. Design
- [ ] Definir estrutura de `estimation` no frontmatter
- [ ] Definir métricas de precisão
- [ ] Planejar integração com git log

### 2. Desenvolvimento
- [ ] Atualizar templates com campos de estimativa
- [ ] Criar `track-effort.js` para calcular esforço real
- [ ] Atualizar dashboard com comparativo
- [ ] Criar comando `npm run ai:task:update-effort`
- [ ] Implementar métricas de precisão

### 3. Análise
- [ ] Dashboard mostra erro médio de estimativas
- [ ] Identifica agentes com melhor/pior precisão
- [ ] Sugere ajustes de buffer baseado em histórico

---

## 📊 Estimativas

- **Esforço Real**: 12h
- **Esforço Cliente**: 18h (buffer 50%)
- **Complexidade**: L (Large)
- **Confiança**: 70%

---

## 📝 Estrutura Proposta

```yaml
estimation:
  complexity: S|M|L|XL
  effort_real: 12h
  effort_client: 18h
  confidence: 70%
  risks:
    - "Risco 1"
    - "Risco 2"
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
