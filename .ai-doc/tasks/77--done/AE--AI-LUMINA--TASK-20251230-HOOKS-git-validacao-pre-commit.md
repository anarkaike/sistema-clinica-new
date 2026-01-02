---
type: task-ae
title: AE - Git hooks de validação pre-commit
subtitle: Executar validadores automaticamente antes de commits
description: Implementar git hooks que executam validadores (lint, structure) automaticamente no pre-commit
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W01
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: S
  effort_real: 4h
  effort_client: 6h
  confidence: 90%
  risks:
    - "Hooks podem aumentar tempo de commit"
tags:
  - git
  - hooks
  - validation
  - automation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W01

# 🪝 AE - Git Hooks de Validação

**Categoria**: HOOKS | **Prioridade**: Alta | **Complexidade**: S (Small)

---

## 🎯 Objetivo

Implementar git hooks que executam validadores automaticamente no pre-commit, prevenindo commits com erros estruturais ou de lint.

**Acceptance Criteria**:
- [ ] Hook pre-commit instalado via Husky ou script nativo
- [ ] Hook executa `npm run ai:validate-tasks` antes de commit
- [ ] Hook executa `npm run ai:lint` antes de commit
- [ ] Hook permite bypass com `--no-verify` para casos emergenciais
- [ ] Documentação atualizada com instruções de setup

---

## 🧭 Contexto

**Problema**: Commits frequentemente incluem erros de estrutura ou lint que só são detectados depois.

**Impacto**: CI/CD quebra, revisões demoram mais, qualidade do código diminui.

**Solução**: Validação automática no pre-commit previne erros antes de entrarem no histórico.

---

## 🛠 Plano de Implementação

### 1. Escolha de Ferramenta
- [ ] Avaliar Husky vs script nativo `.git/hooks/pre-commit`
- [ ] Decidir abordagem (recomendado: script nativo para simplicidade)

### 2. Desenvolvimento
- [ ] Criar `.ai-doc/scripts/git/install-hooks.sh`
- [ ] Criar template de hook em `.ai-doc/scripts/git/pre-commit.template`
- [ ] Implementar lógica de validação (tasks + lint)
- [ ] Adicionar mensagens informativas de progresso
- [ ] Implementar bypass com `--no-verify`

### 3. Integração
- [ ] Adicionar comando `npm run ai:install-hooks`
- [ ] Atualizar README com instruções de setup
- [ ] Testar em diferentes cenários (commit limpo, com erros, bypass)

---

## 📊 Estimativas

- **Esforço Real**: 4h
- **Esforço Cliente**: 6h (buffer 50%)
- **Complexidade**: S (Small)
- **Confiança**: 90%

---

## 🔗 Dependências

- Nenhuma

---

## 📝 Notas

**Estrutura do Hook**:
```bash
#!/bin/bash
echo "🔍 Validando estrutura de tasks..."
npm run ai:validate-tasks || exit 1

echo "🧹 Executando lint..."
npm run ai:lint || exit 1

echo "✅ Validações concluídas!"
```

**Instalação**:
```bash
npm run ai:install-hooks
# Copia template para .git/hooks/pre-commit e torna executável
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
