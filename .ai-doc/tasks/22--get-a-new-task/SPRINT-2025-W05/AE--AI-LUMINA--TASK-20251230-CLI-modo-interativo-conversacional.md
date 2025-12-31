---
type: task-ae
title: AE - CLI interativo com modo conversacional IA
subtitle: Implementar CLI com comandos interativos e modo conversacional
description: Criar CLI interativo que permite executar comandos via prompts e modo conversacional com IA integrada
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: XL
  effort_real: 20h
  effort_client: 30h
  confidence: 60%
  risks:
    - "Integração com IA pode ser complexa"
    - "UX precisa ser muito bem pensada"
tags:
  - cli
  - interactive
  - ai
  - ux
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W05

# 💬 AE - CLI Interativo com IA

**Categoria**: CLI | **Prioridade**: Média | **Complexidade**: XL (Extra Large)

---

## 🎯 Objetivo

Criar CLI interativo completo com comandos via prompts e modo conversacional onde IA entende linguagem natural.

**Acceptance Criteria**:
- [ ] `npm run ai:cli` inicia modo interativo
- [ ] Comandos disponíveis via menu/autocomplete
- [ ] Modo conversacional: "criar sprint para próxima semana"
- [ ] IA entende contexto e executa ações
- [ ] Histórico de comandos (setas up/down)
- [ ] Ajuda contextual inline

---

## 🧭 Contexto

**Problema**: Comandos npm são verbosos, difíceis de lembrar, não conversacionais.

**Impacto**: Curva de aprendizado alta, produtividade baixa, experiência frustrante.

**Solução**: CLI moderno com prompts interativos + IA conversacional.

---

## 🛠 Plano de Implementação

### 1. MVP - Comandos Fixos
- [ ] Setup com inquirer.js
- [ ] Menu principal com opções
- [ ] Comandos básicos (create task, list tasks, etc.)

### 2. Modo Conversacional
- [ ] Integração com LLM (OpenAI/Anthropic)
- [ ] Parser de intenção
- [ ] Mapeamento intenção → ação
- [ ] Confirmação antes de executar

### 3. UX
- [ ] Autocomplete
- [ ] Histórico de comandos
- [ ] Ajuda contextual
- [ ] Feedback visual (spinners, progress bars)

---

## 📊 Estimativas

- **Esforço Real**: 20h
- **Esforço Cliente**: 30h
- **Complexidade**: XL (Extra Large)
- **Confiança**: 60%

---

## 📝 Exemplo de Uso

```bash
$ npm run ai:cli

🤖 AI-Doc CLI v2.0
Digite um comando ou fale naturalmente:

> criar sprint para próxima semana

✓ Entendi: criar SPRINT-2026-W02 (06-12 Jan)
  Team: TEAM-BACKEND
  Goal: [aguardando input]

Goal da sprint: Implementar busca full-text

✓ Sprint criada: SPRINT-2026-W02
  Arquivo: .ai-doc/ids/SPRINTs/SPRINT-2026-W02.md

> listar tasks em progresso

📋 Tasks em Progresso (3):
  1. AI-LUMINA--TASK-20251230-cli-interativo
  2. AI-NARUTO--TASK-20251230-busca-fulltext
  3. DEV-JUNIO--TASK-20251230-review-docs
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
