---
type: task-ae
title: AE - Testes unitários para scripts críticos
subtitle: Implementar cobertura de testes para validadores e geradores
description: Criar suite de testes unitários para scripts críticos do kernel usando Vitest
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W04
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: L
  effort_real: 12h
  effort_client: 18h
  confidence: 75%
  risks:
    - "Mocking de filesystem pode ser complexo"
tags:
  - testing
  - quality
  - vitest
  - coverage
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W04

# 🧪 AE - Testes Unitários para Scripts

**Categoria**: TEST | **Prioridade**: Alta | **Complexidade**: L (Large)

---

## 🎯 Objetivo

Implementar suite completa de testes unitários para scripts críticos do kernel, garantindo qualidade e prevenindo regressões.

**Acceptance Criteria**:
- [ ] Testes para `validate-tasks-structure.js`
- [ ] Testes para `generate-dashboard.js`
- [ ] Testes para `tasks-movement-report.js`
- [ ] Testes para scripts de sprint/team/epic
- [ ] Cobertura > 80% em scripts críticos
- [ ] CI/CD executa testes automaticamente

---

## 🧭 Contexto

**Problema**: Scripts não têm testes, mudanças podem quebrar funcionalidades silenciosamente.

**Impacto**: Bugs em produção, regressões não detectadas, medo de refatorar.

**Solução**: Suite de testes com Vitest + mocking de filesystem.

---

## 🛠 Plano de Implementação

### 1. Setup
- [ ] Configurar Vitest para scripts Node.js
- [ ] Criar estrutura de testes em `.ai-doc/scripts/__tests__/`
- [ ] Setup de mocking (fs, child_process)

### 2. Testes Críticos
- [ ] `validate-tasks-structure.test.js`
- [ ] `generate-dashboard.test.js`
- [ ] `tasks-movement-report.test.js`
- [ ] Scripts de sprint/team/epic

### 3. CI/CD
- [ ] Adicionar comando `npm run ai:test`
- [ ] Configurar GitHub Actions (se aplicável)
- [ ] Badge de cobertura no README

---

## 📊 Estimativas

- **Esforço Real**: 12h
- **Esforço Cliente**: 18h
- **Complexidade**: L (Large)
- **Confiança**: 75%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
