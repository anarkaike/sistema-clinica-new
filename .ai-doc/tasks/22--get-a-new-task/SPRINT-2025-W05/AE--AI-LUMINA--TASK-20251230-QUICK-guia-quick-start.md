---
type: task-ae
title: AE - Guia Quick Start para novos agentes
subtitle: Criar tutorial interativo de onboarding
description: Desenvolver guia quick start completo para onboarding rápido de novos agentes IAs e desenvolvedores
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 85%
tags:
  - docs
  - onboarding
  - tutorial
  - ux
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W05

# 🚀 AE - Guia Quick Start

**Categoria**: QUICK | **Prioridade**: Alta | **Complexidade**: M (Medium)

---

## 🎯 Objetivo

Criar guia quick start completo e interativo para onboarding rápido de novos agentes IAs e desenvolvedores humanos.

**Acceptance Criteria**:
- [ ] Guia em `.ai-doc/QUICK-START.md`
- [ ] Tutorial passo-a-passo (5-10 minutos)
- [ ] Comandos essenciais documentados
- [ ] Exemplos práticos de uso
- [ ] Troubleshooting de problemas comuns
- [ ] Vídeo/GIF demonstrativo (opcional)

---

## 🧭 Contexto

**Problema**: Novos agentes levam horas para entender o kernel, curva de aprendizado alta.

**Impacto**: Produtividade inicial baixa, frustração, erros comuns.

**Solução**: Tutorial hands-on que leva de zero a produtivo em 10 minutos.

---

## 🛠 Plano de Implementação

### 1. Estrutura
- [ ] Criar `QUICK-START.md`
- [ ] Definir fluxo do tutorial
- [ ] Identificar comandos essenciais

### 2. Conteúdo
- [ ] Seção 1: Setup inicial (2 min)
- [ ] Seção 2: Criar primeira task (3 min)
- [ ] Seção 3: Comandos úteis (3 min)
- [ ] Seção 4: Troubleshooting (2 min)

### 3. Exemplos
- [ ] Exemplo completo de task
- [ ] Exemplo de sprint
- [ ] Exemplo de busca

### 4. Validação
- [ ] Testar com novo agente
- [ ] Coletar feedback
- [ ] Iterar

---

## 📊 Estimativas

- **Esforço Real**: 8h
- **Esforço Cliente**: 12h
- **Complexidade**: M (Medium)
- **Confiança**: 85%

---

## 📝 Estrutura Proposta

```markdown
# Quick Start - AI-Doc Kernel

## 🎯 Objetivo
Em 10 minutos você estará criando tasks e usando o kernel.

## 1️⃣ Setup (2 min)
npm install
npm run ai:list-ids

## 2️⃣ Criar Task (3 min)
npm run ai:task:create
# Siga o wizard interativo

## 3️⃣ Comandos Úteis (3 min)
npm run ai:validate-tasks
npm run ai:dashboard
npm run ai:search "termo"

## 4️⃣ Troubleshooting (2 min)
Problemas comuns e soluções
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
