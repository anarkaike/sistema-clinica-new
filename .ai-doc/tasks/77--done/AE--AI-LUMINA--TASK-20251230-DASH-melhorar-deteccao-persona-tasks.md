---
type: task-ae
title: AE - Melhorar detecção de persona no dashboard
subtitle: Reduzir taxa de UNKNOWN de 40% para < 10%
description: Melhorar regex e heurísticas de detecção de persona no dashboard para identificar corretamente agentes responsáveis por tasks
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W01
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 6h
  effort_client: 9h
  confidence: 80%
  risks:
    - "Tasks legadas podem ter formatos muito variados"
tags:
  - dashboard
  - persona
  - detection
  - quality
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W01

# 🎭 AE - Melhorar Detecção de Persona

**Categoria**: DASHBOARD | **Prioridade**: Alta | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Melhorar detecção de persona no dashboard, reduzindo taxa de UNKNOWN de 40% para < 10% através de regex aprimorado e heurísticas inteligentes.

**Acceptance Criteria**:
- [ ] Taxa de UNKNOWN reduzida de 40% para < 10%
- [ ] Regex detecta padrões: `AI-NOME--`, `DEV-NOME--`, `AE--AI-NOME--`
- [ ] Fallback busca persona no conteúdo do arquivo (frontmatter, seções)
- [ ] Dashboard mostra estatísticas de detecção (taxa de sucesso)
- [ ] Testes unitários para casos edge

---

## 🧭 Contexto

**Problema**: Dashboard reporta 40% das tasks como "UNKNOWN" devido a regex limitado que não detecta variações de nomenclatura.

**Impacto**: Métricas por agente ficam imprecisas, dificultando análise de produtividade.

**Solução**: Regex robusto + fallback para busca no conteúdo quando nome do arquivo não contém persona.

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Analisar tasks com persona UNKNOWN
- [ ] Identificar padrões não detectados
- [ ] Mapear formatos legados

### 2. Desenvolvimento
- [ ] Atualizar regex em `generate-dashboard.js`
- [ ] Implementar fallback: buscar em frontmatter (`author: AI-NOME`)
- [ ] Implementar fallback: buscar em seções (`Responsável: AI-NOME`)
- [ ] Adicionar estatísticas de detecção no dashboard
- [ ] Criar testes unitários

### 3. Validação
- [ ] Executar dashboard e verificar taxa de UNKNOWN
- [ ] Validar detecção em tasks legadas
- [ ] Revisar casos edge manualmente

---

## 📊 Estimativas

- **Esforço Real**: 6h
- **Esforço Cliente**: 9h (buffer 50%)
- **Complexidade**: S (Small)
- **Confiança**: 80%

---

## 🔗 Dependências

- Nenhuma

---

## 📝 Notas

**Padrões a Detectar**:
```javascript
// Arquivo
/^AI-([A-Z][A-Za-z0-9]+)--/
/^DEV-([A-Z][A-Za-z0-9]+)--/
/^AE--AI-([A-Z][A-Za-z0-9]+)--/

// Frontmatter
author: AI-NOME
persona: AI-NOME

// Conteúdo
Responsável: AI-NOME
Assigned: AI-NOME
```

**Casos Edge**:
- Tasks sem prefixo (legado)
- Tasks com múltiplos responsáveis
- Tasks transferidas entre agentes

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
