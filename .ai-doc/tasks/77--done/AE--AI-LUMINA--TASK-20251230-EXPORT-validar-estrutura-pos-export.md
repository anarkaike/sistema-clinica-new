---
type: task-ae
title: AE - Validar estrutura pós-export do kernel
subtitle: Garantir que export mantém apenas diretórios fundamentais
description: Validar que export do kernel remove corretamente diretórios temporários e mantém apenas estrutura essencial
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W02
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 3h
  effort_client: 5h
  confidence: 95%
tags:
  - export
  - validation
  - cleanup
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W02

# 📦 AE - Validar Estrutura Pós-Export

**Categoria**: EXPORT | **Prioridade**: Média | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Validar que export do kernel (`generate-new-ai-doc.js`) mantém apenas diretórios fundamentais e remove corretamente temporários.

**Acceptance Criteria**:
- [ ] Validador verifica estrutura pós-export
- [ ] Detecta diretórios inesperados (99--done, etc.)
- [ ] Valida limpeza de tasks (apenas templates mantidos)
- [ ] Valida reset de configs e memória
- [ ] Integrado ao fluxo de export

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Revisar `generate-new-ai-doc.js`
- [ ] Listar diretórios esperados pós-export
- [ ] Identificar casos edge

### 2. Desenvolvimento
- [ ] Criar `validate-kernel-structure.js`
- [ ] Implementar whitelist de diretórios
- [ ] Implementar detecção de arquivos temporários
- [ ] Integrar ao comando de export

### 3. Validação
- [ ] Executar export e validar
- [ ] Testar com diferentes estados do kernel
- [ ] Documentar processo

---

## 📊 Estimativas

- **Esforço Real**: 3h
- **Esforço Cliente**: 5h
- **Complexidade**: S (Small)
- **Confiança**: 95%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
