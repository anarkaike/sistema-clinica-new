---
type: task-ae
title: AE - Migrar tasks legadas para estrutura de sprints
subtitle: Criar script de migração automática para nova estrutura
description: Implementar script que migra tasks legadas da raiz para subpastas de sprint apropriadas
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W03
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 10h
  effort_client: 15h
  confidence: 70%
  risks:
    - "Tasks sem data clara podem ser difíceis de categorizar"
    - "Migração pode quebrar links/referências"
tags:
  - migration
  - refactoring
  - automation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W03

# 🔄 AE - Migrar Tasks Legadas para Sprints

**Categoria**: MIGRATE | **Prioridade**: Baixa | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Criar script de migração que move tasks legadas da raiz das pastas de estágio para subpastas de sprint apropriadas.

**Acceptance Criteria**:
- [ ] Script detecta tasks na raiz (sem subpasta de sprint)
- [ ] Infere sprint baseado em data de criação/conclusão
- [ ] Move tasks para subpasta apropriada (SPRINT-YYYY-WXX ou NO-SPRINT)
- [ ] Modo dry-run para preview
- [ ] Preserva git history (git mv)
- [ ] Atualiza referências em outros arquivos

---

## 🧭 Contexto

**Problema**: 478 tasks legadas estão na raiz, fora da estrutura de sprints.

**Impacto**: Validador reporta avisos, busca por sprint não funciona completamente.

**Solução**: Script inteligente que infere sprint e migra automaticamente.

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Listar todas as tasks na raiz
- [ ] Analisar padrões de data (criação, conclusão)
- [ ] Definir heurísticas de inferência

### 2. Desenvolvimento
- [ ] Criar `migrate-tasks-to-sprints.js`
- [ ] Implementar inferência de sprint
- [ ] Implementar modo dry-run
- [ ] Usar git mv para preservar histórico
- [ ] Atualizar referências

### 3. Execução
- [ ] Executar dry-run e revisar
- [ ] Migrar tasks em lotes
- [ ] Validar com `npm run ai:validate-tasks`

---

## 📊 Estimativas

- **Esforço Real**: 10h
- **Esforço Cliente**: 15h
- **Complexidade**: M (Medium)
- **Confiança**: 70%

---

## 📝 Heurísticas de Inferência

```javascript
// Prioridade de inferência:
1. Frontmatter: sprint: SPRINT-YYYY-WXX
2. Data de conclusão (git log mv para 77--done)
3. Data de criação (git log add)
4. Fallback: NO-SPRINT
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
