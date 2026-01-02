---
type: task-ae
title: AE - Corrigir velocity chart temporal no dashboard
subtitle: Agrupar tasks por data de conclusão em vez de criação
description: Corrigir velocity chart para mostrar entregas ao longo do tempo (por data de conclusão) em vez de criação
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W01
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 5h
  effort_client: 7h
  confidence: 85%
  risks:
    - "Tasks sem data de conclusão explícita precisam inferir do git"
tags:
  - dashboard
  - velocity
  - metrics
  - charts
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W01

# 📈 AE - Corrigir Velocity Chart Temporal

**Categoria**: DASHBOARD | **Prioridade**: Alta | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Corrigir velocity chart no dashboard para agrupar tasks por data de conclusão (quando foram movidas para done) em vez de data de criação.

**Acceptance Criteria**:
- [ ] Chart agrupa tasks por data de conclusão (git log de mv para 77--done)
- [ ] Eixo X mostra semanas/meses de forma clara
- [ ] Eixo Y mostra quantidade de tasks concluídas
- [ ] Chart inclui linha de tendência (média móvel)
- [ ] Dados são precisos (validar manualmente últimas 10 entregas)

---

## 🧭 Contexto

**Problema**: Velocity chart atual agrupa tasks por data de criação, não mostrando quando foram realmente entregues.

**Impacto**: Métricas de velocity ficam imprecisas, impossibilitando análise de produtividade ao longo do tempo.

**Solução**: Usar git log para detectar quando tasks foram movidas para `77--done/` e agrupar por essa data.

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Analisar implementação atual do velocity chart
- [ ] Identificar fonte de dados (data de criação vs conclusão)
- [ ] Definir estratégia de agregação temporal (semanal/mensal)

### 2. Desenvolvimento
- [ ] Criar função para extrair data de conclusão via git log
- [ ] Atualizar lógica de agregação no dashboard
- [ ] Implementar agrupamento por semana/mês
- [ ] Adicionar linha de tendência (média móvel 4 semanas)
- [ ] Melhorar formatação do chart (labels, cores, legenda)

### 3. Validação
- [ ] Gerar dashboard e validar visualmente
- [ ] Comparar com dados reais (últimas 10 entregas)
- [ ] Verificar precisão da agregação temporal

---

## 📊 Estimativas

- **Esforço Real**: 5h
- **Esforço Cliente**: 7h (buffer 40%)
- **Complexidade**: S (Small)
- **Confiança**: 85%

---

## 🔗 Dependências

- Nenhuma

---

## 📝 Notas

**Extração de Data de Conclusão**:
```bash
git log --follow --diff-filter=A -- .ai-doc/tasks/77--done/TASK-*.md
# Pega data do commit que adicionou arquivo em 77--done
```

**Agregação Temporal**:
- Agrupar por semana (ISO week)
- Mostrar últimas 12 semanas no chart
- Incluir média móvel de 4 semanas

**Formato do Chart**:
```
Tasks Concluídas por Semana
30 |                    ●
25 |              ●     |
20 |        ●     |     |
15 |  ●     |     |     |
10 |  |     |     |     |
 5 |  |     |     |     |
 0 +--+-----+-----+-----+--
   W48  W49  W50  W51  W52
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
