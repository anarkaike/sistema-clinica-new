---
type: task-ae
title: AE - Auto-fix de metadados ausentes no lint
subtitle: Corrigir automaticamente 59 erros críticos de metadados
description: Criar script de auto-fix para adicionar metadados mínimos (type, status, seções obrigatórias) em tasks com erros de lint
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W01
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 5h
  effort_client: 8h
  confidence: 85%
  risks:
    - "Heurísticas podem não cobrir todos os casos edge"
tags:
  - lint
  - auto-fix
  - quality
  - automation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W01

# 🧬 AE - Auto-fix de Metadados Ausentes

**Categoria**: LINT | **Prioridade**: Alta | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Criar script de auto-fix que corrija automaticamente os 59 erros críticos de lint relacionados a metadados ausentes (type, status, seções obrigatórias).

**Acceptance Criteria**:
- [x] Script detecta tasks sem metadado `type`
- [ ] Script adiciona `type` baseado em heurísticas (nome do arquivo, localização)
- [ ] Script adiciona seções obrigatórias ausentes (Histórico, Objetivo)
- [ ] Script adiciona `status` baseado na pasta (33--in-dev → in_progress)
- [ ] Executar script reduz erros de lint de 59 para < 10

---

## 🧭 Contexto

**Problema**: Lint reporta 59 erros críticos de metadados ausentes, dificultando automações e busca.

**Impacto**: Tasks sem metadados quebram scripts de dashboard, busca e validação.

**Solução**: Script inteligente que infere metadados baseado em contexto (pasta, nome, conteúdo).

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Analisar os 59 arquivos com erro
- [ ] Identificar padrões comuns (tipos de task, pastas)
- [ ] Definir heurísticas de inferência

### 2. Desenvolvimento
- [ ] Criar `.ai-doc/scripts/docs/auto-fix-metadata.js`
- [ ] Implementar detecção de metadados ausentes
- [ ] Implementar inferência de `type` (task-feature, task-bug, task-ae)
- [ ] Implementar inferência de `status` baseado em pasta
- [ ] Implementar adição de seções obrigatórias

### 3. Validação
- [ ] Executar em modo dry-run
- [ ] Revisar mudanças propostas
- [ ] Executar auto-fix
- [ ] Validar com `npm run ai:lint`

---

## 📊 Estimativas

- **Esforço Real**: 5h
- **Esforço Cliente**: 8h (buffer 60%)
- **Complexidade**: S (Small)
- **Confiança**: 85%

---

## 🔗 Dependências

- Nenhuma

---

## 📝 Notas

Heurísticas sugeridas:
- Arquivo em `33--in-dev/` → `status: in_progress`
- Arquivo em `77--done/` → `status: done`
- Prefixo `AE--` → `type: task-ae`
- Prefixo `AI-` ou `DEV-` → `type: task-feature`
- Palavra "bug" ou "fix" no nome → `type: task-bug`

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
