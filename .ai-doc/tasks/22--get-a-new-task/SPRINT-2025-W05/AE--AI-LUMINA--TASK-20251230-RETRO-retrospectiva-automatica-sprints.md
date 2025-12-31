---
type: task-ae
title: AE - Retrospectiva automática de sprints
subtitle: Gerar relatório de retrospectiva com métricas e insights
description: Implementar geração automática de retrospectiva ao final de sprint com métricas, insights e sugestões
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 10h
  effort_client: 15h
  confidence: 75%
tags:
  - retrospective
  - sprint
  - metrics
  - insights
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W05

# 🔄 AE - Retrospectiva Automática de Sprints

**Categoria**: RETRO | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Implementar geração automática de retrospectiva ao final de sprint, incluindo métricas, insights e sugestões de melhoria.

**Acceptance Criteria**:
- [ ] `npm run ai:sprint:retrospective` gera relatório completo
- [ ] Métricas: velocity, lead time, cycle time, taxa de conclusão
- [ ] Comparação com sprints anteriores
- [ ] Identificação de padrões (tasks atrasadas, bloqueios recorrentes)
- [ ] Sugestões automáticas de melhoria
- [ ] Template de retrospectiva preenchido automaticamente

---

## 🧭 Contexto

**Problema**: Retrospectivas são manuais, demoradas, baseadas em memória imprecisa.

**Impacto**: Insights importantes são perdidos, melhorias não são implementadas.

**Solução**: Retrospectiva automática baseada em dados reais + template estruturado.

---

## 🛠 Plano de Implementação

### 1. Coleta de Dados
- [ ] Extrair métricas da sprint
- [ ] Comparar com sprints anteriores
- [ ] Identificar anomalias e padrões

### 2. Análise
- [ ] Calcular velocity, lead time, cycle time
- [ ] Identificar tasks atrasadas
- [ ] Detectar bloqueios recorrentes
- [ ] Analisar distribuição de esforço

### 3. Insights
- [ ] Gerar insights automáticos
- [ ] Sugerir melhorias
- [ ] Identificar riscos futuros

### 4. Relatório
- [ ] Preencher template de retrospectiva
- [ ] Adicionar gráficos (burndown, velocity)
- [ ] Salvar em arquivo da sprint

---

## 📊 Estimativas

- **Esforço Real**: 10h
- **Esforço Cliente**: 15h
- **Complexidade**: M (Medium)
- **Confiança**: 75%

---

## 📝 Template de Retrospectiva

```markdown
# Retrospectiva SPRINT-YYYY-WXX

## 📊 Métricas
- Velocity: 20h (planejado) / 18h (real) = 90%
- Lead Time: 3.2 dias (média)
- Cycle Time: 2.1 dias (média)
- Taxa de Conclusão: 90% (9/10 tasks)

## ✅ O que funcionou bem
- [Insight automático baseado em dados]
- [Padrão positivo identificado]

## 📈 O que pode melhorar
- [Insight automático baseado em dados]
- [Padrão negativo identificado]

## 🎯 Action Items
- [ ] [Sugestão automática de melhoria]
- [ ] [Sugestão automática de melhoria]
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
