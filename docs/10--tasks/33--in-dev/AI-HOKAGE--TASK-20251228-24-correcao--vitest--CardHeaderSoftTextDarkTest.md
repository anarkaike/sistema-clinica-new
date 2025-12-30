---
type: task-feature
title: Task 20251228-24 - Corrigir CardHeaderSoftTextDarkTest
subtitle: Resolver problema com cor do texto no header no teste CardHeaderSoftTextDark
description: Corrigir falha no CardHeaderSoftTextDarkTest relacionado à cor do texto no header
author: AI-HOKAGE
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-24

# ✅ Task: 20251228-24 - Corrigir CardHeaderSoftTextDarkTest

**Corrigir a falha no CardHeaderSoftTextDarkTest relacionada à cor do texto no header.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HOKAGE

> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

O teste `Card.header-soft.text-dark.spec.ts` está falhando com erro relacionado à cor do texto no header.

**Erro identificado:**
- usa texto escuro no header soft mesmo com corpo solid

Este teste valida a aplicação correta de cores de texto no header do componente Card.

> [!TIP]
> **Contexto de Negócio**: A correta aplicação de cores garante boa legibilidade e design consistente.

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O teste `Card.header-soft.text-dark.spec.ts` executa sem erros
- [ ] Texto escuro é usado no header soft
- [ ] Mesmo com corpo solid, o texto permanece escuro
- [ ] Testes de snapshot atualizados se necessário

## 🛠 Plano de Implementação

### 1. Investigação do Problema
- [ ] Identificar a causa da falha na aplicação da cor
- [ ] Verificar implementação do componente Card
- [ ] Testar manualmente as variações de header

### 2. Correção da Implementação
- [ ] Corrigir aplicação da cor de texto no header soft
- [ ] Garantir que o corpo solid não afete o texto
- [ ] Verificar estilos CSS aplicados

### 3. Validação
- [ ] Executar `Card.header-soft.text-dark.spec.ts` individualmente
- [ ] Verificar que todas as asserções passam
- [ ] Executar testes relacionados para verificar isolamento

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Mudanças no componente podem afetar outros usos de Card

* **Q**: Como deve funcionar a cor do texto no header soft?
  * **A**: Deve usar texto escuro independente do corpo

## 🔗 Referências

* [Análise Output npm test](../80--analyses-wip/npm-test-console-output.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**: Componentes UI
> * **[Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/)
