---
type: task-ae
title: AE - Busca full-text com fuse.js
subtitle: Implementar busca fuzzy em tasks, análises e documentação
description: Criar sistema de busca full-text usando fuse.js para buscar em todo o conteúdo do kernel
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
  - search
  - fulltext
  - fusejs
  - ux
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W05

# 🔍 AE - Busca Full-Text com Fuse.js

**Categoria**: SEARCH | **Prioridade**: Média | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Implementar busca full-text fuzzy usando fuse.js para buscar em tasks, análises, documentação e identidades.

**Acceptance Criteria**:
- [ ] `npm run ai:search "termo"` busca em todo o kernel
- [ ] Busca fuzzy (tolera typos)
- [ ] Busca em: tasks, análises, docs, IDs, templates
- [ ] Resultados ranqueados por relevância
- [ ] Highlighting de termos encontrados
- [ ] Filtros: tipo, status, autor, data

---

## 🧭 Contexto

**Problema**: Busca atual é limitada (grep), não tolera typos, difícil de usar.

**Impacto**: Encontrar informação é lento e frustrante.

**Solução**: Busca fuzzy moderna com fuse.js + índice otimizado.

---

## 🛠 Plano de Implementação

### 1. Indexação
- [ ] Criar `build-search-index.js`
- [ ] Indexar tasks, análises, docs
- [ ] Extrair metadados (título, autor, tags)
- [ ] Salvar índice em `.ai-doc/memory/search-index.json`

### 2. Busca
- [ ] Criar `search.js` com fuse.js
- [ ] Configurar pesos (título > conteúdo)
- [ ] Implementar filtros
- [ ] Highlighting de resultados

### 3. UX
- [ ] Formatação de resultados
- [ ] Paginação
- [ ] Exportar para JSON/Markdown

---

## 📊 Estimativas

- **Esforço Real**: 10h
- **Esforço Cliente**: 15h
- **Complexidade**: M (Medium)
- **Confiança**: 75%

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
