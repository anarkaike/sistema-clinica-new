---
type: task-ae
title: AE - Padronizar nomenclatura de tasks
subtitle: Criar guia e script de validação para nomenclatura consistente
description: Documentar padrões de nomenclatura e criar validador que detecta tasks fora do padrão
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W02
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 80%
  risks:
    - "Migração de tasks legadas pode ser trabalhosa"
tags:
  - naming
  - standards
  - validation
  - documentation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W02

# 📝 AE - Padronizar Nomenclatura de Tasks

**Categoria**: NAMING | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Criar guia completo de nomenclatura de tasks e implementar validador que detecta desvios do padrão estabelecido.

**Acceptance Criteria**:
- [ ] Guia de nomenclatura documentado em `tasks/README.md`
- [ ] Validador detecta tasks fora do padrão
- [ ] Validador sugere correção automática
- [ ] Padrões cobrem: AI tasks, DEV tasks, AE tasks, tasks legadas
- [ ] Exemplos práticos para cada padrão

---

## 🧭 Contexto

**Problema**: Tasks usam nomenclaturas inconsistentes, dificultando busca e automação.

**Impacto**: Scripts quebram, busca fica imprecisa, onboarding de novos agentes é confuso.

**Solução**: Padrão claro + validador automático + migração gradual.

---

## 🛠 Plano de Implementação

### 1. Documentação
- [ ] Definir padrões oficiais
- [ ] Criar seção em `tasks/README.md`
- [ ] Adicionar exemplos práticos
- [ ] Documentar casos edge

### 2. Validação
- [ ] Criar `validate-task-naming.js`
- [ ] Implementar detecção de padrões
- [ ] Implementar sugestões de correção
- [ ] Integrar ao lint principal

### 3. Migração
- [ ] Criar script de migração opcional
- [ ] Documentar processo de migração
- [ ] Testar em tasks legadas

---

## 📊 Estimativas

- **Esforço Real**: 8h
- **Esforço Cliente**: 12h (buffer 50%)
- **Complexidade**: M (Medium)
- **Confiança**: 80%

---

## 📝 Padrões Propostos

```
AI-[NOME]--TASK-[YYYYMMDD]-[slug].md
DEV-[NOME]--TASK-[YYYYMMDD]-[slug].md
AE--AI-[NOME]--TASK-[YYYYMMDD]-[slug].md
TASK-[YYYYMMDD]-[slug].md (legado, sem dono)
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
